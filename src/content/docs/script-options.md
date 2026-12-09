---
title: Script options
description: Configure Kobbe tracker options for endpoints, hash routes, Web Vitals, and debugging.
order: 26
category: Tracking
navLabel: Script
---

Use `data-*` attributes on the `<script>` tag to configure the tracker. You can also enable the same features from Site settings → Installation → [Tracking options](/docs/tracking-options) with On / Off toggles.

When a toggle is On and saved, Kobbe overrides the matching `data-*` attribute on your live site. When a toggle is Off, the tracker uses your script tag (or the default for that feature).

The default `tracker.js` is lightweight and covers pageviews, custom events, custom endpoints, hash routes, UTM campaign capture, and debug logging. Advanced features such as cross-domain tracking, performance collection, and scroll tracking use `tracker.full.js`.

## Required

### Site token

Your site token from Kobbe. It tells Kobbe which site should receive the pageview or event.

```html
data-token="YOUR_SITE_TOKEN"
```

## Example

```html
<script
  defer
  data-token="YOUR_SITE_TOKEN"
  src="https://app.kobbe.io/tracker.js"
></script>
```

## Optional

### Custom collect endpoint

Override the full collect API URL. By default, the tracker posts to `/api/e` on the same origin as `tracker.js`. `/api/collect` still works, but common ad blocker lists block it, so point proxies at `/api/e`.

For a managed first-party hostname from Kobbe (`yoursite-collect.kobbe.io` or your own CNAME), enable **First-party collect** in site settings instead of hand-writing `data-endpoint`. See [First-party collect](/docs/first-party-collect).

```html
data-endpoint="https://my-worker.example.com/api/e"
```

### Hash-based routes

Set to `true` to include `location.hash` in page paths. Use only when hashes represent real routes. See [Hash page paths](/docs/hash-page-paths).

```html
data-track-hash="true"
```

### UTM campaigns

