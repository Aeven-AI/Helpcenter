---
title: Æven in your own browser
description: Add the Æven extension to Chrome, Brave or Edge so Æven can work in your own browser with your sign-ins, see what it is doing in each tab, or let the desktop app use your everyday Chrome.
---

# Æven in your own browser

The **Æven extension** lets Æven work in the browser you already use, with the sites you are already signed in to. It works with Chrome, Brave, Edge and other Chromium browsers on a computer, from the desktop app and from Æven Web.

## Adding it

1. Install **Æven** from the [Chrome Web Store](https://chromewebstore.google.com/detail/cpgmlafibkmklfnpjpjbdgoegpljfofa).
2. Keep that browser open while you use Æven.

**Settings → Appearance → Browser extension** says where it stands: **Connected in** followed by the browsers, **Not connected.**, or, in the desktop app, **Turned off.** On Æven Web in a browser that can take the extension, the row has **Add extension** while it is missing.

In the desktop app the row is a switch. Turning it off disconnects the extension from the app on this computer; turn it on again to reconnect.

## Asking for work

Ask Æven to do something "in my browser" — "in my Chrome, download last month's invoices from the portal". Æven opens its own tabs, in front so you can watch, in a tab group named **Æven**, and works only in those tabs; your other tabs are never read. With your approval it can also search your browsing history and bookmarks.

| Where you use Æven | How the extension connects |
| --- | --- |
| The desktop app | Through the app on the same computer. Several browsers can be connected at once, and Æven starts the browser itself when it needs it and none is running |
| Æven Web | Through the [chat.aeven.io](https://chat.aeven.io) page you have open, in the same browser |

On Æven Web the extension is the only browser Æven has, so "open linkedin" opens the site in a new tab of your browser, and choosing **Browser** in the right sidebar does the same.

## What you see in your browser

While Æven acts in one of its tabs:

- a blue glow runs around the page, and a tag along the bottom names the step, such as "Æven · Opening a page" or "Æven · Scrolling",
- the tab shows the Æven icon,
- the tab group's name carries a mark: **⌛Æven** while Æven works, **✋Æven** while a step waits for you, **✅Æven** when it has finished.

When a step needs you — signing in, a captcha — the tag reads **Æven needs your input** with what to do, and stays until Æven acts again. When Æven finishes, the tag reads **Æven finished** for a few seconds. Both also show a notification; clicking it brings the tab to the front. These follow your browser's language: English, Chinese or Spanish.

The browser also shows its own bar saying that Æven started debugging it. That is the browser telling you an extension is controlling a tab; the bar goes away about ten seconds after Æven's last action.

## When the extension is missing on Æven Web

If Æven needs your browser and the extension is not there, a window titled **Let Æven use your browser** opens:

- **Add to Chrome** (Edge, Brave and others show their own name) opens the Chrome Web Store. Add the extension and come back to the tab; meanwhile the window says **Waiting for the extension… Come back to this tab once it is added.** Æven notices it by itself and carries on, without reloading the page.
- **Open in Æven Desktop** continues the conversation in the desktop app, which has its own browser beside the conversation. If nothing opens, the window says **Nothing opened? Download Æven Desktop first.** and **Download Æven Desktop** gets it.
- Closing the window lets Æven finish without your browser.

If adding the extension took longer than Æven waited, the window says **Æven stopped waiting**; once the extension is added, **Aeven can use your browser** offers **Continue**, which sends *I added the Aeven extension. Please continue.* so Æven picks the task up again.

Safari, Firefox and phone browsers cannot run the extension and show **This browser can’t run the Aeven extension**. Open Æven Web in Chrome, Edge or Brave on a computer, or use the desktop app.

## Your everyday Chrome, without the extension

In the desktop app, **Settings → Appearance → Your Chrome** lets Æven open and use tabs in your everyday Chrome, with your sign-ins. It needs Chrome 144 or later with Chrome's remote debugging turned on (the information button next to the setting says where), and Chrome asks you to allow each connection. It is off until you turn it on.

## Privacy

[Privacy Policy](/docs/privacy) section 2 explains what the extension reads and where it goes.

## Related

- [The browser](/docs/using/browser)
- [Your desktop from Æven Web](/docs/using/desktop-from-web)
- [What Æven asks first](/docs/using/approvals)
