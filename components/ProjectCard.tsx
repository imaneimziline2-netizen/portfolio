import { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <div className="project-card">
      <div className="project-content">
        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-techs">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="tech-tag"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.githubUrl}>
            🐙 GitHub
          </a>
        </div>
      </div>
    </div>
  );
}