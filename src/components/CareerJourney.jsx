import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { journey } from "../data/journey.js";

const toneMap = {
  blue: "border-blue-400/35 text-blue-300 bg-blue-400/10",
  cyan: "border-cyan-300/35 text-cyan-200 bg-cyan-300/10",
  green: "border-mint/35 text-mint bg-mint/10",
  amber: "border-amberline/35 text-amberline bg-amberline/10",
  violet: "border-violetline/35 text-violetline bg-violetline/10",
};

function CareerJourney() {
  return (
    <section id="journey" className="section-shell pt-6">
      <SectionTitle
        eyebrow="Career journey"
        title="Systems, data, and operational impact"
        description="A practical path from computer science and enterprise application delivery into data science, manufacturing process optimisation, and portfolio analytics builds."
      />
      <div className="relative">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-signal via-mint to-violetline md:block" />
        <div className="grid gap-4 lg:grid-cols-5">
          {journey.map((item, index) => (
            <motion.article
              key={`${item.years}-${item.title}`}
              className="glass-dark relative p-5"
              initial={{ y: 18 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <span className={`inline-flex rounded border px-2.5 py-1 text-xs font-semibold ${toneMap[item.tone]}`}>
                {item.years}
              </span>
              <h3 className="mt-4 text-xl font-semibold leading-tight text-white">{item.title}</h3>
              {item.company ? <p className="mt-1 text-sm font-semibold text-signal">{item.company}</p> : null}
              <p className="mt-1 text-sm font-semibold text-slate-300">{item.place}</p>
              <p className="mt-4 text-sm leading-6 text-steel">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CareerJourney;
