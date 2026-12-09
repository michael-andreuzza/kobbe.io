---
title: GitHub deploy notes
description: Add a note to your traffic chart every time you push to your main branch, so you can see what changed when traffic moves.
order: 12.1
category: Dashboard stats
navLabel: GitHub deploy notes
---

Connect a GitHub repository and Kobbe adds a [chart note](/docs/dashboard-overview#chart-notes) on every day you push to your main branch. When traffic, signups, or sales suddenly change, you can see right away whether a release happened that day.

## What gets recorded

- One note per day, labeled with your latest commit message, like `Pushed: New pricing page`.
- Several pushes on the same day update that note instead of adding more, like `3 pushes, latest: Fix checkout button`.
- Only pushes to the repository's default branch (usually `main`) count. Other branches, tags, and deleted branches are ignored.

Kobbe only reads the repository name and the first line of the latest commit message. It never reads your code.

## Connect GitHub

1. In Kobbe, open **Site settings → Integrations → GitHub** and click **Connect GitHub**.
2. Copy the **Payload URL** and **Secret** shown there.
3. In your GitHub repository, open **Settings → Webhooks → Add webhook**.
4. Paste the payload URL, set **Content type** to `application/json`, and paste the secret.
5. Keep **Just the push event** selected and click **Add webhook**.

GitHub sends a test delivery right away. Back in Kobbe, the GitHub tab shows the repository name and the time of the last delivery once it arrives.

## Edit or remove notes

Deploy notes work like any other chart note: pin a day on the traffic chart to edit or delete them.

To stop adding notes, click **Disconnect** in the GitHub tab and remove the webhook from your repository. Existing notes stay on your chart. Connecting again creates a new payload URL and secret.

## Troubleshooting

- **No delivery shown in Kobbe**: in GitHub, open the webhook's **Recent Deliveries** tab. A `401` response means the secret doesn't match: copy it again from Kobbe.
- **Delivery shown but no note**: the push went to a branch other than the default branch, or it contained no commits.
