import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

export const media = { light: false, reduced: false }

afterEach(() => {
  cleanup()
  localStorage.clear()
  media.light = media.reduced = false
})

window.matchMedia = ((query: string) => ({ matches: query.includes('light') ? media.light : media.reduced })) as typeof window.matchMedia
window.scrollTo = vi.fn() as typeof window.scrollTo

// jsdom has no modal dialogs
HTMLDialogElement.prototype.showModal = function () { this.open = true }
HTMLDialogElement.prototype.close = function () { this.open = false }
