---
title: The conversation's Options menu
description: Rename a conversation, fork it, invite people, export, delete or archive it, choose its desktop, or move it to another workspace.
---

# The conversation's Options menu

Each conversation has an **Options** menu: the ⋮ button at the top left of the conversation, next to the button that opens and closes the sidebar. It holds what you can do with the conversation as a whole, in three groups.

| Choice | What it does |
| --- | --- |
| **Rename** | Opens **Rename session** to change its name |
| **Options** | Opens a window with **Fork session** and, for a chat you manage, **New members see earlier messages**. [See below](#options) |
| **Members** | Invites people into this chat. [Share one chat](/docs/using/shared-chats#share-one-chat) |
| **Export session** | Downloads the whole conversation as a file |
| **Delete session** | Moves it to the Trash for 14 days. In the Trash it reads **Delete forever**. [Delete and restore conversations](/docs/using/trash) |
| **Archive session** | Takes it out of the list without deleting anything |
| **Choose desktop** | Picks the computer the conversation runs on. [Your desktop from Æven Web](/docs/using/desktop-from-web) |
| **Move to workspace** | Moves it into another workspace |
| **View Trajectory** / **View Chat** | Switches between the conversation and a timed list of every step Æven took |

A new conversation you have not written in yet shows only the choices that apply to it.

## Move to workspace

A conversation belongs to the workspace it was started in, and Æven works in that workspace's folder. To carry on in a different folder, move the conversation there:

![The conversation's Options menu with Move to workspace open, listing the other workspaces](/img/app/conversation-options-move.png)

*Options is at the top left of the conversation.*

1. Open **Options** and point at **Move to workspace**.
2. Choose the workspace from the list.

The list shows every workspace except the one the conversation is in, in the same order as the sidebar. **Runs**, where your bots' runs are kept, is never in it.

What happens:

- The whole conversation moves, every message and step, and opens in its new place. It disappears from the old workspace.
- From the next message on, Æven works in the new workspace's folder.
- **Files do not move.** What Æven made or changed in the old folder stays there, and earlier messages still point to it. If the conversation needs those files, copy them over or tell Æven where they are.
- The moved conversation gets a new address, so a link you saved to the old one no longer opens it.

**Move to workspace** is greyed out while Æven is answering; wait for it to finish or stop it. It does not appear when there is nowhere to move to (you have only one workspace besides **Runs**), for a bot's run, or for a chat in a [shared project](/docs/using/shared-chats).

## Options {#options}

**Options** in the menu opens a small window:

- **Fork session** copies the conversation. See below.
- **New members see earlier messages**, on by default, decides what people you invite later can read. Switch it off and someone who joins reads only what is written from then on: earlier messages, their files and shared responses stay hidden from them. The chat's name, its plan and its working folder stay visible to everyone. You can set it before you invite anyone, and it is shown only to whoever manages the chat.

## Fork session {#fork-session}

Forking copies the conversation up to its last finished answer into a new conversation, in the same workspace, and opens the copy. The original stays as it was, so you can try a different direction in the copy without losing anything.

To copy only up to an earlier answer, use **Branch into a new conversation** under that answer. [Copy, edit, branch and rate](/docs/using/message-actions#branch-into-a-new-conversation)

## Export session

**Export session** downloads the conversation as a ZIP file whose name starts with `session-`. Inside is the complete history up to that moment, every message and step, in a data format meant for keeping a record or sending to support rather than for reading. The files the conversation worked on are not included; they stay in the folder.

If the export cannot finish, a message says why.

## Archive session

Archiving takes the conversation out of the sidebar list without deleting anything: its history stays, and so does its place in its workspace. The conversation stays open on screen until you leave it. Archived conversations are listed under **Archived conversations** when **View options → Show archived** is on.

An archived conversation opens read-only, with **This session is archived. Unarchive it to continue.** in place of the message box. Choose **Unarchive** there, and it returns to its workspace as before.

To remove a conversation instead, use **Delete session**. [Archive or delete?](/docs/using/trash#archive-or-delete)

## Related

- [Delete and restore conversations](/docs/using/trash)
- [Chat together with other people](/docs/using/shared-chats)
- [The sidebar](/docs/using/sidebar)
- [Choose a folder](/docs/using/choose-a-folder)
- [Where your work lands](/docs/using/where-your-work-lands)
