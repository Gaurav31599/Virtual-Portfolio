import { motion } from "framer-motion";

function SectionTitle({ eyebrow, title, description }) {
  return (
    <motion.div
      className="mb-9 max-w-3xl"
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
    >
      <p className="mb-3 section-kicker">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-normal text-white md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-steel md:text-lg">{description}</p> : null}
    </motion.div>
  );
}

export default SectionTitle;
