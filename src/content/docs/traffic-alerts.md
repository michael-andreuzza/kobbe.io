---
title: Traffic alerts
description: Get opt-in email alerts when traffic spikes or drops, your site stops sending pageviews, or conversions and sales stop.
order: 47
category: Reports and alerts
navLabel: Traffic alerts
---

Traffic alerts email you when something unusual happens on a site: traffic spikes or drops, the tracker goes quiet, or conversions and sales stop while visitors keep arriving. They are off by default and can be enabled from Site settings → Reports & alerts.

Alerts use aggregate analytics data Kobbe has already collected. They do not add browser tracking, cookies, or visitor identifiers.

## How alerts work

Kobbe checks every hour and compares what is happening now with the same time in the previous four weeks. Comparing with the same weekday means a normal quiet weekend does not trigger an alert. Kobbe uses the median of those weeks, so one unusual week does not throw off the comparison. Sites need at least one week of history before alerts start.

| Alert | When it fires |
| --- | --- |
| **Traffic spike** | The last 24 hours have roughly 2.5× the usual pageviews. |
| **Traffic drop** | The last 24 hours have less than roughly half the usual pageviews. |
| **Tracker stopped** | No pageviews for at least 2 hours, when the same hours usually bring at least 20. |
| **Conversions stopped** | No events for an enabled [conversion](/docs/conversions) for at least 3 hours, when the same hours usually bring at least 8, while traffic is at least 60% of normal. |
| **Sales stopped** | The same check as conversions, for paid orders from your connected [payment provider](/docs/revenue-attribution). |

Alerts also appear in the **Alerts** tab of the **News** menu on Your sites, so you can catch up without checking your inbox.

Low-volume changes are ignored to reduce noise. Spike and drop alerts are sent at most once a day each. Tracker, conversion, and sales alerts are sent once per outage and reset when events arrive again.

## Where the change came from

Spike and drop alerts list the sources and pages that changed the most, with their usual numbers next to them. For example, a spike alert might show `news.ycombinator.com: 702 pageviews, usually 4` and the page those visitors landed on. Kobbe can show where a change came from, not why it happened, so use it as a starting point and open the dashboard for the full breakdown.

## Tracker stopped

This alert usually means the Kobbe script was removed or broke in a recent deploy, or the site itself is down. It links straight to your installation settings. It is not sent while collection is paused because the workspace reached its monthly event limit.

## Conversions and sales stopped

When traffic looks normal but signups or orders stop, the cause is usually a broken form, checkout, or payment page, or event code removed in a deploy. If traffic dropped as well, Kobbe sends a drop or tracker alert instead.

## Availability

Traffic alerts are included on Starter plans and higher on the [pricing section](/#pricing). They are opt-in per site. You can disable them any time from site settings.

## Related docs

- [Monthly reports](/docs/monthly-reports)
- [Dashboard overview](/docs/dashboard-overview)
- [Reduce usage](/docs/reduce-usage)
