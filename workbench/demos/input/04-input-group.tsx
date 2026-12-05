import { Icon, Input, InputClear, InputGroup } from '@poetic/ui'

export default function InputGroupExample() {
  return (
    <div className="grid w-full max-w-md gap-2.5">
      <InputGroup className="px-3 text-[13px] text-ink-subtle">
        <span>https://</span>
        <Input aria-label="Website" placeholder="example" className="border-0 bg-transparent px-1 shadow-none" />
        <span>.com</span>
      </InputGroup>
      <InputGroup className="px-3">
        <Icon name="tag" size={14} className="text-ink-subtle" />
        <Input aria-label="Tag" defaultValue="algorithms" className="border-0 bg-transparent px-2 shadow-none" />
        <InputClear aria-label="Clear tag" />
      </InputGroup>
    </div>
  )
}
