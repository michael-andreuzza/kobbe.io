---
title: Dashboard overview
description: Understand the main Kobbe dashboard, KPIs, charts, and breakdown cards.
order: 12
category: Get started
navLabel: Dashboard
---

The site dashboard is the main place to understand traffic for one website. It combines headline KPIs, a trend chart, and breakdown cards for pages, sources, locations, devices, Search Console, and events.

Use the sidebar to open dedicated pages when you need more detail:

| Page         | Doc                                              |
| ------------ | ------------------------------------------------ |
| **Events**   | [Events activity log](/docs/events-activity-log) |
| **Revenue**  | [Revenue](/docs/revenue)                         |
| **Realtime** | [Realtime visitors](/docs/realtime-visitors)     |

Filtered bot traffic is summarized on the dashboard itself: the **Bots** tab on the Sources card shows how much automated traffic was kept out of your stats and why. See [Bot filtering](/docs/bot-filtering).

## Time range and filters

Use the range control at the top of the dashboard to switch between presets, today-style calendar windows, or custom dates. The selected range applies to KPIs, charts, cards, events, funnels, performance, exports, and shared dashboard links.

If your workspace has a default time range or timezone configured, Kobbe uses that preference when building dashboard links.

## Saved views

A saved view stores a set of filters, like Google visitors on mobile, so you can get back to it in one click.

1. Filter the dashboard by clicking rows in any card. Active filters appear as chips under the top bar.
2. Choose **Save view** next to the chips, or open **Views** in the top bar and choose **Save current filters**.
3. Give the view a name and save.

Pick a view from the **Views** menu to apply its filters. The date range stays whatever you have selected, so the same view works for this week or last quarter. When the current filters match a saved view, the menu shows its name.

Views belong to the site and are shared with everyone in the workspace. A site can have up to 30 views. Delete one with the **×** next to its name.

## Comparisons

Use **Add comparison** to compare the active overview range against a previous period, week, month, quarter, year, or a custom comparison range. The comparison updates the KPI deltas and adds a dashed line to the main traffic chart so you can see the current trend against the comparison window.

Choosing **No comparison** hides the KPI deltas and comparison chart line. All-time ranges do not show comparisons because there is no clear previous window.

## KPI strip

The headline metrics (visitors, visits, views, bounce rate, and session time) are described in [Dashboard KPIs](/docs/dashboard-stats-kpis).

## Traffic chart

The main chart shows the selected KPI over time. Hover a point to inspect that bucket. Click a point to pin it while you move around the chart, then click the same point again to unpin.

## Conversion peak

Open the **Conversion peak** tab above the main chart to see which hours of the day your custom events happen most. Pick a weekday to look at that day only, or **All** for the whole week. Hover the curve for the exact count.

It uses custom events only, so it stays empty until you send some.

## Busiest times

Open the **Busiest times** tab to see when people visit your site. It is a heatmap with weekdays down the side and hours across the top: the stronger the blue, the more visitors you usually get in that hour. Hover a square for the average. Your busiest and quietest hours are written below the grid.

Use it to choose when to publish, send a newsletter, or do maintenance.

- **Averages**: each square is the average for that hour across the selected range. A single unusual spike does not decide your busiest hour.
- **Time zone**: hours follow your workspace time zone.
- **Short ranges**: for ranges under a week, Kobbe shows the last 4 weeks instead. New sites need about a week of visits first.
- **Filters**: busiest times always covers all visitors, so filters do not change it.

## Chart notes

Pin a day on the traffic chart to keep its tooltip open while you move around the chart. From the pinned tooltip you can add labeled notes for that day, such as a product launch, pricing change, or campaign start.

Each note has a color and short label. Notes appear as markers on day-bucket charts in the selected range. You can edit or delete notes from the pinned tooltip.

To add a note automatically every time you ship, connect [GitHub deploy notes](/docs/deploy-notes).

Chart notes are disabled on demo workspaces and read-only shared dashboards.

## Breakdown cards

Each card has a dedicated reference page under **Dashboard stats** in the sidebar:

| Card               | Doc                                                                     |
| ------------------ | ----------------------------------------------------------------------- |
| **Pages**          | [Pages on the dashboard](/docs/dashboard-stats-pages)                   |
| **Sources**        | [Sources on the dashboard](/docs/dashboard-stats-sources)               |
| **Locations**      | [Locations on the dashboard](/docs/dashboard-stats-locations)           |
| **Devices**        | [Devices on the dashboard](/docs/dashboard-stats-devices)               |
| **Search Console** | [Search Console on the dashboard](/docs/dashboard-stats-search-console) |
| **Events**         | [Events on the dashboard](/docs/dashboard-stats-events)                 |

Cards show a small preview. Use the expand control when available to open the full list.

## Page drill-down

Click a page row to inspect a single path. See [Pages on the dashboard](/docs/dashboard-stats-pages).

## Related docs

- [Events activity log](/docs/events-activity-log)
- [Realtime visitors](/docs/realtime-visitors)
- [Custom events](/docs/custom-events)
- [Funnels](/docs/funnels)
- [Shared dashboards](/docs/shared-dashboards)