Set to `true` to capture only allowlisted UTM fields (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`). Query strings are still stripped from stored paths. See [UTM campaigns](/docs/utm-campaigns).

```html
data-campaigns="true"
```

### Conversions

Set to `true` when conversions are enabled for the site. The tracker loads enabled presets from `/api/collect-config` and auto-tracks contact clicks, messaging links, outbound links, file downloads, and form submits. See [Conversions](/docs/conversions).

```html
data-conversions="true"
```

### Cross-domain hostnames

Allow cross-domain tracking for specific hostnames. Requires `tracker.full.js`. See [Cross-domain tracking](/docs/cross-domain-tracking).

```html
data-allowed-hostnames="app.example.com,shop.example.net"
```

### Web Vitals collection

Set to `true` to send Web Vitals samples (`LCP`, `INP`, `CLS`, `FCP`, `TTFB`). Requires `tracker.full.js`. See [Performance and Web Vitals](/docs/performance-web-vitals).

```html
data-performance="true"
```

### Error tracking

Set to `true` to record JavaScript errors visitors run into. Requires `tracker.full.js`. See [JavaScript error tracking](/docs/error-tracking).

```html
data-errors="true"
```

### Site search

Set to `true` to record the search term from search result URLs like `/search?q=pricing`. Use `data-site-search-param` when your search uses a parameter other than `q`, `s`, `search`, `query`, or `term`. See [Site search](/docs/site-search).

```html
data-site-search="true"
data-site-search-param="keyword"
```

### Debug logging

Set to `true` while troubleshooting to log failed collect responses in the browser console. Remove after debugging.

```html
data-analytics-debug="true"
```

```html
<script
  defer
  data-token="YOUR_SITE_TOKEN"
  data-endpoint="https://my-worker.example.com/api/e"
  data-allowed-hostnames="app.example.com,shop.example.net"
  src="https://app.kobbe.io/tracker.full.js"
></script>
```

When injecting the script from JavaScript, set `script.dataset.token` and optionally `script.dataset.endpoint` (for `data-endpoint`) or `script.dataset.trackHash = "true"` (for `data-track-hash`) before appending the element.

## Element attributes

The tracker also supports opt-in attributes on your page elements:

### Click events

Sends a custom event when the element is clicked. Optional `data-kobbe-event-*` attributes become string props.

```html
data-kobbe-event="Newsletter signup"
```

### 404 pages

Flags your not-found template so Kobbe records the missing path and the page that linked to it. Works with both `tracker.js` and `tracker.full.js`. See [404 tracking](/docs/404-tracking).

```html
data-kobbe-not-found
```

### Section visibility events

Sends a one-time section visibility event when the element enters the viewport.

Requires `tracker.full.js`.

```html
data-kobbe-scroll="viewed_pricing"
```

### Visibility threshold

Visibility threshold for `data-kobbe-scroll`. Default: `0.5`. Allowed range: `0.1` to `1`.

```html
data-kobbe-scroll-threshold="0.75"
```

### Visibility delay

Delay in milliseconds before a scroll event is sent. Default: `0`. Maximum: `10000`.

```html
data-kobbe-scroll-delay="500"
```

See [Scroll tracking](/docs/scroll-tracking) for privacy guidance and examples.

## Bot filtering and exclusions

Kobbe applies **automatic bot detection** on every collect request: declared crawlers, HTTP clients, headless browsers reporting the `navigator.webdriver` automation flag, traffic from cloud datacenter networks, and known referrer-spam domains. Suspicious requests return a success response but **do not** increment usage or store an event. See [Bot filtering](/docs/bot-filtering) for the full list of checks.

Filtered bot traffic never counts toward event quotas, and Kobbe stores no per-request bot data — only a daily count per filter reason. The **Bots** tab on the dashboard's Sources card shows how many hits were kept out of your stats, their share of all requests, and why they were filtered.

**Visit filters** are separate: per-site rules you set in the Kobbe app (path, hostname, country, IP, or “ignore my browser” via `localStorage`). Those are evaluated after the bot filter and after your site is resolved. See [Filter your visits](/docs/exclude-visits) and [Reduce usage](/docs/reduce-usage).

## Local development

There is no separate “localhost toggle”: if your dev site loads the snippet with a valid token, events are sent like production. Use a **dedicated test site** in Kobbe when you want to keep local traffic out of production stats.

## How it works

- The script sends a pageview when the page loads (and on `hashchange` when [`data-track-hash`](/docs/hash-page-paths) is enabled).
- The current path is sent **without query strings**. Hash fragments are omitted by default and included only with `data-track-hash="true"`.
- Campaign tracking is off by default; when `data-campaigns="true"` is enabled, only known UTM fields are extracted from the query string.
- Scroll tracking is off by default and requires `tracker.full.js`; marked elements send one custom event when they become visible (see [Scroll tracking](/docs/scroll-tracking)).
- Cross-domain tracking is off by default and requires `tracker.full.js`; when enabled, allowlisted links receive a short handoff parameter that is cleaned from the destination URL and kept in sessionStorage for the current tab (see [Cross-domain tracking](/docs/cross-domain-tracking)).
- Performance collection is off by default and requires `tracker.full.js`; when enabled, Web Vitals samples are stored separately from custom events and one accepted performance payload counts toward usage (see [Performance and Web Vitals](/docs/performance-web-vitals)).
- Error tracking is off by default and requires `tracker.full.js`; when enabled, up to 5 cleaned JavaScript errors per page load are sent in one request, and each counts toward usage (see [JavaScript error tracking](/docs/error-tracking)).
- Site search is off by default; when enabled, only the search term is read from the query string, cleaned, and stored with the pageview (see [Site search](/docs/site-search)).
- The page hostname is stored on each event and powers the **Hostnames** breakdown (and hostname exclusions when collect is proxied).
- The referrer is reduced to the origin, so search queries and private URL data are not collected.
- No cookies or persistent identifiers: optional `localStorage.kobbe_ignore === "true"` stops this browser from sending events (see [Filter your visits](/docs/exclude-visits)).
- Custom events use the same tracker script and the same site token (see [Custom events](/docs/custom-events) and `window.kobbe.track`).

## See also

- [Tracking options](/docs/tracking-options)
- [Custom events](/docs/custom-events)
- [Conversions](/docs/conversions)
- [First-party collect](/docs/first-party-collect)
- [Scroll tracking](/docs/scroll-tracking)
- [404 tracking](/docs/404-tracking)
- [Hash page paths](/docs/hash-page-paths)
- [UTM campaigns](/docs/utm-campaigns)
- [Subdomains](/docs/track-subdomains)
- [Cross-domain tracking](/docs/cross-domain-tracking)
- [Performance and Web Vitals](/docs/performance-web-vitals)
- [JavaScript error tracking](/docs/error-tracking)
- [Site search](/docs/site-search)
- [Filter your visits](/docs/exclude-visits)
