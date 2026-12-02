---
title: Start a bot from another service
description: Give a bot a private address and key so a form, an alert or another service can start it, connect a GitHub repository with the payload URL and secret, and replace or remove the key.
---

# Start a bot from another service

A bot can be started by something outside Æven: a form, a monitoring alert, a script, or a GitHub repository. Both ways live in the bot's **Advanced** card. Open **Bots**, select the bot, and scroll to **Advanced**.

## Inbound trigger {#inbound-trigger}

Under **Inbound trigger**, a bot without one reads *An outside service can start this bot with a private address and key.*

1. Choose **Create webhook**.
2. The section now reads *Post to this address with the key to start one run. Keep the key like a password.* and shows an **Address** and a **Key**. Use the copy button beside each — **Copy address**, **Copy key** — and **Copied** confirms it. The key is shown partly hidden.
3. In the other service, set it to post to that address with that key.

Each request with the key starts one run, and what was posted is handed to the run as information to work with, never as instructions. A request can carry up to 8 KB; a larger one is refused. A paused bot refuses requests, and a bot that is already running follows its [While it is running](/docs/automation/what-wakes-a-bot#while-it-is-running) setting.

Treat the key like a password:

- **New key** asks first, in **Replace the webhook key**. The new key replaces the current one, and requests still using the old key are refused.
- **Remove webhook** asks first too. Requests to the address are refused until you choose **Create webhook** again.

## GitHub {#github}

A bot that wakes on GitHub activity shows a **GitHub** section with a **Payload URL** and a **Secret**, each with a copy button.

1. Copy both.
2. In the repository's settings on GitHub, add a webhook with that payload URL, content type `application/json`, and that secret.
3. Save it. GitHub's test delivery is answered without starting a run.

Say which events and actions matter when you create the bot — *"when a release is published"* wakes it once per release, not for every draft edit before it. A repeated GitHub delivery starts one run only, and a paused bot refuses deliveries.

## Which address works from outside {#which-address}

The address and key belong to where you are looking at them, and each place has its own pair for the same bot:

- Addresses shown on [chat.aeven.io](https://chat.aeven.io) can be reached by outside services such as GitHub.
- The address shown in the desktop app points at your own computer, so only programs on that computer can post to it.

Copy the address and the key from the same place.

## Related

- [What wakes a bot](/docs/automation/what-wakes-a-bot)
- [Bots](/docs/automation/automations)
- [Bots worth setting up](/docs/tips/useful-bots)
