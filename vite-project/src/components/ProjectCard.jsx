import Button from './Button'

function ProjectCard({ project, thumbnail, onView }) {
  return (
    <article className="project-card">
      <div className="project-thumbnail">
        {thumbnail}
        <span className="project-view-hint">Project preview</span>
      </div>
      <div className="project-card-copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-technologies" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-actions">
          <Button onClick={() => onView(project)}>View Project</Button>
          {project.repository && (
            <Button href={project.repository} variant="secondary" target="_blank" rel="noreferrer">
              GitHub
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
