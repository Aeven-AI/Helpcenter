---
title: The Recorder
description: Transcribe a meeting from your microphone and your computer's audio, tell the speakers apart, and keep the recording.
---

# The Recorder

The Recorder writes down a meeting while it happens: what you say into your microphone, and what the others say through your computer — a call in Zoom, Google Meet, Teams or any other app, or a video playing in your browser. Nobody joins the call; Æven listens on your own computer.

The Recorder is part of the desktop app, on macOS, Windows and Linux. On Æven Web, choosing it offers to continue in the desktop app. [Your desktop from Æven Web](/docs/using/desktop-from-web)

## Opening it

Open the right sidebar and choose **Recorder**. A conversation has one Recorder; choosing it again brings back the one that is open.

The first time, Æven downloads what it needs to tell voices apart: **Downloading speaker recognition**, with a progress bar at the top of the Recorder. When your voice model runs on your own computer, **Downloading speech recognition** may appear there too. Each happens once, and **Loading speech recognition…** shows while the voice model gets ready. If one fails, the Recorder says why — **Speaker recognition could not be downloaded: …** or **Speech recognition could not be prepared: …** — and **Retry** starts it again.

## Recording

The Recorder opens on **Start recording**: *Aeven transcribes what you and what the others in your call say.* Choose **Start recording**. The first recording asks for two permissions:

- **Microphone** — for what you say.
- **System audio recording** (macOS) — for what your computer plays, which is how Æven hears the other people in the call.

While it records, the Recorder shows the time, a level for **You** and for **Others**, and the transcript as it is written, a few sentences at a time (**Listening…** before the first words, **Transcribing…** while the latest ones are written):

| Label | Who it is |
| --- | --- |
| You | Your microphone |
| Speaker 1, Speaker 2, … | The other voices, numbered in the order they first speak |

The buttons underneath: **Add to chat** puts the transcript so far into the message box, **Stop recording** ends the recording, and **Delete** throws it away.

Æven works out the meeting's language from the first stretch of speech and keeps to it; lines written before it was sure are corrected. Recording keeps running when you switch conversations, and closing the Recorder stops it.

## When it finishes

Choose **Stop recording**. Æven finishes the last sentences (**Finishing transcript…**), then the transcript stays in the Recorder with three buttons: **Copy**, **New recording**, and **Add to chat**, which puts the transcript into the message box, headed **Meeting transcript, …** with the date and length of the meeting, so you can ask about it — "summarize this", "list the action items", "draft the follow-up email". [The message box and attachments](/docs/using/chat-and-attachments)

If nobody spoke, the Recorder reads **Nothing was said in this recording.**

## Saved recordings

A recording in which something was said is saved automatically when it finishes, transcript and audio together; **Saved** appears next to the time (**Saving…** while it saves, **Not saved** if saving failed). A recording you delete, or one with nothing said, is not kept.

**Saved recordings**, the list button at the bottom of the Recorder, opens your recordings, newest first; with none yet, it reads **No saved recordings yet. A recording with speech is saved when it finishes.** Each is named after the day it was made until you rename it. Open one to:

- play its audio,
- read the transcript,
- rename it — click the title and type,
- copy it or add it to the conversation,
- delete it with **Delete recording** — this removes the transcript and the audio on all your devices.

**All recordings**, the back arrow at the top, returns to the list.

Your recordings follow your account: the transcripts appear on every computer you are signed in on, and the audio follows to your other computers, kept encrypted while it travels. Until the audio has arrived, a recording opened on another computer says **The audio is still on the device that recorded it.** and shows the transcript. A recording kept without audio says **No audio was saved for this recording.**

## Ask Æven about a recording

Once you have a saved recording, Æven can find and read your recordings from any conversation, without **Add to chat**. Ask for what you need — "write notes from this morning's meeting", "what did we decide about the launch date?", "find the call where we talked about pricing". Æven looks through your recordings, newest first, by their titles and what was said in them, and reads the one it needs: the transcript with the time of each line and who said it.

It can also rename a recording — "call yesterday's recording *Budget review*". It cannot delete one, start the Recorder or stop it; do those in the Recorder. A recording still in progress is not visible to Æven until it has been saved.

## Transcription

The Recorder transcribes with the same voice model as [dictation](/docs/using/dictation). Choose it in **Settings → Appearance → Voice**: on your own computer, so the audio never leaves it, or through Æven. If the Recorder says **Voice input is turned off.** or **Voice input is not ready yet.**, **Open voice settings** takes you there.

## Before you record

The other people in the call are not told that Æven is transcribing. Recording a conversation can need everyone's consent where you are — say that you are taking notes before you start.

## When something is missing

- **Aeven needs microphone access to record.** — allow Æven to use the microphone in your system settings, then start again.
- **Computer audio was not shared. Only your microphone is transcribed.** — Æven was not allowed to record your computer's audio, so only your microphone is heard. On macOS, allow **System audio recording** as in the next item, then start a new recording.
- **Computer audio unavailable. Only your microphone is transcribed.** — On macOS this needs macOS 14.2 or later, and **System audio recording** allowed for Æven in **System Settings → Privacy & Security**.
- **Recording failed: …** — the recording could not start, carry on or be saved; the reason follows the colon.
- **Some phrases could not be transcribed: …** — parts of the transcript are missing; the reason follows the colon.
- **Your voice appears twice** — your speakers are loud enough for your microphone to pick up the call. Headphones fix it.
- **Everyone is one speaker, or one person is two** — voices that sound alike, or very short interjections, can be labelled wrongly. Longer turns are labelled reliably.
- **No speaker numbers, only Others** — telling voices apart is not available on this computer (Windows on ARM), or its download has not finished; check the top of the Recorder.

## Related

- [The message box and attachments](/docs/using/chat-and-attachments)
- [Your desktop from Æven Web](/docs/using/desktop-from-web)
- [Where your work lands](/docs/using/where-your-work-lands)
