---
title: Use an AI subscription
description: Sign in with a ChatGPT, Grok, Claude or GitHub Copilot subscription you already pay for, use its models in Æven within its plan limits, and watch how much of those limits is left.
---

# Use an AI subscription

If you already pay for ChatGPT, Grok, Claude or GitHub Copilot, you can use that subscription's models in Æven without an API key. You sign in once; its models join the model list, and what you use counts against that subscription's own limits.

The subscriptions are under **Subscriptions**, at the bottom of **Settings → Providers**:

| Card | Works with |
| --- | --- |
| **Grok** | A SuperGrok or X Premium subscription |
| **Codex** | A ChatGPT Plus or Pro subscription |
| **Claude** | A Claude Pro or Max subscription, through Claude Code — desktop app only, see [Claude through Claude Code](#claude-through-claude-code) |
| **GitHub Copilot** | Copilot Free, Pro, Pro+, Business or Enterprise on github.com — desktop app only, see [GitHub Copilot](#github-copilot) |

## Sign in

1. Open **Settings → Providers** and scroll to **Subscriptions**.
2. Open the card. Until you sign in it says **Not signed in** and *Sign in to use this subscription’s models and see its usage limits.* Choose **Sign in**.
3. The provider's sign-in page opens in your browser. Sign in there and approve Æven.
4. Back in Æven, the card shows a dot beside the name; pointing at it shows **Signed in**.

While Æven waits, the card says **Waiting for authorization…** and **Finish signing in on the provider page that opened**. **Cancel sign-in** stops the attempt.

When you use Æven from another computer, or your browser blocked the new tab, the card shows the steps instead: **Enter this code on the provider page:**, the code with **Copy code**, and **Open the sign-in page**. Open the page, enter the code, and the card finishes on its own. If your browser blocks copying, the button says **Could not copy**: type the code instead.

A sign-in the provider no longer accepts shows the card as **Not signed in** again, with *This sign-in has expired. Sign in again to use the subscription.* Choose **Sign in** once more.

If the subscriptions cannot be read at all, the group says **The account request failed.** with **Try again**.

## Usage

A signed-in card shows **Usage**: how much of each limit is left, as reported by the provider.

- Each limit — **5 hour usage limit**, **Weekly usage limit**, **Monthly usage limit**, **Current session**, **Code review limit**, or a plain **Usage limit** — shows what is **remaining** and when it **Resets**.
- **Plan:** names the plan the provider sees. **Credits remaining** appears when the plan has credits — *Credits extend usage beyond your plan limits.* — and shows the amount, or **Unlimited**.
- For Grok, **Usage by product** splits the use between **Grok Build**, **Chat** and **Imagine**.
- **Last read:** says when the figures were fetched; the refresh button (**Refresh usage**) reads them again.

Instead of figures, the card may say:

| What you see | What it means |
| --- | --- |
| **This plan cannot use this provider’s subscription models.** | The plan of the account you signed in with does not include these models |
| **Usage limits aren’t available on this plan.** *This provider reports quota only for a paid subscription.* | The account has no paid plan, so the provider gives no figures |
| **Manage usage for this account with your provider.** | The provider shows this account's usage only on its own site |
| **Usage is not available right now.** | The figures could not be read; try the refresh button later |

For Claude, **Usage credits** shows whether credits are **On** or **Off** and what they cost this month — **… spent this month**, or **… of … spent this month** when you set a monthly limit, with **… left** when there is a balance. **Manage usage credits** opens your usage settings on claude.ai.

**Open provider**, when the card offers it, takes you to the provider's own page for that account.

## Choose its models

Under **Models**, each model the subscription offers has a checkbox. A cleared one is left out of the model list; **Select all** and **Deselect all** switch them together. Icons mark the models that **Understands images** and **Generates images** — the latter appear in the **Image model** list too. A change applies at once. A subscription with nothing to offer yet says **This subscription lists no models yet.**

The models are then chosen like any other, in the message box. [Choose a model](/docs/using/models)

## Sign out

Open the card and choose **Sign out**. A window asks **Sign out of …?** with the card's name — *Its models leave the model picker until you sign in again.* — and **Sign out** confirms. A conversation that was using one of them asks you to [pick another model](/docs/using/models#when-a-model-is-unavailable).

## Claude through Claude Code

The **Claude** card does not call Claude directly. A conversation on one of its models runs Claude Code, Anthropic's coding agent, on your computer, signed in with your Claude account, so what you use counts against your Claude plan. It is only in the desktop app.

:::note
The Claude subscription works only locally, in the desktop app on your own computer. Æven Cloud cannot run it. [On Æven Web](#on-aeven-web)
:::

### Sign in to Claude

Open the **Claude** card — *Claude Pro or Max subscription, through Claude Code* — and choose **Sign in**: *Sign in with your Claude account to chat with Claude Code models. The sign-in page opens in your browser.* Finish on the Claude page (*Finish signing in on the Claude page that opened in your browser.*); **Cancel sign-in** stops the attempt. Once signed in, the card says **Signed in as …** with your Claude email.

Claude Code comes with Æven, so there is nothing to install. The sign-in is the same one Claude Code uses in a terminal on this computer: signing in or out on either side does it for both.

The usage limits Claude reports — such as **Current session** and **Weekly usage limit** — appear under **Usage**, with your plan under **Plan:** and, when you have them, [usage credits](#usage). Under **Models**, the models Claude Code offers, such as Opus, Sonnet and Haiku, each have a checkbox like any other subscription's.

### A conversation on Claude Code

Pick a Claude model in the message box, under **Claude Code**. From then on Claude Code does the work in that conversation's folder:

- Its replies stream in as usual, its thinking included, and each tool it uses — reading or editing a file, running a command, searching — shows as a step with its result. [Follow the work](/docs/using/follow-the-work)
- When Claude Code wants to do something its own settings do not already allow, Æven asks you in the usual approval prompt, beside the step it concerns. Allowing it lets that one step run; refusing tells Claude Code no. [What Æven asks first](/docs/using/approvals)
- The conversation picks up where it left off, even after Æven restarts.
- Claude Code's own settings, `CLAUDE.md` files and skills apply, as they do in a terminal.
- Æven's [skills](/docs/using/skills) reach it too, and so do some of Æven's tools: the [browser beside the conversation](/docs/using/browser), to-dos, goals, questions and your [connected apps](/docs/connections/connected-apps).
- **Effort** in the model menu offers the levels Claude Code has, and **Default**. A new level applies from the next message.
- In a conversation with **Full access**, it acts without asking; in one that may change its workspace, it edits files there without asking. Each approval it does ask for can be allowed for the rest of the session.
- You can switch a conversation that started on another model to Claude, for example when that model's limit runs out. Claude Code receives the conversation so far and carries on.

It works as Claude Code, not as Æven's own assistant: Æven's memory and personalisation do not reach it, and Claude Code keeps the conversation's context and its length itself. When Claude Code hands part of the work to a helper of its own, you see one step with the helper's final report, not its separate steps. If Claude Code is not signed in, the answer stops with an error saying so; sign in on the **Claude** card.

## GitHub Copilot {#github-copilot}

Open the **GitHub Copilot** card and choose **Sign in**. The card shows a code: choose **Copy code**, then **Open the sign-in page**, and enter the code on GitHub. The card finishes on its own.

Every Copilot plan includes GPT-4.1; Copilot Free offers only that model, and paid plans add more under **Models**. **Usage** shows the month's allowance of premium requests, or of chat on Copilot Free.

Copilot works in the desktop app only, like Claude.

## On Æven Web {#on-aeven-web}

Æven Web shows the **Claude** and **GitHub Copilot** cards too, but cannot sign in to them: they run on your own computer.

- While one of your desktops is on and signed in to the subscription, its card reads **On** and that computer's name. Its models are in the model list, and a conversation on one of them runs on that computer while it is on. Sign-in, usage and models are managed in the desktop app there. [Your desktop from Æven Web](/docs/using/desktop-from-web)
- Otherwise the card opens **Available in Aeven Desktop**, which explains that the subscription is used from the desktop app.

## Related

- [Choose a model](/docs/using/models)
- [Add a model provider](/docs/using/model-providers)
- [Plans and credits](/docs/account/plans-and-credits)
