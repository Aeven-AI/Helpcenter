---
title: What Æven asks first
description: The approval card, what Reject, Allow once and Allow for this session do, and the permission modes that decide how often Æven asks.
---

# What Æven asks first

Æven can read files, run commands, open pages, and act in your connected apps. Before anything that goes beyond what you have allowed, it stops and asks. How often that happens depends on the conversation's [permission mode](#permission-modes).

## The approval card

A request for permission takes the place of the message box, headed **Waiting for approval**. Its first line names the action in plain words, for example:

- **Send a Gmail message**, or another action in a [connected app](/docs/connections/connected-apps);
- what Æven is about to do on a website for you, followed by the site's name: **Post this reply on**, **Post this comment on**, **Post this edit on**, **Publish this post on**, **Repost this on**, **Send this message on**, **Send this email on**, **Send this invitation on** or **Submit this form on**. [Browser](/docs/using/browser)
- that a command **asks for more access than the current mode allows**;
- **Allow Aeven to set up computer use?**, the first time Æven is to use the apps on a Mac. It asks even in **Full access**. [Computer use](/docs/using/computer-use)

Below it, the details show what exactly would happen: the command to be run, or the message with its **To**, **Subject** and **Message**, and on a website the **Action** that would send it, such as **Press Enter** or **Click "Send"**. Read them before you answer.

## Answering

| Button | What it does |
| --- | --- |
| **Reject** | The action does not happen. Æven is told, and continues with what it may do or looks for another way |
| **Allow once** | This action happens, this once. Your permission mode does not change |
| **Allow for this session** | The action happens, and similar ones in this conversation do not ask again. Offered only for some actions |

When only **Reject** and **Allow once** are offered, the line above the buttons reads **Allowing applies to this one call; your permission mode does not change.** When **Allow for this session** is offered, that line says exactly what it would cover:

| Kind of action | Allowed for the rest of the conversation |
| --- | --- |
| An action in a connected account | The same operation in that account, with other recipients and content. Other operations still ask |
| A specific action | That action, repeated |
| A command needing wider access | Any command taking that wider access |
| A command run as administrator | Any command run as administrator |
| Sending or posting on a website | Sending, posting and submitting on that website. Other websites still ask |

None of these change your permission mode, and none carry over to other conversations.

You cannot type while the card is showing. If you are unsure, **Reject**, then ask in the conversation what the action was for; Æven can ask again. Nothing is lost by saying no.

## Permission modes {#permission-modes}

Every conversation has a permission mode, which decides what Æven may do without asking:

| Mode | What Æven may do on its own |
| --- | --- |
| **Read only** | Read and look around. Anything that would change something asks first |
| **Ask for approval** | Work freely inside the conversation's workspace folder. Going beyond it — outside the folder, as administrator, or sending on your behalf — asks first. The default |
| **Full access** | Anything: change any file and run any command, inside or outside your workspace, with no approval cards at all |

**Ask for approval** suits almost everything. **Read only** is useful when you only want answers about your files, not changes. Keep **Full access** for a task you trust completely.

### Change it for this conversation

Open the **Settings** button (the sliders, beside **+** in the message box). Its last row shows the current mode with a shield; click it and pick another. You can also type `/permission` and pick the mode. The change applies to this conversation only.

### Choose the mode new conversations start with

In the desktop app, **Settings → General → Permission mode** (**Choose the default permission mode for new sessions**) sets the mode every new conversation starts in. Conversations that already exist keep theirs.

### Turning on Full access

Choosing **Full access**, in either place, first asks **Enable Full access?** and explains that it removes the boundary and stops approval prompts. Tick **I understand the risks and want to continue**, then **Enable Full access**; **Cancel** leaves the mode as it was.

## Bots

A bot acts in the accounts it was given without asking, and other approvals are asked in its run when you are there to answer. [What a bot may do](/docs/automation/bot-permissions)

## Related

- [Answer Æven's questions](/docs/using/questions)
- [Your data](/docs/account/your-data)
- [Fix a problem](/docs/help/troubleshooting)
