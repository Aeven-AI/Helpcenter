---
title: What Æven remembers
description: What Æven keeps between conversations, how to read, edit, forget or import it in Settings → Memory, and the standing facts it always knows.
---

# What Æven remembers

Æven keeps useful knowledge between conversations so you do not repeat yourself: who you are, how you like things done, what your projects are, and ways of working that went well.

## How it remembers

Memory fills in as you work. When an exchange finishes, Æven reads it and keeps what is worth knowing later — a preference you mentioned, a fact about a project, a lesson from something that went wrong. You do not have to ask; you can, though: "remember that this client prefers short updates" saves it straight away.

Before it answers each message, Æven looks up what it remembers that fits, and uses it. It does not quote memory back at you or say where it came from unless you ask how it knows something.

The conversation itself stays in that conversation's own history. Memory holds what is worth carrying over, not a copy of everything said.

## Settings → Memory

Open **Settings → Memory** to see what Æven has kept. The tabs divide it by kind:

| Tab | What it holds |
| --- | --- |
| **About you** | Your preferences and facts about you |
| **Projects** | What it knows about your projects, grouped by project folder; memories whose folder it cannot tell go under **Unknown project** |
| **Knowledge** | General knowledge and experience it picked up while working, marked **Knowledge** or **Experience** |
| **Capabilities** | Procedures it learned: ways of doing multi-step work faster next time |
| **Standing facts** | Short statements you wrote, sent with every message |

**Search memories** at the top of a tab narrows it; **Load more** brings in the next page. A memory marked **Still being summarized** was just captured and is still being written up.

## Change or forget a memory

Open a memory to see more of it:

- **You said** — your own words, when the memory was summarised from them.
- **Details** — its **Kind**, **When** it was kept, and the **Project** folder it belongs to.
- **Show conversation** — opens the conversation it came from. If that conversation is gone, the page says **That conversation is no longer in this app.** A conversation deleted for good takes the memories learned in it with it. [Delete and restore conversations](/docs/using/trash)
- **Edit** — rewrite it, then **Save**.
- **Forget** — remove it, after **Forget this memory?**
- **Always remember** — make it a standing fact, below.

Changes apply from your next message on; a reply already being written keeps what it had.

## Standing facts

A recalled memory is found by searching, and a search can miss. A standing fact is never missed: it goes into every message you send, so Æven knows it before it looks anything up. Use them for what is always true — "My timezone is Europe/Amsterdam", "I write in British English".

Only you add them. Type one under **Add a standing fact** and choose **Add**, or open a memory and choose **Always remember** — it then says **Now in every request.** Each fact shows when it was confirmed, with **Edit** and **Remove** beside it.

**Remove** asks **Remove this standing fact?** before it goes.

There is room for a limited amount of text: the tab shows how much is used (**… of … characters used**) and the limit for each fact (**Up to … characters each**). If a fact is refused, the tab says why:

| What you see | What to do |
| --- | --- |
| **Too long: one standing fact holds at most … characters.** | Shorten it, or split it into two facts |
| **No room left: … characters are used. Remove one first.** | Remove a fact you no longer need, then add the new one |
| **That statement is empty.** | Type the fact before you choose **Add** |
| **That standing fact is already gone.** | It was removed meanwhile, for example on another device; nothing to do |

## Learned procedures

When Æven finishes multi-step work it could do faster next time, it learns how and lists it under **Capabilities**, with when it was learned. Open one to read **What Aeven recalls** — the summary it uses to recognise when the procedure fits — and, under **Procedure**, the steps themselves.

**Search procedures** at the top narrows the list. **Edit** rewrites the summary, **Show conversation** opens the work it was learned from, and **Forget** removes it after **Forget this procedure?** A procedure is offered only when a request matches it.

## Bring memory from another assistant

**Import memory**, at the top of **Settings → Memory** — *Bring in memories from another assistant.* — brings in what ChatGPT, Claude, Gemini or Grok knows about you. The info button beside it, **How importing works**, sums up the steps below.

1. Download your data export from that assistant (a .zip file), or save one conversation as a file.
2. Choose **Import** and pick the file.
3. Æven opens a new conversation with the file attached and the message *Import my memory from this file.* It reads through it there and saves what it learns about you as memories.

Only the text is used; images, audio and other files in the export are left out. Files Æven can take are .zip, .json, .jsonl, .md, .txt, .html and .csv. If the import cannot start, the row says why:

| What you see | What to do |
| --- | --- |
| **No conversations were found in this file.** | Pick the export itself, or a file that holds a saved conversation |
| **This file is too large to attach.** | Export a smaller part, or save just the conversations you need |
| **This type of file cannot be imported.** | Use one of the file types above |
| **The file could not be handed to Æven. Try again.** | A passing failure; choose **Import** again |

## Filter memories {#filter-memories}

**Settings → Appearance → Filter memories** changes how Æven picks from what it found. Off, the default, it receives everything memory turned up and decides what matters while it answers. On, it makes one extra model call first to keep only the memories that fit your message: more selective, but each answer starts about a second later.

## Keeping something out

There is no switch that stops Æven remembering. To keep something out of later conversations, forget it here. To change how Æven talks with you in general, write it as an instruction in **Settings → Personalization** instead; what you write there outranks what Æven infers. [How Æven talks to you](/docs/account/personalisation)

## Who can read it

Memory belongs to your account, so it is there on each device you sign in on. Æven does not read it: no one at Æven opens your memory, and access to the systems that hold the synced copy is limited to the people who run the service and is logged.

The copy that keeps your devices in step is encrypted, and you can turn on [end-to-end encryption](/docs/account/encryption) so that the key stays on your own devices. [Your data](/docs/account/your-data) says where each copy lives; the [Privacy Policy](/docs/privacy) says what leaves your computer.

## When memory does not load

**Memory didn't start. Restart Aeven to bring it back; your saved memories are safe.** — quit Æven completely and open it again. **Could not load this right now** with **Retry** is a passing failure; try again. So is **That did not work. Try again.** under an edit, a forget or a standing fact that did not go through.

## Related

- [How Æven talks to you](/docs/account/personalisation)
- [Your data](/docs/account/your-data)
- [The message box and attachments](/docs/using/chat-and-attachments)
