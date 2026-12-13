export const LINKS = {
  email: 'kartikpal962@gmail.com',
  github: 'https://github.com/kartikp962',
  linkedin: 'https://www.linkedin.com/in/kartikp962',
  resume: '/Kartik_Pal_Frontend_Engineer_Resume.pdf',
}

export const INTRO =
  'A frontend engineer based in India. I work in React and TypeScript, mostly on real-time dashboards and tables that hold a lot of data. Right now I’m at NitroCommerce AI, building tools used by 5,000+ merchants.'

export interface Work {
  slug: 'live-activities' | 'customer-table' | 'charts'
  title: string
  company: string
  text: string
  stack: string
}

export const WORK: Work[] = [
  {
    slug: 'live-activities',
    title: 'Live Activities dashboard',
    company: 'NitroCommerce AI',
    text: 'Shopify merchants watch page views, carts, checkouts and purchases arrive as they happen. Events stream over WebSockets and each type has its own handler.',
    stack: 'React, TypeScript, WebSockets',
  },
  {
    slug: 'customer-table',
    title: 'Virtualized customer table',
    company: 'NitroCommerce AI',
    text: 'Handles hundreds of thousands of records. I wrote the row virtualization myself with Intersection Observer and requestAnimationFrame, so rows leave the DOM once they scroll out of view.',
    stack: 'React, Intersection Observer',
  },
  {
    slug: 'charts',
    title: 'Charts and attainment gauge',
    company: 'Visdum Tech',
    text: 'Line, bar and pie charts built on shared base classes in Chart.js, plus a custom gauge with a moving needle for compensation analytics.',
    stack: 'Chart.js, TypeScript',
  },
]

export const SKILLS: [string, string][] = [
  ['Languages', 'JavaScript, TypeScript, HTML, CSS'],
  ['Frontend', 'React, Next.js, Redux, TanStack Query, Vue.js, AG Grid, Chart.js, Tailwind CSS, Styled Components'],
  ['Backend', 'Node.js, GraphQL, REST APIs'],
  ['Databases', 'PostgreSQL, MongoDB'],
  ['Tools', 'Git, Docker, Linux, Vite'],
]

export const JOBS = [
  {
    role: 'Software Development Engineer I',
    place: 'NitroCommerce AI, Gurugram',
    dates: 'Mar 2025 to now',
    points: [
      'Cut initial dashboard load time by 30% with lazy loading, code splitting, memoization and rendering fixes. 5,000+ merchants use these dashboards.',
      'Built the Live Activities dashboard, which streams page views, carts, checkouts and purchases over WebSockets.',
      'Built a virtualized customer table for hundreds of thousands of records, using Intersection Observer and requestAnimationFrame.',
      'Shipped an AI chatbot that embeds in merchant storefronts through an isolated iframe, with a WebSocket connection per active session.',
    ],
  },
  {
    role: 'Software Engineer',
    place: 'Visdum Tech, Noida',
    dates: 'Nov 2023 to Jan 2025',
    points: [
      'Built the incentive dispute and ticketing module, with real-time messages, validated attachments and ticket states.',
      'Built a reusable Chart.js system for line, bar and pie charts, plus a custom attainment gauge.',
      'Designed an AG Grid wrapper covering sorting, grouping, pivoting, inline editing, exports and bulk actions.',
    ],
  },
]

export const PROJECTS = [
  { name: 'Bright Digital', stack: 'TypeScript', url: 'https://bright-digital.netlify.app/' },
  { name: 'Task management app', stack: 'TypeScript', url: 'https://task-management-app-taupe-seven.vercel.app' },
  { name: 'Image finder', stack: 'JavaScript', url: 'https://image-finder-web-app.vercel.app' },
]
