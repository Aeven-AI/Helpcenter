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
2. Turn on **Protect with a passkey** (it reads **Lock your data to your devices.** while it is off). Tick **I understand that if I lose every device and the passkey together, my synced data cannot be recovered, not even by Æven.** and choose **Use a passkey**.
3. Your browser opens, and Æven says **Finish in your browser. This updates when you are done.** Create the passkey there, then come back to Æven. **Cancel** stops the step.
4. **Save a recovery key** follows. Choose **Create recovery key**, and **Your recovery key** shows it, a 28-character code (*Save it now. Æven can’t show it again.*): **Copy** it or **Download** it as a file, then choose **Continue**, type it under **Confirm your recovery key** and choose **Done**. **Skip** leaves you without one for now.

The row then reads **Only your devices read your data.** Keep the recovery key somewhere other than the passkey, such as on paper. Æven may also offer protection by itself after you sign in: **Keep your data private**, with **Use a passkey** or **Not now**.

Your devices then send their data again under the new key. Anything that existed only in the old synced copy, and on none of your devices, does not come back.

The same passkey also signs you in: choose **Sign in with passkey** on the sign-in screen. [Your account](/docs/account/your-account#sign-in)

### When the passkey step does not finish {#passkey-step-messages}

| Message | What to do |
| --- | --- |
| **The passkey step did not finish.** | Choose **Try again** |
| **This passkey can’t unlock your synced data.** | You chose a different passkey. Æven names the one to use, for example *Use your passkey from iCloud Keychain on your Mac.* Choose **Try again** |
| **This password manager already has your Æven passkey.** | Save the new one in another password manager, for example on your phone |
| **This browser or passkey provider cannot do this, so your data keeps syncing as before.** | Nothing changed. Try another browser or passkey provider |
| **That doesn’t match. Go back and check the key you saved.** | The recovery key you typed is not the one shown. Choose **Back** and check it |

## On a new device

After you sign in, Æven asks you to **Unlock your synced data** and says which passkey to use, for example *Use your passkey from iCloud Keychain on your Mac.*, or *Use the passkey you protected your data with.* when it cannot tell. Choose **Unlock with passkey** and confirm. Your conversations, memory and settings are then copied onto that device.

**Not now** puts the question away; **Account security** then shows **Unlock this device** with the same **Unlock with passkey** button, and this device does not sync until you unlock it.

Without a passkey at hand, look under **Can’t use your passkey?**:

- **Use a recovery key** (there when you saved one): type it under **Use your recovery key** and choose **Unlock**. **That recovery key doesn’t unlock your synced data.** means it is not the right one.
- **Start over on this device** asks **Start over on this device?** first. **Start over** uploads this device's own conversations and memory under a new key. Anything that is only in your synced data, and not on this device, is lost, and your other devices ask before they sync again.

## Look after your access

With protection on, **Account security** holds these rows. Their buttons work while this device is online.

| Row | What it does |
| --- | --- |
| **Protect with a passkey** | Turning it off asks **Turn off passkey protection?**; **Turn off** gives the key back to Æven, and your devices send their data again |
| **Passkeys** | *Sign in and unlock your synced data with Touch ID or your phone.* **Add a passkey** in a second place, for example on your phone, so losing one device does not lock you out |
| Each passkey | Named after where it is saved, such as *iCloud Keychain on your Mac*, with the date it was **Added**. **Remove** asks **Remove this passkey?**; your other passkeys keep working. Removing your only passkey asks **Remove your only passkey?** and turns protection off |
| A passkey marked **Unlocks only. Not for sign-in yet.** | **Use to sign in** lets it sign you in too |
| **Recovery key** | **In case you lose your passkeys.** until you have one, **Also unlocks your data.** after. **Create recovery key** makes one; **Replace recovery key** makes a new one if someone else may have seen it, and the old one stops working |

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
