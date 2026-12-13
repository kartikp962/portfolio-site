import { useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import Dock from './components/Dock'
import Home from './components/Home'
import MenuBar from './components/MenuBar'
import Resume from './components/Resume'
import WorkWindow from './components/WorkWindow'
import { WORK } from './content'
import { NOT_FOUND, ROUTES } from './meta'

function NotFound() {
  return (
    <div className="page">
      <section>
        <h1>Page not found</h1>
        <p className="lead">
          There’s nothing at this address. <Link to="/">Go to the home page</Link>
        </p>
      </section>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const scroller = useRef<HTMLDivElement>(null)

  const path = location.pathname.replace(/\/+$/, '') || '/'
  const work = WORK.find((item) => path === `/work/${item.slug}`)
  const page = path === '/' || work ? 'home' : path === '/resume' ? 'resume' : 'missing'
  const title = { home: 'Kartik Pal', resume: 'Resume', missing: 'Page not found' }[page]

  useEffect(() => {
    document.title = (ROUTES[path] ?? NOT_FOUND).title
  }, [path])

  useEffect(() => {
    scroller.current?.scrollTo?.(0, 0)
    window.scrollTo(0, 0)
  }, [page])

  const closeWork = () => {
    if (location.state?.fromHome) navigate(-1)
    else navigate('/', { replace: true }) // opened from a shared link
  }

  return (
    <div className="desktop">
      <svg className="wallpaper" aria-hidden="true" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMax slice">
        <path d="M0 400C180 310 330 380 500 320S860 270 1010 350s200 20 270-20v470H0z" />
        <path d="M0 530c160-70 300-10 470-60s310-40 450 20 260 10 360-40v350H0z" />
        <path d="M0 660c200-80 380 10 590-40s430-30 690 10v170H0z" />
      </svg>
      <MenuBar title={title} />
      <main className="window main-window">
        <div className="title-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{title}</span>
        </div>
        <div className="scroller" ref={scroller} tabIndex={0} role="region" aria-label={title}>
          {page === 'home' ? <Home /> : page === 'resume' ? <Resume /> : <NotFound />}
        </div>
      </main>
      <Dock />
      {work && <WorkWindow key={work.slug} work={work} onClose={closeWork} />}
    </div>
  )
}
