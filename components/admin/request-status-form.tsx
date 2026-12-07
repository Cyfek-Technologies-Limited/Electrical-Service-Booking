'use client'

import { useFormStatus } from 'react-dom'
import { updateBookingStatus } from '@/app/actions/admin'

function SaveStatusButton() {
  const { pending } = useFormStatus()

  return (
    <button
      className="min-h-9 whitespace-nowrap rounded-lg bg-[#17232d] px-3 text-xs font-semibold text-white disabled:cursor-wait disabled:opacity-70"
      disabled={pending}
      type="submit"
    >
      {pending ? 'Saving…' : 'Save status'}
    </button>
  )
}

export function RequestStatusForm({
  requestId,
  status,
  filter,
}: {
  requestId: string
  status: string
  filter: string
}) {
  return (
    <form action={updateBookingStatus} className="flex items-center gap-2">
      <input name="id" type="hidden" value={requestId} />
      <input name="filter" type="hidden" value={filter} />
      <label className="sr-only" htmlFor={`status-${requestId}`}>
        Request status
      </label>
      <select
        className="min-h-9 rounded-lg border border-black/20 bg-white px-2 text-xs"
        defaultValue={status}
        id={`status-${requestId}`}
        name="status"
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="in_progress">In progress</option>
        <option value="completed">Completed</option>
      </select>
      <SaveStatusButton />
    </form>
  )
}
