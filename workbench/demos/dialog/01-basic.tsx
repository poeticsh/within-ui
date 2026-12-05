import {
  Button,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@poetic/ui'

export default function Basic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Open dialog</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>Modal surface check</DialogTitle>
        <DialogDescription>Verify backdrop dim, focus trap, Escape dismiss, and button hierarchy.</DialogDescription>
        <div className="mt-4 flex items-center justify-end gap-2">
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button variant="primary" />}>Confirm</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
