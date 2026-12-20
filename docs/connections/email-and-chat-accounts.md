---
title: Email and chat accounts
description: Add mailboxes, WhatsApp numbers, Telegram accounts and Discord servers to Æven — every field, code and message on their connector pages, and how to pause or remove one.
---

# Email and chat accounts

Email, WhatsApp, Telegram and Discord do not connect with a plain sign-in. Each has its own page under **Settings → Connectors** where you add accounts one by one: a mailbox, a phone number, a Telegram account, a Discord server. Turning the connector's switch on in the list opens that page and starts adding the first one.

You can add several of each. Every account is its own row with its own switch, so you can pause one and keep the others. The connector's switch in the list pauses or resumes all of them at once without unlinking any. [Connectors](/docs/connections/connected-apps)

## Email {#email}

Choose **Add email account** and fill in the form:

| Field | What to enter |
| --- | --- |
| **Email address** | The mailbox's address |
| **Password** | Its password — *Use an app password if your provider requires one, for example Gmail, iCloud, Outlook, or Yahoo with two-step verification.* |
| **Incoming mail** | **IMAP (recommended): folders, flags, and drafts**, or **POP3: inbox only** |
| **Send mail from this account (SMTP)** | Clear it to make the account **Receive only** |
| **Incoming server** and **Outgoing server (SMTP)** | Each has a **Host**, a **Port**, a **Security** choice — **SSL/TLS** or **STARTTLS** (POP3 uses SSL/TLS only) — and a **Username** |
| **The outgoing server uses a different password** | Tick it if sending needs its own password, then fill in **Outgoing server password** |
| **Other addresses you send as (comma-separated)** | Aliases you send from with this mailbox |
| **Connection name** | The name the row shows; the address is used when empty |

Æven fills in the servers for Gmail, Outlook, Hotmail, iCloud, Yahoo, Fastmail, GMX and web.de, and guesses them for other addresses; change them if your provider says otherwise. The password is *stored privately for your account. It is never shown again.*

Choose **Connect**. Æven checks both servers first — **Testing the connection to your mail servers…** — and saves the account only if the check passes. If it fails, the form says why, starting with **Incoming server** or **Outgoing server (SMTP)** when one server is at fault:

| What you see | What to do |
| --- | --- |
| …the username or password was rejected. | Check the password; use an app password if your provider requires one |
| …the server could not be reached. Check the host, port, and security. | Correct the **Host**, **Port** or **Security** your provider gives |
| …the secure connection could not be verified. Check the host name and security. | Check the host name is exact, and try the other **Security** choice |
| Check the address and server settings. | Something in the form is not valid; look over each field |
| This address is already connected. | The mailbox is in the list already |
| You have reached the maximum number of email accounts. | Remove a mailbox you no longer need |
| The server could not complete the check. Try again. | A passing failure; choose **Connect** again |

Each mailbox's row shows its name, then its address, its incoming server and its outgoing server, or **Receive only**. **Edit connection** (the pencil) opens the same form filled in; the password fields say **Leave blank to keep the saved password**, and **Save** checks the servers again. **Remove** (the bin) removes the mailbox.

## WhatsApp {#whatsapp}

Choose **Link a WhatsApp number**. A code appears with three steps:

1. Open WhatsApp on your phone.
2. Go to Settings → Linked devices → Link a device.
3. Point your phone at this code.

The card says **Preparing a code…**, then **Waiting for your phone to scan the code…**, and **Connected** once the number is linked.

To link without scanning — for example when Æven is open on the phone you are linking — choose **Link with phone number instead**. On a phone or tablet the card starts this way. Type **Your WhatsApp number**; the **Country code** box beside it starts at your country, and a number typed with `+` replaces it. Choose **Get code**, and an eight-character code appears with **Copy**. Then:

1. Open WhatsApp on this phone, or tap the notification it shows.
2. Go to Settings → Linked devices → Link a device → Link with phone number instead.
3. Enter this code.

The card waits — **Waiting for you to enter the code in WhatsApp…** — and finishes on its own. **Scan a QR code instead** goes back to the code to scan; **Cancel** stops.

| What you see | What to do |
| --- | --- |
| **Check the country code and the number.** | Correct the number and choose **Get code** again |
| **WhatsApp did not issue a code. Try again, or scan the QR code instead.** | Try again, or scan the code from another screen |
| **WhatsApp is pausing new codes for this number after several attempts. Try again in an hour, or scan the QR code from another screen.** | Wait, or scan instead |
| **That code did not link. WhatsApp issued a new one: enter this code instead.** | Type the new code shown |
| **The code expired before it was scanned.** | Choose **Get a new code** |
| **WhatsApp could not be reached. Check your internet connection and try again.** | Check your connection, then **Get a new code** |
| **This number is already linked.** | It is in the list already, and still works |
| **You have reached the maximum number of WhatsApp numbers.** | Unlink a number you no longer need |

