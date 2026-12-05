import { FileUpload } from '@poetic/ui'

export default function Disabled() {
  return <FileUpload disabled prompt="Uploads are paused" browseLabel="Browse files" className="w-full" />
}
