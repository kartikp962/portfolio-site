import { Link } from 'react-router'
import { INTRO, LINKS, WORK } from '../content'
import ExternalLink from './ExternalLink'
import Icon from './Icon'
import Signal from './Signal'

export default function Home() {
  return (
    <div className="page">
      <section>
        <h1>
          Hey, I’m <em>Kartik Pal</em>
        </h1>
        <p className="lead">{INTRO}</p>
        <Signal />
      </section>
      <section>
        <h2>Recent work</h2>
        <ul className="rows">
          {WORK.map((work) => (
            <li key={work.slug}>
              <Link to={`/work/${work.slug}`} state={{ fromHome: true }}>
                <span>{work.title}</span>
                <span className="soft">{work.company}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Find me on</h2>
        <div className="social">
          <ExternalLink href={LINKS.github}><Icon name="github" size={18} />GitHub</ExternalLink>
          <ExternalLink href={LINKS.linkedin}><Icon name="linkedin" size={18} />LinkedIn</ExternalLink>
        </div>
      </section>
      <section>
        <h2>Contact</h2>
        <p className="lead">
          The best way to reach me is <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        </p>
      </section>
    </div>
  )
}
