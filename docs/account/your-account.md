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
| **Notifications** | Copies, transfers and invitations people sent you, and mentions in shared chats, with a count of the ones you have not seen. [Notifications](/docs/account/notifications) |
| **Sign out** | Signs you out on this device |

## Sign in

The sign-in screen, **Sign in to your account**, offers:

| Choice | How it works |
| --- | --- |
| **Sign in with Email** | Your **Email** and **Password**, then **Sign in**. The eye in the password field shows what you typed |
| **Sign in with passkey** | Your **Email**, then **Continue with passkey** and Touch ID, Face ID, Windows Hello, your phone or a security key. **Use password instead** goes back to the password |
| **Sign in with X**, **Sign in with Apple**, **Sign in with Google** | The account you already have there |

Below them, **Don't have an account?** leads to **Sign up**. The line **By continuing, you agree to Æven's** Terms of Service and Privacy Policy links to both.

In the desktop app, a passkey or a provider sign-in opens in your web browser. When it is done the browser page says **You’re signed in** (*Æven continues in the window you started from. You can close this window.*); close it and Æven carries on in its own window. If the page says **Oops!** instead, go back to Æven and sign in again.

A passkey works for signing in once you have added one to your account, which happens when you turn on **Protect with a passkey**. Until then, Æven says **This email has no passkey yet. Sign in with email, then add one under Account security.** [End-to-end encryption](/docs/account/encryption)

If two-factor authentication is on, Æven then asks you to **Verify it’s you**: type the **Authenticator code** from your app and choose **Continue**. Lost the app? **Use a recovery code** switches the field to **Recovery code**; **Use an authenticator code** switches back.

You stay signed in on that device until you sign out.

## Create an account

Choose **Sign up** on the sign-in screen. **Create your account** offers **Sign up with Email**, **Sign up with X**, **Sign up with Apple** and **Sign up with Google**; **Already have an account?** goes back to signing in.

With email, you give your **Email**, a **Password** and the same password again under **Confirm password**. The password needs at least 8 characters, with at least one number, one special character, one lowercase and one uppercase letter. Æven emails you a verification code; enter it under **Verify your account** and choose **Verify**. If it does not arrive, check your spam folder or choose **Resend code**, which answers **Code sent**. **Account created** then lets you sign in with your email and password.

The first time you sign in, **Hi there!** asks *Before we continue to chat, how should I call you?* Type a name and choose **Continue**; that name is what Æven uses everywhere from then on. A name is required: an empty box is not accepted. If Æven says *I could not save that name. Please try again*, choose **Continue** again.

## Forgot your password

Choose **Sign in with Email**, then **Forgot your password?**. On **Reset your password**, enter your email address and choose **Send code**; **Check your email** confirms that Æven sent a code if an account exists for that address. Type the code under **Enter your code** and choose **Continue**, then, under **Set a new password**, type a **New password**, repeat it under **Confirm new password**, and choose **Set password**. **Password changed** means you can sign in with the new one.

### Sign-in messages

| Message | What to do |
| --- | --- |
| **Account exists** | An account already uses that email. Sign in with its password, or with the provider it was created with. If it says the address is already verified, sign in with your email and password |
| **It seems you have entered an invalid email address or password** | Check both, or reset the password |
| **Please fill in your email address**, **Please enter a valid email address**, **Please fill in your password** | Fill in the field it names |
| **Please fill in a valid password.** | The password does not meet the rules above |
| **The passwords do not match. Please try again** | Type the same password in both fields |
| **Verify your email** | The address was never verified. A new code is on its way; enter it |
| **Blocked**: *You tried too many times to sign in. You have been blocked for 15 minutes* | Wait 15 minutes and try again |
| **Please enter the verification code from the email you have just received** | Type the code before continuing |
| **That code is not correct. Please check the email and try again** | Check the code in the latest email |
| **You entered a wrong code too many times. Please try again in 15 minutes** | Wait 15 minutes and request a new code |
| **That code has expired. Please request a new code and try again** | Request a new code |
| **Oops**: *Unfortunately something is not working the way it is supposed to.* | Try again later |

## Your photo and name

The top of **Settings → Account** shows your photo, your name (**Aeven user** until you have given one) and your email address. Choose the photo, or **Upload photo**, to pick a PNG, JPEG or WebP picture; **Remove photo** goes back to your initial. **We couldn’t save that picture. Try another one.** means the picture was refused; pick a different one. **Sign out** is at the end of the same row.

## Two-factor authentication

With two-factor authentication on, signing in with a password or a provider also asks for a code from an authenticator app such as Google Authenticator or 1Password. Someone who learns your password still cannot get in.

1. Open **Settings → Account** and find **Account security**.
2. Turn on **Two-factor authentication** (*A code from your app at sign-in.*). Æven shows **Preparing your authenticator…** for a moment.
3. **Scan this QR code with your authenticator app, then enter the six-digit code.** If you cannot scan it, open **Can’t scan? Enter a setup key instead** and type the key into the app. Type the six-digit code under **Authenticator code** and choose **Continue**.
4. **Save your recovery codes**: choose **Copy recovery codes**, keep them somewhere safe, tick **I have saved my recovery codes** and choose **Continue**.

Each recovery code works once, in place of a code from the app. To turn two-factor authentication off, turn the switch off, type an **Authenticator code** (or choose **Use a recovery code**) and choose **Turn off two-factor authentication**, so nobody who borrows your computer can quietly remove it. **Cancel** leaves it as it was.

| Message | What it means |
| --- | --- |
| **Please check your code and try again.** | The code was wrong. Type the one your app shows now |
| **This code has already been used. Wait for a new code in your authenticator app.** | Wait for the app to show the next code |
| **Too many attempts. Please try again in five minutes.** | Wait, then choose **Start again** |
| **This setup or sign-in has expired. Please start again.** | Choose **Start again** |
| **We couldn’t complete this request. Please try again.** | Something went wrong on the way. Try again |
| **We couldn’t check your two-factor authentication status. Please try again.** | Shown in place of the switch. Choose **Retry** |

**Account security** also holds your passkeys and the recovery key that protect your synced data. [End-to-end encryption](/docs/account/encryption)

## Sign out

Choose **Sign out** in the avatar menu or in **Settings → Account**. It signs you out on this device and returns to the sign-in screen.

## Related

- [Plans and credits](/docs/account/plans-and-credits)
- [Your data](/docs/account/your-data)
- [End-to-end encryption](/docs/account/encryption)
