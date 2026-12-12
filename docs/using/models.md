---
title: Choose a model
description: Pick which AI model answers and how hard it thinks, choose the models that make images and video, and what to do when a model is unavailable.
---

# Choose a model

Æven is not tied to one AI model. A model is the engine that reads your request and writes the answer; Æven decides how to compose itself around it, and you decide which one answers.

## Start with the Æven models {#start-with-the-aeven-models}

The Æven models are included with the app and need no setup: they answer as soon as you are signed in, and your plan's credits pay for what you use. They are the recommended default — they are tuned for how Æven works, with its tools, approvals and long conversations, so a task that uses several steps and a few files behaves the way the rest of these pages describe.

If a model is all you want from Æven, you never have to open the pages on [providers](/docs/using/model-providers) or [subscriptions](/docs/using/model-subscriptions).

## Where the choice lives

The model is set in the message box, not in a settings screen — it belongs to what you are about to ask. Open **Settings** (the sliders button in the message box) and choose **Model & effort**, its last row, to open a small card beside it:

![The model control in the composer, open: Model and Effort](/img/app/model-menu.png)

*Model, and how hard it should think.*

- **Model** shows the model answering now — **Select model** if none is chosen yet, **Loading models…** while the list loads. Choose it to open the list of every model you can use, with the provider under each name and a search field at the top. A provider whose list could not be read appears as a row saying **Catalog failed to load:** and the reason, so you can tell it is missing rather than empty.
- **Effort** is how much reasoning the model spends before it answers. The levels are the ones that model offers, plus **Default**, which leaves it to the provider. Higher is slower and better on hard questions; lower is faster for small ones. A model that offers no levels shows no Effort row.

Prefer a button of its own? Set **Settings → General → Model selector location** to **In composer**, and a round **Model & effort** button sits beside the message box instead. **In menu**, the default, keeps it in the sliders menu. [Appearance and language](/docs/account/appearance-and-language)

Typing **/model** in the message box — listed as *Select the model for this conversation* — opens the same list.

## What a change applies to

A model you pick applies to this conversation from your next message on. It is also remembered as the model new conversations start with on this device, as long as this device can run it. Each device keeps its own default. Other conversations you already started keep the model they had until you change it there.

The model that answered is named in the conversation, so you can tell which one produced a result you liked.

## Images and video

Pictures and clips are made by their own models, chosen separately. In the message box, open **Settings** (the sliders button) and choose **Image model** or **Video model**; each opens a searchable list with the current choice marked. Typing **/image-model** or **/video-model** opens the same lists.

The list holds the image or video models of every provider and subscription you have connected, minus the ones you switched off for that provider. Your choice is kept for the next images or clips in every conversation. Until you choose, pictures are made with **Aeven Image Flash**. Æven sticks to your choice and uses another model for one picture only when you name it in your message, such as *"make this one with Aeven Image Pro"*. [Images and video](/docs/using/images-and-video)

## Adding more models

- **Your own API key**, an OpenAI-compatible gateway, or a model running on your own machine: [Add a model provider](/docs/using/model-providers).
- **A ChatGPT, Grok, Claude or GitHub Copilot subscription** you already pay for: [Use an AI subscription](/docs/using/model-subscriptions).

Whatever answers, the conversations, memory and connections stay where they were — they belong to Æven, not to the model.

## When a model is unavailable

If the model a conversation uses cannot run on this device — its provider was deleted, its key removed, its subscription signed out, or it is served only by another computer — Æven switches the conversation to the default model by itself and says so: **… isn't available here** — *This conversation now uses …*. Pick another model if you prefer.

If even that switch fails, the message box says **This model is unavailable — select one to continue**. Pick another model in the same control and send again.

A choice Æven cannot apply is refused on the spot: a **Selection failed** dialog gives the reason, and **OK** closes it. A message that fails later usually reports why too: a key that expired, a plan limit reached, or a service outage. [Fix a problem](/docs/help/troubleshooting) lists the common cases and what to do.

## Related

- [Add a model provider](/docs/using/model-providers)
- [Use an AI subscription](/docs/using/model-subscriptions)
- [Plugin settings](/docs/account/plugins) — which models helper agents may pick
- [Plans and credits](/docs/account/plans-and-credits)
- [What Æven remembers](/docs/using/memory)
