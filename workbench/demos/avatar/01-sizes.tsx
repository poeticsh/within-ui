import { Avatar } from '@poetic/ui'

export default function Sizes() {
  return (
    <div className="flex items-center gap-2">
      <Avatar name="Ada Lovelace" size="xs" />
      <Avatar name="Grace Hopper" size="sm" />
      <Avatar name="Alan Turing" size="md" />
      <Avatar name="Donald Knuth" size="lg" />
    </div>
  )
}
