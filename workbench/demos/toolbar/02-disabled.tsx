import { FormattingBar, Toggle, ToolbarButton } from '@poetic/ui'

export default function Disabled() {
  return (
    <FormattingBar aria-label="Disabled formatting" disabled>
      <Toggle aria-label="Bold" className="min-h-7 px-2 text-xs">B</Toggle>
      <ToolbarButton>Math</ToolbarButton>
    </FormattingBar>
  )
}
