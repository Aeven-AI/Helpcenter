---
title: The sidebar
description: Workspaces, sessions, search, and the View options that decide how the list is grouped and ordered.
---

# The sidebar

The left sidebar is where your work is kept: the folders you work in, and the conversations you have had in them. Everything else in Æven is opened from here.

## Start a conversation

**Chat** at the top starts a new conversation in the workspace you are in. Each workspace's row also has a **New chat** button, shown when you point at the row, that starts one in that workspace. If that workspace already has a new conversation you have not written in yet, Æven takes you back to it, with anything you had typed, rather than opening a second one.

Before you send the first message you can still change the workspace. [Choose a folder](/docs/using/choose-a-folder)

Under **Chat** sit three more rows: **Bots** opens your [bots](/docs/automation/automations), **Created** opens [everything Æven created](/docs/using/created), and **Inspiration** opens ready-made [ideas for pictures, videos, decks and resumes](/docs/using/images-and-video#inspiration).

## Workspaces

A **workspace** is a folder you chose, listed by its name. Under it sit its **sessions**: the conversations that happened in that folder. Each workspace shows five at first; **Show all** lists the rest and **Show less** folds them again. Click a workspace's row to fold or unfold it.

![A workspace's Options menu: Rename, Link workspace and Delete workspace](/img/app/workspace-menu.png)

*Point at a workspace and choose ⋯ to open its menu.*

- **Chats** is the workspace that comes with Æven, for conversations that need no folder of yours. It cannot be renamed, deleted or moved. [Where your work lands](/docs/using/where-your-work-lands)
- **Runs** holds one conversation for each run of your [bots](/docs/automation/automations), while there are any.
- **Add workspace** (the folder button at the top) adds another folder and starts a conversation in it. [Choose a folder](/docs/using/choose-a-folder)
- A conversation that belongs to no workspace sits under **Ungrouped**.

Point at a workspace and choose **Options** (⋯) for its menu:

| Choice | What it does |
| --- | --- |
| **Rename** | Opens **Rename workspace** to change the name shown in the list. Two workspaces cannot share a name: **A workspace named “…” already exists.** |
| **Link workspace** | Points the workspace at a folder on this computer: one that moved, or the right folder for a workspace that came from another computer |
| **Delete workspace** | Removes it from the list. The folder and the session logs stay on disk, and its sessions are archived |

The same menu shows the state of the workspace's files when they are syncing with your other computers, with **Install Git** and **Compare versions** when they are needed. [Workspace files on all your computers](/docs/using/workspace-sync)

## Sessions

Each session row shows the conversation's name and a mark for where it stands:

| Mark | Meaning |
| --- | --- |
| Spinning | Æven is working on it, or helpers or [background jobs](/docs/using/background-jobs) it started are still running |
| Speech bubble with a question mark | It is waiting for you: an approval, a plan to review, or a question |
| Plain speech bubble | Nothing is running |
| Alarm clock | It has a scheduled task (**Has active scheduled task**) |

With no conversations at all, the list says **No sessions yet**. A conversation still being named shows **New Session** until its name arrives. Conversations that helper agents run have no row of their own; you reach them from the conversation that started them. [Helper agents](/docs/using/helper-agents)

Click a row to open it. In a browser, Cmd-click, Ctrl-click or middle-click opens it in a new tab or window instead.

Point at a session and choose **Options** (⋮) for **Rename** (which opens **Rename session**), **Fork session** and **Archive session**, or **Unarchive session** on an archived one. The conversation's own **Options** menu has these too, along with **Export session** and **Move to workspace**. [Move, fork, export or archive a conversation](/docs/using/conversation-menu)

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
- **Show archived** adds **Archived conversations** at the end of the list. Archiving is how you clear the list without deleting anything. Archiving a bot run's conversation also takes the run off the bot's list of runs, and unarchiving it brings it back. [Runs and results](/docs/automation/bot-runs#clear)

## Search

The magnifying glass at the top opens the search, with **Search sessions...** in its field. With nothing typed, it lists your **Recent sessions**.

Type to search: conversation and workspace names match at once, and matches inside conversations follow a moment later (**Searching session history…**), with the words that matched. **No matching sessions** means nothing matched. Choosing a match inside a conversation opens it at that message. Press Esc to close the search.

Searching inside conversations needs **Session search** switched on in **Settings → Plugin settings**. [Plugin settings](/docs/account/plugins) When it is off, the search says **Content search is off in Settings. Showing name matches.**; when it could not finish, **Content search could not be completed. Showing name matches.** A very broad search shows the first results: **Showing the first 20 results. Narrow your search.**

## Hide and resize it

The button at the top left of the conversation, **Close sidebar** or **Open sidebar**, folds the sidebar away and brings it back. Drag its edge to make it wider or narrower. In a narrow window it opens over the conversation and folds itself again once you open something.

## Related

- [Choose a folder](/docs/using/choose-a-folder)
- [Move, fork, export or archive a conversation](/docs/using/conversation-menu)
- [The right sidebar](/docs/using/right-sidebar)
- [Bots](/docs/automation/automations)
