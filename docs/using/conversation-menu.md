---
title: Move, fork, export or archive a conversation
description: The conversation's Options menu — move it to another workspace, copy it, download its history, or archive it.
---

# Move, fork, export or archive a conversation

Each conversation has an **Options** menu: the ⋮ button at the top left of the conversation, next to the button that opens and closes the sidebar. It holds what you can do with the conversation as a whole.

| Choice | What it does |
| --- | --- |
| **Fork session** | Copies the conversation into a new one |
| **Export session** | Downloads the whole conversation as a file |
| **Archive session** / **Unarchive session** | Takes it out of the list, or puts it back |
| **Choose desktop** | Picks the computer the conversation runs on. [Your desktop from Æven Web](/docs/using/desktop-from-web) |
| **Move to workspace** | Moves it into another workspace |
| **View Trajectory** / **View Chat** | Switches between the conversation and a timed list of every step Æven took |

**Rename**, **Fork session** and **Archive session** are also in the conversation's own menu in the [sidebar](/docs/using/sidebar).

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

**Move to workspace** is greyed out while Æven is answering; wait for it to finish or stop it. It does not appear when there is nowhere to move to (you have only one workspace besides **Runs**), or for a bot's run.

## Fork session {#fork-session}

Forking copies the conversation up to its last finished answer into a new conversation, in the same workspace, and opens the copy. The original stays as it was, so you can try a different direction in the copy without losing anything.

To copy only up to an earlier answer, use **Branch into a new conversation** under that answer. [Copy, edit, branch and rate](/docs/using/message-actions#branch-into-a-new-conversation)

## Export session

**Export session** downloads the conversation as a ZIP file whose name starts with `session-`. Inside is the complete history up to that moment, every message and step, in a data format meant for keeping a record or sending to support rather than for reading. The files the conversation worked on are not included; they stay in the folder.

If the export cannot finish, a message says why.

## Archive session

Archiving takes the conversation out of the sidebar list without deleting anything: its history stays, and so does its place in its workspace. Archived conversations are listed under **Archived conversations** when **View options → Show archived** is on.

An archived conversation opens read-only, with **This session is archived. Unarchive it to continue.** in place of the message box. Choose **Unarchive** there, or **Unarchive session** in either menu, and it returns to its workspace as before.

Deleting a workspace archives its conversations. [The sidebar](/docs/using/sidebar#workspaces)

## Related

- [The sidebar](/docs/using/sidebar)
- [Choose a folder](/docs/using/choose-a-folder)
- [Where your work lands](/docs/using/where-your-work-lands)
