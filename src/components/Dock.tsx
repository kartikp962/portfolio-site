import { NavLink } from 'react-router'
import { LINKS } from '../content'
import ExternalLink from './ExternalLink'
import Icon from './Icon'

export default function Dock() {
  return (
    <nav className="dock" aria-label="Main">
      <NavLink to="/" end><span><Icon name="home" /></span>Home</NavLink>
      <NavLink to="/resume"><span><Icon name="resume" /></span>Resume</NavLink>
      <ExternalLink href={LINKS.github}><span><Icon name="github" /></span>GitHub</ExternalLink>
      <ExternalLink href={LINKS.linkedin}><span><Icon name="linkedin" /></span>LinkedIn</ExternalLink>
      <a href={`mailto:${LINKS.email}`}><span><Icon name="email" /></span>Email</a>
    </nav>
  )
}
