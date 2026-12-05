import { FormattingBar, Toggle, ToolbarButton, ToolbarSeparator } from '@poetic/ui'

export default function FormattingBarExample() {
  return (
    <FormattingBar aria-label="Note formatting">
      <Toggle aria-label="Bold" className="min-h-7 px-2 text-xs">B</Toggle>
      <Toggle aria-label="Italic" className="min-h-7 px-2 text-xs italic">I</Toggle>
      <Toggle aria-label="Underline" className="min-h-7 px-2 text-xs underline">U</Toggle>
      <ToolbarSeparator />
      <ToolbarButton>Math</ToolbarButton>
      <ToolbarButton>Cloze</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton>Attach</ToolbarButton>
    </FormattingBar>
  )
}
