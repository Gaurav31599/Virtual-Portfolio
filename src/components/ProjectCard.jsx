import { ArrowUpRight, Github, MonitorDot } from "lucide-react";
import { motion } from "framer-motion";

const statusStyles = {
  Ready: "border-mint/35 bg-mint/10 text-mint",
  "Building Next": "border-amberline/35 bg-amberline/10 text-amberline",
  Planned: "border-violetline/35 bg-violetline/10 text-violetline",
};

function ProjectButton({ href, children, icon: Icon }) {
  const disabled = href === "#" || href === "Coming Soon";
  if (disabled) {
    return (
      <span className="inline-flex min-h-10 items-center justify-center gap-2 rounded border border-white/10 bg-white/[0.03] px-3 text-sm font-medium text-slate-500">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {href === "Coming Soon" ? "Coming Soon" : children}
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 rounded border border-white/15 bg-white/[0.06] px-3 text-sm font-medium text-slate-200 transition hover:border-signal/45 hover:text-white focus-ring">
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </a>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="group flex h-full flex-col rounded-lg border border-white/10 bg-panel/72 p-5 shadow-glow backdrop-blur transition hover:border-signal/30"
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className={`inline-flex rounded border px-2.5 py-1 text-xs font-semibold ${statusStyles[project.status]}`}>
            {project.status}
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
        </div>
        <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-signal" aria-hidden="true" />
      </div>
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-steel">{project.category}</p>
      <p className="mt-5 text-sm leading-6 text-slate-300">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-signal/15 bg-signal/5 px-3 py-1 text-xs font-medium text-slate-300">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
        <ProjectButton href={project.links.live} icon={MonitorDot}>
          Live App
        </ProjectButton>
        <ProjectButton href={project.links.github} icon={Github}>
          GitHub
        </ProjectButton>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
