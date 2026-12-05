import { Avatar, AvatarFallback, AvatarImage } from '@poetic/ui'

export default function Image() {
  return (
    <div className="flex items-center gap-3">
      <Avatar src="/brand/poetic-mark.png" name="Poetic" size="lg" />
      <Avatar src="/missing.png" name="Grace Hopper" size="lg" />
      <Avatar size="lg">
        <AvatarImage src="/brand/poetic-favicon.svg" alt="Custom" />
        <AvatarFallback>?</AvatarFallback>
      </Avatar>
    </div>
  )
}
