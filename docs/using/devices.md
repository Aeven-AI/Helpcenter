---
title: Phones and simulators
description: Set up the Device Emulator once, open an iOS Simulator or Android Emulator beside the conversation, use it yourself or let Æven drive it.
---

# Phones and simulators

When the work is a mobile screen, Æven can show and drive one. It runs the iOS Simulators and Android Emulators already installed on your computer, streams the screen into the right sidebar, and lets you, or Æven, tap through it.

This is part of the desktop app, on macOS, Windows and Linux. iOS Simulators need a Mac with Xcode; Android Emulators need Android Studio with at least one virtual device. On Æven Web, choosing it offers to continue in the desktop app. [Your desktop from Æven Web](/docs/using/desktop-from-web#when-something-needs-the-desktop-app)

## Set it up once

Open the right sidebar and choose **Device Emulator**. The first time, **Set up devices** walks you through three steps. Nothing is installed until you switch something on.

| Step | What you decide |
| --- | --- |
| **Device hub** | **Enable the device hub**: turn on **Enable device hub** and Æven installs and starts the part that streams simulator and emulator screens into the app (**Installing device hub…**, **Starting device hub…**). **Device hub is ready.** means you can go on |
| **Simulators** | **Check simulator support** shows what Æven found for iOS and for Android: **Xcode and iOS Simulator are available.**, **The Android SDK and Emulator are available.**, or what is missing (below). One platform is enough: *You can use either platform. Fixing a missing platform does not block the other one.* Fix what you need, then **Check again** |
| **Agent access** | **Allow agent control**: turn on **Allow the model to control devices** if you want Æven to open, use and screenshot devices for you. Æven sets up the tools it needs (**Installing agent tools…**, **Starting agent tools…**) until **Agent tools are ready.** *Leave this off to keep manual device controls without giving the model access.* |

What the **Simulators** step can say is missing:

| Message | What to do |
| --- | --- |
| **Xcode is installed, but no iOS Simulator is available. Install a runtime in Xcode Settings → Components.** | Install a simulator runtime in Xcode, then **Check again** |
| **The Android SDK is installed, but no virtual device exists. Create one in Android Studio → Device Manager.** | Create a virtual device in Android Studio, then **Check again** |
| **iOS support was not detected.** or **Android support was not detected.** | Install Xcode (Mac only) or Android Studio, then **Check again** |

Choose **Done**. **Cancel** on the first step closes the setup without changing anything.

## Opening a device

After setup, **Device Emulator** shows **Choose a device** with two lists, **iOS Simulators** and **Android Emulators**, each device with the version it runs. While it looks, the panel reads **Finding devices…** (**Installing device support…** while Æven installs what the devices need). Devices already running come first, marked with a dot. Pick one: a device that is off starts (**Starting device…**), one already running opens (**Opening device…**), and its screen appears beside the conversation after **Connecting video…**. The tab takes the device's name.

A [phone app](/docs/apps/phone-apps) you build with Æven opens here directly: choose **Open on a simulator** above its preview.

## Using it

Click to tap, drag to swipe or scroll, and type with your keyboard while the screen has focus. On an Android Emulator, Escape works as Back.

The buttons above the screen:

| Button | What it does |
| --- | --- |
| **Home** | The device's Home button |
| **Back**, **Recents** | Android's own navigation (Android Emulators only) |
| **Rotate** | Turns the screen (iOS Simulators only; on Android, use **Tools → Orientation**) |
| **Tools** | Opens the panel for testing an app: links, appearance, accessibility, location, permissions and more. [Device tools](/docs/using/device-tools) |
| **All devices** | Back to the list. The device keeps running |
| **Power off** | Shuts the device down and goes back to the list |

Closing the tab also leaves the device running, so it is still there the next time you open it.

## Letting Æven drive it

With **Allow the model to control devices** on, ask in the conversation: "open the settings screen on the iPhone simulator and turn on notifications", "install the build and walk through sign-up", "what is on screen now". Æven starts the device it needs, and its screen opens in the right sidebar by itself so you can watch. It follows the same [approvals](/docs/using/approvals) as any other action.

Ask for a screenshot and it arrives in the conversation as an image, ready to attach to a message or drop into a document. [The message box and attachments](/docs/using/chat-and-attachments)

## When something goes wrong

- **No simulators or emulators were found on this machine.** — none are installed. On a Mac, install a simulator runtime in Xcode Settings → Components; on any computer, create a virtual device in Android Studio's Device Manager. Then choose **Refresh devices** (the circular arrow above the list).
- **No Android virtual devices found. Create one in Android Studio's Device Manager, then refresh.** — the iOS Simulators are there, but Android has no virtual device yet.
- **The device hub failed to start.** — choose **Retry**. If it keeps failing, quit Æven completely and start it again.
- **Stream failed.** or a black screen — choose **Reconnect**. The device keeps its state.
- **Your sign-in ended. Reload the page to sign in again.** — the screen stopped because your Æven sign-in ended. Sign in again, then open the device.
- **Input disconnected, reconnecting…** — the screen still shows, but taps and the buttons wait until the connection is back. It reconnects by itself.

## Related

- [Phone apps](/docs/apps/phone-apps)
- [Device tools](/docs/using/device-tools)
- [What Æven asks first](/docs/using/approvals)
- [The message box and attachments](/docs/using/chat-and-attachments)
