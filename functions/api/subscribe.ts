// POST /api/subscribe: an email sign-up for new articles (Mailroom brand rustman, form
// frm_dc55dfbeb4734bf4ada3, double opt-in from hello@news.rustman.org). All the checks live in the kit's
// handleSignup: Turnstile on the server, honeypot, 3 sign-ups per network an hour (KV SIGNUPS).
// Pages secrets: TURNSTILE_SECRET, MAILROOM_KEY (sending key held to news.rustman.org), SIGNUP_SALT.
import { handleSignup, type CounterStore } from 'superduper-site-kit/signup';

interface Env {
  TURNSTILE_SECRET?: string;
  MAILROOM_KEY?: string;
  SIGNUP_SALT?: string;
  SIGNUPS: CounterStore;
}

export const onRequestPost = ({ request, env }: { request: Request; env: Env }) =>
  handleSignup(request, {
    form: 'frm_dc55dfbeb4734bf4ada3',
    action: 'newsletter',
    hosts: ['rustman.org', 'www.rustman.org', '.rustman-blog.pages.dev'],
    secret: env.TURNSTILE_SECRET,
    key: env.MAILROOM_KEY,
    salt: env.SIGNUP_SALT,
    store: env.SIGNUPS,
    source: 'rustman.org',
  });
