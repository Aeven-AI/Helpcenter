/* The home page's own words, one entry per locale, so the landing page a reader meets in
 * /cn/ or /es/ is in their language too. The sections keep the same targets everywhere:
 * a locale only changes the reading, never the route.
 */

export interface HomeLink {
  label: string
  to: string
}

export interface HomeSection {
  title: string
  blurb: string
  links: HomeLink[]
}

export interface HomeCopy {
  pageTitle: string
  pageDescription: string
  heroTitle: string
  heroTagline: string
  searchLabel: string
  closingLead: string
  closingLink: string
  sections: HomeSection[]
}

const SECTIONS: {to: string; links: string[]}[] = [
  {
    to: '/docs/getting-started',
    links: [
      '/docs/getting-started/why-aeven',
      '/docs/getting-started/install-and-sign-in',
      '/docs/getting-started/your-first-task',
    ],
  },
  {
    to: '/docs/using',
    links: ['/docs/using/choose-a-folder', '/docs/using/chat-and-attachments', '/docs/using/approvals'],
  },
  {
    to: '/docs/using/memory',
    links: ['/docs/using/memory', '/docs/using/skills', '/docs/using/models'],
  },
  {
    to: '/docs/using/images-and-video',
    links: ['/docs/using/images-and-video', '/docs/using/motion-films', '/docs/using/slides'],
  },
  {
    to: '/docs/apps/build-an-app',
    links: ['/docs/apps/build-an-app', '/docs/apps/phone-apps', '/docs/apps/ai-in-apps'],
  },
  {
    to: '/docs/automation/automations',
    links: ['/docs/automation/automations', '/docs/using/background-jobs', '/docs/using/where-your-work-lands'],
  },
  {
    to: '/docs/connections/connected-apps',
    links: ['/docs/connections/connected-apps', '/docs/using/browser', '/docs/using/devices'],
  },
  {
    to: '/docs/using/share-a-project',
    links: ['/docs/using/share-a-project', '/docs/using/shared-chats', '/docs/using/share-a-response'],
  },
  {
    to: '/docs/account/plans-and-credits',
    links: [
      '/docs/account/plans-and-credits',
      '/docs/account/your-data',
      '/docs/help/troubleshooting',
    ],
  },
]

/** Pairs the shared targets with one locale's labels. */
function build(
  copy: Omit<HomeCopy, 'sections'>,
  sections: {title: string; blurb: string; labels: string[]}[],
): HomeCopy {
  return {
    ...copy,
    sections: sections.map((section, index) => ({
      title: section.title,
      blurb: section.blurb,
      links: section.labels.map((label, position) => ({
        label,
        to: SECTIONS[index].links[position],
      })),
    })),
  }
}

const en = build(
  {
    pageTitle: 'Help center',
    pageDescription:
      'How to use Æven: your first task, folders, the sidebar, approvals, memory, skills, models, bots, connectors, and account settings.',
    heroTitle: 'What do you want to get done?',
    heroTagline:
      'Guides for using Æven, written for people who would rather not read about software.',
    searchLabel: 'Search the help center',
    closingLead: 'Can’t find what you were looking for? ',
    closingLink: 'Tell us what went wrong',
  },
  [
    {
      title: 'Start here',
      blurb: 'Install Æven, sign in, and finish a first task.',
      labels: ['Why Æven is different', 'Install and sign in', 'Your first task'],
    },
    {
      title: 'Everyday use',
      blurb: 'Pick a folder, ask, attach, approve, and correct.',
      labels: ['Choose a folder', 'Chat and attachments', 'What Æven asks first'],
    },
    {
      title: 'Memory, skills and models',
      blurb: 'What Æven remembers, the procedures it follows, and which model answers.',
      labels: ['What Æven remembers', 'Skills', 'Choose a model'],
    },
    {
      title: 'Make things',
      blurb: 'Pictures, video, animated films and presentations.',
      labels: ['Images and video', 'Motion films', 'Slides and presentations'],
    },
    {
      title: 'Build apps',
      blurb: 'Websites, web apps and phone apps, made by describing them.',
      labels: ['Build an app', 'Phone apps', 'AI in your app'],
    },
    {
      title: 'Bots',
      blurb: 'Work that runs on its own, on a schedule you confirm or in the background.',
      labels: ['Bots', 'Work that keeps running', 'Where your work lands'],
    },
    {
      title: 'Connectors',
      blurb: 'Bring your mail, calendar, chat, code, browser, and phones into a task.',
      labels: ['Connectors', 'The browser', 'Phones and simulators'],
    },
    {
      title: 'Work together',
      blurb: 'Share a project, chat in it together, and pass an answer on.',
      labels: ['Share a project', 'Chat together', 'Share a response'],
    },
    {
      title: 'Account and app',
      blurb: 'Plans, credits, updates, and your data.',
      labels: ['Plans and credits', 'Your data', 'Fix a problem'],
    },
  ],
)

