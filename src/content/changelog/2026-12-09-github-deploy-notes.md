---
title: GitHub deploy notes
date: 2026-12-09
description: Connect a GitHub repository and Kobbe adds a note to your traffic chart on every day you push to your main branch.
---

When traffic or sales change, the first question is usually "did we ship something?" Now the chart answers it.

**A note for every release.**

Connect a repository and each push to your main branch adds a note to your traffic chart with the commit message, like `Pushed: New pricing page`. Several pushes on the same day are grouped into one note.

**Only what's needed.**

Kobbe reads the repository name and the first line of the latest commit message, nothing else. Every delivery is signed by GitHub, so only your repository can add notes.

Set it up in **Site settings → Integrations → GitHub**. [Details](/docs/deploy-notes)
