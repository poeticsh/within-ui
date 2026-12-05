import { Button, type ButtonVariant } from '@poetic/ui'

const VARIANTS: ButtonVariant[] = [
  'primary',
  'secondary',
  'outline',
  'accent',
  'pill',
  'ghost',
  'success',
  'warning',
  'danger',
  'info',
]

export default function Variants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant} className="capitalize">
          {variant}
        </Button>
      ))}
    </div>
  )
}
