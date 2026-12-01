---
title: End-to-end encryption
description: Protect your synced conversations and memory with a passkey, so only your devices can read them.
---

# End-to-end encryption

Æven keeps your conversations, memory, settings and personalisation the same on all your devices by passing a copy through its servers. That copy is always encrypted. **End-to-end encryption** decides who holds the key that opens it.

## The two choices

| | Standard (how every account starts) | Protected with a passkey |
| --- | --- | --- |
| Who holds the key | Æven | Only your devices |
| Can Æven open your synced copy? | Yes, technically. We do not read it, and access is limited and logged | **No** |
| Setting up a new device | Sign in | Sign in, then unlock with your passkey |
| If you lose every device and every passkey | Sign in again | You need your **recovery key**. Without it the synced data is gone for good, and Æven cannot bring it back |

A **passkey** is what your device or password manager uses instead of a password: you confirm with Touch ID, Face ID, Windows Hello, your phone or a security key.

## Turn it on

1. Open **Settings → Account** and find **Account security**. The passkey rows are there while this device syncs. [Sync](/docs/account/sync)
2. Turn on **Protect with a passkey**, read what it says about losing access, and confirm.
3. Your browser opens. Create the passkey there, then come back to Æven.
4. Save the **recovery key** Æven offers, and type it back to show you have it. Æven cannot show it again.

Keep the recovery key somewhere other than the passkey, such as on paper. Æven may also offer protection by itself after you sign in, with **Use a passkey**.

Your devices then send their data again under the new key. Anything that existed only in the old synced copy, and on none of your devices, does not come back.

If you see that your browser or passkey provider cannot do this, your account stays as it was. Try another browser or password manager.

The same passkey also signs you in: choose **Sign in with passkey** on the sign-in screen. [Your account](/docs/account/your-account#sign-in)

## On a new device

Sign in, choose **Unlock with passkey**, and confirm. Your conversations, memory and settings are then copied onto that device. Without a passkey at hand, choose **Can't use your passkey?** and **Use a recovery key**.

With neither, **Start over on this device** uploads this device's own conversations and memory under a new key. Anything that is only in your synced data, and not on this device, is lost, and your other devices ask before they sync again.

## Look after your access

With protection on, **Account security** lists each passkey with the date it was added.

- **Add a passkey** in a second place, for example on your phone, so losing one device does not lock you out. If Æven says the password manager already has your Æven passkey, save the new one in another one.
- **Remove** takes a passkey off the list; your other passkeys keep working. Removing your only passkey turns protection off.
- A passkey marked **Unlocks only. Not for sign-in yet.** offers **Use to sign in**.
- **Replace recovery key** if someone else may have seen it. The old one stops working.
- Turning protection off gives the key back to Æven, and your devices send their data again.

If passkey protection is turned off elsewhere, this device shows **Passkey protection was turned off** and waits for you: **Keep syncing** carries on with Æven holding the key.

## What it does not cover

- **Files on your own computer** are not encrypted by Æven. Turn on your computer's disk encryption.
- **Æven Web.** Answering you in a browser means our servers read your conversation. Once you unlock a protected account on [chat.aeven.io](https://chat.aeven.io), the server there holds your key. To keep your conversations from ever residing on our servers, use the desktop app only.
- **The model.** What a task needs is sent to the model that answers it.
- **Your connected accounts and API keys** are not part of the synced copy at all; they stay on the device where you entered them.

The [Privacy Policy](/docs/privacy) says what leaves your computer.

## Related

- [Sync](/docs/account/sync)
- [Your data](/docs/account/your-data)
- [What Æven remembers](/docs/using/memory)
