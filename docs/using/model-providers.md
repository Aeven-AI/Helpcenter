---
title: Add a model provider
description: Connect a provider with your own API key, an OpenAI-compatible gateway or a model on your own machine, choose which of its models appear, and remove it again.
---

# Add a model provider

Your own key is a first-class way to run Æven, not a workaround. A provider you add here puts its models in the model list beside the [Æven models](/docs/using/models#start-with-the-aeven-models), and you pick between them in the message box as usual.

Everything on this page happens in **Settings → Providers**. With nothing added yet, the page says **No API-key providers yet. Add one to make its models available.** A subscription you already pay for is signed in further down the same page: [Use an AI subscription](/docs/using/model-subscriptions).

## Add a provider Æven knows

1. Open **Settings → Providers** and choose **Add provider**.
2. Pick the provider from **Choose a provider**. **Search providers** narrows the list.
3. Paste your key into **API key**.
4. Choose **Apply**.

The provider is listed with **Connected with an API key** under its name, and its models are in the model list from your next message. No restart is needed.

The line under a provider's name says how it signs in:

| Under the name | Meaning |
| --- | --- |
| **Connected with an API key** | Æven holds a key for it |
| **Add an API key to use its models** | It needs a key and has none yet: open it and paste one |
| **Uses environment authentication** | No key is stored in Æven; it signs in another way set up on the computer, or needs no key at all |

## Choose which of its models appear

Open a provider (its name, or the gear beside it). For most providers it shows **Models**: every model it offers, in up to three groups — **Chat models**, **Image models** and **Video models**. If it offers none, it says **This provider lists no models.**; if its list could not be read, **Loading the models failed** and the reason. Each model has a checkbox; a cleared one is left out of the model list and the image and video lists. **Select all** and **Deselect all** act on a whole group, the count beside the heading says how many are on, and **Search models** appears when the list is long.

Small icons say what a model can do:

| Icon label | Meaning |
| --- | --- |
| Reasons before answering | The model can think first; the **Effort** levels in the message box come from here |
| Reads images | It can look at pictures you attach |
| Generates images | It can make pictures — it appears in the **Image model** list |
| Generates video | It can make clips — it appears in the **Video model** list |

A checkbox change applies at once; there is nothing to save.

## Change the key or the address

The open provider shows **API key** as **Configured — enter a new value to replace**: type a new key to replace it, or leave it alone to keep the stored one. Without a stored key the empty field reads **Enter your API key**, or, for providers that can sign in another way, **Enter an API key, or leave blank to use environment authentication** — leave it empty only if the provider needs no key from Æven. **Customized settings** holds **Base URL**, the address Æven sends requests to — leave it on **Provider default** unless the provider gave you a different one. **Apply** and **Cancel** appear as soon as something changed.

For DeepSeek, **Customized settings** also lists its models by **Model ID** and **Display name**, with **Capacities** for the **Context window** and **Max output tokens** — an empty capacity **Uses the provider default**. **Add model** and **Delete model** change the list, and **Restore defaults** goes back to the shipped one. The heading says **Using the adapter defaults** while the list is the shipped one and **Customized model catalog** once you changed it. With every model deleted it warns **No models will be shown in the selector.**

## Add a provider that is not in the list

A gateway that speaks the OpenAI protocol, a self-hosted server, a model running on your own computer, or a provider newer than the list: choose **Add a custom provider** and fill in the **Custom provider** card.

| Field | What to enter |
| --- | --- |
| **Provider ID** | A short name in lowercase, starting with a letter — letters, digits and dashes. It must not be in use already |
| **Display name** | The name shown in the model list; the ID is used when empty |
| **Base URL** | The address the service's documentation gives. A model on your own machine is reached at its local address |
| **API protocol** | The protocol that address speaks, as its documentation names it. It starts at **Not selected** |
| **API key** | The key, or empty if the service needs none |
| **Models** | At least one model: **Add model** and type its **Model ID**, or **Fetch available models** to ask the service for its list |

**Fetch available models** needs the base URL first — pointing at it says **Enter the base URL first, then fetch.** It opens **Choose models to add** with a search field and **Select all**; tick the ones you want and choose **Add selected**. If the service lists none, the card says **The provider listed no models. Add them by hand.** Then choose **Create provider**.

The new provider carries a **Custom** tag. Its name, address, protocol and models can be changed later under **Customized settings**.

## Delete a provider

Choose the bin beside the provider, then confirm with **Delete** in the dialog that names it (**Delete OpenAI?**, for example). Its settings and the API key stored for it are removed — *Deleting … removes its configuration and stored API key.* — and its models leave the model list. A provider that signs in another way says instead that *Any credential it uses is managed elsewhere and will be kept.* A conversation that was using one of them asks you to [pick another model](/docs/using/models#when-a-model-is-unavailable).

## When something is refused

| What you see | What to do |
| --- | --- |
| **This API key is not in a valid format. Please check it.** | Copy the key again, without spaces or line breaks |
| **Enter an API key to continue.** | This provider needs a key: paste one before **Apply** |
| **Enter the API key, or leave the field empty to keep the stored one.** | The field holds only spaces: type the key, or clear the field (a new custom provider says *…if this provider authenticates another way*) |
| **Start with a lowercase letter; then lowercase letters, digits, and dashes.** | Change the **Provider ID** to fit that pattern |
| **A provider already uses this ID.** | Pick another **Provider ID** |
| **A custom provider needs a base URL.** | Fill in **Base URL** |
| **Model ID is required.** / **Model ID must be unique.** | Give every model row an ID, and each one only once |
| **Display name cannot be empty.** | Type a name, or delete the row |
| **Context window must be a positive count, like 131072, 256K, or 1M.** / **Max output tokens must be a positive count, like 8192, 64K, or 1M.** | Type a whole number, optionally ending in K or M, or leave it empty for the provider default |
| **Enter a valid HTTP or HTTPS URL.** | The base URL must start with `http://` or `https://` |
| A custom provider needs at least one model | Add a model, or fetch the list, before **Create provider** |
| Someone else changed these settings while this card was open | Close the provider and open it again to see the current values |
| Loading the provider directory failed | Choose **Retry** |

## Related

- [Choose a model](/docs/using/models)
- [Use an AI subscription](/docs/using/model-subscriptions)
- [Images and video](/docs/using/images-and-video)
