---
title: Workspace files on all your computers
description: How a workspace's files reach your other computers, what the status in its menu means, and how to settle a file with two versions.
---

# Workspace files on all your computers

When you use the desktop app on more than one computer with the same account, your workspaces follow you, and so do their files. Open a workspace on your second computer and its folder is there, ready for the conversation to carry on. Æven Cloud keeps a copy of every workspace too, so its files are there on Æven Web while your computers are off, up to your [plan's storage](/docs/account/plans-and-credits#storage).

The folder of a [shared project](/docs/using/shared-chats) reaches its members' computers the same way, except a project with Git, which is not shared this way yet.

## What travels

| Workspace | How its files arrive |
| --- | --- |
| An ordinary folder | Copied from your other computer, and kept the same on both from then on |
| A project with Git | Æven uses a copy of the same project already on this computer if it finds one. Otherwise it downloads the project from where it is hosted, with this computer's own Git sign-in, or copies it from your other computer when that fails. Changes you had not committed yet come along, and so do the project's `.env` files, which never replace one already on this computer |

The folder lands in the same place under your home folder as on the other computer when that place is free, and otherwise in a new folder named after the workspace. **Settings → Sync → Files** shows where each one is.

Files travel while both computers are on and connected. A large first download waits until a laptop is plugged in, and one that would nearly fill the disk does not start.

In a project with Git, when a conversation continues on another computer, Æven first brings over the work done on the computer it ran on before, as long as that computer is connected.

## The status in the workspace menu

While something is happening, the bottom of the workspace's **Options** menu in the [sidebar](/docs/using/sidebar) says what:

| Status | Meaning |
| --- | --- |
| **Syncing files** | Files are arriving, with how far along it is |
| **Installing Git**, **Installing dependencies** | A project is being prepared on this computer |
| **Paused on battery** | A large first download waits for power |
| **Sync paused on this computer** | You switched **Sync files** off |
| **Waiting for connection** | None of your computers that have the files is reachable |
| **1 file has two versions** | See below |
| **No access to the repository** | This computer's Git sign-in cannot download the project. Sign in to the site that hosts it, or let it copy from your other computer while that one is on |
| **Can’t reach the server** | Check the connection |
| **Not enough disk space** | The files would leave too little room on this computer. Free some space |
| **Folder not found** | The workspace's folder moved or was removed. Choose it again with **Link workspace** |
| **N files can’t be stored on this computer** | Some of the workspace's files cannot be saved on this computer |

## Git

A project with Git needs Git on this computer. When it is missing, Æven asks **Install Git?**: **Install** runs your system's own installer, which may ask for your password, and **Not now** leaves it. You can install it later with **Install Git** in the workspace's menu.

## A file with two versions

When the same file was changed on two computers before they could exchange it, both versions are kept, and the workspace menu says how many files have two versions. Choose **Compare versions**: for each file, the window shows the differences, and you choose **Keep this computer’s** or **Keep the other**. Files that cannot be compared as text say **Can’t be compared here**. Nothing else waits on it in the meantime.

## Settings → Sync → Files

- **Sync files** pauses file sync on this computer. Your files stay where they are.
- Each workspace is listed with its folder on this computer, or **Not on this computer yet**, a bar showing how far it has synced, and **Show in Finder** or **Show in Explorer**.
- **Files that never sync** → **Edit**: one pattern per line, such as `*.log`, then **Save**.
- On Æven Web, **Manage storage** frees space in Æven Cloud. [Manage storage](/docs/account/sync#manage-storage)

## Related

- [How your devices work together](/docs/using/devices-together)
- [Chat together with other people](/docs/using/shared-chats)
- [Choose a folder](/docs/using/choose-a-folder)
- [The sidebar](/docs/using/sidebar)
