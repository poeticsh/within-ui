import {
  FileDropzone,
  FileInput,
  FileUploadItem,
  FileUploadItemRemove,
  FileUploadList,
  FileUploadTrigger,
  formatFileSize,
  Icon,
} from '@poetic/ui'

export default function Composed() {
  return (
    <FileInput multiple accept="image/*" className="w-full">
      <FileDropzone className="flex-row justify-between gap-3 py-4 text-left">
        <div className="flex items-center gap-2">
          <Icon name="photo" size={18} className="text-ink-subtle" />
          <span className="text-[13px] text-ink">Card images</span>
        </div>
        <FileUploadTrigger>Add images</FileUploadTrigger>
      </FileDropzone>
      <FileUploadList aria-label="Card images">
        <FileUploadItem>
          {({ file }) => (
            <>
              <span className="min-w-0 flex-1 truncate font-medium">{file.name}</span>
              <span className="poetic-data text-xs text-ink-muted">{formatFileSize(file.size)}</span>
              <FileUploadItemRemove />
            </>
          )}
        </FileUploadItem>
      </FileUploadList>
    </FileInput>
  )
}
