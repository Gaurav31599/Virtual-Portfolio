import { motion } from "framer-motion";

function SkillGroup({ group, index }) {
  return (
    <motion.article
      className="glass-dark p-5"
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
    >
      <h3 className="text-lg font-semibold text-white">{group.title}</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-ink/40 px-3 py-1.5 text-sm text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default SkillGroup;
