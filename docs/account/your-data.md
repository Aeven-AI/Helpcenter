---
title: Your data
description: Where your files, conversations, and connected accounts live, how to download all of it, and how to remove it or delete your account.
---

# Your data

Æven works with your own files, in your own folders, on your own computer. This page says what is stored where, how to take a copy, and how to remove it.

## On your computer

- **Your files** stay where they are. Æven reads and writes them in the folder you chose. With [file sync](/docs/using/workspace-sync), a workspace's folder is also copied to your other computers and to Æven Cloud, and the folder of a [shared project](/docs/using/shared-chats) to its members' computers.
- **Conversations** are kept in Æven's own data folder on your computer, so earlier conversations are there when you reopen the app. A copy also syncs to your account, so they appear on your other devices.
- **Settings** stay on the device where you set them.
- **Sign-in state** is kept on that computer, so you do not sign in again every launch.

## On your other devices {#on-your-other-devices}

Sign in to the same account on a second computer and it shows the same memory, conversations and personalisation. Settings such as language, appearance and the default model stay with each device. Each change is encrypted on the device where it happens and sent to your account; the other devices pick it up, usually within a second while both are online. The folders you work in can follow you too.

**Settings → Account → Sync** shows whether this device is up to date, lists your devices, and lets you stop one computer from syncing without deleting what it holds. [Sync](/docs/account/sync)

The synced copy is stored encrypted on Æven's servers. To begin with, Æven holds the key that opens it; Æven does not read your memory, and access is limited to the people who run the service and is logged. You can turn on [end-to-end encryption](/docs/account/encryption), where the key stays on your own devices and Æven cannot open what is synced.

## On Æven's servers {#on-aevens-servers}

Your account, plan, and credit balance live with your Æven account. The copy of your memory, conversations and personalisation that moves between your devices is stored there too, so a device that was offline can catch up. Æven Cloud also holds your account folder and a copy of your workspaces, up to your plan's storage. [Plans and credits](/docs/account/plans-and-credits#storage) Connected services are reached through tokens issued by the provider when you sign in; those tokens are what make a connection work until you remove it.

A task's content is sent to the model that answers it in order to produce the answer. [Choose a model](/docs/using/models) says which model answers.

## Download everything {#download-everything}

**Settings → Account → Your data → Export data** (*Download everything as a zip.*) downloads all of it as one zip file; the **?** beside it, **What’s in your export**, lists the contents: your chats, memories, the files Æven made for you, recordings and settings, plus what the Æven servers hold about your account — profile, plan, payments and usage. Passwords, access tokens and encryption keys are never included.

Choose **Export** and pick where to save the file (some browsers put it straight in your downloads instead); the download starts at once. The row counts up as it goes (*Exporting…* with the percentage and the size so far) and says **Export saved.** when it is done.

| Message | What to do |
| --- | --- |
| **An export is already running. Try again in a few minutes.** | Wait for it to finish, then try again |
| **The export could not finish. Please try again.** | Choose **Export** again |

## Removing things

| To remove | Do this |
| --- | --- |
| A conversation | **Options → Delete session** in the conversation. It waits in the Trash for 14 days; **Delete forever** or **Empty Trash** erases it at once, with the memories learned in it — [Delete and restore conversations](/docs/using/trash) |
| A shared link | **Share → Manage** under any answer, then the bin beside the link — [Share a response](/docs/using/share-a-response) |
| A memory | Remove it in **Settings → Memory** |
| A connection | Remove it in **Settings → Connectors**, or revoke it at the provider |
| Old file versions, caches and unused copies in Æven Cloud | **Settings → Account → Sync → Manage storage** on Æven Web — [Manage storage](/docs/account/sync#manage-storage) |
| A skill you imported | **Remove skill** in **Settings → Skills** |
| Your account and all its data | **Delete account** — see below |

Deleting a bot stops future runs; files it already produced stay in your folder until you delete them. Removing or clearing a bot's runs archives their conversations and deletes nothing. [Runs and results](/docs/automation/bot-runs#clear)

## Delete your account {#delete-your-account}

**Settings → Account → Your data → Delete account** (*Erased after 30 days.*) closes your account; the **?** beside it, **How deleting works**, sums up what follows. Before it does anything, **Delete your account?** lists what goes: chats, memories, files and recordings on every device, **Your Æven Cloud copy and synced files**, your plan's renewal and any remaining credit, with the date it is all erased. Type your address under **Type your email to confirm** and, if two-factor authentication is on, a code under **Authenticator code or recovery code**, then choose **Delete account**.

| Message | What to do |
| --- | --- |
| **That isn’t this account’s email address.** | Type the email address you sign in with |
| **That code didn’t work. Please try again.** | Type the code your authenticator app shows now, or an unused recovery code |
| **Too many attempts. Please try again later.** | Wait a while before trying again |
| **We couldn’t delete your account. Please try again.** | Nothing was deleted. Try again |

When you confirm:

- Your account closes at once and you are signed out on every device.
- Your plan will not renew, and any credit left on your account is forfeited.
- **After 30 days everything is erased**: your account, and your chats, memories, files and recordings on all your devices and in Æven Cloud, with your synced files.

Changed your mind? Sign in within those 30 days. Æven says **Your account is scheduled for deletion** with the date; **Restore account** brings everything back as it was, including the plan the deletion ended, and **Sign out** leaves it scheduled. If restoring fails, Æven says *I could not restore your account. Please try again*.

## Related

- [Sync](/docs/account/sync)
- [Delete and restore conversations](/docs/using/trash)
- [Your account](/docs/account/your-account)
- [What Æven remembers](/docs/using/memory)
- [Connectors](/docs/connections/connected-apps)
