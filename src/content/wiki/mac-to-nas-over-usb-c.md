---
type: guide
title: "Mac to NAS over one USB-C cable: a 14-byte driver patch"
description: "Plug an Apple Silicon Mac into a Linux NAS with a USB-C cable and get 2.0 to 2.8 Gbit/s. Kernels before 7.1 refuse the Mac; how to check yours, what to do, and what still breaks."
created: 2026-12-25
tags: [nas, usb-c, linux-kernel, mac, ugreen, home-lab, networking, self-hosting]
publish: true
feed: true
cover_number: "14 bytes"
cover_label: "changed in the NAS's own driver"
index_line: "Guide: Apple Silicon Mac ↔ Linux NAS (UGREEN DXP2800, UGOS kernel 6.18.15) network over a USB-C cable. Mac = USB 05ac:1905, two CDC NCM functions, no status endpoint → cdc_ncm 'bind() failure'. Mainline fix a5148bc2fa27 (two id_table rows) in 7.1/7.2/7.3, not in 6.12.y/6.18.y/7.0.y (checked 24 Dec 2026). new_id cannot replace it. No headers → patch the vendor .ko: 14 bytes of 94,992 (script on the page). Measured iperf3: NAS→Mac 1.99, Mac→NAS 2.83 Gbit/s vs Wi-Fi 0.11/0.16. Max working MTU 8178 (8192 frame cap). NAS firewall must allow the port. 'No route to host' and frozen ssh from the Mac = macOS Local Network privacy on a third-party terminal app: 17/66 failed inside Orca, 0/215 from Terminal.app at the same time; fix per Apple TN3179 = AllowedWiFi/EthernetLocalNetworkAddresses (sudo defaults, restart; not applied yet). A 2.5G adapter gives about the same speed with no kernel work."
cover: https://rustman.org/covers/mac-to-nas-over-usb-c.webp
---

# Mac to NAS over one USB-C cable

## The short version

A USB-C cable between a Mac and a Linux box is already a network cable. The Mac shows up as a network card, and Linux has the driver. On most kernels the driver refuses the Mac because of one missing table entry. I added the entry to my UGREEN DXP2800 by changing 14 bytes in its own driver file, and the link came up.

| Path, measured with iperf3 on 25 December 2026 | NAS to Mac | Mac to NAS |
|---|---|---|
| Wi-Fi, a few minutes later | 0.11 Gbit/s (13 MB/s) | 0.16 Gbit/s (20 MB/s) |
| **USB-C cable, one stream** | **1.99 Gbit/s (249 MB/s)** | **2.83 Gbit/s (354 MB/s)** |

One trap cost me more time than the driver: macOS itself was cutting the connections (see "What still breaks"). If you want the speed and not the adventure, a 2.5G Ethernet adapter should get you about the same number with no kernel work.

```mermaid
flowchart LR
  M["💻 Mac<br/>USB 05ac:1905"] ---|USB-C cable| P["🔌 NAS USB port"]
  P --> D{{"cdc_ncm driver"}}
  D -->|"kernel 7.1+"| OK(["network port appears"]):::out
  D -->|"older kernel"| F["bind() failure"]:::key
  F -->|"two table rows"| OK
```

## Which case is yours

Plug the cable in and look from the Linux side:

```sh
uname -r
lsusb | grep 05ac:1905          # the Mac is there
sudo modprobe cdc_ncm
sudo dmesg | tail               # "bind() failure" = the driver refused it
cat /sys/module/module/parameters/sig_enforce   # N = unsigned modules may load
```

| What you have | What to do |
|---|---|
| Kernel 7.1 or newer | Nothing to patch: the fix is in the source. Bring the port up and give it an address |
| Older kernel, headers available (Debian, Ubuntu, Proxmox) | Add the two rows from commit `a5148bc2fa27` to `cdc_ncm.c` and rebuild that one module |
| Closed NAS firmware, no headers, x86-64, unsigned modules | Patch the vendor's own `cdc_ncm.ko` with the script below |
| Signed modules enforced | Wait for the vendor, or buy the adapter |

