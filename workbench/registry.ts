import type { ComponentType } from 'react'

export interface DemoMeta {
  title: string
  group: string
  description: string
}

export interface Example {
  title: string
  Component: ComponentType
  source: string
}

export interface Entry {
  slug: string
  meta: DemoMeta
  examples: Example[]
}

export const GROUPS = [
  'Foundations',
  'Actions',
  'Forms & Inputs',
  'Dialogs & Overlays',
  'Navigation & Disclosure',
  'Data Display',
  'Feedback & Status',
  'Workspace & Drag-and-Drop',
  'Blocks',
]

const metas = import.meta.glob<DemoMeta>('./demos/*/meta.ts', { eager: true, import: 'default' })
const components = import.meta.glob<ComponentType>('./demos/*/*.tsx', { eager: true, import: 'default' })
const sources = import.meta.glob<string>('./demos/*/*.tsx', { eager: true, query: '?raw', import: 'default' })

const slugOf = (path: string) => path.split('/')[2]!

function titleOf(path: string) {
  const name = path.split('/')[3]!.replace(/^\d+-/, '').replace(/\.tsx$/, '').replace(/-/g, ' ')
  return name.charAt(0).toUpperCase() + name.slice(1)
}

export const entries: Entry[] = Object.entries(metas)
  .map(([path, meta]) => {
    const slug = slugOf(path)
    const examples = Object.keys(components)
      .filter((p) => slugOf(p) === slug)
      .sort()
      .map((p) => ({ title: titleOf(p), Component: components[p]!, source: sources[p]! }))
    return { slug, meta, examples }
  })
  .sort(
    (a, b) =>
      GROUPS.indexOf(a.meta.group) - GROUPS.indexOf(b.meta.group) ||
      a.meta.title.localeCompare(b.meta.title),
  )
