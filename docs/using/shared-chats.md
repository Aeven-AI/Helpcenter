---
title: Chat together with other people
description: "Group chats in a shared project, where several people talk with each other and with Æven: call it in with @aeven, see who pays for a turn, keep a chat private, and leave or remove people."
---

# Chat together with other people

Once people accept your invitation to [work together](/docs/using/share-a-project#work-together), the workspace is a shared project. Each member has the project's folder on their own computer, and the project's chats appear under it in everyone's sidebar. Its chats are group chats, sometimes called multiplayer or multi-person chats: several people and Æven in one conversation.

## Chats everyone shares

A new chat in a shared project is shared with all its members, unless you choose **Private chat** when you start it. Chats that were in the workspace before you shared it stay yours, unless you share them when you invite people. [Share the chats already in the project](/docs/using/share-a-project#work-together)

A shared chat works like a group chat:

- Your messages sit on the right. Other members' messages sit on the left, with their picture and name.
- **Æven answers only a message that mentions it.** Write `@aeven` (or `@Æven`) anywhere in the message. Without it, the message goes to the other members, even while Æven is working, and Æven reads it before it next answers.
- Type `@` to pick a member's name. The person you mention gets a notification that opens the chat. [Notifications](/docs/account/notifications)
- You can **Edit message** on your own messages. The owner and admins can **Remove message** on anyone's, and it disappears for everyone.

When several people call Æven, their requests wait in line and run one after another. Only the member who started the running answer can [steer it](/docs/using/queue-and-steer); approvals and questions during that answer go to that member too.

## Who pays, and where it runs

| | |
| --- | --- |
| Credits | The member whose message started the answer pays for it, with their own credits, sign-ins and connected apps. Everyone sees the result |
| Model | One choice for the whole chat. When a member changes it, the next answers use it for everyone |
| Where it runs | In Æven Cloud. When a member picks a model that only their own computer provides, such as their [Claude or Copilot subscription](/docs/using/model-subscriptions), their answer runs on that computer, which has to be on |

In a shared chat, commands Æven runs can only read the project's folder.

## A chat only you see

Starting a new chat in a shared workspace (the **+** next to its name) asks which kind you want: **Shared chat** for everyone in the project, or **Private chat**, which no one else sees. It still works on the project's files, and files it writes reach every member.

Chats that were in the workspace before you shared it stay yours alone.

## Memory

A shared chat has one memory for the whole project. Your own [memory](/docs/using/memory) stays out of it unless you switch on **My memory in shared projects** in **Settings → General**. Then it joins the answers you start, and other members can see what it brings back. Nothing from a shared chat is saved into your own memory.

## What only the owner and admins can do

- Delete a shared chat, restore it from the Trash, or remove messages.
- Choose whether people who join later read what came before: **Options → New members see earlier messages** in the chat's menu. [The conversation's Options menu](/docs/using/conversation-menu#options)

A shared chat cannot be moved to another workspace.

## Share one chat

You can invite people into a single chat without sharing its workspace. In the chat's **Options** menu (⋮), choose **Members**, type an **Email address** and choose **Invite**. The chat moves to **Shared chats** in your Æven folder and gets a new address, so an old link to it no longer opens it. Everyone in it finds it under **Chats**.

A chat that is answering cannot be shared until it finishes: **This chat is running. Share it once it finishes.**

## Files

The project's files reach every member's computer and stay the same on all of them, as they do between your own computers. [Workspace files on all your computers](/docs/using/workspace-sync)

- **A project that uses Git is not shared this way yet.** Members get an empty folder. Give them access where the project is hosted instead.
- When two people change the same file before it could travel, both versions are kept, and the workspace menu offers **Compare versions**.
- When everyone signed in on a computer has switched **Sync files** off, the project's folder pauses there too.

## Leave, or remove someone

In **Work together**, choose the bin beside a name:

- **Remove** (owner and admins): they lose access, and the messages they sent stay.
- **Leave** on your own row: you lose access, and the messages you sent stay.

When you leave, or are removed:

- The project disappears from your sidebar, and **its folder in Projects is deleted from your computer**. Copy out anything you want to keep first.
- Your private chats in it move to **Chats**.
- The project's shared chats stay with the other members.
- Messages you had waiting for Æven do not run, and an answer you started stops.

## Related

- [Send, transfer or share a project](/docs/using/share-a-project)
- [Share a response](/docs/using/share-a-response)
- [Notifications](/docs/account/notifications)
