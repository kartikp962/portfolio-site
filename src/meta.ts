export const SITE = 'https://kartikpal.netlify.app'

/** One entry per real URL. The build writes an HTML file for each, so link previews are correct. */
export const ROUTES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Kartik Pal, Frontend Engineer',
    description: 'Frontend engineer in India working in React and TypeScript, mostly on real-time dashboards and data-heavy tables.',
  },
  '/resume': {
    title: 'Resume, Kartik Pal',
    description: 'Skills, work history and projects. Frontend engineer with 3+ years in React and TypeScript.',
  },
  '/work/live-activities': {
    title: 'Live Activities dashboard, Kartik Pal',
    description: 'A real-time dashboard that streams storefront events over WebSockets. Includes a demo you can try.',
  },
  '/work/customer-table': {
    title: 'Virtualized customer table, Kartik Pal',
    description: 'A table for hundreds of thousands of records. Scroll 100,000 sample rows in the demo.',
  },
  '/work/charts': {
    title: 'Charts and attainment gauge, Kartik Pal',
    description: 'Reusable charts and a custom gauge for compensation analytics. Includes a demo you can try.',
  },
}

export const NOT_FOUND = { title: 'Page not found, Kartik Pal', description: 'This page does not exist.' }
