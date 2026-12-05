import { Button, Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from '@poetic/ui'

export default function Basic() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="pill" />}>Hover me</TooltipTrigger>
      <TooltipContent>
        <span>Quick inspect</span>
        <TooltipShortcut>⌘I</TooltipShortcut>
      </TooltipContent>
    </Tooltip>
  )
}
