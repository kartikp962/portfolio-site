import { JOBS, LINKS, PROJECTS, SKILLS } from '../content'
import ExternalLink from './ExternalLink'
import Icon from './Icon'
import Signal from './Signal'

export default function Resume() {
  return (
    <div className="page">
      <section>
        <h1>Resume</h1>
        <p className="lead">
          I have 3+ years of experience building React and TypeScript applications. Here’s what I work with and what I’ve built so far.
        </p>
        <a className="button download" href={LINKS.resume} download>
          <Icon name="download" size={18} />
          Download PDF
        </a>
        <Signal />
      </section>
      <section>
        <h2>Skills</h2>
        <dl className="skills">
          {SKILLS.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Work history</h2>
        <ol className="timeline">
          {JOBS.map((job) => (
            <li key={job.place}>
              <h3>{job.role}</h3>
              <p className="soft">
                {job.place}
                <br />
                {job.dates}
              </p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2>Personal projects</h2>
        <ul className="rows">
          {PROJECTS.map((project) => (
            <li key={project.url}>
              <ExternalLink href={project.url}>
                <span>{project.name}</span>
                <span className="soft">{project.stack}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Education</h2>
        <p className="lead">Master of Computer Applications (MCA), Dr. A.P.J. Abdul Kalam Technical University</p>
      </section>
    </div>
  )
}
