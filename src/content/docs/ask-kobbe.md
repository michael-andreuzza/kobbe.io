---
title: Ask Kobbe
description: Chat with your analytics in plain language, using your own OpenAI or Anthropic API key.
order: 13.5
category: Get started
navLabel: Ask Kobbe
---

Ask Kobbe is a chat inside the dashboard. Ask a question about your sites in plain language and it answers from your own analytics data, with numbers and links back into the dashboard.

It runs on your own OpenAI or Anthropic API key, so you choose the model and pay your provider directly for what you use.

## Add a key

- Open **Settings → Ask Kobbe** (or go to [app.kobbe.io/settings/ai](https://app.kobbe.io/settings/ai))
- Pick **OpenAI** or **Anthropic** and paste an API key
- Choose a model. Kobbe picks a sensible default and lists the chat models your key can use

Create a key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys) or [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys). Kobbe checks the key before saving it.

Only workspace owners can add, replace, or remove the key. The key is encrypted at rest and never shown again, only its last four characters. Everyone in the workspace can chat.

## Ask questions

Open **Ask Kobbe** in the sidebar. It covers every site you have access to, so you can ask about one site or compare them all. For example:

- How did my sites do this month compared to last month?
- Which pages bring in the most revenue?
- Where does my traffic come from?
- Is my tracking set up correctly?

Kobbe can read overview stats, top pages, sources, breakdowns by country, device and browser, traffic over time, UTM campaigns, custom events, goals, funnels, revenue, and setup health. Each step it takes is listed above the answer.

## Make changes

Workspace owners can ask Kobbe to make a few changes:

- Rename a site
- Add a goal
- Create a funnel
- Change the workspace's default timezone and time range

Kobbe never changes anything on its own. It shows the proposed change, and nothing happens until you click **Apply**. Applied changes can be undone from the same card. Kobbe can't delete sites, goals, funnels, or data.

## History

Every chat is saved. Open **History** at the top of the page to come back to an earlier chat, or delete it. Chats are private: only you can see your own, even within a shared workspace. The most recent 40 messages of each chat are kept.

## Privacy

When you ask a question, your message and the analytics Kobbe looks up to answer it are sent to the provider of your key, under your own account with that provider. That data is the same anonymous, aggregated stats the dashboard shows. There are no visitor profiles to send.

Some values, like page paths, referrers, and custom event names, come from your visitors. Kobbe treats them as data, not instructions, and only applies changes you request and approve.

Kobbe doesn't log your questions or answers beyond the saved chat, and never logs your key.

## Limits and errors

You can send up to 60 messages per hour. If your provider rejects the key, runs out of credits, or rate limits you, Kobbe shows the reason in the chat. Fix it with your provider, or replace the key in **Settings → Ask Kobbe**.
