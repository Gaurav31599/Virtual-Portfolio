import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";

function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionTitle
        eyebrow="Featured work"
        title="Production-shaped ML systems recruiters can inspect"
        description="Deployed apps, tested Python pipelines, RAG evaluation systems, and notebook-to-source rebuilds across healthcare, finance, manufacturing, macro intelligence, NLP, computer vision, and graph ML."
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
