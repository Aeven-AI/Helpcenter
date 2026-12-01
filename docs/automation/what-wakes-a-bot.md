---
title: What wakes a bot
description: Schedules, new email, calendar events, GitHub activity, an inbound trigger or another bot — what each one does, how it reads on the bot's card, and what a wake-up does while a run is still going.
---

# What wakes a bot

A bot can have more than one way to wake up — a weekly schedule and new mail, say. Its card shows one line for each. You choose them in words when you [create or change the bot](/docs/automation/create-a-bot); Æven shows them before saving. A bot with nothing to wake it runs only when you choose **Run now**.

| Wakes | How it works | On the card, for example |
| --- | --- | --- |
| A schedule | At the times you chose; see [Schedules](#schedules) | *Weekdays at 7:30 AM* |
| New email | When mail arrives in an email account you connected, optionally only from a sender or about a subject. Æven looks every two minutes. The first check only notes what is already there | *When new email arrives from anna@example.com* |
| A calendar event | A set time, up to 24 hours, before or after each event starts, or as it starts. See [Calendar events](#calendar-events) | *30 minutes before each calendar event with an outside guest* |
| GitHub activity | When a repository sends an event — a new issue, a pull request, a published release. It can be narrowed to some events, some actions and one repository | *On GitHub activity in acme/app (release) when published* |
| An inbound trigger | When another service posts to the bot's private address with its key. [Start a bot from another service](/docs/automation/start-from-outside) | *When an outside service posts to its webhook* |
| Another bot | When a bot you connected it to hands it a task. [Boards](/docs/automation/boards) | *When Researcher hands it a task; Researcher gets the result* |

GitHub and the inbound trigger also need a step on the other service's side: [Start a bot from another service](/docs/automation/start-from-outside).

## Schedules {#schedules}

| Schedule you can choose | Runs | On the card |
| --- | --- | --- |
| Daily at a time | Every day at that time | *Daily at 8:00 AM* |
| Weekdays at a time | Monday to Friday | *Weekdays at 7:30 AM* |
| On named weekdays | Those days each week | *Every Monday, Thursday at 9:00 AM* |
| Once, on a date | A single run | *Once, …* |
| Every so many minutes | At that interval | *Every 30 minutes* |
| Every so many hours, at a given minute past | Counted from midnight, at that minute | *Every 2 hours, 15 minutes past the hour* |
| On chosen days of the month | Those dates | *On day 1, 15 of every month at 9:00 AM* |
| On the first, second, third or fourth named weekday of the month | That weekday each month | *On the first Monday of every month at 9:00 AM* |
| Every year on a date | Once a year | *Every year on March 3 at 8:00 AM* |
| A custom schedule | A cron expression you write | *On the custom schedule …* |

Every schedule keeps the timezone it was created in. Intervals cannot be shorter than five minutes, and a month without the chosen date is skipped. The last weekday of a month cannot be chosen.

Any schedule can carry an end date, after which the bot stops by itself; the card then adds *, until …*, and **Next run** reads **Schedule finished** once no time is left. A schedule can also start each run up to 30 minutes late — the card adds *, starting up to … later* — so several bots due at the same minute do not all start at once.

## Calendar events {#calendar-events}

A calendar wake-up works with Google Calendar (your main calendar), Outlook Calendar and Microsoft 365, and can be limited to one of them. It can also be limited to events:

- whose title contains a word;
- with a given person;
- with an outside guest, or without one — someone whose address is not from your own domain;
- that you accepted, or that you have not accepted.

All-day and cancelled events do not wake it. A meeting that moves wakes its bot at the new time, and never twice for the same meeting.

## While it is running {#while-it-is-running}

If a bot is woken while a run is still going, it does one of three things, shown under **While it is running** in the bot's **Advanced** card:

| Shown | What happens | Suits |
| --- | --- | --- |
| **A new wake-up is skipped.** | The default. The new wake-up is recorded as **Skipped** | Reports and briefs |
| **A new wake-up waits its turn.** | It starts when the current run ends. Up to five can wait; more than that are skipped | A bot that answers each message, so none is missed |
| **A new wake-up runs alongside it.** | It starts at once | Independent jobs |

To change it, type it into **Change this bot…** on the bot's page.

## Related

- [Bots](/docs/automation/automations)
- [Create or change a bot](/docs/automation/create-a-bot)
- [Start a bot from another service](/docs/automation/start-from-outside)
- [Runs and results](/docs/automation/bot-runs)
- [Connectors](/docs/connections/connected-apps)
