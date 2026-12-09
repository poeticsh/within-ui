export interface CapabilityItem {
  label: string
  icon: string
}

export interface PersonCard {
  name: string
  role: string
  caption: string
  bg: string
  portrait?: string
}

export interface IntegrationApp {
  name: string
  icon: string
  href: string
}

export interface AwardItem {
  title: string
  subtitle: string
  image: string
}

export interface CoverTheme {
  name: string
  image: string
}

export interface FooterLink {
  label: string
  href?: string
  nested?: Array<{ label: string; href: string }>
  dividerAfter?: boolean
}

export interface FooterColumn {
  heading: string
  links: FooterLink[]
}

export const CAPABILITIES: CapabilityItem[] = [
  { label: 'Docs', icon: '/craft/images/Doc.CMOzOASe.svg' },
  { label: 'Tasks', icon: '/craft/images/Todo.C2W75X2H.svg' },
  { label: 'Calendar', icon: '/craft/images/Calendar.C1iOYIYy.svg' },
  { label: 'Whiteboards', icon: '/craft/images/Scribble.BdCr9njH.svg' },
  { label: 'Daily Notes', icon: '/craft/images/Pencil.Bk6LoxHS.svg' },
]

export const PEOPLE_CARDS: PersonCard[] = [
  {
    name: 'Tom',
    role: 'Tom, Podcaster and newsletter writer',
    caption: 'Meeting notes, social media posts',
    bg: '/craft/images/TomBackground.dLwdIGD2.png',
    portrait: '/craft/images/TomPodcaster.CD9XVDfV.png',
  },
  {
    name: 'Ana',
    role: 'Ana, Producer and Photographer',
    caption: 'Shoot plans, scripts, timelines, wardrobe notes',
    bg: '/craft/images/AnaBackground.DYk5Idos.png',
    portrait: '/craft/images/Ana.W811wEtE.png',
  },
  {
    name: 'Gagan',
    role: 'Gagan, Product Manager',
    caption: 'Notes, tasks, travel plans, blog drafts',
    bg: '/craft/images/GaganBackground.w4hrSG7U.png',
    portrait: '/craft/images/Gagan.0BPQhUYK.png',
  },
  {
    name: 'Amity Sensei',
    role: 'Amity, Creator and Educator',
    caption: 'Lessons, scripts, projects, daily sparks',
    bg: '/craft/images/AmityBackground.BYfU6se5.png',
    portrait: '/craft/images/Amity.DF0fOyMF.png',
  },
  {
    name: 'Aaron',
    role: 'Aaron, Writer and Podcaster',
    caption: 'Show notes, book outlines, daily tasks',
    bg: '/craft/images/AaronWriterBackground.RvPmhPu1.png',
    portrait: '/craft/images/AaronWriter.CB1DLCcQ.png',
  },
  {
    name: 'Seoyoung',
    role: 'Seoyoung, Designer',
    caption: 'Creative ideas, design projects, journal',
    bg: '/craft/images/SeoyoungBackgroundWithImage.D8g8TyEl.png',
  },
  {
    name: 'Gian',
    role: 'Gian, Site Manager',
    caption: 'Project updates, schedules, team notes',
    bg: '/craft/images/GianBackground.N_WnM0Nk.png',
    portrait: '/craft/images/GianSiteManager.Bl8BvmZl.png',
  },
  {
    name: 'Stephen',
    role: 'Stephen, Dog Dad',
    caption: 'Training logs, recipes, reading lists',
    bg: '/craft/images/StephenBackground.JeZ5awhH.png',
    portrait: '/craft/images/StephenDogDad.CBIlnMJC.png',
  },
  {
    name: 'Aaron',
    role: 'Aaron, Student',
    caption: 'Lecture notes, study guides, exam prep',
    bg: '/craft/images/AaronStudentBackground.ps80oli3.png',
    portrait: '/craft/images/AaronStudent.CiYHyUj-.png',
  },
]

