import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";

function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionTitle
        eyebrow="Featured work"
        title="Decision systems recruiters can inspect"
        description="Two ready analytics builds and two next projects, framed as a 2023-present portfolio built after the MSc and alongside manufacturing process work."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
