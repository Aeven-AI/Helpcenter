---
title: Follow what Æven does
description: Read the steps behind an answer — commands, file changes, searches, web sources, to-do lists — and know what the messages around them mean.
---

# Follow what Æven does

Æven shows its work. Under each of your messages, the steps it took sit above its answer, so you can check what it read, ran and changed before you rely on the result.

## The working line

While Æven works, a line above its steps reads **Ævening...**, then **Ævening for** and the time so far. When it is done, the line says how it ended:

| It reads | Meaning |
| --- | --- |
| **Took 2m 14s** (or **Worked**) | Finished normally |
| **Stopped** | You stopped it, or it stopped before finishing |
| **Failed** | Something went wrong; the reason is below. See [When an answer stops](#when-an-answer-stops) |
| **Interrupted by a restart. Send a message to continue** | Æven was closed or restarted mid-task. Send any message, such as "carry on" |

Once an answer is finished, its steps fold away under that line and only the answer shows. Click the line to open the steps again, and again to close them. To keep every step open, with times and usage, switch **Conversation display** to **Extended**. [Appearance and language](/docs/account/appearance-and-language#conversation-display)

## The steps

Each step is one row. A row shows what was done in a few words; click it to see more. Copy buttons inside let you take a command, a passage or an output with you.

| Row | What it shows when opened |
| --- | --- |
| **Thought for 12s** | Æven's reasoning before it acted, where the model shares it |
| A command | The command and its output, with **Running**, **Done** or **Failed**. A long output is shortened; **… more lines** shows the rest. **No output** means the command printed nothing; **(send input)** marks Æven typing into a program that was already running |
| **Edit** or **Write** | The file it changed, with the lines added and removed. Click the file name to open the file |
| **Read** | The part of a file it read: **Showing 40 of 300 lines** |
| **Search** in your files | What it looked for and where it found it: **12 matches · 3 files**, or **24 paths** when it looked for file names. A long list shows part of it, such as **Showing 50 of 312 paths**; **No results** means nothing matched |
| **Search** or **Fetch** on the web | The pages it searched or opened; **All 8 sources** lists every one. **No results found** means the search came back empty; **Content truncated** means only the start of a long page was read |
| **Context injection** and a skill's name | The instructions of a skill you started with `/`, as Æven received them. [Start a skill](/docs/using/commands#start-a-skill) |
| **Skill** | A skill it followed, with its **Instructions**. [Skills](/docs/using/skills) |
| **Ask question** | Questions it asked you and your answers: **2/3 answered**, or **Not answered** for one you skipped. [Answer Æven's questions](/docs/using/questions) |
| **Update to-do list** | Its progress through a list of steps: **3/5 completed** |
| A plan | The plan it presented in plan mode. [Goals and plan mode](/docs/using/goals-and-plans#plan-mode) |

A row that failed has a grey mark and shows the error on its line. A failed step is not always a failed task: Æven often reads the error and tries another way.

## The to-do list

For work with several parts, Æven writes itself a to-do list and ticks it off as it goes. **To-dos** appears above the message box with a count, such as **2 completed · 1 in progress · 3 pending**. Click it to see the list.

## Messages between the steps

| Message | What it means |
| --- | --- |
| **Connection dropped — trying again in 5s**, **Aeven is busy — trying again in 5s**, **Something went wrong — trying again in 5s** | A request to the model failed for a moment and Æven is about to send it again on its own. Click the line to see why and which try it is, such as **Attempt 2 of 5** |
| **Connection hiccup — tried again automatically**, **Aeven was busy — tried again automatically**, **Hit a snag — tried again automatically** | The same, once the request went through. Nothing was lost |
| **Stopped trying again** | Æven gave up sending the request again, for example because you stopped the answer |
| **Compacting context…**, **Context compacted** | Æven condensed the older part of a long conversation. [Context and Compact](/docs/using/context) |

## When an answer stops {#when-an-answer-stops}

If an answer cannot be finished, a card says why and what to do:

| Card | What to do |
| --- | --- |
| **You've reached your plan's limit** | **See plans** to upgrade or add credit. The conversation is saved. [Plans and credits](/docs/account/plans-and-credits) |
| **This conversation has gotten too long** | **Try again**, or start a new conversation. [Context and Compact](/docs/using/context#too-long) |
| **Please sign in again** | Sign in, then **Try again** |
| **Aeven is busy right now** | Wait a moment, then **Try again** |
| **Aeven couldn't be reached** | Check your internet connection, then **Try again** |
| **This model isn't available on this device** | Sign in to that model on this device, or pick another for the conversation. [Choose a model](/docs/using/models) |
| **Something went wrong** | **Try again** |

**Not now** closes the card. An answer that ends with **Output token limit reached** was cut off because it was too long for one reply; everything so far is kept, and sending "continue" lets Æven pick up where it stopped.

## Find your way in a long conversation

- The thin marks at the side of the conversation stand for your messages. Point at them to spread them out, and click one to jump to that message; earlier ones load if needed. They are hidden when the conversation is too narrow to fit them beside it.
- **Back to bottom** (the arrow above the message box) returns to the newest message. After a jump far back it reads **Back to live**.

## Files and pictures in the conversation

Click a file name in a step or an answer to open it in its usual app. If that does not work, a window titled **Couldn’t open file** (or **Couldn’t open folder**) says why. When the file is not on this computer, it reads, for example, **“report.pdf” isn’t in Documents on this computer. It may have been made on another of your devices.**, and **Open folder** opens the folder it should be in. For a folder, it reads **… isn’t on this computer.**

If a conversation cannot be opened at all, it says **Failed to load history:** with the reason. Reopen it in a moment; if it keeps happening, see [Fix a problem](/docs/help/troubleshooting).

Click a picture to see it full size. [Images and video](/docs/using/images-and-video#what-you-can-do-with-the-result) says what the view offers.

## Related

- [Send while Æven is working](/docs/using/queue-and-steer)
- [Copy, edit, branch and rate](/docs/using/message-actions)
- [Where your work lands](/docs/using/where-your-work-lands)