I did the third one. For the second I only checked that the commit applies cleanly to the 6.12 and 6.18 stable branches; I did not build it, and I have not run a 7.1 kernel against the Mac. On 24 December 2026 the fix was in 7.1, 7.2 and 7.3 and missing from 6.12, 6.18 and 7.0.

## Why Linux refuses the Mac

A USB network card normally has a small extra channel that reports "cable in, cable out". Apple left it out. The driver waits for that channel, does not find it, and gives up.

The driver already knows how to live without it: iPhones and iPads have the same quirk and their own rows in the driver's device table. The Mac's rows were only added in May 2026. That is the whole fix, two rows and no new code.

The usual trick of teaching a driver a new device at runtime, `new_id`, does not help here. It copies settings from the first table row with the given id, and for Apple's devices that is the tethering row, which wants the missing channel.

## Patching a driver you cannot rebuild

UGREEN runs 6.18.15, and I found neither its kernel source nor its config. So nothing is compiled. The script takes the NAS's own driver file, finds the two rows that already carry the right settings (the iPhone's and iPad's private channel) and rewrites them to the Mac: 14 bytes out of 94,992. The code stays the vendor's.

The price: this copy no longer binds the iPhone and iPad private channel. The rows for phone tethering are untouched.

It refuses a signed module or a table it does not recognise, and says so when the module already knows the Mac.

<details>
<summary>patch_cdc_ncm.py (Python 3, standard library only)</summary>

