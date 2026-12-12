---
title: The sidebar
description: Workspaces, sessions, search, and the View options that decide how the list is grouped and ordered.
---

# The sidebar

The left sidebar is where your work is kept: the folders you work in, and the conversations you have had in them. Everything else in Æven is opened from here.

## Start a conversation

**Chat** at the top starts a new conversation. When you have more than one workspace, it first asks **Start the chat in which workspace?** and lists them in sidebar order: choose one. With only **Chats**, the conversation starts at once. Each workspace's row also has a **New chat** button, shown when you point at the row, that starts one in that workspace straight away. If that workspace already has a new conversation you have not written in yet, Æven takes you back to it, with anything you had typed, rather than opening a second one.

Before you send the first message you can still change the workspace. [Choose a folder](/docs/using/choose-a-folder)

Under **Chat** sit three more rows, which scroll with the list: **Bots** opens your [bots](/docs/automation/automations), **Created** opens [everything Æven created](/docs/using/created), and **Inspiration** opens ready-made [ideas for pictures, videos, decks and resumes](/docs/using/images-and-video#inspiration).

## Workspaces

A **workspace** is a folder you chose, listed by its name. Under it sit its **sessions**: the conversations that happened in that folder. Each workspace shows five at first; **Show all** lists the rest and **Show fewer** folds them again. While a long list is open, **Show fewer** stays at the bottom of the sidebar. Click a workspace's row to fold or unfold it.

- **Chats** is the workspace that comes with Æven, for conversations that need no folder of yours. It cannot be renamed, deleted or moved. [Where your work lands](/docs/using/where-your-work-lands)
- **Runs** holds one conversation for each run of your [bots](/docs/automation/automations), while there are any.
- **Add workspace** (the folder button at the top) adds another folder and starts a conversation in it. [Choose a folder](/docs/using/choose-a-folder)
- A conversation that belongs to no workspace sits under **Ungrouped**.

Point at a workspace and choose **Options** (⋯) for its menu:

| Choice | What it does |
| --- | --- |
| **New private chat** | In a [shared project](/docs/using/shared-chats) only: starts a chat no other member sees |
| **Rename** | Opens **Rename workspace** to change the name shown in the list. Two workspaces cannot share a name: **A workspace named “…” already exists.** |
| **Transfer**, **Send a copy**, **Work together** | Give someone the project, a copy of it, or a place in it. [Send, transfer or share a project](/docs/using/share-a-project) |
| **Link workspace** | Points the workspace at a folder on this computer: one that moved, or the right folder for a workspace that came from another computer |
| **Delete workspace** | Moves it, with its conversations, to the [Trash](/docs/using/trash) for 14 days. The folder stays on disk |

The same menu shows the state of the workspace's files when they are syncing with your other computers, with **Install Git** and **Compare versions** when they are needed. [Workspace files on all your computers](/docs/using/workspace-sync)

## Sessions

Each session row shows the conversation's name and a mark for where it stands:

| Mark | Meaning |
| --- | --- |
| Spinning | Æven is working on it, or helpers or [background jobs](/docs/using/background-jobs) it started are still running |
| Speech bubble with a question mark | It is waiting for you: an approval, a plan to review, or a question |
| Empty ring | Nothing is running. The conversation you have open shows a ring with an arrow |
| Alarm clock | It has a scheduled task (**Has active scheduled task**) |

With no conversations at all, the list says **No sessions yet**. A conversation still being named shows **New Session** until its name arrives. Conversations that helper agents run have no row of their own; you reach them from the conversation that started them. [Helper agents](/docs/using/helper-agents)

Click a row to open it. In a browser, Cmd-click, Ctrl-click or middle-click opens it in a new tab or window instead.

To rename, fork, archive, delete or move a conversation, open it and use its **Options** menu (⋮) at the top left. [The conversation's Options menu](/docs/using/conversation-menu)

## View options

**View options** (the sliders button at the top) decides how the list is laid out.

![The View options menu: Group by, Order by and Show](/img/app/view-options.png)

*Ticks mark what the list uses now.*

### Group by

| Setting | The list shows |
| --- | --- |
| **By workspace** | One group per workspace. The default |
| **By status** | Three groups by where each conversation stands: **Needs input** (waiting for you), **Working** (Æven or its helpers are busy) and **Completed work** |

By workspace answers "where was I working?"; by status answers "what needs me?". A conversation moves between the status groups on its own as its state changes. Switch whenever the other question is the one you have: nothing moves or is renamed, only the grouping changes.

### Order by

With **By workspace**, **Order by** decides the order:

- **Last updated**, the default: **Runs** and **Chats** stay at the top, and below them the most recently active workspaces and conversations come first.
- **Manual**: you arrange the list yourself by dragging sessions within their workspace, and workspaces among themselves. The arrangement stays as you left it. **Runs** stays at the top, and **Chats** cannot be dragged.

### Show

- **Show runs** shows the **Runs** group. It is on by default.
- **Show deleted** adds **Deleted conversations**, the Trash, near the end of the list. [Delete and restore conversations](/docs/using/trash)
- **Show archived** adds **Archived conversations** at the end of the list. Archiving is how you clear the list without deleting anything. Archiving a bot run's conversation also takes the run off the bot's list of runs, and unarchiving it brings it back. [Runs and results](/docs/automation/bot-runs#clear)

## Search

The magnifying glass at the top opens the search, with **Search sessions...** in its field. With nothing typed, it lists your **Recent sessions**.

Type to search: conversation and workspace names match at once, and matches inside conversations follow a moment later (**Searching session history…**), with the words that matched. **No matching sessions** means nothing matched. Choosing a match inside a conversation opens it at that message. Press Esc to close the search.

Searching inside conversations needs **Session search** switched on in **Settings → Plugin settings**. [Plugin settings](/docs/account/plugins) When it is off, the search says **Content search is off in Settings. Showing name matches.**; when it could not finish, **Content search could not be completed. Showing name matches.** A very broad search shows the first results: **Showing the first 20 results. Narrow your search.**

## Back and Forward

In the desktop app, the arrows beside the search button, **Back** and **Forward**, step through the conversations and pages you opened, as in a browser.

## Hide and resize it

The button at the top left of the conversation, **Close sidebar** or **Open sidebar**, folds the sidebar away and brings it back. Drag its edge to make it wider or narrower. In a narrow window it opens over the conversation and folds itself again once you open something.

## Related

- [Choose a folder](/docs/using/choose-a-folder)
- [The conversation's Options menu](/docs/using/conversation-menu)
- [Delete and restore conversations](/docs/using/trash)
- [Send, transfer or share a project](/docs/using/share-a-project)
- [The right sidebar](/docs/using/right-sidebar)
- [Bots](/docs/automation/automations)
