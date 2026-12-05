'use client'

import BookOpen from 'kubai-icons-react/icons/book-open'
import ChartBar from 'kubai-icons-react/icons/chart-bar'
import CheckboxIcon from 'kubai-icons-react/icons/checkbox'
import CircleDot from 'kubai-icons-react/icons/circle-dot'
import CloudUpload from 'kubai-icons-react/icons/cloud-upload'
import Code from 'kubai-icons-react/icons/code'
import Columns from 'kubai-icons-react/icons/columns'
import Copy from 'kubai-icons-react/icons/copy'
import Download from 'kubai-icons-react/icons/download'
import Eraser from 'kubai-icons-react/icons/eraser'
import FileText from 'kubai-icons-react/icons/file-text'
import Flame from 'kubai-icons-react/icons/flame'
import GraduationCap from 'kubai-icons-react/icons/graduation-cap'
import Home from 'kubai-icons-react/icons/home'
import Image from 'kubai-icons-react/icons/image'
import Layers from 'kubai-icons-react/icons/layers'
import LogOut from 'kubai-icons-react/icons/log-out'
import Moon from 'kubai-icons-react/icons/moon'
import Paperclip from 'kubai-icons-react/icons/paperclip'
import Pencil from 'kubai-icons-react/icons/pencil'
import Search from 'kubai-icons-react/icons/search'
import Settings from 'kubai-icons-react/icons/settings'
import Share from 'kubai-icons-react/icons/share'
import Sidebar from 'kubai-icons-react/icons/sidebar'
import Sliders from 'kubai-icons-react/icons/sliders'
import Sparkles from 'kubai-icons-react/icons/sparkles'
import Star from 'kubai-icons-react/icons/star'
import Sun from 'kubai-icons-react/icons/sun'
import Tag from 'kubai-icons-react/icons/tag'
import Terminal from 'kubai-icons-react/icons/terminal'
import Trash from 'kubai-icons-react/icons/trash'
import TriangleAlert from 'kubai-icons-react/icons/triangle-alert'
import User from 'kubai-icons-react/icons/user'
import ArrowUpDown from 'kubai-icons-react/line/icons/arrow-up-down'
import Bold from 'kubai-icons-react/line/icons/bold'
import Check from 'kubai-icons-react/line/icons/check'
import ChevronDown from 'kubai-icons-react/line/icons/chevron-down'
import ChevronLeft from 'kubai-icons-react/line/icons/chevron-left'
import ChevronRight from 'kubai-icons-react/line/icons/chevron-right'
import Italic from 'kubai-icons-react/line/icons/italic'
import Minus from 'kubai-icons-react/line/icons/minus'
import MoreHorizontal from 'kubai-icons-react/line/icons/more-horizontal'
import PaperclipLine from 'kubai-icons-react/line/icons/paperclip'
import Play from 'kubai-icons-react/line/icons/play'
import Plus from 'kubai-icons-react/line/icons/plus'
import RotateCw from 'kubai-icons-react/line/icons/rotate-cw'
import Sigma from 'kubai-icons-react/line/icons/sigma'
import Table from 'kubai-icons-react/line/icons/table'
import Underline from 'kubai-icons-react/line/icons/underline'
import Undo from 'kubai-icons-react/line/icons/undo'
import X from 'kubai-icons-react/line/icons/x'
import type { KubaiIconComponent, KubaiIconProps } from 'kubai-icons-react'
import { forwardRef } from 'react'
import { cn } from '../lib/cn'

export type { KubaiIconComponent, KubaiIconProps }

type IconEntry = {
  component: KubaiIconComponent
  kind: 'layered' | 'line'
}

const layered = (component: KubaiIconComponent): IconEntry => ({ component, kind: 'layered' })
const line = (component: KubaiIconComponent): IconEntry => ({ component, kind: 'line' })

const ICON_REGISTRY = {
  add: line(Plus),
  alert: layered(TriangleAlert),
  attach: layered(Paperclip),
  bold: line(Bold),
  book: layered(BookOpen),
  chart: layered(ChartBar),
  checkmark: line(Check),
  'chevron-down': line(ChevronDown),
  'chevron-left': line(ChevronLeft),
  circle: layered(CircleDot),
  close: line(X),
  code: layered(Code),
  copy: layered(Copy),
  deck: layered(Layers),
  delete: layered(Trash),
  document: layered(FileText),
  download: layered(Download),
  eraser: layered(Eraser),
  exam: layered(GraduationCap),
  field: layered(Columns),
  flame: layered(Flame),
  'forward-chevron': line(ChevronRight),
  home: layered(Home),
  italic: line(Italic),
  logout: layered(LogOut),
  math: line(Sigma),
  minus: line(Minus),
  moon: layered(Moon),
  more: line(MoreHorizontal),
  paperclip: line(PaperclipLine),
  pencil: layered(Pencil),
  person: layered(User),
  photo: layered(Image),
  'play-fill': line(Play),
  refresh: line(RotateCw),
  search: layered(Search),
  settings: layered(Settings),
  share: layered(Share),
  sidebar: layered(Sidebar),
  sliders: layered(Sliders),
  sort: line(ArrowUpDown),
  sparkles: layered(Sparkles),
  square: layered(CheckboxIcon),
  'star-fill': layered(Star),
  sun: layered(Sun),
  table: line(Table),
  tag: layered(Tag),
  terminal: layered(Terminal),
  underline: line(Underline),
  undo: line(Undo),
  upload: layered(CloudUpload),
} as const satisfies Record<string, IconEntry>

export type IconName = keyof typeof ICON_REGISTRY

export const ICON_NAMES = Object.keys(ICON_REGISTRY) as readonly IconName[]

export interface IconProps extends KubaiIconProps {
  name: IconName
}

export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 16, trigger = 'none', variant, strokeWidth, className, ...props },
  ref,
) {
  const { component: Component, kind } = ICON_REGISTRY[name]
  if (kind === 'line') {
    return (
      <Component
        ref={ref}
        size={size}
        trigger={trigger}
        variant={variant ?? 'outline'}
        strokeWidth={strokeWidth ?? 1.75}
        focusable="false"
        className={cn('poetic-icon poetic-icon-line shrink-0', className)}
        {...props}
      />
    )
  }
  return (
    <Component
      ref={ref}
      size={size}
      trigger={trigger}
      {...(variant !== undefined ? { variant } : {})}
      focusable="false"
      className={cn('poetic-icon poetic-icon-layered shrink-0', className)}
      {...props}
    />
  )
})
