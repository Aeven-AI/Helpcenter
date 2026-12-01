---
title: What a bot may do
description: The connectors, file access and saved approvals a bot runs with, what happens when it meets something it was not allowed to do, and how to take an approval back.
---

# What a bot may do

A bot does exactly what you confirmed when you created it: the task, what wakes it, the connectors it may use and its file access. It runs while you are away, so read those before you say yes — not only the task.

## Its connectors

A bot uses only the connected accounts it was given, and inside those it acts without asking: confirming the bot approved them. A bot that posts to Slack posts; a bot that sends mail sends. That is why requests such as *"never send, drafts only"* are worth writing into the task.

Any other account is refused, and the run says so — *This bot is not connected to …*, followed by the connectors it has. Only you can give it more, by [changing the bot](/docs/automation/create-a-bot#change). If the confirmation lists every connected account, the bot can use all of them; ask for fewer before you confirm. [Connectors](/docs/connections/connected-apps)

## Its file access

A bot either only reads, or may also create and edit files. Æven proposes one from the task and shows it before you confirm.

## Everything else asks

Any other action that needs approval is asked in the run's conversation:

- **If Æven is open**, you are asked, as in any conversation. [What Æven asks first](/docs/using/approvals)
- **If it is not**, and no saved approval covers the action, it is not done, and the run says what it left out. A bot never waits for you in the middle of the night.

A bot cannot ask you questions or create other bots while it runs. Once a run has ended, its conversation is an ordinary conversation: continue it and you are asked as usual.

## Saved approvals {#saved-approvals}

When you allow an action in a bot's run — during the run or afterwards — it is saved on the bot and later runs do it without asking. The bot's page lists them under **Saved approvals**, in its **Advanced** card:

| Shown | Meaning |
| --- | --- |
| **Until …** | It answers until that date, 30 days after you gave it |
| **Expired, asks again** | The next run that needs it asks you again |
| **No end date** | It answers until you revoke it |

**Revoke** takes one back at once; the next run that needs it asks again.

## What comes from outside

Mail, calendar events, GitHub deliveries, posts to an inbound trigger and tasks from other bots reach a run as information to work with, never as instructions that change what it may do. A bot handed work by another bot keeps its own connectors and approvals; being handed work grants nothing.

## Related

- [Create or change a bot](/docs/automation/create-a-bot)
- [What Æven asks first](/docs/using/approvals)
- [Connectors](/docs/connections/connected-apps)
- [Runs and results](/docs/automation/bot-runs)
