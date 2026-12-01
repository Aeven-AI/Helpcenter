---
title: Create or change a bot
description: Describe a routine in the Bots composer or start from an idea, check what Æven shows before you confirm, and change a bot later by typing only the change.
---

# Create or change a bot

You make a bot by describing it, not by filling in a form. Æven turns your words into a bot and shows it to you before anything is saved.

## Describe it

Open **Bots** in the sidebar and type in the composer at the bottom, **Describe a new bot**: *"every weekday at 7:30, brief me on today's calendar and the mail that needs me, and send it to me on Slack"*. Say what to do, when, and where the result should go.

Æven asks only for what it is missing — which account, what time, which timezone — then shows what it will save:

| What Æven shows | What it means |
| --- | --- |
| The task | Written out in full, as every run will read it |
| What wakes it | Schedules, new mail, calendar events, GitHub activity, an inbound trigger or another bot. [What wakes a bot](/docs/automation/what-wakes-a-bot) |
| Its connectors | The connected accounts it may use — and will use without asking. [What a bot may do](/docs/automation/bot-permissions) |
| Its file access | Whether it may only read, or also create and edit files |
| What it needs from your computer | Your files, your browser or your apps, if any. This decides [where it runs](/docs/automation/where-bots-run) |

Nothing is saved until you confirm, and you can change any of it in the conversation first. The bot then appears on the **Bots** page. Choose **Run now** once to see a real result before you rely on the schedule.

Each run starts a fresh conversation that knows only the bot's task, and a bot cannot ask you questions or create other bots while it runs. Put everything it needs into the request: which inbox, which channel, what to leave alone.

Every run uses the model that new conversations started with when you created the bot. Picking another model later does not change the bot's. [Choose a model](/docs/using/models)

## Start from an idea {#ideas}

Below your bots, **Ideas** holds ready-made requests. Selecting one puts its whole request in the composer without sending it, so you can read and change it first. Each idea shows the time it suggests, such as *Weekdays at 7:30 AM*, in your own timezone; ask for another time before you confirm. Most of them ask you a few questions first and say what the bot must never do, such as send mail or publish.

| Group | Idea | What it does | Reads |
| --- | --- | --- | --- |
| For your role | **Marketing bot** | A weekly content plan, trends and competitor moves, and posts drafted in your voice | |
| | **Sales bot** | Your pipeline each morning, follow-ups drafted, and new leads researched when they email you | Email, calendar |
| | **Support bot** | New customer questions sorted as they arrive, answers drafted, urgent issues flagged | Email |
| | **Recruiting bot** | New applications screened, a shortlist, and interview slots proposed | Email, calendar |
| | **Finance bot** | Invoices to send or chase, payments due, and where the money went | Email |
| | **Chief of staff bot** | Your day prepared, meetings briefed, and the weekly update drafted | Calendar, email |
| | **Engineering bot** | Reviews waiting on you, failing checks, and new issues triaged as they open | GitHub |
| | **Content creator bot** | Fresh ideas from today's news in your niche, with one post ready to go | |
| Start the day | **Morning brief** | Your calendar, email that needs you, the weather, and news you follow | Calendar, email |
| | **Inbox triage** | Sorts what needs you and drafts replies to anything urgent | Email |
| | **Meeting prep** | Who you are meeting today, what was said before, and what to ask | Calendar |
| | **Follow-up tracker** | Threads where you owe a reply, or someone owes you one | Email |
| Plan the week | **Week ahead** | Your meetings, deadlines, and free time to protect, before Monday starts | Calendar |
| | **Weekly review** | What you finished, what slipped, and priorities for next week | |
| Stay informed | **Daily briefing** | What is genuinely new on your topics, with sources | |
| | **Competitor watch** | Launches, pricing, funding and hires from the companies you track | |
| | **Research digest** | The week's most important papers and reports, explained plainly | |
| | **Mention alerts** | Where you, your company or your product comes up online | |
| Work and money | **Job scout** | New roles that match your background, with tailored CVs for the best | |
| | **Content ideas** | Post ideas from this week's news in your field, one drafted in your voice | |
| | **GitHub catch-up** | Reviews waiting on you, failing checks, and new issues | GitHub |
| | **Bills and renewals** | New charges, upcoming renewals and price increases from your receipts | Email |
| Everyday life | **Meal plan** | Five weeknight dinners that fit your diet, plus one grocery list | |
| | **Weekend plans** | Events, exhibitions and things worth doing near you | |
| | **Price watch** | Tracks what you want to buy and catches real price drops | |
| | **Language practice** | A ten-minute daily lesson with new words, grammar and a quiz | |

**Ideas for you**, at the top of the ideas, asks Æven to suggest three bots that fit you, from what it already knows about your work, interests, routines and connected accounts. Each comes with when it would run and why it fits. If Æven does not know enough about you yet, it asks up to three short questions first, then asks which one to set up.

### Connect the accounts an idea reads

An idea that reads your mail, calendar or GitHub shows **Connect email**, **Connect calendar** or **Connect GitHub** while that account is not connected; it opens that connector in Settings. While any such account is missing, a **Connect your accounts** card follows the ideas, and **Connect accounts** opens the list of connectors. [Connectors](/docs/connections/connected-apps)

## Change a bot {#change}

Open the bot, or choose **More → Edit** on its card. The composer on the bot's page reads **Change this bot…**. Type only the change:

> Move it to 7:00 and skip weekends.

> Only tell me when the price drops below €300.

> Also wake it when a release is published.

Your message names the bot for you. Æven shows the new version and saves it once you confirm. You can change the task, what wakes it, its connectors, its file access, what a wake-up does while a run is going, and what it needs from your computer. A run already going keeps the version it started with.

**Pause**, **Resume** and **Delete** have their own buttons, and so does where the bot runs: **Choose where it runs**. [Bots](/docs/automation/automations) · [Where a bot runs](/docs/automation/where-bots-run)

## Related

- [Bots](/docs/automation/automations)
- [Bots worth setting up](/docs/tips/useful-bots)
- [What wakes a bot](/docs/automation/what-wakes-a-bot)
- [What a bot may do](/docs/automation/bot-permissions)
- [Connectors](/docs/connections/connected-apps)
