---
title: How your devices work together
description: What syncs, where a conversation runs, and what happens when your computer is off.
---

# How your devices work together

Sign in to one account and your computers, your phone's browser and Æven Cloud act as one Æven.

## What follows you

Conversations, memory and personalisation are copied to each device you sign in on. Settings stay on the device you set them on, so each can have its own language, look and default model. Your files stay on the computer that has them, except those Æven makes for you and the folders you bring over. API keys and connected accounts set up on one device do not travel.

The folders of your workspaces, Git projects included, follow you to your other computers. [Workspace files on all your computers](/docs/using/workspace-sync) To see what syncs and turn it off on one device, open **Settings → Account → Sync**. [Sync](/docs/account/sync)

## Where a conversation runs

| You type | With your desktop app open | With no desktop on |
| --- | --- | --- |
| On that computer | It runs there | — |
| At [chat.aeven.io](https://chat.aeven.io), from a phone or any browser | It runs in Æven Cloud, unless you chose your desktop for it or it uses a Claude or Copilot model | It runs in Æven Cloud, in a sandbox of your own |

A conversation you type in the desktop app runs on that computer; one you type on the web runs in Æven Cloud. Use **Options → Choose desktop** to send it to a desktop with its files and apps. If that desktop does not take a message within about ten seconds, Æven Cloud does. [Your desktop from Æven Web](/docs/using/desktop-from-web)

## Two devices at once

Nothing is locked. A message sent from another device while an answer is being written is steered into it or queued, as **Settings → Appearance → Enter while busy** decides, just as on the device running the conversation. A queued message shows as queued on all your devices. [Send while Æven is working](/docs/using/queue-and-steer)

## When a message does not get through {#when-a-message-does-not-get-through}

If the device running the conversation cannot take what you sent from another device, a notice says so and gives your text back, so nothing you typed is lost:

| Notice | What happened |
| --- | --- |
| **Message not sent**: *No device picked up this message.* | No device took it. Send it again |
| **Edit not applied** | The device running the conversation could not apply your edit. Send the edited text again |
| **Command interrupted** | The device running the command stopped before it finished. It may have done part of it, so check before you run it again |

## When a computer is off

Bots that need only the web and your connected accounts keep running in Æven Cloud. Bots that need your files, browser or apps wait for your computer. [Bots](/docs/automation/automations)

## Privacy

What syncs is encrypted. To keep the key on your own devices, turn on [end-to-end encryption](/docs/account/encryption).

## Related

- [Send while Æven is working](/docs/using/queue-and-steer)
- [Workspace files on all your computers](/docs/using/workspace-sync)
- [Sync](/docs/account/sync)
- [Your data](/docs/account/your-data)
