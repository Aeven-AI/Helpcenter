---
title: Phone apps
description: Ask Æven for an iPhone and Android app, see it in a phone beside the chat, install it on your own phone, and launch it in the App Store and Google Play.
---

# Phone apps

Æven builds real apps for iPhone and Android, from one project. You describe the app, try it in a phone beside the conversation, install it on your own phone, and launch it in the App Store and Google Play when it is ready.

## Ask for it

Say that it is for your phone:

> Make an iPhone and Android app to track what I eat. I photograph my meal, it estimates the calories, protein, carbs and fat, and I can correct them before saving. Show today's total against my goal.

The app can use the phone's camera and photos, location, notifications and vibration. It can also [keep data and let people sign in](/docs/using/web-apps#data), and [use AI](/docs/apps/ai-in-apps).

## Try it beside the conversation

The app opens in a phone in the [Files panel](/docs/using/files-panel) and follows every change Æven makes. Tap through it with your mouse. The controls above the phone:

| Control | What it does |
| --- | --- |
| **Open on a simulator** | Runs the app on an iPhone simulator or Android emulator on your computer. Desktop app only. [Phones and simulators](/docs/using/devices) |
| **Switch to dark mode** / **Switch to light mode** | Shows how the app looks in each |
| **Rotate preview** | Turns the phone on its side |

This preview is the app's browser version, so a few things only show on a real phone or a simulator: vibration, notifications, and how the keyboard and gestures feel. A simulator has no real camera, so try photos on your own phone.

## Put it on your own phone {#install}

Press **Install** above the phone. **Try … on your phone** has two sides, **iPhone** and **Android**, each with numbered steps. A build goes on when you close the window.

### Android

1. Choose **Start building**. On Æven Web this takes about a minute. On your computer the first build takes several minutes, and needs Android Studio.
2. Scan the code with your phone's camera. For an app built on your computer, the phone must be on the same Wi-Fi. If Æven is open on the Android phone itself, the app downloads there instead.
3. Open the download and install it. Android asks once whether your browser may install apps.

### iPhone

Apple lets you try your own app through TestFlight, Apple's app for test versions. You need a Mac with the Æven desktop app, Xcode and CocoaPods, and a paid Apple developer account.

1. **Connect your Apple developer account.** In App Store Connect, create a team key with the Admin role, then fill in **Issuer ID** and **Key ID** and choose the `.p8` file you downloaded. The key stays on your computer. Æven never asks for your Apple password.
2. **Add the app to App Store Connect.** Æven registers the app and gives you its bundle ID. In App Store Connect choose **New App**, then iOS, and pick that bundle ID.
3. **Send it to TestFlight.** Choose **Build and send**. The build takes a few minutes, and then Apple prepares it, which usually takes a few more.
4. **Install it with TestFlight.** Scan the code to get TestFlight on your iPhone, and sign in there with your Apple developer account.

After changing the app, choose **Build again** for Android or **Send a new build** for iPhone.

## Launch it in the stores {#launch}

Open **More options**, beside **Install**, and choose **Launch app**. At the top is your store page: the icon, the name, the description and the screenshots. Change any of them where they stand.

**Still needed** lists what is missing: an icon, a name of up to 30 characters, a description, or 2 screenshots. **Let Æven prepare it** writes the request in the message box for you; send it, and Æven makes them from the app's real screens.

Then choose a store:

- **App Store** — the same steps as for your own iPhone, ending with **Submit it for review**. Choose the build in App Store Connect and submit it there. The step then shows **In review**, **Live in the App Store** or **Apple asks for changes**.
- **Google Play** — choose **Build and download**, then create the app in Google Play Console and add the file to a new release. You need the Æven desktop app with Android Studio, and a Google Play developer account. Make later updates on the same computer: it keeps the key that signs the file, and Google only accepts updates signed with that key.

Apple and Google decide whether an app is accepted, and they ask you about age, privacy and content. Only you can answer those.

Selling something used inside the app, such as a premium version, must go through the stores' own payment systems, which Æven cannot set up yet. [Take payments](/docs/apps/payments#phone-apps)

## Show it to someone {#share}

**Share**, first under **More options**, puts the browser version online, drawn in a phone, at a link that opens anywhere. It is the quick way to get an opinion before anyone installs anything.

## On Æven Web or on your computer

| | Desktop app | Æven Web |
| --- | --- | --- |
| Build and preview the app | Yes | Yes |
| Install it on an Android phone | Yes, with Android Studio | Yes |
| Install it on an iPhone | On a Mac | No |
| Prepare the store page | Yes | Yes |
| Build for the App Store | On a Mac | No |
| Build for Google Play | Yes, with Android Studio | No |
| Simulators and emulators | Yes | No |

An app you started on Æven Web opens in the desktop app too, so you can begin anywhere and launch from your computer. [How your devices work together](/docs/using/devices-together)

## When something stops you

| What you see | What to do |
| --- | --- |
| **Install Android Studio on your computer, restart Æven, and try again.** | Install Android Studio, or make the Android app on Æven Web |
| **iPhone apps are built on a Mac. Open this app in Æven on a Mac to continue.** | Open the same conversation in the desktop app on a Mac |
| **Install Xcode and CocoaPods on your Mac, restart Æven, and try again.** | Install both, then restart Æven |
| **Open this app in Æven on your computer to install or launch it.** | This step needs the desktop app |
| **Apple refused the key. Use a team key with the Admin role that has not been revoked.** | Create a new team key in App Store Connect with the Admin role |
| A build fails | Read the reason, then tell Æven in the conversation, and it fixes the app |

## Related

- [Build an app](/docs/apps/build-an-app)
- [AI in your app](/docs/apps/ai-in-apps)
- [Phones and simulators](/docs/using/devices)
- [Websites and web apps](/docs/using/web-apps)
