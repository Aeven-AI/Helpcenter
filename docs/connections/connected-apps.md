---
title: Connectors
description: Give Æven access to your mail, calendar, files, repositories, chats, business tools and cloud accounts — one click for most services, a short form or a linked account for the rest.
---

# Connectors

A connector is access to an account you already have: a mailbox, a calendar, a drive, a repository, a team chat, a workspace, a store, a cloud account. Connected, it becomes something Æven can use inside a task — "summarise today's mail", "what is on my calendar tomorrow", "open a pull request for this", "add these notes to the Q3 page in Notion".

**Settings → Connectors** is where they live, under the headings **Mail and messages**, **Calendar and meetings**, **Files and docs**, **Tasks and projects**, **Design and publishing**, **Sales and marketing**, **Payments and finance**, **Travel**, **Reference**, **Development tools**, **Data and analytics** and, last, **Custom connectors**. Each heading shows its first few connectors, the ones you connected first; **View all** opens the whole group. **All connectors** lists every connector from A to Z. **Search connectors** at the top narrows the list, or says **No connectors match your search.** The page beside it, [Skills](/docs/using/skills), holds the procedures that use them.

## Connecting an account

1. Open **Settings → Connectors**.
2. Turn on the switch beside the service.
3. Æven says **Opening sign-in…**, and the service's sign-in page opens in your browser. Approve the access it asks for.
4. Back in Æven, the switch stays **On** and the connector is ready in your conversations.

If the browser did not open, choose **Continue to provider sign-in** on the page Æven shows — *Complete sign-in in your browser, then return to Aeven to see the connection. If the browser did not open, use the link above.* — then come back once you have signed in.

One-click sign-in works for:

- **Google** — Gmail, Google Drive, Google Calendar, Google Tasks, Google Contacts, Google Meet, BigQuery
- **Microsoft** — Microsoft 365, Outlook, Outlook Calendar, OneDrive, SharePoint, Teams
- **Work tools** — Slack, Notion, Calendly, Jira & Confluence (Atlassian), Monday, Stripe
- **Developer tools** — GitHub, Vercel, Cloudflare, AWS, Supabase
- **Meetings and files** — Granola, Fireflies, Circleback, Dropbox, Box, Airtable
- **Tasks** — Linear, Asana, ClickUp, Todoist
- **Design and publishing** — Figma, Canva, Miro, Gamma, Webflow, WordPress.com, Cloudinary, Higgsfield, Comfy Cloud, Memelord
- **Sales, marketing and hiring** — Attio, Apollo, Close, Intercom, Pylon, Plain, Klaviyo, Customer.io, Semrush, Ahrefs, Ashby, Indeed
- **Payments and finance** — PayPal, Square, Cashfree Payments, Ramp, Twelve Data
- **More developer tools** — GitLab, Neon, Netlify, Railway, Prisma Postgres, Sentry, Datadog, Grafana, Better Stack, Globalping, CircleCI, Buildkite, Postman, Semgrep, Mintlify, Resend
- **Data and analytics** — PostHog, Amplitude, Mixpanel, Statsig, ClickHouse, MotherDuck, Algolia

Some need no sign-in at all, and say *No sign-in needed.*: switch them on and they work. They are **Google Maps**, under **Travel** ([Maps](/docs/using/maps)), and, under **Reference**, documentation that Æven can look up: **Context7**, **DeepWiki**, **Microsoft Learn**, **AWS Knowledge**, **Twilio Docs** and **Hugging Face**.

**Microsoft 365** is one sign-in for mail, calendar, OneDrive, SharePoint and Teams together. It, SharePoint, Teams and Azure DevOps need a work or school account: a personal Microsoft account will not link them. If your organisation has to approve Æven first, the connector says so and offers **Administrator approval**, a link to send to your administrator.

**GitHub** can also connect without signing in: open it and choose **Use an access token instead**, then give the connection a name and paste a personal access token.

## A connector's own page

Choose a connector's name to open its page: what it lets Æven do, its switch, and the account it is linked to. Under **Skills**, a connector that brings its own skills lists them — *These skills are enabled with the connector* — and choosing one shows what it does. [Skills](/docs/using/skills)

**All connectors** takes you back to the list.

