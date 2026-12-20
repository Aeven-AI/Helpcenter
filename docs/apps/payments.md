---
title: Take payments in your app
description: Let people pay by card in the app you built, once or every month, through your own Stripe account — set it up, test it without real money, and go live.
---

# Take payments in your app

The app you built can sell products, take payment for a booking, or charge a monthly or yearly subscription. Payments go through Stripe, into your own Stripe account. People pay on Stripe's page, so your app never handles a card number, and Æven takes no share.

## Ask for it

> Let clients pay when they book, and give me a screen with all payments.

> Add a membership of €15 a month. Only members can open the videos.

## Connect your Stripe account

Æven guides you through it in the conversation. You need a Stripe account, which you create at [stripe.com](https://stripe.com).

1. In the Stripe dashboard, open **Developers**, then **API keys**, and copy the **Secret key** of the test mode. It starts with `sk_test_`.
2. Paste it in the conversation where you built the app. Æven stores it safely, keeps it out of the app's files, and does not show it again.
3. Æven adds the buy buttons, the list of payments, and the connection that tells your app when someone has paid.

## Test it without real money

With the test key, nothing is charged. Buy something in your own app with card number `4242 4242 4242 4242`, any later date and any code. The payment should appear in your payments screen within seconds.

## Go live

1. Activate your account in Stripe, which asks for your business and bank details.
2. Copy the live secret key, which starts with `sk_live_`, and paste it in the conversation.
3. Tell Æven to go live, and ask it to remove the test payments.

## What you and your customers can do

- **Customers** see their own payments. Subscribers get a button to change their card or stop the subscription; for that button, save the customer portal's settings once in Stripe, under **Settings**, then **Billing**.
- **You** see every payment, and can refund one from your own screen after a confirmation.
- **Mail**: ask for one to the buyer and to you for each payment. [Mail](/docs/using/web-apps#mail)

Stripe charges its own fee for each payment.

## In a phone app {#phone-apps}

A phone app can take payment this way for things used outside the app: a haircut, a lesson, a product you send. Apple and Google require their own payment systems for digital things used inside the app, such as a premium version or extra levels, and Æven cannot set those up yet. In a web app you can sell both.

## Two ways to use Stripe

This page is about customers paying in your app. To let Æven itself look up customers, payments and invoices in a conversation, turn on the Stripe [connector](/docs/connections/connected-apps). They are separate: one does not set up the other.

## Related

- [Build an app](/docs/apps/build-an-app)
- [Websites and web apps](/docs/using/web-apps)
- [WhatsApp messages from your app](/docs/apps/whatsapp)
