import { motion } from "framer-motion";

function HeroScene() {
  return (
    <motion.a
      href="#projects"
      aria-label="View the four featured analytics projects"
      className="group relative z-10 block w-full focus-ring"
      initial={{ y: 18, rotateX: 3, rotateY: -7 }}
      animate={{ y: [0, -10, 0], x: [0, 8, -6, 0], rotateY: [-7, -3, -9, -7] }}
      whileHover={{ scale: 1.025, rotateX: 0, rotateY: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{
        y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        x: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        rotateY: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 0.25 },
      }}
      style={{ transformPerspective: 1100, transformStyle: "preserve-3d" }}
    >
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle_at_55%_50%,rgba(52,211,238,0.2),rgba(167,139,250,0.12)_34%,transparent_68%)] blur-2xl transition group-hover:opacity-90" />
      <div className="relative overflow-hidden rounded-xl">
        <img
          src="/intelligence-command-table.png"
          alt="Intelligence command table showing finance risk, healthcare operations, manufacturing monitoring, and performance analytics dashboards."
          className="aspect-[16/9] w-full object-cover opacity-90 saturate-[1.08] transition duration-500 [mask-image:radial-gradient(ellipse_at_center,black_58%,rgba(0,0,0,0.78)_76%,transparent_100%)] group-hover:opacity-100 group-hover:saturate-[1.18]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,13,0.45),transparent_25%,transparent_75%,rgba(5,7,13,0.45)),linear-gradient(180deg,rgba(5,7,13,0.24),transparent_35%,rgba(5,7,13,0.5))]" />
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_55%,rgba(52,211,238,0.14),transparent_58%)]" />
      </div>
    </motion.a>
  );
}

export default HeroScene;
