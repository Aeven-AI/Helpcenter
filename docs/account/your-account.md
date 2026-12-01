---
title: Your account
description: The avatar menu, every way to sign in, resetting a password, your photo, two-factor authentication and signing out.
---

# Your account

One Æven account carries your conversations, memory and settings to every device you sign in on. This page covers getting into it and keeping it safe; [Plans and credits](/docs/account/plans-and-credits) covers what it costs.

## The avatar menu

Your avatar sits in the corner of the window. Choose it for:

| Item | What it does |
| --- | --- |
| Your name and plan | Opens **Settings → Account** |
| **Install app** | On a phone's browser only: puts Æven on your home screen. [Install and sign in](/docs/getting-started/install-and-sign-in#on-your-phone) |
| **Settings** | Opens Settings. [Settings](/docs/account/settings) |
| **Language** | Switches the app between 中文, English and Español. [Appearance and language](/docs/account/appearance-and-language#language) |
| **Help center** | Opens this help center in your language |
| **Sign out** | Signs you out on this device |

## Sign in

The sign-in screen offers:

| Choice | How it works |
| --- | --- |
| **Sign in with Email** | Your email address and password |
| **Sign in with passkey** | Your email address, then Touch ID, Face ID, Windows Hello, your phone or a security key. **Use password instead** goes back to the password |
| **Sign in with X**, **Sign in with Apple**, **Sign in with Google** | The account you already have there |

In the desktop app, a passkey or a provider sign-in opens in your web browser. When it is done the browser page says **You're signed in**; close it and Æven carries on in its own window.

A passkey works for signing in once you have added one to your account, which happens when you turn on **Protect with a passkey**. Until then, Æven says the email has no passkey yet. [End-to-end encryption](/docs/account/encryption)

If two-factor authentication is on, Æven then asks you to **Verify it's you** with a code from your authenticator app. Lost the app? Choose **Use a recovery code**.

You stay signed in on that device until you sign out.

## Create an account

Choose **Sign up** on the sign-in screen, then **Sign up with Email** or one of the providers.

With email, you give your email address and a password of at least 8 characters, with at least one number, one special character, one lowercase and one uppercase letter. Æven emails you a verification code; enter it under **Verify your account**. If it does not arrive, check your spam folder or choose **Resend code**.

The first time you sign in, Æven asks how it should call you. That name is what it uses everywhere from then on.

## Forgot your password

Choose **Sign in with Email**, then **Forgot your password?**. Enter your email address and **Send code**; Æven emails a code if an account exists for that address. Enter the code, then **Set a new password**.

### Sign-in messages

| Message | What to do |
| --- | --- |
| **Account exists** | An account already uses that email. Sign in with its password, or with the provider it was created with |
| It seems you have entered an invalid email address or password | Check both, or reset the password |
| **Verify your email** | The address was never verified. A new code is on its way; enter it |
| **Blocked** — you tried too many times to sign in | Wait 15 minutes and try again |
| You entered a wrong code too many times | Wait 15 minutes and request a new code |
| That code has expired | Request a new code |

## Your photo and name

The top of **Settings → Account** shows your photo, your name and your email address. Choose the photo, or **Upload photo**, to pick a PNG, JPEG or WebP picture; **Remove photo** goes back to your initial. **Sign out** is at the end of the same row.

## Two-factor authentication

With two-factor authentication on, signing in with a password or a provider also asks for a code from an authenticator app such as Google Authenticator or 1Password. Someone who learns your password still cannot get in.

1. Open **Settings → Account** and find **Account security**.
2. Turn on **Two-factor authentication**.
3. Scan the QR code with your authenticator app (or choose **Can't scan? Enter a setup key instead**), type the six-digit code it shows, and choose **Continue**.
4. Save the recovery codes: **Copy recovery codes**, keep them somewhere safe, and confirm **I have saved my recovery codes**.

Each recovery code works once, in place of a code from the app. Turning two-factor authentication off asks for a code too, so nobody who borrows your computer can quietly remove it.

| Message | What it means |
| --- | --- |
| **This code has already been used.** | Wait for the app to show the next code |
| **Too many attempts. Please try again in five minutes.** | Wait, then try again |
| **This setup or sign-in has expired.** | Choose **Start again** |

**Account security** also holds your passkeys and the recovery key that protect your synced data. [End-to-end encryption](/docs/account/encryption)

## Sign out

Choose **Sign out** in the avatar menu or in **Settings → Account**. It signs you out on this device and returns to the sign-in screen.

## Related

- [Plans and credits](/docs/account/plans-and-credits)
- [Your data](/docs/account/your-data)
- [End-to-end encryption](/docs/account/encryption)
