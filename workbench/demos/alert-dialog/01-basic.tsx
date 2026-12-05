import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from '@poetic/ui'

export default function Basic() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="danger" />}>Reset progress</AlertDialogTrigger>
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogTitle>Reset all review progress?</AlertDialogTitle>
        <AlertDialogDescription>Every card returns to New. This can’t be undone.</AlertDialogDescription>
        <div className="mt-4 flex justify-end gap-2">
          <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
          <AlertDialogClose value="confirm" render={<Button variant="danger" />}>Reset</AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
