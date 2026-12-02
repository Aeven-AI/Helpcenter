---
title: Work that keeps running
description: The jobs list — long commands, helper agents and workflows that run while you carry on, what each one is doing, and how to stop one.
---

# Work that keeps running

A task is rarely one step. Æven runs commands, hands part of the work to a [helper agent](/docs/using/helper-agents), and chains steps into a workflow, and none of that has to hold the conversation still. The jobs list shows what is running right now and what has just finished.

## Where to find it

As soon as a conversation has a job, a button appears at the top of the conversation: **2 jobs active** with a spinner while work is running, **3 finished** once it has all ended. Click it to open the list; click it again, or press Esc, to close it.

## What appears there

| Kind | What it is |
| --- | --- |
| Bash | A command running on your computer |
| PowerShell | The same, on Windows |
| Subagent | A helper agent working on its own part of the task |
| Workflow | Several helpers working through phases together |

Running jobs come first, newest first, each showing how long it has been going. Finished jobs follow under **Finished**, newest first, with their outcome: **Done**, **Stopped** or **Failed**, and when they ended.

## What a job is doing

Click a job to unfold it:

| Detail | What it says |
| --- | --- |
| **Started** | The time it started |
| **Running for** or **Ran for** | How long it has run |
| **Ended** | When it ended, and how long ago |
| **Result** | **Done**, **Stopped** or **Failed** |
| **Progress** or **Details** | A line from the job about where it is, or why it ended |

Below them, **Output** shows what the job has printed so far, updating as it runs (**Waiting for output…** until the first line arrives, **No output** if a finished job printed nothing). **Earlier output hidden** at the top means only the latest part is shown; **Live output unavailable** means the output cannot be followed right now, with the reason. **Command** shows the command it runs. Each has **Copy** once open.

While a job runs you can keep asking, open another conversation, or leave it alone. The job reports back into the conversation that started it, which is where its result belongs.

## Stopping one

Press the stop button on a running job. Æven asks first, **Stop “…”?**: *The job ends right away and can’t be resumed. You can ask the agent to run it again.* A job run again starts from the beginning. Choose **Stop job** to confirm or **Cancel** to keep it running.

The job then reads **Stopping** and moves to **Finished** as **Stopped**. If it could not be stopped, the button says **Couldn’t stop — try again**.

## When it is done

**Finished** folds and unfolds with a click. **Clear** removes the finished jobs from the list for good; the conversations they belonged to are untouched.

## Related

- [Helper agents](/docs/using/helper-agents)
- [What Æven asks first](/docs/using/approvals)
- [Fix a problem](/docs/help/troubleshooting)
