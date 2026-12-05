import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  Button,
  createConfirm,
} from '@poetic/ui'
import { useState } from 'react'

const DECKS = ['Algorithms', 'Systems', 'Chemistry']

export default function CreateConfirm() {
  const [confirm] = useState(() => createConfirm<{ name: string }>())
  const [decks, setDecks] = useState(DECKS)
  const [pending, setPending] = useState('')

  async function remove(name: string) {
    setPending(name)
    if (await confirm({ name })) setDecks((prev) => prev.filter((d) => d !== name))
  }

  return (
    <div className="w-full max-w-xs space-y-2">
      <ul aria-label="Decks" className="divide-y divide-border rounded-xl border border-border">
        {decks.map((name) => (
          <li key={name} className="flex items-center justify-between px-3 py-2 text-xs text-ink">
            {name}
            <Button size="xs" variant="ghost" aria-label={`Delete ${name}`} onClick={() => remove(name)}>
              Delete
            </Button>
          </li>
        ))}
        {decks.length === 0 && <li className="px-3 py-2 text-xs text-ink-subtle">All decks deleted.</li>}
      </ul>
      <Button size="xs" onClick={() => setDecks(DECKS)}>Reset</Button>
      <AlertDialog controller={confirm.controller}>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogTitle>Delete {pending}?</AlertDialogTitle>
          <AlertDialogDescription>Its cards and review history are removed.</AlertDialogDescription>
          <div className="mt-4 flex justify-end gap-2">
            <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
            <AlertDialogClose value="confirm" render={<Button variant="danger" />}>Delete</AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
