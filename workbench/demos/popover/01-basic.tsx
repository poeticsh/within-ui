import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  TooltipGroup,
  TooltipGroupTrigger,
} from '@poetic/ui'

export default function Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Open popover</PopoverTrigger>
      <PopoverContent sideOffset={8}>
        <PopoverTitle>Floating overlay</PopoverTitle>
        <PopoverDescription>Uses --poetic-overlay with crisp hairline border and layered drop.</PopoverDescription>
        <div className="mt-3 flex items-center justify-between gap-2">
          <TooltipGroup anchor="group" side="top" delay={180} contentClassName="min-w-[104px] text-center">
            <div className="inline-flex items-center gap-1">
              <TooltipGroupTrigger tooltip="Copy link" shortcut="mod+c" render={<Button variant="ghost" size="xs" />}>
                Copy
              </TooltipGroupTrigger>
              <TooltipGroupTrigger tooltip="Share view" shortcut="mod+shift+s" render={<Button variant="ghost" size="xs" />}>
                Share
              </TooltipGroupTrigger>
            </div>
          </TooltipGroup>
          <PopoverClose render={<Button variant="primary" size="xs" />}>Done</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}
