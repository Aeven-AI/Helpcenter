---
title: Your data
description: Where your files, conversations, and connected accounts live, how to download all of it, and how to remove it or delete your account.
---

# Your data

Æven works with your own files, in your own folders, on your own computer. This page says what is stored where, how to take a copy, and how to remove it.

## On your computer

- **Your files** stay where they are. Æven reads and writes them in the folder you chose; it does not copy your folders elsewhere.
- **Conversations and settings** are kept in Æven's own data folder on your computer, so earlier conversations are there when you reopen the app. A copy also syncs to your account, so they appear on your other devices.
- **Sign-in state** is kept on that computer, so you do not sign in again every launch.

## On your other devices {#on-your-other-devices}

Sign in to the same account on a second computer and it shows the same memory, conversations, settings, and personalisation. Each change is encrypted on the device where it happens and sent to your account; the other devices pick it up, usually within a second while both are online. The folders you work in can follow you too.

**Settings → Account → Sync** shows whether this device is up to date, lists your devices, and lets you stop one computer from syncing without deleting what it holds. [Sync](/docs/account/sync)

The synced copy is stored encrypted on Æven's servers. To begin with, Æven holds the key that opens it; Æven does not read your memory, and access is limited to the people who run the service and is logged. You can turn on [end-to-end encryption](/docs/account/encryption), where the key stays on your own devices and Æven cannot open what is synced.

## On Æven's servers {#on-aevens-servers}

Your account, plan, and credit balance live with your Æven account. The copy of your memory, conversations, settings, and personalisation that moves between your devices is stored there too, so a device that was offline can catch up. Connected services are reached through tokens issued by the provider when you sign in; those tokens are what make a connection work until you remove it.

A task's content is sent to the model that answers it in order to produce the answer. [Choose a model](/docs/using/models) says which model answers.

## Download everything {#download-everything}

**Settings → Account → Your data → Export data** downloads all of it as one zip file: your chats, memories, the files Æven made for you, recordings and settings, plus what the Æven servers hold about your account — profile, plan, payments and usage. Passwords, access tokens and encryption keys are never included.

Choose **Export** and pick where to save the file (some browsers put it straight in your downloads instead); the download starts at once. The row counts up as it goes and says **Export saved.** when it is done.

| Message | What to do |
| --- | --- |
| **An export is already running.** | Wait a few minutes for it to finish, then try again |
| **The export could not finish.** | Choose **Export** again |

## Removing things

| To remove | Do this |
| --- | --- |
| A conversation | Delete it from the sidebar |
| A shared link | **Share → Manage** under any answer, then the bin beside the link — [Share a response](/docs/using/share-a-response) |
| A memory | Remove it in **Settings → Memory** |
| A connection | Remove it in **Settings → Connectors**, or revoke it at the provider |
| A skill you imported | **Remove skill** in **Settings → Skills** |
| Your account and all its data | **Delete account** — see below |

Deleting a bot stops future runs; files it already produced stay in your folder until you delete them. Removing or clearing a bot's runs archives their conversations and deletes nothing. [Runs and results](/docs/automation/bot-runs#clear)

## Delete your account {#delete-your-account}

**Settings → Account → Your data → Delete account** closes your account. Before it does, Æven lists what goes and asks you to type your account's email address — and, if two-factor authentication is on, a code from your authenticator app or a recovery code.

When you confirm:

- Your account closes at once and you are signed out on every device.
- Your plan will not renew, and any credit left on your account is forfeited.
- **After 30 days everything is erased**: your account, and your chats, memories, files and recordings on all your devices and in Æven Cloud, with your synced files.

Changed your mind? Sign in within those 30 days. Æven says **Your account is scheduled for deletion** with the date; **Restore account** brings everything back as it was, including the plan the deletion ended.

## Related

- [Sync](/docs/account/sync)
- [Your account](/docs/account/your-account)
- [What Æven remembers](/docs/using/memory)
- [Connectors](/docs/connections/connected-apps)
