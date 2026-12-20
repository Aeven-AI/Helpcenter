---
title: 连接器
description: 让 Æven 访问你的邮件、日历、文件、代码仓库、聊天、业务工具和云账户——大多数服务一键连接，其余的填一张简短的表单或关联账户。
---

# 连接器

连接器是对你已有账户的访问权：一个邮箱、一份日历、一个云盘、一个代码仓库、一个团队聊天、一个工作区、一家店铺、一个云账户。连接之后，它就成了 Æven 可以在任务里使用的东西——“总结今天的邮件”、“我明天日历上有什么”、“为这件事开一个 pull request”、“把这些笔记加到 Notion 里的 Q3 页面”。

**设置 → 连接器** 是它们所在的地方，分列在 **邮件与消息**、**日历与会议**、**文件与文档**、**任务与项目**、**设计与发布**、**销售与营销**、**支付与财务**、**出行**、**参考资料**、**开发工具**、**数据与分析** 和最后的 **自定义连接器** 这几个标题下。每个标题下先显示几个连接器，也就是你最先连接的那些；**查看全部** 打开整组。**全部连接器** 按 A 到 Z 列出所有连接器。顶部的 **搜索连接器** 可以缩小列表，没有结果时显示 **没有匹配的连接器。**它旁边的那一页 [技能](../using/skills.md) 放着使用它们的流程。

## 连接一个账户

1. 打开 **设置 → 连接器**。
2. 打开服务旁边的开关。
3. Æven 显示 **正在打开登录…**，服务的登录页会在你的浏览器里打开。批准它请求的访问权限。
4. 回到 Æven，开关保持 **开**，这个连接器就可以在你的对话里用了。

如果浏览器没有打开，在 Æven 显示的页面上选 **继续到提供方登录**（*在浏览器中完成登录后，返回 Aeven 即可查看连接。如浏览器未打开，请使用上方链接。*），登录完再回来。

一键登录适用于：

- **Google** —— Gmail、Google Drive、Google Calendar、Google Tasks、Google Contacts、Google Meet、BigQuery
- **Microsoft** —— Microsoft 365、Outlook、Outlook Calendar、OneDrive、SharePoint、Teams
- **办公工具** —— Slack、Notion、Calendly、Jira 与 Confluence（Atlassian）、Monday、Stripe
- **开发者工具** —— GitHub、Vercel、Cloudflare、AWS、Supabase
- **会议与文件** —— Granola、Fireflies、Circleback、Dropbox、Box、Airtable
- **任务** —— Linear、Asana、ClickUp、Todoist
- **设计与发布** —— Figma、Canva、Miro、Gamma、Webflow、WordPress.com、Cloudinary、Higgsfield、Comfy Cloud、Memelord
- **销售、营销与招聘** —— Attio、Apollo、Close、Intercom、Pylon、Plain、Klaviyo、Customer.io、Semrush、Ahrefs、Ashby、Indeed
- **支付与财务** —— PayPal、Square、Cashfree Payments、Ramp、Twelve Data
- **更多开发者工具** —— GitLab、Neon、Netlify、Railway、Prisma Postgres、Sentry、Datadog、Grafana、Better Stack、Globalping、CircleCI、Buildkite、Postman、Semgrep、Mintlify、Resend
- **数据与分析** —— PostHog、Amplitude、Mixpanel、Statsig、ClickHouse、MotherDuck、Algolia

有些连接器根本不需要登录，会写着 *无需登录。*：打开开关就能用。它们是 **出行** 下的 **Google Maps**（[地图](../using/maps.md)），以及 **参考资料** 下 Æven 可以查阅的文档：**Context7**、**DeepWiki**、**Microsoft Learn**、**AWS Knowledge**、**Twilio Docs** 和 **Hugging Face**。

**Microsoft 365** 一次登录就同时连上邮件、日历、OneDrive、SharePoint 和 Teams。它和 SharePoint、Teams、Azure DevOps 都需要工作或学校账户：个人 Microsoft 账户连不上它们。如果你的组织需要先批准 Æven，连接器会说明，并提供 **管理员批准**，一个可以发给管理员的链接。

**GitHub** 也可以不登录就连接：打开它，选 **改用访问令牌**，然后给连接起个名字，粘贴一个个人访问令牌。

## 连接器自己的页面

点一个连接器的名字会打开它的页面：它让 Æven 能做什么、它的开关，以及它关联的账户。自带技能的连接器会在 **技能** 下面列出来——*这些技能随连接器一起启用。*——点其中一个就能看到它做什么。[技能](../using/skills.md)

**所有连接器** 带你回到列表。

## 用其他方式连接的账户

有些服务不是简单地登录，而是在它们的页面上填一张简短的表单。打开它们的开关会进入那个页面。

