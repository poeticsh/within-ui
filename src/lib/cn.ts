import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      shadow: [
        {
          shadow: [
            'control',
            'control-hover',
            'primary',
            'well',
            'well-checked',
            'checkbox-checked',
            'thumb',
            'thumb-checked',
            'card',
            'card-hover',
            'overlay',
            'banner',
            'banner-neutral',
            'frame',
          ],
        },
      ],
    },
  },
})

export function cn(...values: ReadonlyArray<string | false | null | undefined>): string {
  return twMerge(values)
}
