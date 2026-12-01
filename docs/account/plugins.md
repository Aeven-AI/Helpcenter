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

A value you changed is marked **Overridden**; **Reset to default** beside it returns it to the shipped value when you save. A number field left empty also uses the default. If Æven does not accept a value, the card says so and keeps what you typed, so you can correct it.

## The cards

| Card | What you can change |
| --- | --- |
| **Shell** | Limits on every command Æven runs: **Command timeout (ms)**, how long one command may run before it is stopped, and **Output cap per stream (bytes)**, how much output is kept in memory — anything beyond it is saved to a temporary file rather than lost |
| **Agent loop** | **Parallel tool calls**: how many actions Æven may carry out at the same time when they do not depend on each other |
| **Subagent** | **Allow agents to choose models for subagents**, below |
| **Subagent nesting** | **Allow subagents to start subagents**, below |
| **Session search** | **Search session contents**: on, the search field in the sidebar also looks inside your conversations; off, it matches only session and workspace names. [The sidebar](/docs/using/sidebar#search) |
| **Web search** | **Max searches per request**: how many times one request may search the web before it has to answer. The card also shows whether a search key is configured — searches run through your Æven account, so leave **API key** and **Endpoint** as they are |

## Helper agents and their models

Æven can hand part of a task to a helper agent — a subagent — that works on its own piece and reports back. [Helper agents](/docs/using/helper-agents)

By default a helper uses the model it was set up with, or the model of the conversation that started it. Turn on **Allow agents to choose models for subagents** and Æven may pick a provider, model and effort for each helper — but only from the models you tick under **Models agents may choose**. Choose at least one, then **Save**. The setting applies to conversations started after you save. Turned off again, your ticked models are kept for next time.

A model you ticked that is no longer available — its provider was removed, or its subscription signed out — is listed under **Saved but currently unavailable**, so you can untick it.

**Allow subagents to start subagents** lets a helper hand part of its own work to another helper. Off, the default, a helper finishes its task itself and only the main conversation starts helpers.

## Related

- [Choose a model](/docs/using/models)
- [The sidebar](/docs/using/sidebar)
- [Work that keeps running](/docs/using/background-jobs)