```python
#!/usr/bin/env python3
"""Make a vendor cdc_ncm.ko accept an Apple Silicon Mac (05ac:1905) over USB-C.

Same effect as mainline a5148bc2fa27 ("add Apple Mac USB-C direct networking
quirk"), for a kernel whose headers and config we do not have. Nothing is
compiled: the two id_table rows that already point at
apple_private_interface_info (iPhone 12a8 and iPad 12ab, interface 4) are
rewritten to the Mac's interfaces 0 and 2, and the matching aliases with them.
Code, relocations and struct layouts stay the vendor's. Cost: this copy no
longer binds the iPhone/iPad private interface (tethering still works).

Usage: patch_cdc_ncm.py IN.ko OUT.ko [--pid 1905]
Exit: 0 patched, 3 the module already knows the Mac (use it as is), 1 refused.
Standard library only: it runs on the NAS at boot.
"""
import argparse
import struct
import sys

APPLE = 0x05AC
ROW = 32  # sizeof(struct usb_device_id) on 64-bit
ROW_PID, ROW_INTF, ROW_INFO = 4, 16, 24  # idProduct, bInterfaceNumber, driver_info
MATCH = 0x0403  # USB_DEVICE_ID_MATCH_DEVICE | USB_DEVICE_ID_MATCH_INT_NUMBER
OLD = [(0x12A8, 4), (0x12AB, 4)]
NEW_INTERFACES = [0, 2]


class Refused(Exception):
    pass


def alias(pid, intf):
    return b"alias=usb:v05ACp%04Xd*dc*dsc*dp*ic*isc*ip*in%02X*\0" % (pid, intf)


def sections(blob):
    if blob[:6] != b"\x7fELF\x02\x01" or struct.unpack_from("<HH", blob, 16) != (1, 62):
        raise Refused("not an x86-64 relocatable ELF")
    shoff = struct.unpack_from("<Q", blob, 40)[0]
    size, count, strndx = struct.unpack_from("<HHH", blob, 58)
    keys = ("name", "type", "flags", "addr", "off", "size", "link", "info", "align", "entsize")
    out = [dict(zip(keys, struct.unpack_from("<IIQQQQIIQQ", blob, shoff + i * size))) for i in range(count)]
    for s in out:
        s["name"] = cstr(blob, out[strndx]["off"] + s["name"])
    return out


def cstr(blob, off):
    return blob[off:blob.index(b"\0", off)].decode()


def symbols(blob, secs):
    tab = next(s for s in secs if s["type"] == 2)
    names = secs[tab["link"]]["off"]
    out = []
    for off in range(tab["off"], tab["off"] + tab["size"], 24):
        name, info, _, shndx, value, size = struct.unpack_from("<IBBHQQ", blob, off)
        out.append({"name": cstr(blob, names + name), "type": info & 15, "sec": shndx, "value": value, "size": size})
    return out


def only(items, what):
    items = list(items)
    if len(items) != 1:
        raise Refused(f"expected one {what}, found {len(items)}")
    return items[0]


def replace_once(blob, old, new):
    if len(old) != len(new) or blob.count(old) != 1:
        raise Refused(f"expected one {old!r}, found {blob.count(old)}")
    at = blob.index(old)
    blob[at:at + len(old)] = new


def patch(data, pid):
    if data.endswith(b"~Module signature appended~\n"):
        raise Refused("module is signed: an edited copy would be rejected")
    if b"alias=usb:v05ACp%04X" % pid in data:
        return None
    blob = bytearray(data)
    secs = sections(data)
    syms = symbols(data, secs)
    table = only((s for s in syms if s["name"] == "cdc_devs"), "cdc_devs symbol")
    info = only((s for s in syms if s["name"] == "apple_private_interface_info"), "apple_private_interface_info symbol")
    rela = only((s for s in secs if s["type"] == 4 and s["info"] == table["sec"]), "relocation section for the table")
    target = {}  # section offset -> (symbol, addend)
    for off in range(rela["off"], rela["off"] + rela["size"], 24):
        where, kind, add = struct.unpack_from("<QQq", data, off)
        target[where] = (syms[kind >> 32], add)

    rows = {}
    start = secs[table["sec"]]["off"] + table["value"]
    for i in range(table["size"] // ROW):
        flags, vendor, product = struct.unpack_from("<HHH", data, start + i * ROW)
        intf = data[start + i * ROW + ROW_INTF]
        sym, add = target.get(table["value"] + i * ROW + ROW_INFO, (None, 0))
        points = sym is not None and sym["sec"] == info["sec"] and sym["value"] + add == info["value"]
        if (flags, vendor) == (MATCH, APPLE) and points:
            rows[(product, intf)] = start + i * ROW
    if sorted(rows) != sorted(OLD):
        raise Refused(f"private-interface rows differ from what this script knows: {sorted(rows)}")
    for old, intf in zip(OLD, NEW_INTERFACES):
        struct.pack_into("<H", blob, rows[old] + ROW_PID, pid)
        blob[rows[old] + ROW_INTF] = intf
        replace_once(blob, alias(*old), alias(pid, intf))
    return bytes(blob)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--pid", type=lambda s: int(s, 16), default=0x1905, help="Mac product id, hex")
    a = ap.parse_args()
    with open(a.src, "rb") as f:
        data = f.read()
    try:
        out = patch(data, a.pid)
    except Refused as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1
    if out is None:
        print("already supports this Mac: nothing to patch")
        return 3
    with open(a.dst, "wb") as f:
        f.write(out)
    print(f"patched: {sum(x != y for x, y in zip(data, out))} bytes changed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

</details>

## Load it

A broken driver can take the whole box down. Stop every copy first and unmount external disks. Nothing here is written to the NAS's system disk, so a reboot undoes all of it.

```sh
# on the NAS, as root
mkdir -p /run/mac-link
python3 patch_cdc_ncm.py /lib/modules/$(uname -r)/kernel/drivers/net/usb/cdc_ncm.ko /run/mac-link/cdc_ncm.ko
rmmod cdc_ncm 2>/dev/null               # the unpatched one, if you loaded it for the check
modprobe cdc_ether                      # brings the shared USB network code
insmod /run/mac-link/cdc_ncm.ko
ip -br link                             # two new ports; the first one is the Mac's
ip addr add fe80::77:1/64 dev usb0 nodad
ip link set usb0 up
ip6tables -I INPUT -i usb0 -j ACCEPT    # my NAS dropped everything from unknown ports
```

On the Mac nothing has to be configured. Find the active port and use the link-local address:

```sh
for i in en4 en5 en6; do    # the USB-C ports on my MacBook
  ifconfig $i | grep -q 'status: active' && P=$i; done