export const WRITE_FEATURES: CapabilityItem[] = [
  { label: 'Templates', icon: '/craft/images/BlankDoc.CKchcSP_.svg' },
  { label: 'Whiteboards', icon: '/craft/images/Scribble.BdCr9njH.svg' },
  { label: 'Write with AI', icon: '/craft/images/AI.OUE3sL3d.svg' },
  { label: 'Publish & Share', icon: '/craft/images/Cloud.BPREN6WT.svg' },
]

export const MCP_CONNECTIONS: IntegrationApp[] = [
  { name: 'Claude', icon: '/craft/images/icon-claude.w3TXJEsP.png', href: '#craft' },
  { name: 'ChatGPT', icon: '/craft/images/icon-chatgpt.DLT_tiJF.png', href: '#craft' },
  { name: 'Claude Code', icon: '/craft/images/icon-claude-code.DlFSWKnJ.png', href: '#craft' },
  { name: 'Devin Desktop', icon: '/craft/images/icon-devin.ClwM5DX1.png', href: '#craft' },
  { name: 'Cursor', icon: '/craft/images/icon-cursor.Db2_3V3h.png', href: '#craft' },
  { name: 'Visual Studio Code', icon: '/craft/images/icon-vscode.R-jgE7ZT.png', href: '#craft' },
  { name: 'Raycast', icon: '/craft/images/icon-raycast.CoP-SNAc.png', href: '#craft' },
  { name: 'Other MCP Clients', icon: '/craft/images/icon-mcp.TdXdbe1u.png', href: '#craft' },
]

export const API_INTEGRATIONS: IntegrationApp[] = [
  { name: 'Lovable', icon: '/craft/images/icon-lovable.CmfJ3iNx.png', href: '#craft' },
  { name: 'Replit', icon: '/craft/images/icon-replit.DsKY7pLh.png', href: '#craft' },
  { name: 'Shortcuts', icon: '/craft/images/icon-shortcuts.DWkjDJ3-.png', href: '#craft' },
  { name: 'Bolt', icon: '/craft/images/icon-bolt.BzYPBFJj.png', href: '#craft' },
  { name: 'v0', icon: '/craft/images/icon-v0.CZwybsVi.png', href: '#craft' },
  { name: 'Claude Code', icon: '/craft/images/icon-claude-code.DlFSWKnJ.png', href: '#craft' },
  { name: 'Codex CLI', icon: '/craft/images/icon-codex._UOi-rZh.png', href: '#craft' },
  { name: 'Other Tools', icon: '/craft/images/icon-api.aM9UuscO.png', href: '#craft' },
]

export const START_BUILDING_ITEMS = [
  'Blog Publisher',
  'Reading Tracker',
  'Plant Dashboard',
  'Dream Journal',
] as const

export const AWARDS: AwardItem[] = [
  { title: 'App Store Award', subtitle: 'Mac App of the Year', image: '/craft/images/awards-appstore.BOZVkiCE.png' },
  { title: 'Apple Design Awards', subtitle: 'Finalist', image: '/craft/images/awards-apple.bTOlP9jb.png' },
  { title: 'Webby', subtitle: 'Awarded three times in various categories', image: '/craft/images/awards-webby.CW2vZSup.png' },
  { title: 'German Design Award', subtitle: 'Excellent Communications Design Interactive UX', image: '/craft/images/awards-german.C5uZtTJA.png' },
]

export const COLLECTIONS_ROWS = [
  { index: 1, title: 'Ada’s Algorithm', author: 'James Essinger', type: 'Essentials' },
  { index: 2, title: 'Dream Machine', author: 'Mitchell Waldrop', type: 'Essentials' },
  { index: 3, title: 'User Friendly', author: 'John Harwood', type: 'Essentials' },
  { index: 4, title: 'Broad Band', author: 'Claire L. Evans', type: 'Essentials' },
  { index: 5, title: 'Bringing Design t...', author: 'Terry Winograd', type: 'Essentials' },
] as const

