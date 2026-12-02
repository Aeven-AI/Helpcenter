---
title: Bots
description: A task that runs itself — on a schedule, when mail or a meeting comes up, on GitHub activity, or when another bot hands it work. The Bots page, a bot's own page, and how to run, stop, pause, change or delete a bot.
---

# Bots

A bot is a task that runs again on its own: a morning brief, an inbox triage, a meeting prep, a weekly wrap-up, a check on a page you care about. You describe it once, in words; it wakes on a schedule or on something that happens, leaves a conversation with the result, and tells you when it last ran and when it runs next.

Bots belong to your account: one you create on one device appears on your others, and a scheduled time runs it once, not once per device.

## The Bots page

Open **Bots** in the sidebar. Two tabs sit at the top: **Bots** lists your bots, your [boards](/docs/automation/boards) and **Ideas**; **Runs** lists every run of every bot. The composer at the bottom reads **Describe a new bot**: that is where you [create one](/docs/automation/create-a-bot).

With no bots yet, the page reads **Start your first bot**, *Pick an idea below, or describe a routine in the composer.*, and shows the ideas straight away.

Each bot has a card:

| On the card | What it shows |
| --- | --- |
| Name and wake-up lines | One line for each thing that wakes the bot, such as *Weekdays at 7:30 AM* or *15 minutes before each calendar event with an outside guest*. [What wakes a bot](/docs/automation/what-wakes-a-bot) |
| **Next run** | The date and time of the next scheduled run; **Paused** while it is paused; **When woken** for a bot with nothing scheduled; **Schedule finished** once its schedule has no time left |
| **Last result** | How the last run ended, and when; **No runs yet** before the first. [Runs and results](/docs/automation/bot-runs) |
| **Runs on** | **Æven Cloud**, **Your computer**, or the name of one of your computers. [Where a bot runs](/docs/automation/where-bots-run) |
| Actions | **Run now**, **Pause** or **Resume**, and **More** |
| Status | **Active**, **Paused**, **Paused by its 08:00 run** when the bot stopped itself, or **Stopping** while a run you stopped winds down |

If Æven is not connected when you open the page, it reads **Reconnect to manage bots. Saved schedules have not been removed.** Your bots are unchanged; the page comes back when the connection does.

## A bot's own page

Select a card to open the bot. At the top are its name, its wake-up lines and the same actions as on the card. Below them: **Next run**, **Last result**, **Runs on**, the whole task as each run reads it, and the bot's **Runs**.

The **Advanced** card at the bottom holds the rest:

| In Advanced | What it is for |
| --- | --- |
| **While it is running** | What a new wake-up does while a run is still going. [What wakes a bot](/docs/automation/what-wakes-a-bot#while-it-is-running) |
| **Saved approvals** | Actions you allowed for this bot, until when, and **Revoke**. Shown once there is one. [What a bot may do](/docs/automation/bot-permissions) |
| **GitHub** | The payload URL and secret for a bot woken by GitHub. [Start a bot from another service](/docs/automation/start-from-outside#github) |
| **Inbound trigger** | A private address and key other services can use to start the bot. [Start a bot from another service](/docs/automation/start-from-outside) |
| **Runs on** | Why the bot runs where it does, and **Choose where it runs**. [Where a bot runs](/docs/automation/where-bots-run) |

The composer on this page reads **Change this bot…**: type a change there. [Change a bot](/docs/automation/create-a-bot#change) The back arrow or **Overview** returns to the Bots page. A link to a bot that was deleted opens **This bot no longer exists**, with **Back to bots**.

## Run, stop, pause, change or delete

- **Run now** starts a run at once, without waiting for what wakes the bot. It works on a paused bot too, which stays paused afterwards.
- **Stop** takes the place of **Run now** while a run is waiting or working. The status reads **Stopping** until the run has ended, and the run is marked **Stopped**. Stopping a run that handed work to other bots also stops the rest of that chain. [Boards](/docs/automation/boards)
- **Pause** stops future wake-ups and keeps everything else. **Resume** starts them again, including after a bot paused itself.
- **More → Edit** opens the bot's page with the cursor in **Change this bot…**. [Change a bot](/docs/automation/create-a-bot#change)
- **More → Delete** asks first, in **Delete this bot**. The bot stops for good. A run in progress finishes, its history is kept, and files it already wrote stay where they are. Deleting from the bot's own page takes you back to the Bots page.

## Boards {#boards}

Bots can hand each other work on a board, with one budget for all of them. [Boards](/docs/automation/boards)

## More about bots

| Page | What it covers |
| --- | --- |
| [Create or change a bot](/docs/automation/create-a-bot) | Describing a bot, the ideas, what you confirm, typing a change |
| [What wakes a bot](/docs/automation/what-wakes-a-bot) | Schedules, mail, calendar events, GitHub, other bots, and wake-ups while a run is going |
| [Runs and results](/docs/automation/bot-runs) | Run states, runs with nothing new, retrying, removing and clearing runs |
| [What a bot may do](/docs/automation/bot-permissions) | Connectors, file access and saved approvals |
| [Where a bot runs](/docs/automation/where-bots-run) | Æven Cloud or your computer, and what happens while Æven is closed. [Running in the background](/docs/account/desktop-app#running-in-the-background) keeps it going after you close the window |
| [Start a bot from another service](/docs/automation/start-from-outside) | Inbound trigger and GitHub webhooks |
| [Boards](/docs/automation/boards) | Bots that hand each other work and share a budget |

## Related

- [Bots worth setting up](/docs/tips/useful-bots)
- [Build a team of bots](/docs/automation/bot-board)
- [Connectors](/docs/connections/connected-apps)
- [What Æven asks first](/docs/using/approvals)
- [Your data](/docs/account/your-data)
