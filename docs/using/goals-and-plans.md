---
title: Goals and plan mode
description: Give Æven an objective it keeps working towards on its own, or ask for a plan to approve before anything is done.
---

# Goals and plan mode

Two ways to shape longer work. A **goal** keeps Æven going on its own until an objective is met. **Plan mode** makes it stop and show you a plan before it changes anything.

## Goals

An ordinary request gets one answer. A goal is an objective Æven keeps working towards over several rounds without being asked again — "get every test passing", "fill in the missing prices in all twelve sheets". After each round it checks the objective, and starts another round until it judges the goal met or cannot get further.

### Set a goal

Choose **+ → Goal**, or type `/goal`, then write the objective after it (**describe the objective for a long-running task**) and send. You can attach pictures to show what you mean. Æven starts on it straight away.

Each round is a full answer, so a goal uses as much of your plan as the answers it takes. [Plans and credits](/docs/account/plans-and-credits)

### The goal bar

While a goal is set, a bar above the message box shows the objective:

| Button | What it does |
| --- | --- |
| **Pause goal** | Stops the round in progress and starts no more |
| **Resume goal** | Continues a paused goal |
| **Edit goal** | Changes the objective in place: **Enter** or **Save goal** keeps it, **Esc** or **Cancel edit** does not |
| **Clear goal** | Removes the goal; the conversation stays as it is |

Choosing **Stop generating** during a round pauses the goal too.

The bar disappears when the goal is met or cleared. If Æven stops because it cannot make progress, or needs something from you, the goal stays: point at the bar to see why, then edit the objective, clear it, or type `/goal resume` to try again.

### The same, typed

With a goal set, the hint in the box reads **goal active — edit / pause / resume / clear**.

| Type | Result |
| --- | --- |
| `/goal` | Shows the current goal and how far it has got |
| `/goal` and an objective | Sets a new goal. An unfinished goal has to be cleared first |
| `/goal edit` and an objective | Changes the objective |
| `/goal pause`, `/goal resume`, `/goal clear` | As the buttons |

After Æven restarts, or in a copy of the conversation made with **Fork session** or a branch, the goal is kept but does not carry on by itself: type `/goal resume`.

## Plan mode {#plan-mode}

In plan mode, Æven looks into the task first — reads the files, checks how things work, asks you what only you can decide — and comes back with a written plan. Nothing is carried out until you approve it.

### Turn it on

Choose **+ → Plan**, or type `/plan`, and describe the task after it (**describe your task to generate plan**). A **Plan** chip appears in the message box while plan mode is on; pointing at it shows **Plan mode on — click to turn off (/plan off)**. To leave without a plan, click the chip or type `/plan off`. If that does not work, **Failed to exit plan mode** appears beside the chip; point at it for the reason and try again.

### Review the plan {#review-the-plan}

When the plan is ready, a **Plan review** card takes the place of the message box, with the plan in full:

| Button | What happens |
| --- | --- |
| **Approve** | Plan mode ends and Æven carries out the plan |
| **Refuse** | Plan mode stays on; Æven revises the plan and presents it again |
| **Chat about it** | The card closes and plan mode stays on. Type what you want changed; Æven waits for your message |

The plan stays in the conversation under its own title, so you can scroll back to it while the work goes on.

Plan mode does not change your [permission mode](/docs/using/approvals#permission-modes): once the plan is approved, actions that need your approval still ask.

## Related

- [Commands and mentions](/docs/using/commands)
- [Follow what Æven does](/docs/using/follow-the-work)
- [Answer Æven's questions](/docs/using/questions)
