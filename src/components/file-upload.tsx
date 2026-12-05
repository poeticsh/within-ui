'use client'

import {
  createFileInputController,
  FileInput as SdkFileInput,
  FileInputDropzone as SdkFileInputDropzone,
  FileInputItem as SdkFileInputItem,
  FileInputItemRemove as SdkFileInputItemRemove,
  FileInputList as SdkFileInputList,
  FileInputTrigger as SdkFileInputTrigger,
  formatFileSize,
} from '@ui-sdk/react/file-input'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'

export { createFileInputController, formatFileSize }

export interface FileInputProps extends Omit<ComponentProps<typeof SdkFileInput>, 'className'> {
  className?: string | undefined
}

export function FileInput({ className, ...props }: FileInputProps) {
  return <SdkFileInput className={cn('flex flex-col gap-2.5', className)} {...props} />
}

export interface FileDropzoneProps
  extends Omit<ComponentProps<typeof SdkFileInputDropzone>, 'className'> {
  className?: string | undefined
}

export function FileDropzone({ className, ...props }: FileDropzoneProps) {
  return (
    <SdkFileInputDropzone
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-subtle px-5 py-7 text-center text-[13px] text-ink-muted transition-[background-color,border-color,box-shadow] duration-150 data-drag-over:border-ink data-drag-over:bg-well data-drag-reject:border-danger-ink data-drag-reject:bg-danger-soft data-drag-reject:text-danger-ink data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export interface FileUploadTriggerProps
  extends Omit<ComponentProps<typeof SdkFileInputTrigger>, 'className'> {
  className?: string | undefined
}

export function FileUploadTrigger({ className, ...props }: FileUploadTriggerProps) {
  return (
    <SdkFileInputTrigger
      className={cn(
        'inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-surface-raised px-3 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[box-shadow,background-color,scale] duration-200 ease-(--poetic-ease) select-none hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export interface FileUploadListProps
  extends Omit<ComponentProps<typeof SdkFileInputList>, 'className'> {
  className?: string | undefined
}

export function FileUploadList({ className, ...props }: FileUploadListProps) {
  return <SdkFileInputList className={cn('flex flex-col gap-1.5', className)} {...props} />
}

export interface FileUploadItemProps
  extends Omit<ComponentProps<typeof SdkFileInputItem>, 'className'> {
  className?: string | undefined
}

export function FileUploadItem({ className, ...props }: FileUploadItemProps) {
  return (
    <SdkFileInputItem
      className={cn(
        'flex items-center justify-between gap-2.5 rounded-lg border border-transparent bg-surface px-3 py-2 text-[13px] text-ink shadow-control',
        className,
      )}
      {...props}
    />
  )
}

export interface FileUploadItemRemoveProps
  extends Omit<ComponentProps<typeof SdkFileInputItemRemove>, 'className'> {
  className?: string | undefined
}

export function FileUploadItemRemove({
  className,
  children,
  ...props
}: FileUploadItemRemoveProps) {
  return (
    <SdkFileInputItemRemove
      className={cn(
        'inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink',
        className,
      )}
      {...props}
    >
      {children ?? <Icon name="close" size={14} />}
    </SdkFileInputItemRemove>
  )
}

export interface FileUploadProps extends Omit<FileInputProps, 'children'> {
  prompt?: ReactNode | undefined
  hint?: ReactNode | undefined
  browseLabel?: ReactNode | undefined
  listLabel?: string | undefined
  showList?: boolean | undefined
  dropzoneClassName?: string | undefined
}

export function FileUpload({
  prompt = 'Drag and drop files here',
  hint,
  browseLabel = 'Browse files',
  listLabel = 'Selected files',
  showList = true,
  dropzoneClassName,
  ...props
}: FileUploadProps) {
  return (
    <FileInput {...props}>
      <FileDropzone className={dropzoneClassName}>
        <Icon name="upload" size={20} className="text-ink-subtle" />
        <p className="font-medium text-ink">{prompt}</p>
        {hint && <p className="text-xs text-ink-subtle">{hint}</p>}
        <FileUploadTrigger className="mt-1">{browseLabel}</FileUploadTrigger>
      </FileDropzone>
      {showList && (
        <FileUploadList aria-label={listLabel}>
          <FileUploadItem>
            {({ file }) => (
              <>
                <span className="min-w-0 flex-1 truncate font-medium">{file.name}</span>
                <span className="poetic-data shrink-0 text-xs text-ink-muted">
                  {formatFileSize(file.size)}
                </span>
                <FileUploadItemRemove />
              </>
            )}
          </FileUploadItem>
        </FileUploadList>
      )}
    </FileInput>
  )
}
