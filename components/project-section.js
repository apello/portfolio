import Image from 'next/image';
import ArrowIcon from '@/components/arrow-icon';

export default function ProjectSection({ project }) {
  return <article className="project" id={project.id}>
    <div className="project-content">
      <p className="project-stack">{project.stack}</p>
      <div className="project-header">
        <h3>{project.name}</h3>
        {(project.githubUrl || project.projectUrl) && <div className="project-links">
          {project.githubUrl && <a className="arrow-link" href={project.githubUrl}><ArrowIcon /><span>GitHub{project.githubPlaceholder && ' (placeholder)'}</span></a>}
          {project.projectUrl && <a className="arrow-link" href={project.projectUrl}><ArrowIcon /><span>Project{project.projectPlaceholder && ' (placeholder)'}</span></a>}
        </div>}
      </div>
      <p>{project.description}</p>
      <ul>{project.details.map(detail => <li key={detail.lead}>{detail.lead}{detail.text}</li>)}</ul>
    </div>
    <div className="project-image">
      {project.image ? <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 624px) calc(100vw - 48px), 576px" /> : <span>Image coming soon</span>}
    </div>
  </article>;
}
