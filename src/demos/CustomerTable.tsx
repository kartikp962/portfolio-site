import { useRef, useState } from 'react'
import { visibleRange } from '../lib/virtual'

const TOTAL = 100_000
const ROW = 40
const VIEW = 280
const OVERSCAN = 4
const count = new Intl.NumberFormat('en-US')

export default function CustomerTable() {
  const [scrollTop, setScrollTop] = useState(0)
  const frame = useRef(0)
  const { start, end } = visibleRange(scrollTop, ROW, VIEW, TOTAL, OVERSCAN)

  const onScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const top = event.currentTarget.scrollTop
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setScrollTop(top))
  }

  return (
    <div className="demo">
      <div className="demo-bar">
        <span>{count.format(TOTAL)} sample rows. Scroll them.</span>
        <strong>{end - start} rows in the DOM</strong>
      </div>
      <div className="table-view" style={{ height: VIEW }} tabIndex={0} role="table" aria-label="Sample customers" aria-rowcount={TOTAL} onScroll={onScroll}>
        <div role="rowgroup" style={{ height: TOTAL * ROW, position: 'relative' }}>
          {Array.from({ length: end - start }, (_, i) => start + i).map((row) => (
            <div key={row} role="row" aria-rowindex={row + 1} className="table-row" style={{ height: ROW, transform: `translateY(${row * ROW}px)` }}>
              <span role="cell">Customer {count.format(row + 1)}</span>
              <span role="cell" className="end">{((row * 7919) % 40) + 2} orders</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
