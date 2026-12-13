import { useState } from 'react'

const MAX = 150
const ARC = 'M 20 120 A 100 100 0 0 1 220 120'

export default function Gauge() {
  const [value, setValue] = useState(92)
  return (
    <div className="demo gauge">
      <svg viewBox="0 0 240 136" aria-hidden="true">
        <path d={ARC} className="gauge-track" />
        <path d={ARC} className="gauge-value" pathLength={MAX} strokeDasharray={`${value} ${MAX * 2}`} />
        <line x1="120" y1="120" x2="120" y2="42" transform={`rotate(${(value / MAX) * 180 - 90} 120 120)`} />
        <circle cx="120" cy="120" r="6" />
      </svg>
      <label>
        <span>Quota attainment: {value}%</span>
        <input type="range" min={0} max={MAX} value={value} onChange={(e) => setValue(Number(e.target.value))} />
      </label>
    </div>
  )
}
