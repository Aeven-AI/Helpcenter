---
title: The Files panel
description: Browse the conversation's folder, open and edit files beside the chat, bring back an earlier version, and let Æven show you files as it works.
---

# The Files panel

The **Files** panel shows the folder the conversation works in, as a tree, and opens any file in it beside the chat. You can read, edit, rename and delete there without leaving Æven, and Æven can open files in it for you.

## Open it

Open the [right sidebar](/docs/using/right-sidebar) and choose **Files**. It also opens when you click a file Æven made in a reply, and when Æven shows you a file itself. [Files Æven created or edited](/docs/using/produced-files)

## Find a file

Click a folder to open it; folders load as you open them. Files and folders the project hides by default, such as `.git` or `node_modules`, are left out; right-click an empty part of the tree and choose **Show ignored files** to see them.

**Search files** at the top finds files and folders by name anywhere in the folder. Choose a result to open it. A very broad search shows the first matches and asks you to refine it.

The tree keeps itself up to date: files Æven or another app adds or removes appear and disappear on their own. **Refresh** reloads it when you want to be sure.

| Key | In the tree |
| --- | --- |
| Up and Down arrows | Move between rows |
| Right and Left arrows | Open or close a folder |
| Enter | Open the file or folder |
| F2 | Rename |
| Delete, or Cmd+Backspace / Ctrl+Backspace | Delete |
| Cmd+N or Ctrl+N | New file |
| Cmd+Shift+N or Ctrl+Shift+N | New folder |

## Right-click a file or folder

| Choice | What it does |
| --- | --- |
| **Open** | Opens the file in the panel |
| **Open with** | Opens it in another app on your computer, or shows it in Finder or Explorer. Desktop app only |
| **Open in new tab** | Opens the file in a second Files tab |
| **Show in Finder** / **Show in Explorer** | On a folder: shows it in your file manager. Desktop app only |
| **Download** | Downloads a copy |
| **New file…**, **New folder…** | On a folder: creates one inside it; type the name and press Enter |
| **Rename…** | Renames it in place |
| **Duplicate** | Makes a copy next to it |
| **Delete…** | Asks first. On a computer with a trash, the item goes to the trash, where you can restore it (**Move to Trash**); otherwise it is deleted for good (**Delete**) |
| **Copy path**, **Copy relative path** | Copies its full path, or its path inside the folder |

When the conversation may only read files, the choices that change something are greyed out and say **Read-only**. That follows the conversation's permission setting. [What Æven asks first](/docs/using/approvals)

## Read a file

A file opens in place of the tree, or beside it when the sidebar is wide enough. The bar above it shows where the file is; click a folder in that path to show it in the tree.

| File | How it shows |
| --- | --- |
| Text and code | In an editor, with colours for the language |
| Markdown | As formatted text |
| Images, video, audio | As a picture or with a player |
| Web pages (HTML) | As the running page, or as its source |
| Motion films | As the film. [Motion films](/docs/using/motion-films) |

A web page has a path field instead of the folder path: type another page of the same site and press Enter to go there, or follow the page's own links. **Show the source** and **Show the rendered page** switch between the code and the page.

PDFs, Word, Excel, PowerPoint and other documents need their own app: in the desktop app they open in it, and on Æven Web they download.

**More options** (the ⋮ in the file's bar) holds **Reload file**, **Download file**, **Earlier versions**, and **Show file tree** or **Hide file tree**. In the desktop app, the button with the app's icon opens the file in its usual app, and the arrow beside it lists the other apps that can open it. **Close file** (×) returns to the tree.

## Edit a file

Click into a text or code file and type. Your edits save themselves a second after you stop typing, when you press Cmd+S or Ctrl+S, and when you close the file. A dot after the file's name on the tab means something is not saved yet.

Right-click in the editor for **Undo**, **Redo**, **Cut**, **Copy**, **Paste** and **Select All**, and for **Wrap lines** and **Show line numbers**, which stay as you set them for the next file.

A very large file opens showing its first part, read-only, with **Showing the first lines of a longer file**.

### When the file changes elsewhere

When Æven, another app or another of your computers changes the open file, the new text appears in place and a coloured bar in the margin marks each change: green for added lines, blue for changed lines, red where lines were removed. Click a bar to see the lines as they were, then **Keep** the change or **Revert** it. Reverting is an ordinary edit, saved like your own.

If the file changes while you have edits that are not saved yet, Æven asks which to keep:

| Message | Your choices |
| --- | --- |
| **“…” changed while you were editing** | **Use the new version** drops your unsaved edits; **Keep my edits** saves yours over it |
| **“…” was deleted while you were editing** | **Keep editing** to copy what you need, or **Discard my edits** |
| **Could not save “…”** | **Try again**, or **Close** and decide later |

## Earlier versions

In the desktop app, Æven keeps the earlier versions of a file: the text just before each change Æven makes with its file tools, and just before your own edits in the panel. Changes made by commands or other apps leave no version.

Choose **More options → Earlier versions**. The list names each version, such as **Before Æven’s edit · 14:32** or **Before your edit · 14:35**; choose one to see what has changed since. **Restore this version** puts it back in the editor, and it saves like any edit.

To check what Æven just changed, right-click a file in a reply and choose **Review changes**: the same window opens on the version from before Æven's latest change. [Files Æven created or edited](/docs/using/produced-files)

Æven Web keeps no earlier versions.

## Æven and the Files panel

Æven knows which files you have open in Files tabs, and where a video or film you are watching is paused. You can talk about them directly: "check the file I have open", "what's wrong at this moment in the video?".

Æven can also use the panel itself: open or close a file, show a folder, search, switch a page between running and source, and play, pause or jump in a video. Its pointer shows the row it opened.

Æven only reaches a Files panel in a window that is showing the conversation. When the conversation is not open anywhere, Æven asks you to open it.

## Files outside the folder

When you or Æven open a file that is not in the conversation's folder, such as something Æven made in your Æven folder, the tree beside it shows that file's own folder, and it is read-only.

## Related

- [The right sidebar](/docs/using/right-sidebar)
- [Where your work lands](/docs/using/where-your-work-lands)
- [Choose a folder](/docs/using/choose-a-folder)
