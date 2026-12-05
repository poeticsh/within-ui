import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from '@poetic/ui'

export default function Shortcut() {
  return (
    <div className="flex items-center gap-2">
      <Dialog>
        <DialogTrigger shortcut="mod+j" render={<Button variant="secondary" />}>
          Quick add
          <DialogShortcut className="ml-1 font-mono text-[10px] text-ink-subtle" />
        </DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Quick add card</DialogTitle>
          <div className="mt-4 flex justify-end">
            <DialogClose render={<Button variant="primary" />}>Done</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
      <AlertDialog>
        <AlertDialogTrigger shortcut="mod+shift+h" render={<Button variant="danger" />}>
          Clear history
          <AlertDialogShortcut className="ml-1 font-mono text-[10px] opacity-70" />
        </AlertDialogTrigger>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogTitle>Clear your review history?</AlertDialogTitle>
          <div className="mt-4 flex justify-end gap-2">
            <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
            <AlertDialogClose value="confirm" render={<Button variant="danger" />}>Clear</AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