## Accounts that connect another way

Some services link through a short form on their page instead of a plain sign-in. Turning on their switch opens that page.

**Email**, **WhatsApp**, **Telegram** and **Discord** add accounts one by one — mailboxes, phone numbers, Telegram accounts, servers — each with its own switch. Their forms, codes and messages are on their own page: [Email and chat accounts](/docs/connections/email-and-chat-accounts)

| Service | How it links |
| --- | --- |
| Salesforce | Your Salesforce administrator first sets up an app for Æven and turns on Salesforce's MCP server; the page lists exactly what they need. Then choose **Connect an org**, enter your org's **My Domain** and the app's **Consumer key** (and **Consumer secret (if the app requires one)**), and choose **Continue to provider sign-in** |
| Shopify | **Connect a store**: enter your store's myshopify.com address under **Store**; Shopify then asks you to install the Æven app into that store. **Connect another store** adds the next one |
| Azure DevOps | **Connect an organization**: enter its name or its dev.azure.com address under **Organization**; Microsoft then asks you to sign in with a work or school account |
| Ghost | **Connect a site**: enter the **Site address** and an **Admin API key**. In Ghost Admin, open **Settings → Integrations**, add a custom integration, and copy its API URL and Admin API key. **Connect another site** adds the next one |
| Oracle Cloud | Your OCI administrator first sets up an application for Æven in an Identity Domain; the page lists exactly what they need. Then choose **Connect a tenancy** and enter the **MCP server URL**, the **Identity Domain URL**, and the application's **Client ID** and **Client secret**, then **Continue to provider sign-in** |

Shopify stores are listed by address on the Shopify page.

## Your own MCP server

**Custom MCP**, under **Custom connectors** at the bottom of the page, connects anything that speaks the Model Context Protocol over the web. Choose **Add server** and fill in **Connection name**, **MCP server URL** and, if the server needs one, **Access token** — a token is stored privately for your account and never shown again. Then choose **Connect**.

Each server is listed with its address and **Remove**. A server Æven cannot reach is marked **Not reachable. Remove it and add it again.**

This is also the route to a service with no connector of its own, as long as that service publishes an MCP server.

## What each connector adds

| Connector | Æven can |
| --- | --- |
| Gmail | Read, search, draft, send and organise your Gmail |
| Google Drive | Create and edit Docs, Sheets, Slides and Forms, and manage the files you open with Æven |
| Google Calendar | Check availability and manage events |
| Google Tasks | Read, add and complete tasks in your Google Tasks lists |
| Google Contacts | Search, read and update the people in your Google Contacts |
| Google Meet | Create Meet links and read the records of your meetings |
| BigQuery | Explore datasets and tables and run SQL queries in your Google Cloud projects |
| Microsoft 365 | Everything the five Microsoft connectors below do, with one sign-in |
| Outlook | Read, search, draft, organise and send mail |
| Outlook Calendar | Manage calendars, events and invitations |
| OneDrive | Find, upload, organise and share files |
| SharePoint | Work with site libraries and lists |
| Teams | Read and send chats and channel messages |
| GitHub | Work with repositories, issues and pull requests |
| Slack | Find messages, files, channels and people; post, schedule and react |
| Notion | Search, read, create and update pages, databases and comments |
| Calendly | See your scheduled meetings and event types, share booking links, and book or cancel meetings |
| Jira & Confluence | Search, read, create and update Jira issues and Confluence pages |
| Monday | Read and update boards, items and updates |
| Vercel | Inspect projects, deployments, build logs and domains |
| Cloudflare | Inspect and manage your Cloudflare accounts, zones, DNS and Workers |
| AWS | Look up AWS documentation and work with the resources in your AWS account |
| Supabase | Query databases, run migrations, and manage projects, edge functions and storage |
| Azure DevOps | Work with repositories, pull requests, work items, pipelines and wikis in your organisation |
| Oracle Cloud | Query your Autonomous AI Database through your tenancy's managed MCP server |
| Stripe | Look up customers, payments, invoices and subscriptions, and create or change them |
| Salesforce | Search, read, create and update records in your org |
| Shopify | Manage products, inventory, orders, customers and discounts |
| Ghost | Write and publish posts and pages, send newsletters, upload images, and manage tags and members on the sites you connect |
| Google Maps | Find places, plan routes with travel times, check the weather and read Maps links. [Maps](/docs/using/maps) |
| Discord | Read servers and channels; post, reply, react, upload, open threads |
| Telegram | Read, search and send messages, media, polls and group changes, and look up your contacts |
| WhatsApp | Read, search and send messages, media and group changes |
| Email | Read, search, organise and send the mail in the accounts you add |
| Custom MCP | Whatever that server's tools do |

