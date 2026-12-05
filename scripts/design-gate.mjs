// The /landing-gen design gate from superduper-site-kit: arbitrary values, off-scale spacing,
// dark: colours, old token names, trackers and font CDNs. Runs before every build.
import { scan } from 'superduper-site-kit/design-gate';
const hits = scan('src');
if (hits.length) { console.error(`design gate: ${hits.length} finding(s)\n${hits.join('\n')}`); process.exit(1); }
console.log('design gate: src/ clean');
