---
title: Boards
description: Bots that hand each other work and share one budget — setting up a board, how handing work on and waiting work, budgets, the latest chain, and deleting a board.
---

# Boards

A board groups bots that hand each other work and share one budget — a researcher that hands findings to a writer, a writer that hands a draft to a reviewer. For a worked example, see [Build a team of bots](/docs/automation/bot-board).

## Set one up

**Boards** appears on the **Bots** page, below your bots, once you have at least two.

1. Choose **New board**. It puts a request in the composer without sending it.
2. Add what you have in mind — which bots, who hands work to whom — and send it.
3. Æven asks what is missing: which bots belong on the board, which bot hands work to which, whether the sender waits for the result, and what the budget is. It shows the board and its connections before saving them.

## Handing work on

- A bot can hand a task only to a bot you connected it to. The receiving bot's card shows it, for example *When Researcher hands it a task*.
- When the sender waits, the result comes back to it as a new run, and the card adds *; Researcher gets the result*.
- A bot can take work from up to eight bots. It can start once all of them have handed it a task — *Once Researcher and Analyst have all handed it a task* — or as soon as the first one does — *When the first of Researcher or Analyst hands it a task*.
- A sender that has since been deleted is named *a deleted bot* in these lines, and on the board card.
- When it waits for all of them, a sender that fails or finishes without handing anything over is named in the run instead of holding it up. If a sender is still missing an hour after the first one arrived, the bot runs without it.
- A paused bot refuses new tasks. Deleting a bot, or taking it off a board, releases the tasks still waiting for it.

Each bot keeps its own connectors, file access and approvals. Being handed work grants nothing. [What a bot may do](/docs/automation/bot-permissions)

## Budget

A board can cap how many of its bots' runs go at once and how many tokens they use over the last 24 hours. A run that would go over is marked **Skipped**, naming the limit that stopped it, and the task it carried is **Refused**.

## The board card

| On the card | What it shows |
| --- | --- |
| Name and bots | The board's name, with its bots under it |
| **Latest chain** | How many handoffs the latest chain has, or **No handoffs yet** |
| **Budget** | **No limit**, or for example *at most 2 runs at once, 200,000 tokens per day* |
| Handoffs | Each handoff of the latest chain in order, such as *Researcher → Writer*, with its state, when, and the tokens it used |

A chain starts with a run that nothing handed work to, and includes every handoff, reply and run that followed from it. Each handoff shows one of these states:

| State | Meaning |
| --- | --- |
| **Waiting** | Handed over, not yet picked up |
| **Running** | The receiving bot is working on it |
| **Done** | Finished, with a result |
| **Didn't finish** | The receiving bot stopped on an error or could not do it |
| **Released** | The receiving bot was deleted or taken off the board before picking it up |
| **Refused** | Not taken: the receiving bot was paused, a budget limit was reached, or the chain was stopped. The reason follows the state |

Stopping one run stops the rest of its chain: tasks still waiting are refused, and runs of that chain still going are stopped.

## Delete a board

Choose **Delete board** on the board's card. It asks first: *The board is deleted. Its bots and their handoffs stay.* The bots keep running on their own.

## Related

- [Build a team of bots](/docs/automation/bot-board)
- [Bots](/docs/automation/automations)
- [What wakes a bot](/docs/automation/what-wakes-a-bot)
- [Bots worth setting up](/docs/tips/useful-bots)
