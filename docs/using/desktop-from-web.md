---
title: Your desktop from Æven Web
description: A conversation on chat.aeven.io runs in Æven Cloud. Send it to your desktop for its files, apps and computer use, and choose which desktop when you have more than one.
---

# Your desktop from Æven Web

[chat.aeven.io](https://chat.aeven.io) works on our servers, in Æven Cloud: a sandbox of your own that keeps files in your account folder and can download from public websites. When a conversation needs your own computer — your folders, your apps, computer use — send it to your desktop: keep the Æven desktop app open and signed in, and choose the desktop under **Options → Choose desktop**. That works from any browser, a phone included. It is what the Æ in Æven also stands for: **Almost Everywhere**.

## What runs where

| Situation | Where Æven answers |
| --- | --- |
| A conversation you type on the web | Æven Cloud, also while your desktop is on |
| You chose a desktop for it under **Choose desktop**, and that desktop is on | That desktop |
| It uses a Claude or GitHub Copilot model, which only your desktop serves | The desktop that serves the model, while it is on |
| The chosen desktop does not take the message within about ten seconds | Æven Cloud, so you never wait for nothing |
| The chosen desktop is off | Æven Cloud |

Switch a Claude or Copilot conversation to a model Æven Cloud serves, such as Codex or DeepSeek, and its next messages run in Æven Cloud again. If the desktop that serves a Claude or Copilot model is off, sending says **… is offline**: the model runs on that computer, so turn it on or choose another model, then send again. Your message stays in the box. If the desktop goes offline in the middle of an answer, the answer carries on when it is back, or you can choose another model and send again.

The answer appears in the web page as it is written, the same as on the desktop. Files Æven makes are kept with the conversation, so they open on every device, even while the computer that made them is off. A file that could not be kept says **Couldn't open file**: it may have been made on another of your devices.

## Choosing a desktop

Choose **Options** at the top of the conversation, then **Choose desktop**. The list shows each desktop of your account, whether it is **Online** or when it was last seen, and a monitor mark on the one the conversation runs on.

- **Press a desktop** to run the conversation's next messages there.
- **Press the marked desktop again** to deselect it: on the web the conversation runs in Æven Cloud again.
- **An offline desktop** cannot be chosen. Pressing it explains that you can choose it once it is on, and that until then the conversation continues in Æven Cloud.

With no desktop on your account yet, the list says so: install Æven on your computer and sign in with the same account.

None of this is available while Æven is answering; choose once the answer is done.

## From the desktop app

With more than one desktop on your account, the desktop app's **Options** has **Choose desktop** too. **This computer** is first in the list; the other desktops follow. Choose another desktop and the conversation runs there from every device — this computer, the web and your other desktops — while that desktop is on. Choose **This computer** to bring it back.

## When something needs the desktop app {#when-something-needs-the-desktop-app}

Some things happen only on your own computer. On Æven Web, choosing **Recorder** or **Device Emulator** in the right sidebar opens a window titled **Available in Aeven Desktop**, which says why. The same window opens when a conversation works in a folder on your computer and no desktop is running it, and when Æven offers it because what you asked needs your computer, such as working in its apps or a local model.

The window gives one reason:

| What needs your computer | The window says |
| --- | --- |
| **Recorder** | *The Recorder records the meeting audio your computer plays, so it runs on your own computer. Continue in Aeven Desktop to use it.* |
| **Device Emulator** | *Simulators and emulators run on your own computer. Continue in Aeven Desktop to use them.* |
| A conversation in a folder on your computer | *This conversation works in a folder on your computer, and no Aeven Desktop is running it right now. Continue in Aeven Desktop to keep working in it.* |
| Working in your computer's apps | *Working in the apps on your computer happens on your own computer. Continue in Aeven Desktop and Aeven can use them for you.* |
| A local model | *Local models run on your own computer. Continue in Aeven Desktop to use them.* |
| Files on your computer | *Your files stay on your own computer. Continue in Aeven Desktop to work with them directly.* |
| The browser beside the conversation | *The browser beside the conversation runs on your own computer. Continue in Aeven Desktop to use it.* |

- **Open in Aeven Desktop** opens the same conversation in the desktop app on this computer.
- **Download Aeven** opens the download page. If you pressed **Open in Aeven Desktop** and nothing happened, the window says **Nothing opened? Install Aeven Desktop first.**

## Turning a desktop off

Quit the desktop app and it shows as offline at once, so conversations you sent to it run in Æven Cloud straight away. A desktop that loses its connection, or a laptop that goes to sleep, shows as offline within about two and a half minutes. An older version of the desktop app does not report that it is on and always shows as offline; update it to choose it.

## Desktops on the same network

Two desktops of your account on the same network, or on the same Tailscale network, connect to each other directly. Conversations, settings and messages then reach the other desktop without going through the internet, which is faster and keeps working while the internet is down. Each desktop proves it belongs to your account before it connects.

## Related

- [Everything Æven can do](/docs/tips/everything-aeven-can-do#desktop-or-web)
- [Your data](/docs/account/your-data#on-your-other-devices)
- [Install Æven](/docs/getting-started/install-and-sign-in)
