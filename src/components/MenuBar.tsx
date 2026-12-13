import { useEffect, useState } from 'react'
import { useTheme } from '../lib/theme'
import Icon from './Icon'

const format = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

export default function MenuBar({ title }: { title: string }) {
  const { theme, toggle } = useTheme()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="menu-bar">
      <span className="logo" aria-hidden="true">KP</span>
      <span className="menu-title">{title}</span>
      <time dateTime={now.toISOString()}>{format.format(now)}</time>
      <button type="button" aria-label={theme === 'light' ? 'Use dark theme' : 'Use light theme'} onClick={toggle}>
        <Icon name="theme" size={17} />
      </button>
    </header>
  )
}