**电子邮件**、**WhatsApp**、**Telegram** 和 **Discord** 是一个一个地添加账户——邮箱、手机号、Telegram 账户、服务器——每个都有自己的开关。它们的表单、代码和提示都在单独的一页上：[邮件与聊天账户](./email-and-chat-accounts.md)

| 服务 | 怎么连接 |
| --- | --- |
| Salesforce | 你的 Salesforce 管理员要先为 Æven 设置一个应用，并打开 Salesforce 的 MCP 服务器；页面上列出了他们具体需要做什么。然后选 **连接组织**，填写你组织的 **我的域** 和应用的 **使用者密钥**（以及 **使用者密码（如应用要求）**），再选 **继续到提供方登录** |
| Shopify | **连接店铺**：在 **店铺** 里填写你店铺的 myshopify.com 地址；Shopify 随后会请你把 Æven 应用安装到那家店铺。**连接其他店铺** 添加下一家 |
| Azure DevOps | **连接组织**：在 **组织** 里填写组织名或它的 dev.azure.com 地址；Microsoft 随后会请你用工作或学校账户登录 |
| Ghost | **连接站点**：填写 **站点地址** 和一个 **Admin API 密钥**。在 Ghost 后台打开 **Settings → Integrations**，添加一个自定义集成，复制它的 API URL 和 Admin API 密钥。**连接其他站点** 添加下一个 |
| Oracle Cloud | 你的 OCI 管理员要先在一个身份域里为 Æven 设置一个应用；页面上列出了他们具体需要做什么。然后选 **连接租户**，填写 **MCP 服务器 URL**、**身份域 URL**，以及应用的 **客户端 ID** 和 **客户端密钥**，再选 **继续到提供方登录** |

Shopify 店铺按地址列在 Shopify 页面上。

## 你自己的 MCP 服务器

页面底部 **自定义连接器** 下的 **自定义 MCP**，可以连接任何通过网络使用 Model Context Protocol 的东西。选 **添加服务器**，填写 **连接名称**、**MCP 服务器 URL**，服务器需要的话再填 **访问令牌**——令牌会为你的账户私密保存，之后不会再显示。然后选 **连接**。

每个服务器都会列出它的地址和 **移除**。Æven 连不上的服务器会标着 **无法访问。请移除后重新添加。**

对于没有专属连接器的服务，只要它发布了 MCP 服务器，这也是接入的办法。

## 每个连接器带来什么

| 连接器 | Æven 可以 |
| --- | --- |
| Gmail | 读取、搜索、起草、发送和整理你的 Gmail |
| Google Drive | 创建和编辑 Docs、Sheets、Slides 和 Forms，并管理你用 Æven 打开的文件 |
| Google Calendar | 查看空闲时间并管理事件 |
| Google 任务 | 阅读、添加和完成 Google 任务列表里的任务 |
| Google 通讯录 | 搜索、阅读和更新 Google 通讯录里的联系人 |
| Google Meet | 创建 Meet 会议链接，并读取你会议的会议记录 |
| BigQuery | 在你的 Google Cloud 项目里浏览数据集和表，并运行 SQL 查询 |
| Microsoft 365 | 一次登录，做到下面五个 Microsoft 连接器能做的一切 |
| Outlook | 读取、搜索、起草、整理和发送邮件 |
| Outlook Calendar | 管理日历、事件和邀请 |
| OneDrive | 查找、上传、整理和共享文件 |
| SharePoint | 使用站点库和列表 |
| Teams | 读取和发送聊天与频道消息 |
| GitHub | 处理代码仓库、issue 和 pull request |
| Slack | 查找消息、文件、频道和人员；发布、定时发送和添加表情回应 |
| Notion | 搜索、阅读、创建和更新页面、数据库与评论 |
| Calendly | 查看已安排的会议和活动类型、分享预约链接，并预约或取消会议 |
| Jira 与 Confluence | 搜索、阅读、创建和更新 Jira 问题与 Confluence 页面 |
| Monday | 阅读和更新看板、条目与动态 |
| Vercel | 查看项目、部署、构建日志和域名 |
| Cloudflare | 查看和管理你的 Cloudflare 账户、域名区域、DNS 和 Workers |
| AWS | 查阅 AWS 文档，并操作你 AWS 账户里的资源 |
| Supabase | 查询数据库、运行迁移，并管理项目、边缘函数和存储 |
| Azure DevOps | 在你的组织里处理代码仓库、pull request、工作项、流水线和 Wiki |
| Oracle Cloud | 通过你租户的托管 MCP 服务器查询 Autonomous AI Database |
| Stripe | 查询客户、付款、发票和订阅，并创建或修改它们 |
| Salesforce | 在你的组织里搜索、阅读、创建和更新记录 |
| Shopify | 管理商品、库存、订单、客户和折扣 |
| Ghost | 在你连接的站点上撰写和发布文章与页面、发送 newsletter、上传图片，以及管理标签和会员 |
| Google Maps | 查找地点、规划路线和行程时间、查看天气，以及读取 Google 地图链接。[地图](../using/maps.md) |
| Discord | 读取服务器和频道；发布、回复、添加表情回应、上传、开启话题 |
| Telegram | 读取、搜索和发送消息、媒体、投票和群组变更，并查找你的联系人 |
| WhatsApp | 读取、搜索和发送消息、媒体和群组变更 |
| 电子邮件 | 读取、搜索、整理和发送你添加的账户里的邮件 |
| 自定义 MCP | 该服务器的工具能做的任何事 |