export const COVER_THEMES: CoverTheme[] = [
  { name: 'Writer', image: '/craft/images/writer.5WXbNJIt.png' },
  { name: 'Shape Shift', image: '/craft/images/shape-shift.CWkeg7L1.png' },
  { name: 'Hopefully Sweet', image: '/craft/images/hopefully-sweet.Del1xmUB.png' },
  { name: 'Little World', image: '/craft/images/little-world.xB-bK85_.png' },
  { name: 'Blurry Bloom', image: '/craft/images/blurry-bloom.DlpURwpK.png' },
  { name: 'Market Walks', image: '/craft/images/market-walks.By1HvKf8.png' },
  { name: 'Start Of The Day', image: '/craft/images/start-of-the-day.L6iaak9i.png' },
  { name: 'Infinity Void', image: '/craft/images/infinity-void.HWvbgsLc.png' },
  { name: 'Paper', image: '/craft/images/paper.D7LGcaTc.png' },
  { name: 'Savoir Faire', image: '/craft/images/savoir-faire.D5gah-cq.png' },
  { name: 'A Blogger From Philly', image: '/craft/images/a-blogger-from-philly.B9WQqFRo.png' },
  { name: 'The Tour', image: '/craft/images/the-tour.Do1YvaRa.png' },
  { name: 'Partners In Crime', image: '/craft/images/partners-in-crime.Carat2lx.png' },
  { name: 'Morning', image: '/craft/images/morning.B3XVH7Er.png' },
  { name: 'Time Period', image: '/craft/images/time-period.CPa-mJQ6.png' },
  { name: 'Antiquities', image: '/craft/images/antiquities.CfV50pEA.png' },
  { name: 'Childhood', image: '/craft/images/childhood.BrM5ONCR.png' },
  { name: 'Crimson Coil', image: '/craft/images/crimson-coil.Dzs9sVk4.png' },
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Product Releases', href: '#craft' },
      {
        label: 'Features',
        nested: [
          { label: 'Write', href: '#craft-write' },
          { label: 'Plan', href: '#craft-plan' },
          { label: 'Organize', href: '#craft-organize' },
          { label: 'Customize', href: '#craft-customize' },
          { label: 'Craft Assistant', href: '#craft' },
        ],
      },
      { label: 'Imagine With Craft', href: '#craft-imagine', dividerAfter: true },
      {
        label: 'Pricing',
        href: '#craft-pricing',
        nested: [{ label: 'Education Plan', href: '#craft-pricing' }],
      },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Slack', href: '#craft-community' },
      { label: 'Reddit Community', href: '#craft-community' },
      { label: 'X / Twitter', href: '#craft-community', dividerAfter: true },
      { label: 'Learn', href: '#craft' },
      { label: 'Use Cases', href: '#craft' },
      { label: 'Compare Craft', href: '#craft' },
      { label: 'Getting Started Guide', href: '#craft' },
      { label: 'Template Gallery', href: '#craft' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', href: '#craft' },
      { label: 'Contact Support', href: '#craft' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About us', href: '#craft' },
      { label: 'Blog', href: '#craft' },
      { label: 'Careers', href: '#craft' },
      { label: 'Affiliate Program', href: '#craft' },
      { label: 'Media', href: '#craft', dividerAfter: true },
      {
        label: 'Legal',
        nested: [
          { label: 'Terms', href: '#craft' },
          { label: 'Privacy Policy', href: '#craft' },
          { label: 'Security', href: '#craft' },
          { label: 'ESG', href: '#craft' },
          { label: 'Responsible Disclosure', href: '#craft' },
        ],
      },
    ],
  },
  {
    heading: 'Download',
    links: [
      { label: 'Craft for iPhone', href: '#craft' },
      { label: 'Craft for iPad', href: '#craft' },
      { label: 'Craft for Mac', href: '#craft' },
      {
        label: 'Craft for Windows',
        nested: [
          { label: 'Windows x64', href: '#craft' },
          { label: 'Windows ARM64', href: '#craft' },
        ],
      },
      { label: 'Craft for Vision Pro', href: '#craft' },
      { label: 'Craft for Android', href: '#craft' },
    ],
  },
]
