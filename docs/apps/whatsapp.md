---
title: WhatsApp messages from your app
description: Let the app you built remind clients on WhatsApp from your business number, stop when they say stop, and show you their answers — or let a bot do it from your own number.
---

# WhatsApp messages from your app

The app you built can send WhatsApp messages by itself, for example to every client who has not been in for four weeks. There are two ways. Choose by how many people you write to.

| | From your business number | From your own linked number |
| --- | --- | --- |
| Good for | Reminders to all your clients | A few people who know you |
| Who sends | Your app, with every computer off | A [bot](/docs/automation/automations) of yours |
| What you need | An account for businesses with Meta, the company behind WhatsApp | Your number linked to Æven |
| Costs outside Æven | Meta charges for each reminder | None |
| To know | Meta approves the text of the reminder first | WhatsApp can block a number that sends many messages people did not ask for |

## From your business number

Ask in the conversation where you built the app:

> Send every client who has not been in for four weeks a WhatsApp reminder, between 10 and 12 in the morning. Let them reply STOP, and show me what they answer.

### What you set up with Meta

Æven guides you through it one step at a time. Allow some time for it: this is the longest set-up of anything on these pages.

1. A business account with Meta, with WhatsApp added, your business's phone number and a payment method. **Check before you use a number that is already in the WhatsApp app: it may stop working there.**
2. Keys from Meta, which Æven tells you where to find. You paste them in the conversation; Æven stores them safely and does not show them again.
3. The text of the reminder, such as *"Hi Anna, it has been a while! Would you like to come by again? Reply STOP for no more reminders."* Meta approves it first, usually within a day.

### What the app does

- **It asks permission.** Only clients who agreed get a reminder; the law and WhatsApp both require it. Æven adds a box to your booking form that clients tick themselves.
- **It stops when asked.** Someone who replies STOP gets no more reminders until they agree again.
- **It reminds once.** A client gets one reminder for each visit, and none when they already have an appointment.
- **It shows you everything.** Your own screen lists who is due, what was sent, what failed and why, and what clients wrote.
- **You can answer from that screen** within 24 hours of a client's last message. The app can also answer with free times and your booking page, if you ask for that.

Before the first reminders go out, Æven shows you the list of people who would get one and waits for your yes.

## From your own linked number

1. Link your number under **Settings → Connectors → WhatsApp**. [Link a WhatsApp number](/docs/connections/email-and-chat-accounts#whatsapp)
2. In the conversation where you built the app, ask for a bot:

> Every Monday at 10, look in this app for clients who have not been in for a month and agreed to messages. Send each a short, friendly WhatsApp from my number, and note in the app that they were reminded.

3. Read the bot before you confirm it: confirming lets it send those messages without asking each time. [What a bot may do](/docs/automation/bot-permissions)

## When reminders do not arrive

| What you see | What it means |
| --- | --- |
| Nothing is sent at all | Meta has not approved the text yet, or a key has expired. Ask Æven to check; the clients stay on the list |
| One reminder failed | Your screen shows the reason, such as a number that has no WhatsApp |
| A client is not on the list | They did not agree, said stop, have an appointment, or their number has no country code, such as +31 |

## Related

- [Build an app](/docs/apps/build-an-app)
- [Email and chat accounts](/docs/connections/email-and-chat-accounts)
- [Bots worth setting up](/docs/tips/useful-bots)
