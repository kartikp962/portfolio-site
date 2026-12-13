import { useLayoutEffect, useRef, type ComponentType } from 'react'
import type { Work } from '../content'
import CustomerTable from '../demos/CustomerTable'
import Gauge from '../demos/Gauge'
import LiveFeed from '../demos/LiveFeed'

const DEMOS: Record<Work['slug'], ComponentType> = {
  'live-activities': LiveFeed,
  'customer-table': CustomerTable,
  charts: Gauge,
}

/** A modal window. The native dialog traps focus and gives it back on close. */
export default function WorkWindow({ work, onClose }: { work: Work; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const Demo = DEMOS[work.slug]

  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className="window work-window"
      aria-labelledby="work-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose() // only the backdrop targets the dialog itself
      }}
    >
      <div className="work-inner">
        <header className="title-bar">
          <button type="button" className="close" aria-label="Close window" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </button>
          <h2 id="work-title">{work.title}</h2>
        </header>
        <div className="work-body">
          <p>{work.text}</p>
          <p className="soft">
            {work.company}. {work.stack}.
          </p>
          <Demo />
        </div>
      </div>
    </dialog>
  )
}
