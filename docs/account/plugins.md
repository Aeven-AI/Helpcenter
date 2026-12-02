---
title: Plugin settings
description: The parts of Æven you can tune — content search, web search, helper agents, and the limits on commands — and how saving and resetting a setting works.
---

# Plugin settings

Æven is built from parts, and a few of them have settings you may want to change: whether the sidebar searches inside conversations, how many web searches one request may make, whether helper agents may choose their own model. They are collected in **Settings → Plugin settings**, one card per part.

Most people never need this page. Everything on it works as shipped.

## Change a setting

1. Open **Settings → Plugin settings**.
2. Open a card (**Show settings**).
3. Change what you want. The card is marked **Unsaved** until you decide.
4. Choose **Save** to keep the change, or **Discard** to go back.

A value you changed is marked **Overridden**; **Reset to default** beside it returns it to the shipped value when you save. A number field left empty also uses the default; one holding anything other than a number says **Enter a number, or leave blank to use the default.** If Æven does not accept a value, the card says **The deployment did not accept these values; they were left for you to correct.** and keeps what you typed, so you can correct it.

## The cards

Each card has a one-line description under its name, quoted below.

| Card | What you can change |
| --- | --- |
| **Shell** — *Limits every command the agent runs.* | Limits on every command Æven runs: **Command timeout (ms)**, how long one command may run before it is stopped, and **Output cap per stream (bytes)**, how much output is kept in memory — anything beyond it is saved to a temporary file rather than lost |
| **Agent loop** — *How the agent dispatches tool calls.* | **Parallel tool calls**: how many actions Æven may carry out at the same time when they do not depend on each other |
| **Subagent** — *Control which models agents may choose for subagents.* | **Allow agents to choose models for subagents**, below |
| **Subagent nesting** — *Let subagents start subagents of their own.* | **Allow subagents to start subagents**, below |
| **Session search** — *Search message content from the session sidebar.* | **Search session contents**: on, the search field in the sidebar also looks inside your conversations; off, the card says **Only session and workspace names are matched.** [The sidebar](/docs/using/sidebar#search) |
| **Web search** — *The search provider of Æven.* | **Max searches per request**: how many times one request may search the web before it has to answer. The card also shows whether a search key is set, **A key is configured.** or **No key is configured; search is unavailable until one is.** Searches run through your Æven account, so leave **API key** and **Endpoint** as they are |

## Helper agents and their models

Æven can hand part of a task to a helper agent — a subagent — that works on its own piece and reports back. [Helper agents](/docs/using/helper-agents)

By default a helper uses the model it was set up with, or the model of the conversation that started it. Turn on **Allow agents to choose models for subagents** and Æven may pick a provider, model and effort for each helper — but only from the models you tick under **Models agents may choose**. Choose at least one, then **Save**. The setting applies to conversations started after you save. Turned off again, your ticked models are kept for next time.

A model you ticked that is no longer available — its provider was removed, or its subscription signed out — is listed under **Saved but currently unavailable**, so you can untick it.

| What the card says | What to do |
| --- | --- |
| **Models could not be loaded.** | Choose **Retry** beside it |
| **Some model providers could not be loaded; saved choices remain removable.** | Some providers' models are missing for now; your ticked models stay and can still be unticked |
| **No model provider currently advertises a model.** | No provider lists a model at the moment; [add a provider](/docs/using/model-providers) or [sign in to a subscription](/docs/using/model-subscriptions) |
| **Select at least one model before saving.** | Tick a model, or turn the switch off |
| **Settings changed elsewhere. Discard your draft and try again.** | The card was saved from another window or device meanwhile; choose **Discard** and make your change again |

**Allow subagents to start subagents** lets a helper hand part of its own work to another helper. Off, the default, a helper finishes its task itself and only the main conversation starts helpers.

## Related

- [Choose a model](/docs/using/models)
- [The sidebar](/docs/using/sidebar)
- [Work that keeps running](/docs/using/background-jobs)
