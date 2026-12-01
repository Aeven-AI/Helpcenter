---
title: Build a team of bots
description: "A walkthrough: one bot researches, one writes, one reviews."
---

# Build a team of bots

A **board** lets bots hand work to each other and share one budget. This example makes a weekly market note.

## 1. Describe the three bots

Open **Bots** and send each of these from the composer, confirming each one:

> Create a bot called Researcher. Every Monday at 7:00, find what changed last week for the companies I follow, with sources.

> Create a bot called Writer. When it is handed research, turn it into a one-page note in plain language.

> Create a bot called Reviewer. When it is handed a draft, check every claim against its sources and list what to fix.

## 2. Put them on a board

Under **Boards** — it appears once you have at least two bots — choose **New board**. It puts a request in the composer; add this and send it:

> Researcher hands its findings to Writer. Writer hands the draft to Reviewer and waits for the result. At most one run at once, and a daily token limit.

Æven shows the board before saving it: who hands work to whom, and the budget.

## 3. Run it

Choose **Run now** on Researcher. The board card shows the chain as each step goes from **Waiting** to **Running** to **Done**, with the tokens used. Each run is an ordinary conversation you can open and read.

## 4. Adjust

Open a bot and type only the change, for example *"keep the note under 300 words"*. If a step ends as **Didn't finish** or **Refused**, open that run: it names the reason. Stopping one run stops the rest of its chain.

## Related

- [Boards](/docs/automation/boards)
- [Bots worth setting up](/docs/tips/useful-bots)
