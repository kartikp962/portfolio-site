import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import * as content from './content'
import CustomerTable from './demos/CustomerTable'
import Gauge from './demos/Gauge'
import LiveFeed from './demos/LiveFeed'
import { useTheme } from './lib/theme'
import { visibleRange } from './lib/virtual'
import { ROUTES } from './meta'
import { media } from './test-setup'

const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

describe('visibleRange', () => {
  it('covers the top, middle and end', () => {
    expect(visibleRange(0, 40, 280, 1000, 4)).toEqual({ start: 0, end: 11 })
    expect(visibleRange(4000, 40, 280, 1000, 4)).toEqual({ start: 96, end: 111 })
    expect(visibleRange(40_000 - 280, 40, 280, 1000, 4)).toEqual({ start: 989, end: 1000 })
  })
  it('handles overscroll and short lists', () => {
    expect(visibleRange(-50, 40, 280, 1000, 4)).toEqual({ start: 0, end: 11 })
    expect(visibleRange(0, 40, 280, 3, 4)).toEqual({ start: 0, end: 3 })
  })
})

describe('theme', () => {
  afterEach(() => vi.restoreAllMocks())
  it('follows the system, then the saved choice', () => {
    media.light = true
    const { result } = renderHook(useTheme)
    expect(result.current.theme).toBe('light')
    act(() => result.current.toggle())
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(renderHook(useTheme).result.current.theme).toBe('dark')
  })
  it('still toggles when storage is blocked', () => {
    const blocked = () => { throw new Error('blocked') }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
    const { result } = renderHook(useTheme)
    act(() => result.current.toggle())
    expect(result.current.theme).toBe('light')
  })
})

describe('demos', () => {
  afterEach(() => vi.useRealTimers())
  it('streams events until paused', () => {
    vi.useFakeTimers()
    render(<LiveFeed />)
    act(() => vi.advanceTimersByTime(1600))
    expect(screen.getByText('#49')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
    act(() => vi.advanceTimersByTime(5000))
    expect(screen.queryByText('#50')).toBeNull()
  })
  it('starts paused with reduced motion', () => {
    media.reduced = true
    render(<LiveFeed />)
    expect(screen.getByRole('button', { name: 'Play' })).toBeTruthy()
  })
  it('keeps few rows in the DOM and reaches the last one', async () => {
    render(<CustomerTable />)
    const table = screen.getByRole('table')
    expect(screen.getAllByRole('row')).toHaveLength(11)
    table.scrollTop = 100_000 * 40 - 280
    fireEvent.scroll(table)
    expect(await screen.findByText('Customer 100,000')).toBeTruthy()
    expect(screen.getAllByRole('row').length).toBeLessThan(20)
  })
  it('moves the gauge', () => {
    render(<Gauge />)
    fireEvent.change(screen.getByRole('slider'), { target: { value: '120' } })
    expect(screen.getByText('Quota attainment: 120%')).toBeTruthy()
  })
})

describe('navigation', () => {
  it('opens a work window and closes it with the button', async () => {
    open('/')
    await userEvent.click(screen.getByRole('link', { name: /Virtualized customer table/ }))
    expect(screen.getByRole('dialog', { name: 'Virtualized customer table' })).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: 'Close window' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.title).toBe(ROUTES['/'].title)
  })
  it('closes a directly opened window with Escape or the backdrop, landing on Home', () => {
    for (const close of [(d: Element) => fireEvent(d, new Event('cancel', { cancelable: true })), (d: Element) => fireEvent.click(d)]) {
      const view = open('/work/charts')
      close(screen.getByRole('dialog'))
      expect(screen.queryByRole('dialog')).toBeNull()
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hey, I’m Kartik Pal')
      view.unmount()
    }
  })
  it('does not close when the window content is clicked', () => {
    open('/work/charts')
    fireEvent.click(screen.getByText(/shared base classes/))
    expect(screen.getByRole('dialog')).toBeTruthy()
  })
  it('opens the resume, with or without a trailing slash', () => {
    open('/resume/')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Resume')
    expect(screen.getByRole('link', { name: 'Download PDF' }).getAttribute('href')).toBe('/Kartik_Pal_Frontend_Engineer_Resume.pdf')
  })
  it('shows a way home for unknown pages', async () => {
    open('/work/nope')
    expect(screen.getByText('Page not found', { selector: 'h1' })).toBeTruthy()
    await userEvent.click(screen.getByRole('link', { name: 'Go to the home page' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hey, I’m Kartik Pal')
  })
})

it('opens only links that leave the site in a new tab', () => {
  for (const path of ['/', '/resume']) {
    const view = open(path)
    for (const link of screen.getAllByRole('link')) {
      const leaves = link.getAttribute('href')!.startsWith('http')
      expect(link.getAttribute('target')).toBe(leaves ? '_blank' : null)
    }
    view.unmount()
  }
})

it('has a page for every work item and no phone number', () => {
  for (const { slug } of content.WORK) expect(ROUTES[`/work/${slug}`]).toBeTruthy()
  expect(JSON.stringify(content)).not.toMatch(/\d{10}/)
})
