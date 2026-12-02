---
title: Device tools
description: Test an app on a simulator or emulator — open links, switch appearance and accessibility settings, fake a location, grant permissions and send a push notification.
---

# Device tools

With an iOS Simulator or Android Emulator open beside the conversation, **Tools** in the row above the screen opens a panel for testing an app on it. When the sidebar is wide, the panel sits beside the screen; when it is narrow, it floats over it. **Close tools** puts it away. [Phones and simulators](/docs/using/devices)

The panel reads the device's current settings when it opens, and every change you make shows the value the device confirms.

## App

| Control | What it does |
| --- | --- |
| **Foreground** | Names the app in front |
| **Terminate**, **Relaunch** | Quits the app in front, or starts it again |
| **https://… or myapp://** with **Open** | Opens a web address, or a link into your own app, on the device |
| **Bundle ID to launch** (iOS) or **Package name to launch** (Android) with **Launch** | Starts an installed app by its identifier |

## Simulator or Emulator

The section is called **Simulator** on iOS and **Emulator** on Android.

| Setting | Choices | Where |
| --- | --- | --- |
| **Appearance** | **Light**, **Dark** | Both |
| **Text size** | **Small**, **Default**, **Large**, **Extra large** | Both |
| **Liquid Glass** | **Clear**, **Tinted** | iOS, on versions that have it |
| **Color filter** | **None**, **Grayscale**, and three colour-blindness filters: **Red / green (protanopia)**, **Green / red (deuteranopia)**, **Blue / yellow (tritanopia)** | iOS |
| **Orientation** | **Rotate to…** **Portrait**, **Landscape left**, **Upside down**, **Landscape right** | Android |
| **Reduce Motion** | On or off | Both |
| **Increase Contrast**, **Reduce Transparency**, **Show Borders**, **VoiceOver** | On or off | iOS |
| **Network** | On or off, to see how your app behaves offline | Android |

## Accessibility

**Overlay element frames** draws a box, with its label, around every element the screen exposes to accessibility, and keeps it up to date every two seconds. Unlabelled buttons and overlapping controls stand out at a glance.

## Location

Type a **Latitude** and **Longitude** and choose **Set**, or pick a city from **Preset…** (San Francisco, New York, London, Stockholm, Tokyo), which applies at once. On iOS, **Clear** returns the simulator to its own location.

## Permissions

Choose a permission, then **Grant** or **Revoke** it. On iOS, **Reset** returns it to "not asked yet", so the app asks again. The change applies to the app in front unless you type another app's identifier in **App ID**.

iOS offers camera, microphone, photos, contacts, calendar, reminders, location, notifications, motion, media library and Face ID; Android offers the same without reminders, media library and Face ID.

## Push notification (iOS)

Type the **Alert text** and choose **Send**: the app in front receives it as a push notification. With no app open, the panel says **Open an app first.**

## Event log (iOS)

Open **Event log** to follow what the simulator reports while you use it, newest at the bottom, up to the last hundred events; **No events yet.** until the first one arrives. Close it to stop following.

## Related

- [Phones and simulators](/docs/using/devices)
- [The message box and attachments](/docs/using/chat-and-attachments)
