import { FileUpload } from '@poetic/ui'

export default function Basic() {
  return (
    <FileUpload
      multiple
      prompt="Drop .apkg, .csv, or media files here"
      hint="Or paste directly from your clipboard"
      browseLabel="Browse files"
      className="w-full"
    />
  )
}
