import { Activity, BrainCircuit, Factory } from "lucide-react";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";

const cards = [
  {
    title: "Operational Thinking",
    icon: Factory,
    text: "CNC programming and manufacturing process work shaped a practical understanding of precision, constraints, waste reduction, and continuous improvement.",
  },
  {
    title: "Analytics Translation",
    icon: Activity,
    text: "Builds dashboards and data products that convert raw data into business-facing insight, risk signals, and performance narratives.",
  },
  {
    title: "AI-Enabled Reporting",
    icon: BrainCircuit,
    text: "Uses AI carefully as a commentary and workflow layer, grounded in verified metrics rather than unsupported claims.",
  },
];

function About() {
  return (
    <section id="about" className="section-shell">
      <SectionTitle eyebrow="Career narrative" title="From Manufacturing Precision to Decision Intelligence" />
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className="text-lg leading-8 text-steel"
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55 }}
        >
          <p>
            My background in CNC programming and manufacturing operations taught me precision, process control, and
            problem-solving. Today, I apply that operational mindset to build analytics systems that help organisations
            understand risk, performance, and opportunity.
          </p>
          <p className="mt-5">
            The portfolio projects are positioned from 2023 onward, after the MSc and alongside practical manufacturing
            process work, so the story stays honest: engineering logic, applied data science, and decision-ready
            analytics products.
          </p>
        </motion.div>
        <div className="grid gap-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                className="glass-dark p-5"
                initial={{ x: 18 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded border border-signal/25 bg-signal/10 text-signal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{card.title}</h3>
                    <p className="mt-2 leading-7 text-steel">{card.text}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
