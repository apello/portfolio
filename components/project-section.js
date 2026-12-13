export default function ProjectSection({ project, tone }) {
  return <article className={`project ${tone}`}>
    <div><p className="project-type">Project</p><h3>{project.name}</h3><p className="project-stack">{project.stack}</p></div>
    <div><p>{project.description}</p><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>
  </article>;
}
