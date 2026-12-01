---
title: Use an AI subscription
description: Sign in with a ChatGPT or Grok subscription you already pay for, use its models in Æven within its plan limits, and watch how much of those limits is left.
---

# Use an AI subscription

If you already pay for ChatGPT or Grok, you can use that subscription's models in Æven without an API key. You sign in once; its models join the model list, and what you use counts against that subscription's own limits.

The subscriptions are under **Subscriptions**, at the bottom of **Settings → Providers**:

| Card | Works with |
| --- | --- |
| **Grok** | A SuperGrok or X Premium subscription |
| **Codex** | A ChatGPT Plus or Pro subscription |

## Sign in

1. Open **Settings → Providers** and scroll to **Subscriptions**.
2. Open the card and choose **Sign in**.
3. The provider's sign-in page opens in your browser. Sign in there and approve Æven.
4. Back in Æven, the card shows a dot beside the name: you are signed in.

While Æven waits, the card says **Waiting for authorization…** and **Finish signing in on the provider page that opened**. **Cancel sign-in** stops the attempt.

When you use Æven from another computer, or your browser blocked the new tab, the card shows the steps instead: **Enter this code on the provider page:**, the code with **Copy code**, and **Open the sign-in page**. Open the page, enter the code, and the card finishes on its own.

## Usage

A signed-in card shows **Usage**: how much of each limit is left, as reported by the provider.

- Each limit — **5 hour usage limit**, **Weekly usage limit**, **Monthly usage limit**, and others the provider reports — shows what is **remaining** and when it **Resets**.
- **Plan** names the plan the provider sees; **Credits remaining** appears when the plan has credits that extend usage beyond its limits.
- For Grok, **Usage by product** splits the use between **Grok Build**, **Chat** and **Imagine**.
- **Last read** says when the figures were fetched; the refresh button (**Refresh usage**) reads them again.

If the card says **This plan cannot use this provider's subscription models**, the provider reports that the plan of the account you signed in with does not include these models. **Open provider**, when the card offers it, takes you to the provider's own page for that account.

## Choose its models

Under **Models**, each model the subscription offers has a checkbox. A cleared one is left out of the model list; **Select all** and **Deselect all** switch them together. Icons mark the models that **Understands images** and **Generates images** — the latter appear in the **Image model** list too. A change applies at once.

The models are then chosen like any other, in the message box. [Choose a model](/docs/using/models)

## Sign out

Open the card, choose **Sign out**, and confirm **Sign out**: *Sign out of this subscription? Its models leave the model picker.* A conversation that was using one of them asks you to [pick another model](/docs/using/models#when-a-model-is-unavailable).

## Related

- [Choose a model](/docs/using/models)
- [Add a model provider](/docs/using/model-providers)
- [Plans and credits](/docs/account/plans-and-credits)
