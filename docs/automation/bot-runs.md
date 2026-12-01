---
title: Runs and results
description: Where a bot's runs appear, what each state means, how runs with nothing new fold away, and how to retry, remove or clear runs.
---

# Runs and results

Every time a bot wakes, it makes a run: an ordinary conversation, titled with the bot's name, that holds what it did and what it found.

## Where runs appear

- **The Runs tab** on the **Bots** page lists every bot's runs, newest first. Each row shows the bot, how the run ended, when, and the tokens it used.
- **A bot's own page** lists that bot's runs, by date.
- **The sidebar** can show them too, in the **Runs** group. [The sidebar](/docs/using/sidebar)

Select a run to open its conversation. Read it, follow what the bot did, and reply in it if you want something more — a run is not a dead log. Point at a run that did not finish to see the reason without opening it.

## What each state means

| State | Meaning |
| --- | --- |
| **Queued** | Waiting for its turn |
| **Running** | Working now |
| **Finished** | The run completed, with the result in its conversation |
| **Nothing new** | It looked and found nothing worth reporting |
| **Didn't finish** | It stopped on an error, or reported that the task could not be done; the run names why |
| **Skipped** | It did not run — the computer was off past its time, the bot was already running, a board's budget was used up, or the schedule no longer applied |
| **Stopped** | You stopped it |

**Finished** means the run completed, not that every outside action worked. A bot is told not to claim an action it could not confirm, but read the run when it matters.

A run can take up to 60 minutes. One that is cut off because Æven quit or restarted is marked **Didn't finish** and is not repeated by itself.

## Runs with nothing new

Runs with nothing new stay out of your way. **Last result** on the bot's card shows the last run that did something, and two or more in a row fold into one row such as *5 runs with nothing new*; select it to see them. A run that changed a file, or met an action it was not allowed to take, is never filed as nothing new.

Tell a bot what to do when there is nothing to report — *"skip the message if there is nothing new"* — and it uses this.

## A bot that pauses itself

A bot can stop itself when its task says to — *"check the parcel tracking every morning and stop once it is delivered"*. Its card then reads, for example, **Paused by its 08:00 run**, and **Resume** starts it again. A run that did not finish never pauses its bot.

## Retry a run {#retry}

A run that **Didn't finish**, was **Skipped** or was **Stopped** shows **Retry** in place of its status mark. **Retry** asks first: *This run may already have changed something outside Æven. Check its conversation before running the same task again.* Read the run before you confirm — running the same steps twice can double the effect.

- The retry runs the task as it was for that run, even if you changed the bot since.
- Each run can be retried once; the retry appears as a new run.
- While the bot has a run waiting or working, a retry is refused with *Wait for the active run to finish.*

## Remove or clear runs {#clear}

- **Remove this run** sits on each finished run in the **Runs** tab. It asks first, then takes the run off the list.
- **Clear runs**, at the bottom of the **Runs** tab, takes every finished run off the list at once. A run in progress is kept.

Neither deletes a conversation: each removed run's conversation is archived and leaves the sidebar, where **Show archived** still finds it. Neither can be undone. [The sidebar](/docs/using/sidebar)

The list keeps the last 200 finished runs on its own; older ones leave it the same way, their conversations archived. Archiving a run's conversation from the sidebar also takes the run off the list, and unarchiving it brings it back.

## Related

- [Bots](/docs/automation/automations)
- [What wakes a bot](/docs/automation/what-wakes-a-bot)
- [What a bot may do](/docs/automation/bot-permissions)
- [The sidebar](/docs/using/sidebar)
