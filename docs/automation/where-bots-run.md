---
title: Where a bot runs
description: Æven Cloud or one of your computers — how Æven decides, how to choose a place yourself, and what happens to a bot on your computer while Æven is closed.
---

# Where a bot runs

Each bot shows **Runs on** on its card. Where it runs decides whether it keeps working while your computer is off.

## Æven Cloud or your computer

- A bot that needs nothing from your computer — only the web and your connected accounts — runs in **Æven Cloud**, so it keeps working while your computer is off.
- A bot that uses your files, your browser or your apps runs on **your computer**, while Æven is open there. Its page says which it needs: *This bot runs on your computer because it uses your browser.*

What a bot needs from your computer is shown when you [create it](/docs/automation/create-a-bot), and you confirm it with the task.

| **Runs on** shows | Meaning |
| --- | --- |
| **Æven Cloud** | It runs in the cloud |
| **Your computer** | It runs on a computer of yours with Æven open |
| A computer's name | You chose that one computer |
| **Your computer (not set up)** | It needs a computer, and none of yours runs Æven yet. [Install the app and sign in](/docs/getting-started/install-and-sign-in) |

Under **Runs on** in its **Advanced** card, the bot's page says why in one sentence:

| The page says | When |
| --- | --- |
| *This bot runs in Aeven Cloud, so it keeps working while your computer is off.* | It runs in Æven Cloud |
| *This bot runs on your computer because it uses your browser. It runs while Aeven is open there.* | It needs your files, your browser or your apps |
| *This bot runs on your computer while Aeven is open there.* | It needs nothing from your computer, but your account has no Æven Cloud to run it |
| *You keep this bot on your computer. It runs while Aeven is open there.* | You asked for it to run on your computer |
| *This bot runs on Studio Mac while Aeven is open there.* | You chose one computer |
| *None of your computers runs Aeven yet. Install the Aeven app and sign in to run this bot.* | It needs a computer, and none of yours runs Æven yet |

If you have not chosen a place yourself and Æven Cloud misses a scheduled run, one of your computers with Æven open can run it instead. Æven Cloud runs up to 16 of your bots at once.

## Choose where it runs {#choose}

1. Open the bot and scroll to **Advanced**. Under **Runs on**, choose **Choose where it runs**.
2. **Where this bot runs** lists **Æven Cloud** first, then each of your computers; one without a name shows as **Unnamed device**. **Current** marks where it runs now.
3. Choose a place. The dialog closes and the bot's page names it, for example *This bot runs on Studio Mac while Æven is open there.*

Each place says whether it can take the bot:

| Status | Meaning |
| --- | --- |
| **Runs even when your computers are off** | Æven Cloud can take it |
| **This computer** | The computer you are on |
| **Online**, **Offline**, **Last seen 2 h ago** | Another computer, and when it was last connected. An offline computer can be chosen; the bot runs there once it is back |
| **Needs your files** (or your browser, your apps) | The place cannot give the bot what it uses, so it cannot be chosen. Æven Cloud never takes a bot that needs your computer |
| **Update Aeven there to run bots** | That computer's Æven is too old to run bots |

If the computer a bot was placed on leaves your account, the page reads *The desktop this bot ran on is no longer on your account. Choose where it runs.*

If you choose **Run now** somewhere the bot cannot run, Æven says so — for example *This bot needs your computer. Run it from Aeven on that computer.*

## While Æven is closed {#while-aeven-is-closed}

A bot that runs on your computer needs Æven running there. With **Settings → General → Run in the background** on — the default — closing the window does not stop it; quitting does. [The desktop app](/docs/account/desktop-app#running-in-the-background)

If the computer was asleep or Æven was closed at the scheduled time, the bot catches up only when it is back **within 15 minutes**. Later than that, the run is marked **Skipped** and the bot waits for its next time; several missed times never pile up into several runs. A bot that must not miss its time should run in Æven Cloud.

## Related

- [Bots](/docs/automation/automations)
- [Create or change a bot](/docs/automation/create-a-bot)
- [How your devices work together](/docs/using/devices-together)
- [Install and sign in](/docs/getting-started/install-and-sign-in)