const cn = build(
  {
    pageTitle: '帮助中心',
    pageDescription:
      '如何使用 Æven：第一个任务、文件夹、侧边栏、审批、记忆、技能、模型、机器人、连接和账户设置。',
    heroTitle: '你想完成什么？',
    heroTagline: '写给不想研究软件说明的人的 Æven 使用指南。',
    searchLabel: '搜索帮助中心',
    closingLead: '没有找到你要的内容？',
    closingLink: '告诉我们哪里出了问题',
  },
  [
    {
      title: '从这里开始',
      blurb: '安装 Æven、登录，并完成第一个任务。',
      labels: ['Æven 的不同之处', '安装并登录', '你的第一个任务'],
    },
    {
      title: '日常使用',
      blurb: '选择文件夹、提问、添加附件、审批并纠正。',
      labels: ['选择文件夹', '对话与附件', 'Æven 会先问什么'],
    },
    {
      title: '记忆、技能与模型',
      blurb: 'Æven 记住什么、它遵循的流程，以及由哪个模型来回答。',
      labels: ['Æven 记得什么', '技能', '选择模型'],
    },
    {
      title: '创作',
      blurb: '图片、视频、动画短片和演示文稿。',
      labels: ['图片与视频', 'Motion 动画短片', '幻灯片与演示文稿'],
    },
    {
      title: '做应用',
      blurb: '描述一下，就能做出网站、网页应用和手机应用。',
      labels: ['做一个应用', '手机应用', '应用里的 AI'],
    },
    {
      title: '机器人',
      blurb: '自行运行的工作：按你确认的时间，或在后台。',
      labels: ['机器人', '持续运行的工作', '你的成果落在哪里'],
    },
    {
      title: '连接',
      blurb: '把邮件、日历、聊天、代码、浏览器和手机带进同一个任务。',
      labels: ['连接', '浏览器', '手机与模拟器'],
    },
    {
      title: '协作',
      blurb: '共享项目，在里面一起聊天，把回复分享出去。',
      labels: ['共享项目', '一起聊天', '分享回复'],
    },
    {
      title: '账户与应用',
      blurb: '套餐、点数、更新和你的数据。',
      labels: ['套餐与点数', '你的数据', '解决问题'],
    },
  ],
)

const es = build(
  {
    pageTitle: 'Centro de ayuda',
    pageDescription:
      'Cómo usar Æven: tu primera tarea, carpetas, la barra lateral, aprobaciones, memoria, skills, modelos, bots, conectores y ajustes de cuenta.',
    heroTitle: '¿Qué quieres conseguir?',
    heroTagline: 'Guías para usar Æven, escritas para quien prefiere no leer sobre software.',
    searchLabel: 'Buscar en el centro de ayuda',
    closingLead: '¿No encuentras lo que buscabas? ',
    closingLink: 'Cuéntanos qué ha fallado',
  },
  [
    {
      title: 'Empieza aquí',
      blurb: 'Instala Æven, inicia sesión y completa una primera tarea.',
      labels: ['Por qué Æven es diferente', 'Instalar e iniciar sesión', 'Tu primera tarea'],
    },
    {
      title: 'Uso diario',
      blurb: 'Elige una carpeta, pregunta, adjunta, aprueba y corrige.',
      labels: ['Elegir una carpeta', 'Chat y adjuntos', 'Qué te pregunta Æven primero'],
    },
    {
      title: 'Memoria, skills y modelos',
      blurb: 'Qué recuerda Æven, los procedimientos que sigue y qué modelo responde.',
      labels: ['Qué recuerda Æven', 'Skills', 'Elegir un modelo'],
    },
    {
      title: 'Crear cosas',
      blurb: 'Imágenes, vídeo, películas animadas y presentaciones.',
      labels: ['Imágenes y vídeo', 'Películas Motion', 'Presentaciones'],
    },
    {
      title: 'Crear aplicaciones',
      blurb: 'Sitios web, aplicaciones web y apps para el teléfono, con solo describirlas.',
      labels: ['Crea una aplicación', 'Apps para el teléfono', 'IA en tu aplicación'],
    },
    {
      title: 'Bots',
      blurb: 'Trabajo que se hace solo, con un horario que tú confirmas o en segundo plano.',
      labels: ['Bots', 'Trabajo que sigue en marcha', 'Dónde queda tu trabajo'],
    },
    {
      title: 'Conectores',
      blurb: 'Trae tu correo, calendario, chat, código, navegador y teléfonos a una tarea.',
      labels: ['Conectores', 'El navegador', 'Teléfonos y simuladores'],
    },
    {
      title: 'Trabajar con otros',
      blurb: 'Comparte un proyecto, chatea en él con otras personas y comparte una respuesta.',
      labels: ['Compartir un proyecto', 'Chatear con otras personas', 'Compartir una respuesta'],
    },
    {
      title: 'Cuenta y aplicación',
      blurb: 'Planes, créditos, actualizaciones y tus datos.',
      labels: ['Planes y créditos', 'Tus datos', 'Resolver un problema'],
    },
  ],
)

export const HOME_COPY: Record<string, HomeCopy> = {en, cn, es}
