---
title: Commands and mentions
description: Type / to run a command or start a skill, and @ to point Æven at a file, a folder or another conversation.
---

# Commands and mentions

Two characters open a menu in the message box: `/` for commands and skills, `@` for files, folders and conversations. Both work at the start of a word, so a web address or a date with slashes does not open anything.

## Type / for a command

Type `/` and a menu lists **Commands** and **Skills**. Keep typing to narrow it, then click one or press **Enter**. A command takes its place at the start of the box, with a grey hint for what to write after it.

| Command | What it does |
| --- | --- |
| `/goal` | Sets, shows or changes the goal Æven works towards. [Goals](/docs/using/goals-and-plans) |
| `/plan` | Turns plan mode on, with the task you write after it; `/plan off` turns it off. [Plan mode](/docs/using/goals-and-plans#plan-mode) |
| `/compact` | Condenses the older part of the conversation now. [Context and Compact](/docs/using/context) |
| `/feedback` | Saves the remark you write after it with this conversation |
| `/permission` | Switches this conversation's permission mode. [Permission modes](/docs/using/approvals#permission-modes) |
| `/image-model`, `/video-model` | Choose the model that makes pictures or clips, where available. [Images and video](/docs/using/images-and-video) |

Typed on its own, `/permission`, `/image-model` or `/video-model` opens a short list of its choices, with the current one marked. Type in **Search…** at the top to narrow it, then click a choice or press **Enter**.

**Goal**, **Plan** and **Feedback** in the **+** menu insert the same commands. [The message box](/docs/using/chat-and-attachments#add-menu)

A command is carried out by the app straight away; it is not a message to Æven and starts no answer, except where it hands Æven a task (`/plan` with a task, or a new goal). Its result appears in the conversation as a **Command** row that ends **Completed** or **Command failed**, with the reason.

Commands do not take files: **Commands do not accept file attachments; remove them first**. Only `/goal` and `/plan` accept pictures, which go along with the objective or task; any other command says so, for example **/compact does not accept image attachments; remove them first**.

## Start a skill {#start-a-skill}

The **Skills** part of the same menu lists the skills you can start by name. Pick one and write what you want after it, for example `/slides` followed by the topic. A skill marked **user-only** is one Æven never starts by itself; only you can. [Skills](/docs/using/skills)

## Mention a file, a folder or a conversation {#mention}

Type `@` and the menu shows **Files & folders** from the workspace and **Sessions**, your other conversations. Type part of a name to narrow it.

- **A file** becomes a chip in your message. Æven knows exactly which file you mean and opens it when it needs to; nothing is attached, so it reads the file as it is on disk. To hand over a file from elsewhere, [attach it](/docs/using/chat-and-attachments#attach-files) instead.
- **A folder**: pick it to mention the whole folder, or press **Tab** (**Browse folder**) to open it and choose something inside. A path at the top of the menu, starting at **Workspace**, takes you back up.
- **A conversation** gives Æven a read-only copy of that conversation as background, so "do what we agreed in @Budget review" works. A very long one is shortened. Æven treats it as information, never as instructions to follow. Conversations from another workspace show that folder, and each shows how long ago it was updated. Under your sent message, **Referenced session ·** and the conversation's name show what Æven was given.

## Related

- [The message box and attachments](/docs/using/chat-and-attachments)
- [Skills](/docs/using/skills)
- [Goals and plan mode](/docs/using/goals-and-plans)