ping6 -c 3 fe80::77:1%$P
ssh user@fe80::77:1%$P
```

To undo it, run `rmmod cdc_ncm cdc_ether` and delete the firewall rule with `-D` in place of `-I`, or just reboot.

Two traps:

- **The firewall.** The link comes up and nothing answers. On my NAS the firewall only let in the home subnet.
- **Jumbo frames.** The driver accepts an MTU of 16000 and then silently drops anything over 8192 bytes. The largest MTU that works is 8178, and it must be the same on both ends: `ip link set usb0 mtu 8178` on the NAS, `sudo ifconfig $P mtu 8178` on the Mac. My numbers are with 8178.

## Test it before it touches your data

The NAS was busy copying terabytes of archive, so loading an edited kernel module there had to wait a day. I used the day to test it in a virtual machine: the NAS's own kernel and modules, plus a fake Mac, a small program that answers with a real Mac's USB descriptors.

```mermaid
flowchart LR
  N[("💾 NAS kernel<br/>and modules")]:::store --> V{{"QEMU virtual machine"}}
  R[/"🔎 descriptors of<br/>a real Mac"/] --> F["fake Mac"]:::key
  F -->|USB over a socket| V
  V --> T(["28 checks pass"]):::out
  T --> L["🧑 my go, then the real NAS"]:::human
```

The unpatched driver failed there exactly as on the real box, which is what made the test worth trusting. The patched one survived pings of several sizes, unplugging under traffic, three replugs, and loading and unloading with the Mac plugged in. On the real NAS it then worked on the first load, with no kernel errors in the log.

## What still breaks

- **Connections from my Mac kept breaking, and it was macOS, not the cable.** Logins froze and long copies died with "No route to host", over USB-C and over Wi-Fi at the same moments. The cause is macOS's Local Network privacy check. The same login loop, run at the same time from two apps, failed 17 times out of 66 inside Orca, the app my coding agents run in, and 0 times out of 215 in Apple's Terminal. Apple's own rule explains the difference: tools started from Terminal are exempt, tools started from any other app are not. The system log shows macOS re-reading its app rules on every network change, and two VPN clients were changing the DNS settings about every 1.4 seconds. I think that is why it failed so often, but I have not tested that part.
- **The cable itself looks clean.** I sent 8,100 pings, one of each size from 0 to 8,099 bytes, and every one came back on the first try. All five iperf3 runs, which the NAS starts, finished.
- **Real copies are slower than iperf3.** Over ssh I saw 46 to 91 MB/s, but another job was using the cable at the time, so treat it as a floor. The external hard disk on the NAS reads at 238 MB/s by itself, so for big files the disk, not the cable, would be the limit.
- **It does not survive a reboot**, on purpose for now.

### If your Mac says "No route to host" to things on your own network

1. Run the same command from Apple's Terminal. If it works there every time, the network is fine and the privacy check is what stops you.
2. Check that your terminal or editor is switched on in System Settings → Privacy & Security → Local Network.
3. If it is on and connections still break, Apple documents an exception list for whole networks in [TN3179](https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy). It lets every app on the Mac reach those addresses, so list only your own, and it needs a restart. I have not applied it yet:

```sh
sudo defaults write com.apple.network.local-network AllowedWiFiLocalNetworkAddresses -array "192.168.1.0/24"
sudo defaults write com.apple.network.local-network AllowedEthernetLocalNetworkAddresses -array "fe80::/64"
```

## Is it worth it?

For speed alone, no. A 2.5G adapter should give about 2.35 Gbit/s (I have not tested one), needs no patch and survives firmware updates. The cable makes sense when you already have it, when the router only has gigabit ports, or when the kernel is 7.1 or newer and it simply works.

What I would keep from this for any closed box: read what the driver actually refuses before looking for a new one, change the smallest thing that fixes it, and rehearse on the vendor's own kernel in a virtual machine.

Credit: the fix is by Alex Cheema, in mainline Linux as [a5148bc2fa27](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/commit/?id=a5148bc2fa27092862ac4b9e7b5c8340d60cff34). The investigation, the patcher and the virtual machine test were done by Claude Code, on my hardware.

## Glossary

- **CDC NCM**: the USB standard for network cards that pack many network packets into one USB transfer.
- **Kernel module (`.ko`)**: a driver file the Linux kernel loads while running.
- **MTU**: the largest packet a network port will send.
- **Descriptors**: the self-description every USB device gives when it is plugged in.

Related: [[tools-and-infrastructure]], [[agent-harness-and-always-on-gnome]].
