---
title: Build an app
description: Describe an app in one sentence and Æven builds it — a website, a web app or a phone app for iPhone and Android, with sign-in, a database, AI that reads photos, payments and WhatsApp messages.
---

# Build an app

Describe an app in one sentence and Æven builds it: the screens, the sign-in, the place where its data is kept, and the AI inside it. It runs beside the conversation while you talk about it, and you never see code. When it is right, you put it on the web, on your phone, or in the app stores.

> Make a calorie tracker for my phone. I take a photo of my meal, it estimates the calories and protein, I can correct them, and I see my total for the day.

That sentence is enough. Æven picks a name and a look, builds everything the request implies, and shows you the app working. Then you say what to change.

## A website or a phone app?

| | [Website or web app](/docs/using/web-apps) | [Phone app](/docs/apps/phone-apps) |
| --- | --- | --- |
| Good for | Something people find and open by its address: a business site, bookings, a shop, a dashboard | Something people carry and use every day: a tracker, a diary, a tool for your team on the road |
| Runs on | Any browser, on a computer or a phone | iPhone and Android, from one project |
| How people get it | You **Publish** it at an address ending in `.aeven.app` | You **Install** it on your own phone, then **Launch** it in the App Store and Google Play |
| Costs outside Æven | None | Apple and Google each ask for a developer account of your own to be in their store |

If your request leaves it open, Æven asks once which of the two you want.

## What an app can do

| Your app can | For example | Read more |
| --- | --- | --- |
| Keep data | Bookings, orders, meals, members, with screens only you can open | [Data that lasts](/docs/using/web-apps#data) |
| Let people sign in | With Google, X, Apple or email | [How people sign in](/docs/using/web-apps#sign-in) |
| Understand photos and text | Calories from a photo of a meal, the total on a receipt | [AI in your app](/docs/apps/ai-in-apps) |
| Make pictures | Show a client with another haircut | [AI in your app](/docs/apps/ai-in-apps#pictures) |
| Take payments | Sell products, or a monthly subscription, through Stripe | [Take payments](/docs/apps/payments) |
| Send WhatsApp messages | Remind clients who have not been in for four weeks | [WhatsApp messages from your app](/docs/apps/whatsapp) |
| Send mail | A confirmation for each booking, with a link to cancel it | [Mail](/docs/using/web-apps#mail) |
| Work by itself | Reminders every morning, a summary every Monday | [Work at set times](#set-times) |

You can ask for any of these at the start or add them later: *"let people pay when they book"*, *"let me add a meal with a photo"*.

## Ideas to start from

> A website for my hair salon with my price list, online booking, and an agenda only I can see. Clients can say when they want to come in their own words.

> A phone app for my team to log expenses: photograph the receipt, read the shop, date and amount, and let me see everyone's total per month.

> A shop for my ceramics with six products, payment by card, and a list of orders to send.

> A members' area for my yoga studio with a monthly subscription, and videos only members can open.

> A habit tracker for my phone with a reminder every evening and a streak I do not want to lose.

## Say what matters

- **Who uses it, and what they come to do.** "Clients book a treatment", "my drivers fill in their hours".
- **What you need to see.** Ask for your own screens too: today's bookings, new orders, who paid.
- **What you already have.** Attach your logo, price list or photos, and they go into the app.
- **What it should feel like.** "Calm and light, big photos" is enough.

Then use the app and say what to change, one thing or ten at once. Every answer keeps the version before it, so you can always [go back](/docs/using/web-apps#go-back-to-an-earlier-version).

## Work at set times {#set-times}

An app can do something by itself at times you choose, with every computer off: *"every morning at 9, mail me today's bookings"*. Say what it should do and when. The shortest time between two runs is five minutes.

For work that needs judgement, or your own accounts, use a [bot](/docs/automation/automations) instead. A bot of yours can read and change your app's data:

> Every Monday at 10, look in my salon app for clients who have not been in for a month, and draft a personal message for each one.

Ask for the bot in the conversation where you built the app, so Æven can tell the bot which app to use.

## Who can see what

Æven protects each app's data so that people see their own and only you see everyone's. Before you publish an app that keeps other people's data, ask: *"who can see what in this app?"* Æven checks what can be reached without signing in and tells you. Try it yourself as well, in a private browser window where you are not signed in.

Secret keys, such as the one from Stripe, are stored outside the app's files. If one does end up in a file, the app cannot be published until Æven has moved it: **This app’s files hold a secret key that everyone could read. Ask Æven to move it to the server, then publish again.**

Other people's names, phone numbers and photos are personal data. You are responsible for having their permission and for following the privacy rules where you live.

## Related

- [Websites and web apps](/docs/using/web-apps)
- [Phone apps](/docs/apps/phone-apps)
- [AI in your app](/docs/apps/ai-in-apps)
- [Send, transfer or share a project](/docs/using/share-a-project)
