---
title: Privacy Policy
description: What Æven collects, where it is stored, who it is shared with, and how to get it back or remove it.
slug: /privacy
---

# Privacy Policy

**Last updated: 30 December 2026**

Æven is a desktop application, and it is built so that much of what you do with it stays on your computer. This page says what leaves it, why, and what you can do about that. Æven Web, at [chat.aeven.io](https://chat.aeven.io), runs the same assistant on our servers instead of your computer; [On Æven Web](#on-aeven-web) says what that changes.

It covers the Æven application, this help center, and the Æven account behind them. It does not cover the services you connect to Æven — mail, calendars, chat, code hosting — which keep their own policies.

## 1. Who is responsible

Æven is provided by **NiftyLabs**, trading as Æven, Hestiastraat 58, 1076 DM Amsterdam, the Netherlands, KvK 91706653 ("Æven", "we"). For anything on this page, write to [privacy@aeven.io](mailto:privacy@aeven.io).

## 2. What stays on your computer

These things are stored locally, in Æven's own data folder on the machine where it runs:

- **Your files.** Æven reads and writes the files in the folder you chose. They stay where they are.
- **Your conversations** with Æven, unless a model needs to receive one to answer (see section 5).
- **Your settings**, including the folder you chose, your approval policy, and the standing instructions you wrote.
- **Your memory**, meaning the facts, preferences and learned procedures Æven keeps across conversations, unless you chose to host that layer elsewhere.
- **Your sign-in state** for the account you signed in with.

Conversations, settings and memory also sync to your Æven account, so they follow you to your other devices; section 10 describes how that copy is protected. You can turn syncing off per device in **Settings → Sync**.

You can delete any of it by deleting the relevant item in the app, or by removing Æven's data folder. [Your data](/docs/account/your-data) lists where each thing lives.

### On Æven Web {#on-aeven-web}

When you use Æven Web, nothing runs on your computer, so what the desktop keeps locally is kept on our servers instead:

- **Your conversations, memory, settings and personalisation**, stored with your account so the assistant can continue them.
- **Files you upload** to a conversation.
- **Your account folder**: files the assistant creates or changes for you, such as charts, spreadsheets, documents and videos, up to 5 GB per account. They stay there between conversations until you or the assistant delete them.

To answer you, our servers read this content and pass the parts a task needs to the model, as section 5 describes. It is therefore **not end-to-end encrypted**: unlike the synced copy in section 10, Æven's systems can open it. No one at Æven reads your content, and access to the systems that hold it is limited to the people who run the service and is logged. If you need your conversations and files never to reside on our servers, use the desktop application.

Commands the assistant runs for you, for example to analyse data or make a chart, run in an isolated sandbox that sees only your own account folder and has no internet access. Your account folder is not backed up; keep your own copy of anything you cannot lose.

### The Æven phone app {#the-aeven-phone-app}

The Æven app for iPhone and Android works with the same account and the same servers as Æven Web, so everything under [On Æven Web](#on-aeven-web) applies to it. The phone adds this:

- **Microphone, camera and photos.** The app uses them only after you allow it, for the message you dictate, the recording you make, or the picture you attach. Dictation and recordings go to our servers to be turned into text.
- **Kept on the phone.** The app keeps your chat list, the chats you opened last and a copy of the open chat's folder, so it opens at once. Removing the app removes them.
- **Notifications.** If you allow them, Apple or Google delivers them to your phone. We store the address your phone gives the app for this, and they carry the title and the start of a reply.
- **Purchases.** If you buy a plan or credits in the app, Apple or Google takes the payment. We receive what you bought and the transaction number, never your card.

### The Æven browser extension {#the-aeven-browser-extension}

If you install the Æven browser extension, Æven can work in your own Chrome, Brave or Edge, with your sign-ins:

- **Its own tabs only.** Æven opens tabs in an "Æven" tab group and reads and acts only in those. It does not read your other tabs or the pages you browse yourself.
- **History and bookmarks on request.** Æven searches your browsing history or bookmarks only when a task needs it and you approve, and uses only the matching entries.
- **Where it goes.** The extension talks only to the Æven app on your computer, or to the Æven Web page you have open. What it reads in its tabs becomes part of that conversation, is handled as this policy describes for the desktop app or for Æven Web, and reaches a model when a task needs it (section 5).
- **What it keeps.** The extension stores only which tabs are Æven's and a random identifier for this installation. It has no analytics and sends nothing to Æven's servers on its own.

While Æven acts in a tab, your browser shows that Æven is debugging it. You can remove the extension at any time from your browser's extensions page.

So that the extension can reach the desktop app, the app registers itself with Chrome, Brave and Edge: a small host file for each browser and, on Windows, a registry entry that points to it. Turning off **Settings → Appearance → Browser extension** removes them. Uninstalling Æven with its Windows installer also removes the registry entries. Uninstalling the Microsoft Store version runs no Æven code, so those entries, Æven's data folder and the files Æven wrote stay on your computer: turn the extension off before you uninstall, or delete them afterwards.

## 3. What we hold on our side

| What | Why | Example |
| --- | --- | --- |
| Account identity | To sign you in and keep your plan attached to you | The name, email address and provider account ID returned by Google, Apple or X when you sign in |
| Plan and credits | To meter usage and bill correctly | Current plan, credit balance, top-ups, adjustments |
| Payment records | Because invoices and tax records are the law | Amounts, dates, invoices, last four digits of a card; card numbers are handled by our payment provider, not by us |
| Technical logs | To keep the service working and secure | App version, platform, error reports, request times, coarse location derived from IP |
| Support conversations | To answer you | The messages you send to support |
| Synced data | So your memory, conversations, settings and personalisation appear on each device you sign in on | Encrypted updates of those items, and the list of your devices |
| Æven Web data | So the assistant can work for you without your computer | Conversations, memory, settings, uploaded files, and the files in your account folder |
| Sign-up network | To give the free preview credit to a limited number of accounts per network, so it cannot be collected repeatedly | A keyed hash of the network you signed up from (your IP address, or the block an IPv6 address belongs to), never the address itself |

We do not buy personal data about you from anyone, and we do not sell or rent what we hold.

## 4. Why we are allowed to process it

Under the GDPR we rely on:

- **Performance of a contract** — the account, plan, credits and billing that make the service work.
- **Legitimate interests** — keeping the service secure, diagnosing faults, preventing abuse, and improving how it behaves. We balance those interests against your rights.
- **Legal obligation** — invoices, tax, and responding to lawful requests.
- **Consent** — where we ask for something beyond the above, such as optional product email. You can withdraw it at any time.

## 5. What happens when a model answers

To produce an answer, the content of a task — your message, the parts of your files or web pages Æven read for it, the images you attached, and the relevant conversation history — is sent to the model that is answering.

- **Æven models.** The task goes to the model infrastructure we operate with our processors, under a data processing agreement that forbids using it to train models for anyone else.
- **Your own provider.** If you connected one, the task goes to that provider directly, under their terms and their privacy policy. You chose that; we do not sit in the middle.

We do not use your content to train models. Where a model provider is involved that is their commitment to us as well, and it is written into our agreements with them.

Changing which model answers does not move your memory, conversations or connections. [Choose a model](/docs/using/models) explains the choice.

## 6. Connected accounts

When you connect Gmail, Google Drive, Outlook, Slack, Discord, Telegram, WhatsApp, GitHub or another service, the provider issues a token that Æven uses to act on your behalf. That token is stored by Æven for as long as the connection exists.

- We do not ask for your passwords to those services.
- Removing a connection in **Settings → Connectors** deletes the token on our side; revoking Æven in the provider's own settings does the same from their side.
- What Æven may read or write in a connected service is limited by the scopes you granted when you connected it.

## 7. Who else sees your data

We share personal data only with:

- **Hosting and infrastructure providers** that run our account service, in the EU or under EU-approved safeguards.
- **Our payment provider**, for subscriptions, credits and invoices.
- **Model providers**, for the tasks that go to them, as described in section 5.
- **Email and support tools**, when you write to us.
- **Authorities**, when the law requires it and the request is valid.

A current list of processors is available on request from [privacy@aeven.io](mailto:privacy@aeven.io). Where data leaves the European Economic Area, it does so under the European Commission's Standard Contractual Clauses or an adequacy decision.

## 8. How long we keep things

| Thing | Kept for |
| --- | --- |
| Account and plan | While your account exists |
| Payment and invoice records | Seven years, as Dutch tax law requires |
| Technical logs | 30 days, unless needed to investigate a security incident |
| Support conversations | Two years after the last message |
| Synced data | While your account exists — deleting it in the app removes it from the synced copy |
| Æven Web data | While your account exists, or until you delete a conversation or file |
| Sign-up network | 30 days after you sign up |
| Anything else on your computer | Until you delete it — we have no copy |

Deleting your account closes it at once and erases it 30 days later; signing in before then restores it. [Your data](/docs/account/your-data#delete-your-account) The erasure removes the account data we hold, including the synced copy and everything Æven Web stored for you. Other files and conversations on your computer stay there, because they were never ours.

## 9. Your rights

You have the right to see what we hold about you, to have it corrected, to have it deleted, to receive it in a portable format, to object to processing based on legitimate interests, and to withdraw consent you gave. Write to [privacy@aeven.io](mailto:privacy@aeven.io); we answer within 30 days. To take a copy yourself, **Settings → Account → Your data → Export data** downloads your data as one file. [Your data](/docs/account/your-data#download-everything)

If you are not satisfied with our answer, you can complain to the Dutch Data Protection Authority, the **Autoriteit Persoonsgegevens**, or to the supervisory authority where you live.

## 10. Security

Traffic between the app and our services is encrypted in transit. Account data at rest is encrypted by our hosting providers. Access to production data is limited to the people who need it to run the service, and is logged.

The copy of your memory, conversations, settings and personalisation that syncs between your devices is encrypted before it leaves the app, and the relay that stores it keeps it encrypted. Æven holds the key that opens that copy; we do not use it to read your memory. No one at Æven reads or inspects your memory, and access to the systems that hold it is limited to the people who need them to run the service and is logged. You can turn on [end-to-end encryption](/docs/account/encryption) with a passkey: the key then stays on your own devices, and we cannot open the copy at all.

On Æven Web, your content is stored on encrypted disks and protected by your account's sign-in, but it is not end-to-end encrypted, for the reason [On Æven Web](#on-aeven-web) gives. The sandbox that runs commands is isolated per account and runs as a separate system user that cannot read the rest of our servers.

No system is perfect. If you find a vulnerability, report it to [security@aeven.io](mailto:security@aeven.io) rather than publishing it, and we will work with you.

Because Æven is open source under the Apache 2.0 licence, you can also read the code and check what it does with your files: [github.com/Aeven-AI/Aeven](https://github.com/Aeven-AI/Aeven).

## 11. Children

Æven is not for people under 16. We do not knowingly collect data from them; if you believe a child has an account, write to us and we will remove it.

## 12. Cookies and this help center

This site is a static documentation site. It sets no advertising cookies and runs no analytics that identify you. The only thing it stores in your browser is your light or dark preference and your search index in memory. [aeven.io](https://aeven.io) has its own, separate notice.

## 13. Changes to this policy

When something material changes, we change the date at the top and, for anything significant, tell you in the app or by email before it takes effect.

## 14. Related pages

- [Terms of Service](/docs/terms)
- [Your data](/docs/account/your-data) — where each kind of data lives
- [What Æven remembers](/docs/using/memory) — the part you control directly
