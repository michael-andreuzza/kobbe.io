---
title: Add the tracker
description: Add the Kobbe tracker script to your website and verify that pageviews appear in real time.
order: 25
category: Get started
navLabel: Add the tracker
---

Add Kobbe to your site by copying the tracker script from your dashboard and pasting it into your website.

For framework and builder-specific steps, see [Installation guides](/docs/installation-guides).

## 1. Create a site

- Sign in to Kobbe
- Create a site and enter the domain you want to track
- You land on **Settings → Installation → Scripts** with your site token already filled into the install snippet

The token stays visible there, so you can come back for it any time. Rotate it from the same tab only if you want a new one; the old snippet stops working until you update it.

Already have a site set up the way you like? Pick it under **Copy settings from** when you create the new one, then tick what to bring over: tracking options, exclusions, goals, funnels, page groups, saved views, email reports and alerts, and revenue attribution. Only ticked settings are copied. Allowed hostnames, the sale ping URL, your data, and the token are never copied.

## 2. Add the tracker script

The Install section gives you a Minimal snippet (token only) or an Explicit snippet with `data-*` attributes. Use [Tracking options](/docs/tracking-options) when you prefer dashboard On / Off toggles instead of editing HTML.

```html
<script
  defer
  data-token="YOUR_SITE_TOKEN"
  src="https://app.kobbe.io/tracker.js"
></script>
```

The script automatically records a pageview when the page loads.

### Install with AI

If you build with Cursor, Claude Code, Lovable, or another AI tool, let it add the script for you:

1. In Kobbe, click **Copy prompt** under **Install with AI**. It is on the setup screen of a new site, and in **Site settings → Installation → Scripts**.
2. Paste the prompt into your AI tool, with your project open.
3. Check the files it changed, publish, and open your site once.

The prompt already has your script and site token in it. It asks the AI to put the script where every page loads it, replace an older Kobbe script if there is one, and leave everything else alone. The token is public, so it is safe to share with the AI and keep in your code.

Use the same snippet on each subdomain you want in this site (for example `www`, `app`, or `blog`). See [Track across subdomains](/docs/track-subdomains).

The default `tracker.js` is enough for pageviews and custom events. For optional features, use [Tracking options](/docs/tracking-options) in the dashboard or `data-*` attributes from [Script options](/docs/script-options). Switch to `tracker.full.js` when you need [scroll tracking](/docs/scroll-tracking), [cross-domain tracking](/docs/cross-domain-tracking), or [Web Vitals](/docs/performance-web-vitals).

## See also

- [Tracking options](/docs/tracking-options)
- [Script options](/docs/script-options)
- [Filter your visits](/docs/exclude-visits)

## 3. Verify tracking

- Open your site in a new tab
- Return to Kobbe and check the dashboard
- The visit should appear in real time

If you do not see traffic after a minute, click **Check my install**. It is on the setup screen while Kobbe waits for your first visit, and in **Site settings → Installation → Scripts**. Kobbe opens your homepage and tells you what it found:

- **Found the Kobbe script**: the snippet is in place. Open your site in a new tab, and check that a privacy extension in your own browser is not blocking it.
- **Different token**: the script belongs to another site. Copy this site's snippet again and replace the old one.
- **Without its token**: the script has no `data-token`. Copy the snippet again.
- **Not on the page**: the snippet is missing from your homepage. If you added it through Google Tag Manager or a plugin, Kobbe can't see it from outside: publish your changes, open your site once, and wait a minute.
- **Blocked our check**: your site's bot protection turned the check away. Tracking still works, so open your site yourself.
- **Couldn't reach** or **answered with an error**: check that the domain in **Site settings** is the one where the snippet lives.

If the check finds the script and visits still don't show up, make sure a strict [Content Security Policy](/docs/content-security-policy) is not blocking it.

## 4. Track important actions

Pageviews work automatically. To track clicks, signups, purchases, downloads, or other actions, add custom events with HTML attributes or the JavaScript API.

Continue with [Custom events](/docs/custom-events).
