---
title: The message box and attachments
description: Write and send a request, use the + menu and the Settings button, and attach files, pictures, photos and clips — with the types and limits Æven accepts.
---

# The message box and attachments

Every task starts in the message box at the bottom of a conversation. You can type, attach material instead of describing it, and reach the controls that change how Æven works.

A new conversation greets you by the time of day — **Good morning**, **Good afternoon**, **Good evening** or **Good night** — followed by **what is on your mind?**, with your name when your account has one: **Good morning, what is on your mind?**

## Write and send

Type your request and press **Enter**, or choose **Send message** (the arrow). **Shift+Enter** starts a new line instead of sending.

The grey text in an empty box tells you what the box will do:

| It reads | What it means |
| --- | --- |
| **Ask me anything** | Ready for a request |
| **describe your task to generate plan** | Plan mode is on: Æven will write a plan before doing anything. [Goals and plan mode](/docs/using/goals-and-plans#plan-mode) |
| **Cmd/Ctrl+Enter steers all queued messages** | Æven is working and you have messages waiting. [Send while Æven is working](/docs/using/queue-and-steer) |
| **Session unavailable** | This conversation cannot take messages right now |
| **Parent session offline; sending is unavailable but you can still stop the run** | You are in a [helper agent's](/docs/using/helper-agents) conversation and the conversation that started it cannot be reached. **Stop generating** still works |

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

Choose **+ → File**, drag files onto the conversation (**Drop files and photos here to add them**, with the limits under it, such as **Up to 10 files, 50 MB each**), or paste them. While the box cannot take files, for example while a message is being sent, dragging shows **Files cannot be added right now** instead. Each file shows above the text with its upload progress; **Remove** takes one off. Files start uploading at once, and the message waits until they have: Æven says **Wait for files to finish uploading** if you send too early, and **A file failed to upload; remove it before sending** when one did not make it.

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

The same file added twice is attached once. When something does not fit, **Couldn't add the attachment** says why. The other files you added at the same time are still attached, unless together they go over a limit; pictures added together are refused together.

| Message | What to do |
| --- | --- |
| **These files are not supported:** and the names | Convert them to a type in the table above, or describe what is in them |
| **These files exceed the 50 MB limit:** and the names | Split the file, or attach only the part that matters |
| **You can add up to 10 items per message** | Send these in a second message |
| **Only 3 items left in the tray (max 10); the first 3 were added** | The rest did not fit; send them next |
| **Files exceed 200 MB in total; remove some before sending** | Remove some, or send them over two messages |
| **Only PNG, JPG, WebP, and GIF images are supported** | Save the picture in one of these formats |
| **A message can include up to 20 images**, **Each image must be smaller than 20 MB**, **Images exceed 200 MB in total; remove some and try again** | Remove pictures, or make them smaller |
| **Sending images failed** with a reason; **re-add them and try again** | Remove the pictures and add them again |

## Pictures

Paste a screenshot or drop an image, and say what you want done with it. A screenshot of a problem is usually faster than a description.

- Only **PNG, JPG, WebP and GIF** are accepted as pictures.
- A very large picture is reduced before the model reads it; **View original** on the thumbnail still shows yours.
- A picture in the conversation opens full size when you click it. [Images and video](/docs/using/images-and-video#what-you-can-do-with-the-result)
- An image with an extreme resolution is refused: **Image resolution is too high; compress it and try again**, or **Image sides must be at most** a number of pixels; **downscale it and try again**.
- A picture in the conversation that could not be shown says **Image failed to load; click to retry**.
- The model has to read images. If it cannot, Æven says **The current model does not support images; switch to a model that does**. [Choose a model](/docs/using/models)

## Take a photo or a clip

**+ → Camera** opens your camera in a window. Allow camera and microphone access if your browser or system asks.

| Control | What it does |
| --- | --- |
| **Photo** / **Video** | Switches between a still and a clip |
| **Countdown** | On by default: **Take photo** counts three seconds first. During the count the button reads **Cancel countdown** |
| **Switch camera** | Front or back camera, where you have both |
| **Record video** / **Stop recording** | A clip stops on its own after 30 seconds |
| **Use** / **Retake** | Keep what you took, or try again |

A photo joins the message as a picture and a clip as a file. **Video** is only offered where clips can be attached.

Until the picture appears, the window says **Waiting for the camera…** and **Allow camera and microphone access in your browser**. If it cannot go on, it says why, with **Try again**:

| Message | What to do |
| --- | --- |
| **Camera access was denied. Allow it in the browser and try again.** | Allow the camera for Æven in your browser's or computer's settings |
| **This browser has no camera to open.** | Connect a camera, or attach a photo as a file |
| **The frame could not be captured. Try again.** | Take the photo again |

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

## When a message is not sent {#not-sent}

If the box cannot hand on your message, a window says why. Your text is kept, so nothing has to be typed again; **OK** closes the window.

| Title | Message | What to do |
| --- | --- | --- |
| **Message not sent** | **Your message is still in the box, so you can try again.** | Send it again, usually after a moment |
| **Message not sent** | **No device picked up this message. Here it is, so you can send it again.** | The device the conversation runs on did not take it. Copy the text shown and send it again |
| **Edit not applied** | **The device running this conversation couldn’t apply your edit. Here is the edited text, so you can send it again.** | Send the edited text shown as a new message |
| **Command interrupted** | **The device running this command stopped before it finished.** … | Check what was already done before you run the command again |
| **Message not sent** | **Æven couldn’t open the chat that started this agent on this device** … | You wrote to a [helper agent](/docs/using/helper-agents). Try from the device the conversation started on |
| **Message not sent** | **This agent’s conversation can’t be continued on this device.** … | Start a new helper agent from the conversation that started it |
| **That didn’t work** | **This command is unavailable in this session** | The command in the **+** menu does not work in this conversation |

## Ask again in the same conversation

A conversation keeps its context: follow-up messages refer to what came before, so "make it shorter" or "do the same for the other file" works without repeating yourself. Start a new conversation when the subject changes; a fresh conversation is faster and less confused than a long mixed one. [Context and Compact](/docs/using/context)

## Related

- [Send while Æven is working](/docs/using/queue-and-steer)
- [Commands and mentions](/docs/using/commands)
- [Copy, edit, branch and rate](/docs/using/message-actions)
- [Where your work lands](/docs/using/where-your-work-lands)
