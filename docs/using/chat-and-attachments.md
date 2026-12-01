---
title: The message box and attachments
description: Write and send a request, use the + menu and the Settings button, and attach files, pictures, photos and clips — with the types and limits Æven accepts.
---

# The message box and attachments

Every task starts in the message box at the bottom of a conversation. You can type, attach material instead of describing it, and reach the controls that change how Æven works.

## Write and send

Type your request and press **Enter**, or choose **Send message** (the arrow). **Shift+Enter** starts a new line instead of sending.

The grey text in an empty box tells you what the box will do:

| It reads | What it means |
| --- | --- |
| **Ask me anything** | Ready for a request |
| **describe your task to generate plan** | Plan mode is on: Æven will write a plan before doing anything. [Goals and plan mode](/docs/using/goals-and-plans#plan-mode) |
| **Cmd/Ctrl+Enter steers all queued messages** | Æven is working and you have messages waiting. [Send while Æven is working](/docs/using/queue-and-steer) |
| **Session unavailable** | This conversation cannot take messages right now |

While Æven works, the arrow becomes **Stop generating** whenever the box is empty. Anything you type meanwhile is still sent. [Send while Æven is working](/docs/using/queue-and-steer)

## The + menu {#add-menu}

The **+** at the left of the box adds anything that is not plain text:

![The add menu in the composer: File, Camera, Goal, Plan, Feedback](/img/app/composer-add.png)

*One menu for everything that is not plain text.*

| Item | What it does |
| --- | --- |
| **File** | Attaches files from your computer to this message |
| **Camera** | Takes a photo or records a short clip now, without leaving Æven |
| **Goal** | Gives Æven an objective to keep working towards on its own. [Goals](/docs/using/goals-and-plans) |
| **Plan** | Asks for a plan first, for you to approve before anything is done. [Plan mode](/docs/using/goals-and-plans#plan-mode) |
| **Feedback** | Saves a remark about this conversation: type it after the command and send. It is kept with the conversation; Æven does not read it, and no answer starts |

**Goal**, **Plan** and **Feedback** put a command at the start of the box with a hint after it; finish the sentence and send. The same commands can be typed. [Commands and mentions](/docs/using/commands)

## Attach files {#attach-files}

Choose **+ → File**, drag files onto the conversation (**Drop files and photos here to add them**), or paste them. Each file shows above the text with its upload progress; **Remove** takes one off. Files start uploading at once, and the message waits until they have: Æven says **Wait for files to finish uploading** if you send too early, and a file that failed must be removed before you can send.

Æven reads what you attach as part of the request: a spreadsheet to analyse, a contract to summarise, a recording to transcribe.

| Kind | Accepted |
| --- | --- |
| Documents | PDF (scanned pages included), Word, Excel, PowerPoint, OpenDocument, Pages, Numbers, Keynote, RTF, EPUB, HTML |
| Text and data | Plain text, Markdown, CSV and TSV, JSON, YAML, XML, and source code files |
| Archives | ZIP |
| Clips and audio | MP4, M4V, MOV, WebM, MP3 |
| Pictures | PNG, JPG, WebP and GIF (see below) |

| Limit | Files | Pictures |
| --- | --- | --- |
| Per message | 10 | 20 |
| Each | 50 MB | 20 MB |
| All together | 200 MB | 200 MB |

The same file added twice is attached once. When something does not fit, **Couldn't add the attachment** says why — the type is not supported, a file is too large, or there are too many — and names the files concerned.

## Pictures

Paste a screenshot or drop an image, and say what you want done with it. A screenshot of a problem is usually faster than a description.

- Only **PNG, JPG, WebP and GIF** are accepted as pictures.
- A very large picture is reduced before the model reads it; **View original** on the thumbnail still shows yours.
- A picture in the conversation opens full size when you click it. [Images and video](/docs/using/images-and-video#what-you-can-do-with-the-result)
- An image with an extreme resolution is refused: **Image resolution is too high; compress it and try again**.
- The model has to read images. If it cannot, Æven says **The current model does not support images; switch to a model that does**. [Choose a model](/docs/using/models)

## Take a photo or a clip

**+ → Camera** opens your camera in a window. Allow camera and microphone access if your browser or system asks.

| Control | What it does |
| --- | --- |
| **Photo** / **Video** | Switches between a still and a clip |
| **Countdown** | On by default: **Take photo** counts three seconds first. Press again during the count to cancel it |
| **Switch camera** | Front or back camera, where you have both |
| **Record video** / **Stop recording** | A clip stops on its own after 30 seconds |
| **Use** / **Retake** | Keep what you took, or try again |

A photo joins the message as a picture and a clip as a file. **Video** is only offered where clips can be attached.

## Point at a file instead

You do not have to attach a file that is already in your folder. Type `@` and pick it: Æven knows which file you mean and opens it itself. [Commands and mentions](/docs/using/commands#mention)

## The Settings button

The **Settings** button (the sliders, beside **+**) opens a small panel for this conversation:

| Row | Where it is explained |
| --- | --- |
| The context reading, such as **42%** | [Context and Compact](/docs/using/context) |
| **Image model**, **Video model** | [Choose a model](/docs/using/models#images-and-video) |
| **System voice** | [Dictation and read-aloud](/docs/using/dictation) |
| The permission mode, such as **Ask for approval** | [What Æven asks first](/docs/using/approvals#permission-modes) |

The model itself is chosen in its own control in the box. [Choose a model](/docs/using/models)

## Dictate

The microphone, **Dictate**, turns speech into text in the box so you can correct it before sending. [Dictation and read-aloud](/docs/using/dictation)

## Ask again in the same conversation

A conversation keeps its context: follow-up messages refer to what came before, so "make it shorter" or "do the same for the other file" works without repeating yourself. Start a new conversation when the subject changes; a fresh conversation is faster and less confused than a long mixed one. [Context and Compact](/docs/using/context)

## Related

- [Send while Æven is working](/docs/using/queue-and-steer)
- [Commands and mentions](/docs/using/commands)
- [Copy, edit, branch and rate](/docs/using/message-actions)
- [Where your work lands](/docs/using/where-your-work-lands)
