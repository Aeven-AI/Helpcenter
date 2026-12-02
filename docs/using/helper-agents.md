---
title: Helper agents
description: When Æven hands part of a task to helper agents — see them at work, open their conversations, talk to them, follow a workflow and stop one.
---

# Helper agents

A big task often splits into parts that can run side by side: research three competitors, check twenty files, draft while another part tests. Æven hands those parts to **helper agents**. Each helper works in a conversation of its own and reports back to the conversation that started it.

## See them at work

When a conversation has helpers, the top of the conversation shows how many: **2 agents active** while some are working, **3 agents** once they have all finished. Click it to open the **Agents** list.

Working helpers come first, with a stop button and how long they have been active. Finished ones follow under **Finished**, a section you can fold. Each helper's status reads **Running**, **Done** or **Stopped**.

Click a helper to see its details:

| Detail | What it says |
| --- | --- |
| **Status** | **Running** or **Done** |
| **Active for** | How long it has worked, in total |
| **Usage** | How much it used, in tokens |
| **Type** | **One-time task** (it does one job and ends) or **Takes follow-ups** (you can keep talking to it) |

Below the details, **Open conversation** opens the helper's own conversation. If the helper started helpers of its own, they are listed there too, each marked **Running** or **Done**; click one to open it.

## Inside a helper's conversation

A helper's conversation reads like any other: what it was asked, what it did, what it found. At the top:

- A button with the name of the conversation that started it takes you back there.
- The **Agents** list shows that conversation's helpers, with the one you are reading marked **Viewing**.

## Talk to a helper

A helper marked **Takes follow-ups** has the usual message box: send it a message to correct it or to give it more to do.

A **One-time task** has no message box. In its place: **One-shot subagent record**. *One-shot tasks do not accept follow-ups; review the full execution record here.* Ask in the main conversation instead.

If the conversation that started a helper is offline, the helper cannot take messages for the moment: **This subagent is read-only for now**, with *The parent session is offline; reopen it to continue sending messages.* Reopen the main conversation to continue.

## Stop a helper

Press the stop button on a working helper in the **Agents** list. Its row reads **Stopping…** and then **Stopped**. If the stop does not go through, the button says so; press it again to retry.

## Workflows

For larger jobs, Æven can run a **workflow**: several helpers organised in phases. A workflow appears in the conversation as a panel with its name, how many members (helpers) it has, and its status: **Running**, **Completed**, **Failed**, **Cancelled** or **Interrupted**.

Open the panel to see each phase, with its members and a count such as **Running 2 · Failed 1**, or **Completed 4** once all are done. Members that belong to no phase are grouped under **Unphased**, and a workflow that has not started any member yet reads **No members started**. While a member is running, click it to open its conversation.

The panel stays open while the workflow runs or when something went wrong, and folds itself once every member has finished cleanly. Click its header to open or fold it yourself.

## In the jobs list

Helpers and workflows that run in the background also appear in the conversation's [jobs list](/docs/using/background-jobs) as **Subagent** or **Workflow**, where you can follow and stop them like any other job.

## Their models

A helper uses the model it was set up with, or that of the conversation that started it. **Settings → Plugin settings** can let Æven choose among models you pick for each helper, and let helpers start helpers of their own. [Helper agents and their models](/docs/account/plugins#helper-agents-and-their-models)

## Related

- [Work that keeps running](/docs/using/background-jobs)
- [What Æven asks first](/docs/using/approvals)
- [Choose a model](/docs/using/models)
