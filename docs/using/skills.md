---
title: Skills
description: Procedures Æven follows the same way every time — what ships, how to import your own, and who can start one.
---

# Skills

A skill is a written procedure: the steps of a job you do often, with the instructions and files it needs. Teach Æven once and it runs the same way next time, instead of you explaining the format, the order and the exceptions again.

A skill is how to do something. A [bot](/docs/automation/automations) is when it runs on its own. A skill that uses an account needs that account [connected](/docs/connections/connected-apps).

## Where they are

**Settings → Skills** has two tabs: **Skills**, the ones in your library, and **Catalog**, the ones that ship with Æven. With nothing in your library yet, the page opens on **Catalog**. Type `/` in the message box to see what you can start by name. [Start one from the message box](#start-from-message-box)

Built-in skills come with Æven and are always available. They are deliberately not in your list, because there is nothing to switch off.

On the **Skills** tab:

| Control | What it does |
| --- | --- |
| **Search skills** | Narrows your library by name and description |
| **Import skill** | Brings in a skill from a link, a file or another agent. [Importing your own](#importing-your-own) |
| A skill's switch | Turns that skill on or off without removing it |
| A skill's name | Opens its page. [A skill's own page](#looking-inside-one) |

The **Catalog** tab has its own search and display options. [The skill catalog](/docs/tips/skill-catalog#browse-the-catalog)

## Skills that come with a connector

Most connectors bring their own skills: Gmail's knows how to send mail and sort it into labels, Drive's knows Docs, Sheets, Slides and comments, GitHub's knows repositories, issues and pull requests, and the chat connectors know their own tools. They appear inside the connector's details, are switched on with the connector, and cannot be enabled separately — disconnecting the connector removes them. [A connector's own page](/docs/connections/connected-apps#a-connectors-own-page)

The catalog also carries skills written for general work. Search it, look at how often one is installed, and switch on the ones you want; a switched-on catalog skill joins your library.

## Importing your own

**Settings → Skills → Import skill** opens a dialog. Under **GitHub URL or npm package**, paste:

- a GitHub URL, an npm package, or an `owner/repository` shorthand — then choose **Import**, and Æven downloads the archive and imports every skill it carries;

or choose **Choose a file** and pick:

- a `SKILL.md`, a `.skill` bundle, or a ZIP with exactly one skill in it.

Only import skills you trust — the button's tip says so too. A skill is instructions Æven will follow with your tools and your files.

After an import, the dialog tells you what arrived:

| What it says | What happened |
| --- | --- |
| Added | A new skill is in your library |
| Kept built in | Æven already answers that name with its own or an earlier skill; the import did not replace it |
| Some referenced files were not in the repository | The skill arrived without files it names; it still works with what came |

## Skills installed by another agent

If Claude Code or Codex is installed on this computer, the **Import skill** dialog lists the skills it finds there under **Claude** and **Codex**, each with a count. Switching one on copies it into your library; switching it off removes your copy and leaves the other agent's folder alone. A skill only appears when switching it on can actually install it.

An agent with nothing installed says **No skills found for this agent on this computer.** If the folders could not be read at all, the dialog says **These skills could not be read on this computer.**

## Who can start a skill

| Started by | When |
| --- | --- |
| You, typing `/name` | Always, for every skill in your library |
| The model, when it recognises the job | Only while **Model can start this skill** is on for that skill — *Off means only you can run it, with /name.* |

An import takes its first value from the skill's own setting, so a skill that asked not to be started automatically stays that way. Turning it off is the right choice for something expensive, or for a procedure you want to lead yourself.

## Start one from the message box {#start-from-message-box}

Type `/` and look under **Skills** in the menu; keep typing to narrow the list. Pick one and it takes its place at the start of the message, so `/name` followed by what you want is the whole request. A skill marked **user-only** is one the model never starts by itself — only you can, this way. [Commands and mentions](/docs/using/commands#start-a-skill)

When Æven follows a skill, the conversation shows a **Skill** step: **Loading skill** while it reads the procedure, then the skill's name. Open the step to see the **Instructions** it followed. If the procedure could not be read, the step says **Skill load failed**; if you stopped the answer first, **Skill load stopped**. [Follow what Æven does](/docs/using/follow-the-work)

## Looking inside one {#looking-inside-one}

Choose a skill in your library to open its page. That is the honest answer to "what will this actually do" — read it before you switch on something you found on the internet.

| On the page | What it is |
| --- | --- |
| The switch beside the name | Turns the skill on or off |
| **Personal import** | Marks a skill you brought in yourself |
| **Model can start this skill** | Whether Æven may start it on its own, above |
| The instructions | The procedure itself, as Æven reads it |
| **Bundle files** | The other files that came with it: scripts, templates, references |
| **Remove skill** | Deletes your copy, below |

The arrow at the top, **All skills**, takes you back to the list. A link to a skill you have since removed opens a page that says **This skill is no longer in your library.**

## When a skill needs a program {#when-a-skill-needs-a-program}

Some skills depend on software on your computer. When you switch one on, Æven installs what it needs, with a spinner beside the switch while it works. If the install fails, a warning sign stays beside the switch; pointing at it shows **This skill's tools could not be installed**. The rest of Æven carries on meanwhile.

## Removing one

**Remove skill** deletes your copy of an imported skill, and the change applies from the next message. Built-in skills cannot be removed, and a connector's skills leave with the connector.

## Related

- [The skill catalog](/docs/tips/skill-catalog)
- [Connectors](/docs/connections/connected-apps)
- [What Æven asks first](/docs/using/approvals)
- [Bots](/docs/automation/automations)
