---
title: Websites and web apps
description: Ask Æven for a website or app with bookings, sign-in and a screen only you can open, watch it run beside the chat, and publish it on its own address.
---

# Websites and web apps

Æven builds working websites and web apps, not just single pages: a salon site where clients book an appointment, a shop with an order list, a sign-up form, a dashboard. You describe it in a conversation, it runs beside the chat while Æven builds it, and when you are happy you publish it on an address of its own.

## Ask for it

Say what the site does for your visitors and what it does for you. Mention the pages, what people can do on them, and anything you want to keep, such as bookings or orders. A price list or a photo you attach goes straight into the site.

Vague: *"a website for my salon"*.
Concrete: *"a website for my waxing salon Zenwax: a home page, a price list from the attached sheet, online booking with the opening hours, and an agenda only I can see where I confirm or decline bookings."*

Before it starts, Æven says in one sentence what it is building the app with. If the site needs photos and you have not said where they come from, it asks once: stock photos, or pictures it generates. You never need to run a command or read code: Æven does every technical step and tells you what it built in plain words. Each new site gets a folder of its own.

## Watch it run

The app opens in the [Files panel](/docs/using/files-panel) beside the conversation, working, and it reloads each time Æven changes it. Click through it as a visitor would and say what to change: *"the hero photo full screen, bigger headings, booking button in the top right"*.

Each answer that builds or changes the app ends with a card named after it. **Preview** opens the app beside the conversation, and the conversation's address then opens it there too, so a reload or a copied link comes back to it. **Details** lists the files the answer changed.

Above the app, **Page path** shows which page you are on (**Homepage** for the first), a list of its other pages, and **Reload page**. On Æven Web, **Open in browser** opens it in a tab of its own.

## Go back to an earlier version

Before each answer, Æven keeps the app as it was. In the Files panel's ⋯ menu, **Earlier versions** lists them, with the files each one changed; **Restore this version** puts the whole app back as it was then. Up to 30 versions are kept, on the desktop and on Æven Web.

## Bookings, orders and sign-ups that last

When the app keeps something — bookings, orders, messages, members — Æven gives it its own database in Æven's cloud. What one visitor saves, you and other visitors see, and a screen such as a booking calendar updates by itself. Æven sets this up; you never see tables or settings.

Ask for the screens you need to run it, not just the ones visitors see: *"an agenda of today's bookings"*, *"a list of new orders"*. Æven protects them so that only you, signed in with your Æven account, can open them.

## How visitors sign in

An app that needs visitors to sign in offers one or both of these:

- **A link by email**, on a screen in the app's own design. The visitor types their address, opens the link in their mail, and lands back in the app, signed in.
- **Continue with Æven**, which opens Æven's own page **Sign in to** followed by the app's name. It reads, for example, *"Zenwax (https://zenwax.aeven.app) will receive your name and email address."*, with **Continue** and **Cancel** below. **Continue** returns the visitor to the app, signed in; **Cancel** returns them without signing in. Someone who has already said yes to the app goes straight back to it next time.

A visitor without an Æven account creates one on the way.

Æven asks before it runs anything that would delete data from the app's database, such as removing a table: *Run SQL that can delete data in the database of the app …*.

The app can also keep files visitors upload, such as photos: up to 50 MB a file and 2 GB for the whole app.

## Mail, payments and other services

The app can send mail of its own, from its own name:

- **When someone books, orders or signs up**, the person who filled in the form and you each get a mail, with no sign-in needed. Your copy replies to them.
- The mail can carry a link to confirm, and a link to change or cancel what they booked or ordered.
- Mails take the app's colours.
- Mail to you goes to your business address once that address has confirmed a link Æven mails to it. Ask for an admin screen where you can change the address and send the confirmation again.
- A signed-in visitor can be sent a reminder, up to 90 days ahead.

An app can mail only the person who filled in its form, its signed-in visitors, and you, and each app has a daily limit.

For payments, maps or another outside service, Æven walks you through it: which website to open, which button to press and which key to copy. You paste the key in the conversation; Æven stores it safely, keeps it out of the app's files and does not show it again.

## Publish it

With the app open in the Files panel, press **Publish** at the top. **Ready to put your site live?** shows the **Website address** it will get, ending in `.aeven.app`; **Change the name** (the pencil) picks another one, of at least 3 lowercase letters, numbers or hyphens. Press **Publish** to put it live; the address is copied for you.

Once it is live the button reads **Published**. Open it again: it says when you last published, and beside the address are **Change the name**, which renames a live site too, and **Copy link**.

- **View app** opens the live site. Once the app's files have changed since you published, the button reads **Update app** instead and publishes the changes.
- **Unpublish** takes the site down.

Visitors see the version you published. After you have published once, Æven publishes the changes it makes itself once they work, and tells you; the first publish is always yours.

When publishing does not work, **That didn’t work** gives the reason, such as **That name is taken.** An app made on your computer is published by that computer: from Æven Web you see **Open Æven on … to publish this app.** while it is off.

### Share it privately

To show a page only to certain people instead of everyone, press the **Share** button beside **Publish**. Type an **Email address** and choose **Invite**: only the people you invite, signed in with their Æven account, can open the page. Someone without an account yet shows as **Invited, no Æven account yet**. **Remove** takes someone off the list, and **Copy link** copies the page's address to send them.

### Download the source

The Files panel's ⋯ menu on an app offers **Download source**: a zip of the app's folder, without secret settings files, installed packages or build output.

## Deleting the conversation

A conversation that made an app you published cannot be deleted until you unpublish it: **Unpublish the app first** offers **View** and **Unpublish**. When a conversation is deleted for good, an app it made that was never published goes with it, database included. [Delete and restore conversations](/docs/using/trash)

To give an app, with its address and data, to someone else, transfer its project. [Send, transfer or share a project](/docs/using/share-a-project#transfer)

## In a web chat or on your computer

In a web chat, Æven builds the app in Æven's cloud from a fixed set of building blocks, so each change shows in a moment. An app that needs other building blocks, or a project you already have, is built in Æven Desktop on your own computer, where Æven can install what it needs. There, a new app starts as a copy of a ready-made template, so it runs within a second or two. [Your desktop from Æven Web](/docs/using/desktop-from-web)

An app made on your computer opens on your other devices and on Æven Web too, as it was last built, even while that computer is off.

## Related

- [The Files panel](/docs/using/files-panel)
- [Send, transfer or share a project](/docs/using/share-a-project)
- [Files Æven created or edited](/docs/using/produced-files)
- [Images and video](/docs/using/images-and-video)
- [Where your work lands](/docs/using/where-your-work-lands)
