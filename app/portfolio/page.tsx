import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Portfolio() {
  return (
    <main>
      <section className="portfolio-header">
        <h1>MES CRÉATIONS</h1>
      </section>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
      </div>
    </main>
  );
}