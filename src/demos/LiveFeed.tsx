import { useEffect, useState } from 'react'

const TYPES = ['Page view', 'Page view', 'Cart', 'Page view', 'Checkout', 'Cart', 'Purchase']
const ITEMS = ['Linen shirt', 'Canvas tote', 'Desk lamp', 'Running shoes', 'Steel bottle']
const VISIBLE = 6

export default function LiveFeed() {
  const [latest, setLatest] = useState(48)
  const [live, setLive] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!live) return
    const timer = setInterval(() => setLatest((id) => id + 1), 1600)
    return () => clearInterval(timer)
  }, [live])

  return (
    <div className="demo">
      <div className="demo-bar">
        <span>Simulated storefront events</span>
        <button type="button" className="button" onClick={() => setLive(!live)}>
          {live ? 'Pause' : 'Play'}
        </button>
      </div>
      <ul className="feed" aria-label="Events">
        {Array.from({ length: VISIBLE }, (_, i) => latest - i).map((id) => (
          <li key={id}>
            <b>{TYPES[id % TYPES.length]}</b>
            <span>{ITEMS[id % ITEMS.length]}</span>
            <span className="end">#{id}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
