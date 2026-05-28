import SectionTitle from "./SectionTitle.jsx";
import SkillGroup from "./SkillGroup.jsx";
import { skillGroups } from "../data/skills.js";

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionTitle
        eyebrow="Capability map"
        title="Skills grouped by business value"
        description="A practical blend of analytics, domain thinking, dashboard design, and lightweight product delivery."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.title} group={group} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