这些连接器让 Æven 在你的账户里工作。想让你做的应用收款或给客人发 WhatsApp 消息，请看[在应用里收款](../apps/payments.md)和[从应用发送 WhatsApp 消息](../apps/whatsapp.md)。

已连接的账户也是 [机器人](../automation/automations.md) 使用的账户，其中一些还能唤醒机器人：邮箱账户里的新邮件、Google Calendar（仅限你的主日历）、Outlook Calendar 或 Microsoft 365 里的日历事件，或者 GitHub 上的动态。[什么会唤醒机器人](../automation/what-wakes-a-bot.md)

## 什么会先问你

读取账户会自行进行。任何会改变东西的操作——发送、编辑、删除、转发、添加表情回应、置顶、静音、定时发送、标记为已读，以及任何群组和频道变更——都会先问你。在 Discord 上，每一次管理和审核调用都会单独询问，并说明它究竟要改什么。

对于 Notion、Calendly、Jira 与 Confluence、Monday、Vercel、Cloudflare、AWS、Supabase、BigQuery、Azure DevOps、Oracle Cloud、Stripe、Salesforce 和 Shopify，Æven 以服务自己标注为只读的调用为准：这些调用自行进行，其他所有调用都会先问你。

**本会话允许** 覆盖的是那个账户和那种操作，所以一批类似的改动只问一次，而不是四十次。机器人自己的连接器是例外：确认机器人时你已经批准了它们，所以它的运行会直接在这些连接器上行动，不再询问。[Æven 会先问什么](../using/approvals.md)

## 连接器停止工作时

连接器那一行会说明发生了什么：

| 你看到的 | 该做什么 |
| --- | --- |
| 登录已过期。开启即可重新登录。 | 打开开关，重新登录 |
| **无法完成登录。请开启此连接器重试。** | 打开这个连接器再试一次 |
| 您的管理员需要批准此应用才能连接 | 你的组织要先批准 Æven：把 **管理员批准** 链接发给他们，批准后重新登录 |
| **无法访问。请移除后重新添加。** | 自定义 MCP 服务器下线了，或者地址变了。移除它再重新添加 |
| **Slack 不再接受该工作区的登录。请在此断开连接，然后重新连接该工作区。** | 关掉 Slack，再打开它重新连接这个工作区 |
| **需要由 Aeven 管理员配置 Google OAuth 应用，无需 MCP 服务器。**、**需要由 Aeven 管理员配置 Microsoft 应用。**、**此部署需要注册 OAuth 应用并配置兼容的 MCP 服务器才能登录。**，或者 *此部署不提供 …* | 你用的这个 Æven 没有为这项服务做好设置，所以它的开关连不上。你这边做什么都改变不了；GitHub 和自定义 MCP 仍然可以用访问令牌连接 |

邮箱、WhatsApp 号码、Telegram 账户或 Discord 服务器出问题时，会在它自己那一行上说明。[账户不能用了的时候](./email-and-chat-accounts.md#when-an-account-stops-working)

如果一项改动根本没生效，页面会显示 **操作失败。请检查连接和输入值，然后重试。** 检查网络连接和你填的内容，再试一次。

[修好一个问题](../help/troubleshooting.md) 涵盖其余的情况。

## 移除访问权

关掉连接器的开关就会断开它：Æven 会移除这个连接，服务商允许撤销的也会撤销，下一个需要这项服务的任务必须重新询问。在服务商自己的安全页面上撤销 Æven，效果相同，之后那一行会请你重新登录。

自定义 MCP 服务器用它那一行的 **移除** 删掉。邮箱、WhatsApp 号码、Telegram 账户和 Discord 服务器，在各自连接器的页面上逐个移除。[暂停或移除一个账户](./email-and-chat-accounts.md#pause-or-remove-an-account)

## 什么会离开你的电脑

连接器的内容是别人的数据：消息文本、文件名、成员列表、记录和日历都会到达作答的模型，和你附上的文件一样。[隐私政策](../legal/privacy.md) 说明了这意味着什么。

## 相关

- [邮件与聊天账户](./email-and-chat-accounts.md)
- [技能](../using/skills.md)
- [Æven 会先问什么](../using/approvals.md)
- [机器人](../automation/automations.md)
