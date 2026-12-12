---
title: The terminal
description: Open a command line in the conversation's folder beside the chat, keep several running, and let Æven type into one while you watch.
---

# The terminal

The **Terminal** panel is a command line opened in the conversation's folder. Use it to run something yourself while Æven works, or watch Æven run commands in it.

In the desktop app it runs on your computer. On Æven Web it runs in your account's sandbox in Æven Cloud. [On Æven Web](#on-aeven-web)

## Open one

1. Open the [right sidebar](/docs/using/right-sidebar) and choose **Terminal**, or choose **+** and then **Terminal** when other tabs are open.
2. Pick a shell from the list, such as zsh, bash or PowerShell. A spinner shows for a moment while Æven looks them up.

The shell starts in the conversation's folder. Its tab takes the shell's name.

Each **Terminal** tab is a shell of its own, so open as many as you need: one for a server, one for commands.

## How long it runs

- Switching to another conversation leaves the shell running; come back and it is where you left it.
- Closing the tab ends the shell and whatever runs in it.
- When the program in it ends, the panel says **Process exited** with its exit code, and **New terminal** starts a fresh shell in the same tab. A shell that was ended while its tab stayed open says **Terminal closed.**, with **New terminal** too.
- In the desktop app, quitting Æven ends all terminals, and their history is not kept.

## On Æven Web {#on-aeven-web}

On Æven Web the terminal is a Linux shell in your account's sandbox in Æven Cloud. It opens in the conversation's folder in your account folder, in any conversation.

- It reaches your account folder only, not the files on your computer. For those, open the terminal in the desktop app.
- It reaches the internet the way Æven's own commands there do.
- Programs that need to ask for a password in the terminal, such as signing in to another server, do not work.
- On a touch screen, a row of **Terminal keys** under it gives **Esc**, **Tab**, **Ctrl** (the next key is sent with Ctrl) and the arrow keys.

## Æven in the terminal

Æven can open a terminal, type into it, read what is on its screen and close it. You see it happen: its pointer presses the tab and points at the line it types on. A long-running command, such as a development server, can stay running in a tab while the conversation goes on.

Unless the conversation has **Full access**, Æven asks before it uses a terminal. [What Æven asks first](/docs/using/approvals)

## One terminal, two windows

When the same conversation is open in two windows, both show the terminal, but only one can type into it. The other says **This view is read-only.**; choose **Take control** to type there instead.

## When something goes wrong

| Message | What to do |
| --- | --- |
| **Disconnected.** | Choose **Reconnect**. The shell kept running. |
| **This terminal no longer exists. Open a new terminal.** | The shell ended, for example because Æven restarted. Choose **New terminal**. |
| **The terminal limit has been reached. Close unused terminals and try again.** | A conversation can keep only so many terminals, finished ones included. Close tabs you no longer use. |
| **The terminal connection ended. Reconnect to continue.**, **The terminal screen could not be received. Reconnect to recover it.**, **The input buffer is full. Reconnect and try again.** | Choose **Reconnect**. |
| **Unavailable**, with **Terminal error:** and a reason | The shell could not start or stopped working. Close the tab and open a new terminal. |
| **This conversation’s workspace has no folder on this computer yet.** | The workspace came from another computer. Choose its folder with **Link workspace** in the [sidebar](/docs/using/sidebar), or wait for its files to arrive. [Workspace files on all your computers](/docs/using/workspace-sync) |
| **This conversation runs on another device.** | Open the terminal on the computer the conversation runs on, or move the conversation here with **Options → Choose desktop**. [Your desktop from Æven Web](/docs/using/desktop-from-web) |

## Related

- [The right sidebar](/docs/using/right-sidebar)
- [The Files panel](/docs/using/files-panel)
- [Background jobs](/docs/using/background-jobs)
