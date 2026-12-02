---
title: Context and Compact
description: How much of a conversation the model can hold, what Æven does as it fills up, and when to compact it yourself.
---

# Context and Compact

The model can only hold a certain amount of text at once: its **context**. Everything in a conversation — your messages, the answers, the files Æven read, the output of its commands — takes up part of it. Long conversations fill it up.

## See how full it is

Open the **Settings** button (the sliders, beside **+** in the message box). Its first row shows a ring and a percentage: how much of the context this conversation is using.

![The Settings popup in the message box: the context reading with Compact and Details beside it, Image model, Video model, System voice and the permission mode](/img/app/composer-settings.png)

*The percentage is how much of the conversation Æven is holding in mind.*

Click the row for two choices:

- **Compact** condenses the conversation now (see below).
- **Details** shows the reading as a bar, headed for example **42% of context used**, split into what the space is taken by: **System prompt** (Æven's own standing instructions), **Tools** (what it can use), and **Messages** (the conversation itself).

Models hold different amounts, so the same conversation can read differently after you [switch models](/docs/using/models).

## What Æven does on its own

As a conversation approaches the limit, Æven condenses it automatically: the older part is replaced by a summary, and the recent part is kept word for word. The conversation shows **Compacting context…** while it happens, then **Context compacted** with how much history was condensed, such as **Compacted 48 history items (~30,000 tokens)**. **View compaction summary** shows exactly what Æven kept; **Compaction summary unavailable** means there is no summary to show.

You do not need to do anything. The conversation carries on, and what was condensed stays visible on screen; only Æven's working copy is shorter.

## Compact by hand

Choose **Compact**, or type `/compact`, to condense right away. It is worth doing when:

- one long phase of work is finished and a new one starts in the same conversation;
- answers start missing things that were said long ago;
- you want room before a large file or a long task.

Compacting costs one extra request, and details can be lost in a summary. When the subject changes completely, a new conversation is usually better than a compacted old one.

## When a conversation is too long {#too-long}

If even a condensed conversation does not fit, the answer stops with **This conversation has gotten too long**. Choose **Try again**, or start a new conversation and bring over what matters — mention the old one with `@` so Æven can look at it. [Commands and mentions](/docs/using/commands#mention)

## Related

- [The message box and attachments](/docs/using/chat-and-attachments)
- [Follow what Æven does](/docs/using/follow-the-work)
- [Choose a model](/docs/using/models)