*Aeven links as a device of your WhatsApp account. Messages and the session stay on this computer.* If WhatsApp cannot run on the device you are using, the page says **WhatsApp is not available on this device.**

To send reminders to all your clients from a business number, let an app do it instead. [WhatsApp messages from your app](/docs/apps/whatsapp)

When Æven reads WhatsApp messages in a conversation, they appear as a chat card — photos, stickers and documents in place, and voice notes you can play.

## Telegram {#telegram}

Choose **Sign in a Telegram account**. A code appears with its steps:

1. Open Telegram on your phone.
2. Go to Settings → Devices → Link Desktop Device.
3. Point your phone at this code.
4. If you use two-step verification, Telegram then asks for your password.

The card says **Preparing a code…**, then **Waiting for your phone to scan the code…**. If Telegram asks, type your **Two-step verification password** and choose **Submit password**.

To sign in without scanning, choose **Sign in with a phone number instead**:

1. Type the number under **Phone number** and choose **Send code**.
2. Telegram sends a code to the app or by SMS. Type it under **Code from Telegram** and choose **Verify code**.
3. If you use two-step verification, type your **Two-step verification password** and choose **Submit password**.

While Telegram checks, the card says **Waiting for Telegram to confirm…**. **Scan a QR code instead** switches back; **Cancel** stops.

| What you see | What to do |
| --- | --- |
| **That code is not correct. Type the code Telegram sent again.** | Retype the code |
| **That password is not correct. Try again.** | Retype your two-step verification password |
| **Telegram did not accept this number. Check the country code and try again.** | Type the number with its country code, such as +31 |
| **Telegram asked you to wait before the next attempt. Try again later.** | Wait before trying again |
| **Telegram could not be reached. Check your internet connection and try again.** | Check your connection, then **Try again** |
| **Telegram could not finish signing in. Try again.** / **The Telegram account could not be signed in.** | Choose **Try again** |
| **The sign-in attempt expired before it finished.** | Choose **Try again** and finish the steps sooner |
| **This Telegram account is already signed in.** | It is in the list already |
| **You have reached the maximum number of Telegram accounts.** | Unlink an account you no longer need |

*Aeven signs in as your own Telegram account. The session and its downloads stay on this computer.* If Telegram cannot run on the device you are using, the page says **Telegram is not available on this device.** Each account's row shows its name, its @username and its number.

## Discord {#discord}

Choose **Add server**. The card says **Waiting for Discord…** — *Discord opens in your browser. Choose the server to add Aeven to, then come back here.* The server appears in the list as soon as Discord confirms; **Close** hides the card.

*Aeven adds its own Discord application to the server you choose. The bot token stays on Aeven’s servers and is never shown.* Each server's row shows its icon and name, and **Added by** with the person who added it.

A file Æven sends to Discord can be up to 10 MB. A larger one is refused before Æven asks you to approve the message.

## Pause or remove an account {#pause-or-remove-an-account}

Each row's switch pauses that account without unlinking it. The bin removes it; WhatsApp, Telegram and Discord ask first, with **Cancel** beside the button:

| Service | Control | It asks | What happens |
| --- | --- | --- | --- |
| Email | **Remove** | — | The mailbox is removed |
| WhatsApp | **Unlink WhatsApp** | **Remove Aeven from this number’s linked devices and delete its local messages?** | Æven leaves the number's linked devices and its local messages are deleted |
| Telegram | **Unlink Telegram** | **End this Telegram session and delete its local data?** | The session ends and its local data is deleted |
| Discord | **Remove server** | **Remove the Aeven bot from this server and delete its connection?** | Æven's bot leaves the server and the connection is deleted |

## When an account stops working {#when-an-account-stops-working}

The row says what happened:

| What you see | What to do |
| --- | --- |
| **The server rejected the password. Remove the account and add it again.** | The mailbox's password changed: remove it and add it again |
| **This number was removed from Linked devices on the phone. Unlink it here and link it again.** | Choose **Link a WhatsApp number** and link the same number again, for example after moving to a new phone. It takes its old place in the list and keeps its switch |
| **Telegram ended this session. Sign in again here to keep using this account.** | Sign in to that account again |
| **The Aeven bot is no longer in this server. Remove the connection here and add the server again.** | Remove the server, then add it again |

## Related

- [Connectors](/docs/connections/connected-apps)
- [What wakes a bot](/docs/automation/what-wakes-a-bot)
- [What Æven asks first](/docs/using/approvals)
