---
title: Content Security Policy
description: Allow the Kobbe tracker on sites with a Content Security Policy, so the script can load and send visits.
order: 27.6
category: Tracking
navLabel: Content Security Policy
---

A Content Security Policy (CSP) is a security header that tells the browser which domains a page may load scripts from and send data to. If your site has one and Kobbe isn't on the list, the browser silently blocks the tracker and your dashboard stays empty.

## Check if CSP is blocking Kobbe

Open your site, then open the browser console (right-click → **Inspect** → **Console**). Look for errors like these:

- `Refused to load the script 'https://app.kobbe.io/tracker.js'`: the script is blocked by `script-src`.
- `Refused to connect to 'https://app.kobbe.io/api/e'`: sending visits is blocked by `connect-src`.

No errors there usually means CSP isn't the problem. See [Billing and usage limits](/docs/billing-and-usage-limits) for other reasons data may not show up.

## Allow Kobbe

Add `https://app.kobbe.io` to two directives in your policy:

| Directive | Why Kobbe needs it |
| --- | --- |
| `script-src` | Loads `tracker.js` or `tracker.full.js`. |
| `connect-src` | Sends pageviews and events, and loads your tracking settings. |

Keep everything already in your policy and only add the Kobbe domain. For example:

```text
Content-Security-Policy: script-src 'self' https://app.kobbe.io; connect-src 'self' https://app.kobbe.io
```

The tracker doesn't load images, fonts, frames, or inline scripts, so no other directives need changes.

### First-party collect

If you use [First-party collect](/docs/first-party-collect), the script and visits go through your collect hostname instead. Add that hostname rather than `app.kobbe.io`:

```text
Content-Security-Policy: script-src 'self' https://yoursite-collect.kobbe.io; connect-src 'self' https://yoursite-collect.kobbe.io
```

With your own subdomain, such as `data.yoursite.com`, use that instead.

### Custom endpoint

If you set [`data-endpoint`](/docs/script-options) to your own proxy, add the proxy's domain to `connect-src`. Proxies on your own domain are already covered by `'self'`.

## Where to change it

Your CSP is set wherever your site sends its headers:

- **Next.js**: the `headers()` function in `next.config.js`, or your middleware.
- **Vercel**: `headers` in `vercel.json`.
- **Netlify** or **Cloudflare Pages**: the `_headers` file.
- **Nginx**: an `add_header Content-Security-Policy` line.
- **A `<meta http-equiv="Content-Security-Policy">` tag** in your HTML.

After deploying, reload your site and check that the console errors are gone. Visits show up in [Realtime](/docs/realtime-visitors) within a few seconds.
