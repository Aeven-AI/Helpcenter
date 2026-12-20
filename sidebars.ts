import type {SidebarsConfig} from '@docusaurus/plugin-content-docs'

// Getting started and Build apps stay open; every other group opens when one of its pages is shown.
const group = (label: string, items: string[]) => ({
  type: 'category' as const,
  label,
  collapsible: true,
  collapsed: true,
  items,
})

const sidebars: SidebarsConfig = {
  help: [
    {
      type: 'doc',
      id: 'index',
      label: 'Help center',
    },
    {
      type: 'category',
      label: 'Getting started',
      collapsible: false,
      items: [
        'getting-started/why-aeven',
        'getting-started/install-and-sign-in',
        'getting-started/your-first-task',
      ],
    },
    /* Building apps is what most new readers come for: it stands open, right after the first steps. */
    {
      type: 'category',
      label: 'Build apps',
      collapsible: false,
      items: [
        'apps/build-an-app',
        'using/web-apps',
        'apps/phone-apps',
        'apps/ai-in-apps',
        'apps/payments',
        'apps/whatsapp',
      ],
    },
    group('The conversation', [
      'using/chat-and-attachments',
      'using/commands',
      'using/queue-and-steer',
      'using/follow-the-work',
      'using/message-actions',
      'using/questions',
      'using/approvals',
      'using/location',
      'using/goals-and-plans',
      'using/context',
      'using/dictation',
      'using/helper-agents',
      'using/background-jobs',
    ]),
    group('Workspaces and files', [
      'using/sidebar',
      'using/conversation-menu',
      'using/trash',
      'using/choose-a-folder',
      'using/where-your-work-lands',
      'using/produced-files',
      'using/created',
      'using/right-sidebar',
      'using/files-panel',
      'using/terminal',
    ]),
    group('Making things', [
      'using/images-and-video',
      'using/motion-films',
      'using/slides',
      'using/resumes',
      'using/maps',
    ]),
    group('Working together', [
      'using/share-a-project',
      'using/shared-chats',
      'using/share-a-response',
    ]),
    group('Models, memory and skills', [
      'using/models',
      'using/model-providers',
      'using/model-subscriptions',
      'using/memory',
      'using/skills',
    ]),
    group('Browser, apps and devices', [
      'using/browser',
      'using/browser-extension',
      'using/computer-use',
      'using/devices',
      'using/device-tools',
      'using/recorder',
    ]),
    group('Across your devices', [
      'using/devices-together',
      'using/desktop-from-web',
      'using/workspace-sync',
    ]),
    group('Tips and tricks', [
      'tips/everything-aeven-can-do',
      'tips/combine-features',
      'tips/useful-bots',
      'tips/skill-catalog',
    ]),
    group('Bots', [
      'automation/automations',
      'automation/create-a-bot',
      'automation/what-wakes-a-bot',
      'automation/bot-runs',
      'automation/bot-permissions',
      'automation/where-bots-run',
      'automation/start-from-outside',
      'automation/boards',
      'automation/bot-board',
    ]),
    group('Connections', [
      'connections/connected-apps',
      'connections/email-and-chat-accounts',
    ]),
    group('Account and app', [
      'account/your-account',
      'account/notifications',
      'account/plans-and-credits',
      'account/settings',
      'account/appearance-and-language',
      'account/personalisation',
      'account/plugins',
      'account/sync',
      'account/encryption',
      'account/your-data',
      'account/desktop-app',
    ]),
    group('Help', [
      'help/troubleshooting',
    ]),
    group('Legal', [
      'legal/privacy',
      'legal/terms',
    ]),
  ],
}

export default sidebars
