import { Check, Loader, X } from 'lucide-react'

const ICONS = {
  loading: <Loader aria-hidden="true" className="size-4 motion-safe:animate-spin" />,
  ready: <Check aria-hidden="true" className="size-4 text-olive" />,
  error: <X aria-hidden="true" className="size-4 text-red-800" />,
}

export default function StatusRow({ label, state, detail }) {
  return (
    <li className="flex items-center justify-between gap-4 border-b border-umber/20 py-4">
      <span className="text-lg">{label}</span>
      <span className="flex items-center gap-2 text-right text-sm">
        {detail}
        {ICONS[state]}
      </span>
    </li>
  )
}
