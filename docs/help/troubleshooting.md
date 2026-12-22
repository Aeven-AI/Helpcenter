---
title: Fix a problem
description: What to try when Æven will not start, will not answer, loses its connection, or stops in the middle of a task.
---

# Fix a problem

Most problems fall into a handful of cases. Start with the symptom, or search this page for the words Æven showed you.

## A message fails immediately

| What you see | What to try |
| --- | --- |
| A sign-in or permission error | Sign out and back in from the avatar menu |
| A message about credits or a plan limit | Check [Plans and credits](/docs/account/plans-and-credits) |
| A model error naming the provider | Switch model in the message box, or check the provider in **Settings → Providers**, then send again. [Choose a model](/docs/using/models) |
| **This model is unavailable — select one to continue** | Pick another model. [Choose a model](/docs/using/models#when-a-model-is-unavailable) |
| *No device picked up this message*, **Edit not applied** or **Command interrupted** | The device running the conversation did not take it; your text is given back. [How your devices work together](/docs/using/devices-together#when-a-message-does-not-get-through) |
| A message about the network | Check your connection. The desktop app uses your computer's proxy settings, so if you are behind a proxy, check them there |

## Æven says Disconnected

When the app loses touch with the part of Æven that does the work for more than a minute, a notice says **Disconnected**. It reconnects by itself and says **Connected** when it is back; to try at once, choose **Disconnected, reconnect now**. If it does not come back, check your connection, and in the desktop app quit and open Æven again.

## You cannot sign in

The sign-in screen says what went wrong. [Your account](/docs/account/your-account#sign-in-messages) lists the messages and what to do about each, including being blocked for 15 minutes after too many attempts.

## Sync is paused

**Settings → Account → Sync** shows **Sync paused** with a warning sign that explains why. Nothing on your device is lost; [Sync](/docs/account/sync#when-sync-pauses) says what to do for each message.

## Part of Settings will not load

A section that says **Couldn't load this.** or **Could not load this right now.** could not reach your account. Choose **Retry**; if it keeps failing, check your connection.

## A task stops halfway

Read the last line of the conversation: it names what failed. Sending "continue" resumes from where it stopped. If the same step fails twice, the request is usually too broad — split it into two smaller ones.

When an answer cannot finish, a card says why — for example **This model isn't available on this device** — and what to do. [When an answer stops](/docs/using/follow-the-work#when-an-answer-stops)

## A connected app stopped working

Its access was revoked or expired. Open **Settings → Connectors**, link the account again, and retry the task. [Connectors](/docs/connections/connected-apps).

## An app you built does not work

Tell Æven in the conversation where you built it what you did and what you saw; it finds the cause and fixes the app. For a problem with publishing, installing or reminders, look here first:

- [Publishing a website or web app](/docs/using/web-apps#publish-it)
- [Installing or launching a phone app](/docs/apps/phone-apps#when-something-stops-you)
- [The AI in the app stopped answering](/docs/apps/ai-in-apps#who-pays)
- [WhatsApp reminders do not arrive](/docs/apps/whatsapp#when-reminders-do-not-arrive)

## A file did not appear where you expected

Check the folder in the folder control — a task writes into the folder it was given. The conversation names every file it writes, so search the conversation for the name.

| What it says | Where to look |
| --- | --- |
| **Couldn’t open folder** | [Choose a folder](/docs/using/choose-a-folder#add-a-folder) |
| *It may have been made on another of your devices* | The file is on another computer. [Follow what Æven does](/docs/using/follow-the-work#files-and-pictures-in-the-conversation) |
| **No access to the repository**, **Not enough disk space** or **Folder not found** in a workspace's menu | [Workspace files on all your computers](/docs/using/workspace-sync#the-status-in-the-workspace-menu) |

## The terminal shows a message

**The terminal limit has been reached.**, **This conversation’s workspace has no folder on this computer yet.** and **This conversation runs on another device.** each have their fix in [The terminal](/docs/using/terminal#when-something-goes-wrong).

## A picture, clip or film failed

| What it says | Where to look |
| --- | --- |
| **Image generation failed** or **Video generation failed** on the frame | Click the warning mark to read why. [Images and video](/docs/using/images-and-video#while-it-is-being-made) |
| **The motion film could not be shown** | Click the warning mark to read why. [Motion films](/docs/using/motion-films#if-the-film-does-not-show) |

## Sending or sharing a project did not work

**This project is too large to send.**, **Turn on Sync in Settings on this device, then try again.**, **Your role doesn’t allow this change.** and the other messages of copies, transfers and invitations each have their fix in [Send, transfer or share a project](/docs/using/share-a-project#when-it-does-not-work).

## A conversation is gone

A deleted conversation waits 14 days in **Deleted conversations**: tick **View options → Show deleted** in the sidebar to see it, then open it and restore it. [Delete and restore conversations](/docs/using/trash)

## No notifications arrive

Check **Settings → Appearance → Notifications** on that device. **Turned off in this device's settings.** means your system or browser blocks them. On iPhone, add Æven to your Home Screen first; in Brave, turn on push messaging. [Notifications](/docs/account/notifications)

## A bot will not run

Some of these messages are in English whatever your language.

| What it says | Where to look |
| --- | --- |
| **Reconnect to manage bots. Saved schedules have not been removed.** | [Bots](/docs/automation/automations#the-bots-page) |
| **Could not load bots.** | Check your connection, then open **Bots** again |
| *This bot needs your computer. Run it from Aeven on that computer.* | [Where a bot runs](/docs/automation/where-bots-run#choose) |
| **Your computer (not set up)** | [Where a bot runs](/docs/automation/where-bots-run#æven-cloud-or-your-computer) |
| *Wait for the active run to finish.* or *This run already has a linked retry. Inspect that retry first.* | [Retry a run](/docs/automation/bot-runs#retry) |

## Dictation does not work

**Microphone access is disabled. Allow it in browser and system settings.**, **Could not download the voice model. Please try again.** and the other messages of the microphone and of **Settings → Appearance → Voice** are explained in [Dictation and read-aloud](/docs/using/dictation).

## Æven cannot get your location

**Your system settings do not allow Aeven to use your location.** and **Location is blocked for this site.** are explained in [Sharing your location](/docs/using/location#when-it-does-not-work).

## Memory did not start

**Memory didn't start. Restart Aeven to bring it back; your saved memories are safe.** [What Æven remembers](/docs/using/memory#when-memory-does-not-load)

## A new version will not install

Choose **Check for Updates…** in the **Aeven** menu on a Mac or the **Help** menu on Windows and Linux. When the update is downloaded, choose **Restart and install**. If it says **The update could not be checked**, check your connection and choose **Try again**. If you installed Æven from the Microsoft Store, update it from the Store. [The desktop app](/docs/account/desktop-app#updates)

## Æven will not start

- **Aeven could not start** shows the error in a window and looks for a newer version. If one is offered, choose **Restart and Update**: a new version often fixes it.
- **Æven started without some features** names the parts that did not start. Quit and open Æven again.

[The desktop app](/docs/account/desktop-app#starting-up) says more about both.

## Æven asks before quitting

**Aeven is still working** means a task is running and quitting would stop it. Choose **Cancel** to let it finish, or **Quit Anyway**.

## Nothing here matches

Send what happened to [help@aeven.io](mailto:help@aeven.io): what you asked for, what you saw, the time it happened and, in the desktop app, the version shown in **About Aeven**. A screenshot of the conversation is usually enough for us to reproduce it; when Æven could not start, copy the error text from its window.
