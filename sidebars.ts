import type {SidebarsConfig} from '@docusaurus/plugin-content-docs'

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
    {
      type: 'category',
      label: 'Using Æven',
      collapsible: false,
      items: [
        'using/sidebar',
        'using/choose-a-folder',
        'using/chat-and-attachments',
        'using/share-a-response',
        'using/approvals',
        'using/where-your-work-lands',
        'using/memory',
        'using/skills',
        'using/models',
        'using/images-and-video',
        'using/motion-films',
        'using/slides',
        'using/background-jobs',
        'using/browser',
        'using/computer-use',
        'using/dictation',
        'using/devices-together',
        'using/desktop-from-web',
        'using/recorder',
        'using/devices',
      ],
    },
    {
      type: 'category',
      label: 'Tips and tricks',
      collapsible: false,
      items: [
        'tips/everything-aeven-can-do',
        'tips/combine-features',
        'tips/useful-bots',
        'tips/skill-catalog',
      ],
    },
    {
      type: 'category',
      label: 'Bots',
      collapsible: false,
      items: [
        'automation/automations',
        'automation/bot-board',
      ],
    },
    {
      type: 'category',
      label: 'Connections',
      collapsible: false,
      items: [
        'connections/connected-apps',
      ],
    },
    {
      type: 'category',
      label: 'Account and app',
      collapsible: false,
      items: [
        'account/plans-and-credits',
        'account/encryption',
        'account/personalisation',
        'account/your-data',
      ],
    },
    {
      type: 'category',
      label: 'Help',
      collapsible: false,
      items: [
        'help/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Legal',
      collapsible: false,
      items: [
        'legal/privacy',
        'legal/terms',
      ],
    },
  ],
}

export default sidebars
