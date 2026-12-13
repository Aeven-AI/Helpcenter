---
title: Send, transfer or share a project
description: Give someone their own copy of a workspace, hand a project and its apps over to them, or invite people to work on it with you.
---

# Send, transfer or share a project

A workspace's menu has three ways to bring someone else in. Point at the workspace in the [sidebar](/docs/using/sidebar), choose ⋯, and pick one:

| Choice | What the other person gets | What happens to yours |
| --- | --- | --- |
| **Send a copy** | Their own copy of the folder, to change as they like | Nothing. It stays as it is |
| **Transfer** | The project itself, with its published apps, their addresses and their data | It moves to the [Trash](/docs/using/trash) once they accept. A shared project stays with you, as an admin |
| **Work together** | A place in the project: the same files, and chats you share | You keep it, and they work in it with you |

These choices appear for a folder workspace whose folder is on this computer, while you are signed in to an Æven account. They are not offered for **Chats**, **Runs**, or a workspace that came from another computer and has no folder here yet.

In every case you type the other person's **Email address**. They do not need an Æven account yet: the offer waits for them, and appears once they sign up with that address. Æven emails them a link, and emails you a confirmation.

## Send a copy

1. Choose **Send a copy**.
2. Type their **Email address** and choose **Send**.

They receive the folder as it was when you sent it. Later changes on your side do not reach them.

What the copy leaves out:

- Your conversations, memory, sign-ins and connected apps. None of these ever travel.
- The project's Git history, and folders that can be rebuilt, such as installed packages and caches. They receive a plain folder.

`.env` files travel as they are, apart from the lines that connect to an Æven app database. **If a `.env` file holds keys or passwords of yours, remove them before you send the copy.**

When the project is a [web app](/docs/using/web-apps) with an Æven database, the copy brings the database's tables without any of its rows. When the other person opens it, their Æven sets the app up again: a new, empty database, a new address, and a question for any secret keys the app needs.

A project larger than 2 GB cannot be sent: **This project is too large to send.**

## Transfer

1. Choose **Transfer**.
2. Read **Transfer project**: once they accept, the project and its apps, with their addresses and data, are theirs, and your project moves to the Trash.
3. Type their **Email address** and choose **Transfer**.

When they accept:

- They get the folder, and each published app keeps its address, its rows, its uploaded files and its visitors' sign-ins. The app's secret keys are cleared, so they enter their own. Cloud and database costs move to them from then on.
- Your workspace, with its conversations, moves to your [Trash](/docs/using/trash). For 14 days you can restore it, but it no longer runs the apps. Your conversations do not go to them.

### Transfer a shared project to a member {#transfer-to-a-member}

A shared project can go to someone who already works in it, such as a client you built an app with. Only the owner sees **Transfer** there, and only once someone else has joined.

1. Choose **Transfer**.
2. Read **Transfer project**: once that member accepts, the project and its apps, with their addresses and data, are theirs, and you stay in the project as an admin.
3. Pick the member and choose **Transfer**.

When they accept, they become the owner. Each app keeps its address, its data and its secret keys, and its cloud and database costs move to them. The project, its files and its shared chats stay in your sidebar: you can keep working in it, or leave it from **Work together** when you are done. If you remove that member before they accept, the transfer is cancelled.

## Work together

1. Choose **Work together**.
2. Type their **Email address**, pick a role, and choose **Invite**.

The first invitation turns the workspace into a shared project. From then on, each new chat in it asks whether it is a **Shared chat** or a **Private chat**. When the workspace already has chats, the window lists them under **Also share the chats already in this project**: tick the ones to share, or tick the heading to share them all. The ones you leave unticked stay yours. A chat that is still running stays yours: **Some chats were running and are still only yours. Share each one from its menu once it finishes.**

 The window lists the people in it with their role, then the invitations still waiting, marked **Invited**. To take an invitation back, choose the bin beside it (**Cancel invitation**).

| Role | Can |
| --- | --- |
| **Owner** | Invite admins and members, change roles, remove anyone. The owner cannot leave the project |
| **Admin** | Invite admins and members, change roles, remove anyone but the owner. Can leave |
| **Member** | Work and talk in the project. Can leave |

Everyone in a shared project can talk and work: there is no read-only role. [Chat together with other people](/docs/using/shared-chats)

To remove someone, choose the bin beside their name (**Remove**): they lose access, and the messages they sent stay. On your own row the bin reads **Leave**.

## Accept or decline

Offers and invitations arrive in **Notifications**, in the menu under your picture, with **Accept** and **Decline**. [Notifications](/docs/account/notifications)

When you accept, the project lands in your Æven folder, in **Projects**, under its own name, and appears as a new workspace in your sidebar. From there it reaches your other computers like any workspace. [Workspace files on all your computers](/docs/using/workspace-sync)

The person who sent it sees that you accepted or declined. An offer does not expire: it waits until you answer.

## When it does not work

The reason opens in a window:

| Message | What to do |
| --- | --- |
| **Enter a valid email address.** | Check the address |
| **This project is too large to send.** | The folder is over 2 GB. Move large files out of it, then send again |
| **Too many copies are waiting to be accepted. Try again later.** | You have too many offers no one has answered yet |
| **Turn on Sync in Settings on this device, then try again.** | This computer cannot reach your account's encryption key. Switch on [Sync](/docs/account/sync), then try again |
| **They’re already working on this project.** | That person is already a member |
| **Your role doesn’t allow this change.** | Only the owner and admins invite and change roles, and no one changes the owner. The owner cannot leave |
| **Too many invitations are waiting, or the project is full. Try again later.** | The project has reached its limit of members or open invitations |

When you accept, you may see **You can accept this copy once … opens Æven again.**: the sender's Æven has to be open once more to unlock it for you. **You already have as many app databases as an account can have.** means a transfer would give you one app database too many: remove one, then accept again.

## Related

- [Chat together with other people](/docs/using/shared-chats)
- [The sidebar](/docs/using/sidebar)
- [Websites and web apps](/docs/using/web-apps)
