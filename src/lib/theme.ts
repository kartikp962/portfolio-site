import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'
const KEY = 'kp-theme'

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null // storage can be blocked
  }
}

const prefersLight = () => window.matchMedia('(prefers-color-scheme: light)')

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => stored() ?? (prefersLight().matches ? 'light' : 'dark'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // the choice still applies to this visit
    }
  }
  return { theme, toggle }
}
