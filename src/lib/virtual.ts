/** Rows to render for a scroll position. `end` is exclusive. */
export function visibleRange(scrollTop: number, rowHeight: number, viewHeight: number, total: number, overscan: number) {
  const first = Math.floor(Math.max(0, scrollTop) / rowHeight)
  const last = Math.ceil((Math.max(0, scrollTop) + viewHeight) / rowHeight)
  const end = Math.min(total, last + overscan)
  return { start: Math.max(0, Math.min(first - overscan, end)), end }
}