These connectors let Æven work in your accounts. To let an app you built take payments or send WhatsApp messages to your clients, see [Take payments in your app](/docs/apps/payments) and [WhatsApp messages from your app](/docs/apps/whatsapp).

Connected accounts are also what [bots](/docs/automation/automations) use, and some can wake one: new mail in an email account, a calendar event in Google Calendar (your main calendar only), Outlook Calendar or Microsoft 365, or activity on GitHub. [What wakes a bot](/docs/automation/what-wakes-a-bot)

## What asks before it acts

Reading an account runs on its own. Anything that changes something — sending, editing, deleting, forwarding, reacting, pinning, muting, scheduling, marking as read, or any group and channel change — asks you first. On Discord every administration and moderation call asks separately, naming exactly what it will change.

For Notion, Calendly, Jira & Confluence, Monday, Vercel, Cloudflare, AWS, Supabase, BigQuery, Azure DevOps, Oracle Cloud, Stripe, Salesforce and Shopify, Æven goes by what the service itself marks as reading: those calls run on their own, and every other call asks.

Allowing for the task covers that account and that operation, so a batch of similar changes asks once rather than forty times. A bot's own connectors are the exception: confirming the bot approved them, so its runs act on them without asking. [What Æven asks first](/docs/using/approvals)

## When a connector stops working

The connector's row says what happened:

| What you see | What to do |
| --- | --- |
| Sign-in expired. Turn it on to sign in again. | Turn the switch on and sign in again |
| **Sign-in could not be completed. Turn on this connector to try again.** | Turn the connector on to try again |
| Your administrator must approve this application | Your organisation has to approve Æven first: send them the **Administrator approval** link, then sign in again |
| **Not reachable. Remove it and add it again.** | A custom MCP server is down or its address changed. Remove it and add it again |
| **Slack no longer accepts this workspace’s sign-in. Disconnect it here and connect the workspace again.** | Turn Slack off, then on again to connect the workspace |
| **Requires a Google OAuth application configured by the Aeven administrator. No MCP server is needed.**, **Requires a Microsoft application configured by the Aeven administrator.**, **Sign-in requires a registered OAuth application and a compatible MCP server in this deployment.**, or *… is not available in this deployment.* | The Æven you use has not been set up for that service, so its switch cannot connect. Nothing on your side changes this; GitHub and Custom MCP can still connect with an access token |

A mailbox, WhatsApp number, Telegram account or Discord server that stops working says so on its own row. [When an account stops working](/docs/connections/email-and-chat-accounts#when-an-account-stops-working)

If a change does not go through at all, the page says **The operation failed. Check the connection and the supplied values, then try again.** Check your internet connection and what you typed, then try again.

[Fix a problem](/docs/help/troubleshooting) covers the rest.

## Removing access

Turn a connector's switch off to disconnect it: Æven removes the connection and revokes what the provider lets it revoke, and the next task that needs that service has to ask again. Revoking Æven from the provider's own security page has the same effect, and the row then asks you to sign in again.

A custom MCP server is removed with **Remove** on its row. Mailboxes, WhatsApp numbers, Telegram accounts and Discord servers are removed one by one on their connector's page. [Pause or remove an account](/docs/connections/email-and-chat-accounts#pause-or-remove-an-account)

## What leaves your computer

Connector content is other people's data: message text, file names, member lists, records and calendars reach the model that answers, the same as a file you attach. The [Privacy Policy](/docs/privacy) says what that means.

## Related

- [Email and chat accounts](/docs/connections/email-and-chat-accounts)
- [Skills](/docs/using/skills)
- [What Æven asks first](/docs/using/approvals)
- [Bots](/docs/automation/automations)
