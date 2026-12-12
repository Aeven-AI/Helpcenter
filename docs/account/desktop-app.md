---
title: The desktop app
description: The desktop app's menus and shortcuts, the menu bar or tray icon that keeps it working in the background, quitting, updates, and what its start-up messages mean.
---

# The desktop app

The Æven desktop app for macOS, Windows and Linux is one window with the conversation in it. This page is about the app around that window: its menus, its icon, and how it updates.

## The window

On a Mac the menus are in the menu bar at the top of the screen. On Windows and Linux they sit in a slim strip across the top of the window: **File**, **Edit**, **View**, **Window** and **Help**. On Linux the strip also carries the window's **Minimize**, **Maximize** and **Close** buttons.

Æven runs once per computer. Opening it again while it is running brings the window you already have to the front.

A link from Æven Web's **Open in Aeven Desktop** opens that conversation in the app. [Your desktop from Æven Web](/docs/using/desktop-from-web)

## Menus {#menus}

| Menu | What is in it |
| --- | --- |
| **Aeven** (Mac only) | **About Aeven**, **Check for Updates…**, **Settings…**, and the usual Hide and Quit |
| **File** | On a Mac, closing the window. On Windows and Linux, **Settings…** and Quit |
| **Edit** | Undo, cut, copy, paste, **Paste as Text** (pastes without formatting), select all, and **Dictate with Aeven**, which starts Æven's own [dictation](/docs/using/dictation) in the message box. On a Mac, **Speech** reads selected text aloud |
| **View** | Reload, **Actual Size**, **Zoom In**, **Zoom Out**, and **Enter Full Screen** (**Exit Full Screen** while the window is full screen) |
| **Window** | Minimize and the other window commands of your system |
| **Help** | **Check for Updates…**, and on Windows and Linux **About Aeven** |

Zooming scales the whole window, unlike **Font size** in Settings, which changes only the text. [Appearance and language](/docs/account/appearance-and-language)

The menus follow your computer's language: Chinese on a computer set to Chinese, English otherwise.

## Keyboard shortcuts

| Action | Mac | Windows and Linux |
| --- | --- | --- |
| Settings | ⌘, | Ctrl+, |
| Paste as Text | ⇧⌘V | Ctrl+Shift+V |
| Dictate with Aeven | ⌥⌘D | — |
| Actual Size | ⌘0 | Ctrl+0 |
| Zoom In | ⌘= or ⌘+ | Ctrl+= or Ctrl++ |
| Zoom Out | ⌘− | Ctrl+− |
| Enter Full Screen | ⌃⌘F | F11 |

## Right-click

Right-click anywhere for cut, copy, paste and select all. In a text field you also get spelling suggestions and undo; on a link, **Copy Link**; on a picture, **Copy Image**.

## Running in the background {#running-in-the-background}

**Settings → General → Run in the background** is on by default. Closing the window then leaves Æven running, so work in progress and [bots](/docs/automation/automations) keep going, and an Æven icon stays in the menu bar on a Mac or the system tray on Windows and Linux. On a Mac the Dock icon goes away until you open the window again. While the window is closed, Æven shows no [notifications](/docs/account/notifications); open it again to get them.

| On the icon | What it does |
| --- | --- |
| **Open Aeven** | Brings the window back |
| **Quit Aeven** | Quits completely |

On Windows and Linux, clicking the icon also brings the window back.

With **Run in the background** off there is no icon: closing the last window quits Æven on Windows and Linux, and on a Mac Æven stays in the Dock until you quit it, as Mac apps do. The setting belongs to each computer, so it can differ between your devices.

## Quitting

Quit from the **Aeven** menu on a Mac, **File** on Windows and Linux, or **Quit Aeven** on the icon.

If Æven is in the middle of a task, it asks first: **Aeven is still working** — quitting stops the tasks that are running now. **Quit Anyway** stops them; **Cancel** keeps Æven running.

## Updates {#updates}

Æven looks for a new version about ten seconds after it starts and every 30 minutes after that, and downloads it in the background while you work. Nothing interrupts you while it downloads.

When the new version is ready, the **Aeven update** window says **Update is ready to install.** and *Restart switches to the new version.*

- **Restart and install** restarts Æven on the new version straight away.
- **Later** keeps you on the current version. On a Mac, the update installs the next time you quit Æven. On Windows and Linux, choose **Check for Updates…** when it suits you and the window offers **Restart and install** again.

Each new version is offered once on its own. **Check for Updates…** always opens the window and says what it found, with a progress bar while it works. It works while Æven is still starting, and from the sign-in screen too:

| Message | What it means |
| --- | --- |
| **Checking for updates** | Æven is asking for the latest version |
| **You already have the latest version.** | Nothing to install |
| **Downloading update** | A new version is on its way; the percentage shows how far |
| **Preparing update** | The download is being made ready to install |
| **Installing update** | After **Restart and install**: Æven is installing the new version and restarts by itself |
| **The update could not be checked** | Usually the network. **Try again** checks once more |

If you installed Æven from the Microsoft Store, the Store keeps it up to date instead. [Install and sign in](/docs/getting-started/install-and-sign-in#microsoft-store)

## Starting up

The first start takes a little longer, and the window says what it is doing, with a progress bar: **Starting for the first time**, **Unpacking packages**, **Installing packages**. After an update you see **Checking the new version** once.

Two messages can appear when something goes wrong while starting:

- **Æven started without some features** lists the parts that did not start. They stay off until the next start, so quit and open Æven again.
- **Aeven could not start** shows the error in a window. The same window looks for a newer version, and when one is downloaded asks whether to install it: **Restart and Update** installs it, which may fix the problem. Closing the window quits.

The line above the error says how that search is going:

| Line | What it means |
| --- | --- |
| **Checking for a newer version…** | Æven is asking for the latest version |
| **Downloading version** … | A newer version is downloading; the percentage shows how far |
| **No newer version is available yet.** | There is nothing newer to try. Send us the error text |
| **Could not check for a newer version:** and a reason | Usually the network. Check your connection, then quit and open Æven again |
| **Version** … **is downloaded and installs when Æven restarts.** | You chose **Not Now** when asked. Open Æven again to install it |

The question itself says **Version** … **is ready to install**: *Æven could not start. Restarting installs the newer version, which may fix the problem.* **Restart and Update** installs it now; **Not Now** leaves it for the next start.

If either keeps coming back, send the text it shows to [help@aeven.io](mailto:help@aeven.io). [Fix a problem](/docs/help/troubleshooting)

## About Aeven

**About Aeven** shows the **Version** you are running, with the versions of its parts underneath, such as **Backend**. Include it when you write to us.

## Related

- [Install and sign in](/docs/getting-started/install-and-sign-in)
- [Settings](/docs/account/settings)
- [Fix a problem](/docs/help/troubleshooting)
