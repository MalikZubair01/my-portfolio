import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaCss3Alt,
  FaHtml5,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiPostman,
  SiStripe,
  SiMui,
} from "react-icons/si";
import { VscTerminalBash } from "react-icons/vsc";
import { TbBrandRadixUi } from "react-icons/tb";

const skillGroups = [
  {
    title: "Frontend",
    dotColor: "bg-teal-500",
    glowColor: "rgba(20,184,166,0.15)",
    skills: [
      {
        name: "React.js",
        icon: <FaReact className="text-cyan-400" size={34} />,
        desc: "Component-based UI library for building dynamic single-page applications.",
      },
      {
        name: "Next.js",
        icon: (
          <SiNextdotjs className="text-gray-800 dark:text-white" size={34} />
        ),
        desc: "React framework with SSR, SSG, and file-based routing for production apps.",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400" size={34} />,
        desc: "Core scripting language for web interactivity and logic.",
      },
      {
        name: "HTML5",
        icon: <FaHtml5 className="text-orange-500" size={34} />,
        desc: "Semantic markup for structuring modern web content.",
      },
      {
        name: "CSS3",
        icon: <FaCss3Alt className="text-blue-500" size={34} />,
        desc: "Advanced styling with animations, flexbox, and grid layouts.",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-cyan-400" size={34} />,
        desc: "Utility-first CSS framework for rapid, consistent UI development.",
      },
      {
        name: "Bootstrap",
        icon: <FaBootstrap className="text-purple-500" size={34} />,
        desc: "Responsive component library for fast UI scaffolding.",
      },
      {
        name: "Material UI",
        icon: <SiMui className="text-blue-400" size={34} />,
        desc: "React component library implementing Google's Material Design.",
      },
    ],
  },
  {
    title: "Backend & Database ",
    dotColor: "bg-purple-500",
    glowColor: "rgba(168,85,247,0.15)",
    skills: [
      {
        name: "Node.js",
        icon: <FaNodeJs className="text-green-500" size={34} />,
        desc: "Server-side JavaScript runtime for building scalable backends.",
      },
      {
        name: "Express.js",
        icon: <SiExpress className="text-gray-800 dark:text-white" size={34} />,
        desc: "Minimal Node.js web framework for building REST APIs.",
      },
      {
        name: "MongoDB",
        icon: <SiMongodb className="text-green-400" size={34} />,
        desc: "NoSQL document database for flexible, schema-less data storage.",
      },
      // {
      //   name: "Stripe",
      //   icon: <SiStripe className="text-indigo-400" size={34} />,
      //   desc: "Payment processing API for integrating secure transactions.",
      // },
    ],
  },
  {
    title: "Tools & Workflow",
    dotColor: "bg-orange-500",
    glowColor: "rgba(249,115,22,0.15)",
    skills: [
      {
        name: "Git",
        icon: <FaGitAlt className="text-orange-500" size={34} />,
        desc: "Version control system for tracking and managing code changes.",
      },
      {
        name: "GitHub",
        icon: <FaGithub className="text-gray-800 dark:text-white" size={34} />,
        desc: "Cloud platform for hosting repositories and collaborating on code.",
      },
      {
        name: "Git Bash",
        icon: <VscTerminalBash className="text-green-400" size={34} />,
        desc: "Unix-like terminal for running Git commands on Windows.",
      },
      {
        name: "Postman",
        icon: <SiPostman className="text-orange-500" size={34} />,
        desc: "API testing tool for developing and debugging REST endpoints.",
      },
      {
        name: "Axios",
        icon: <TbBrandRadixUi className="text-purple-400" size={34} />,
        desc: "Promise-based HTTP client for making API requests in React apps.",
      },
    ],
  },
];

function SkillCard({ skill, delay, inView }) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState([]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -18;
    setTilt({ x, y });
  };

  const handleMouseEnter = (e) => {
    setHovered(true);
    // generate sparkle positions
    const newSparkles = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
    }));
    setSparkles(newSparkles);
    setTimeout(() => setSparkles([]), 600);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/80 rounded-2xl border border-gray-100 dark:border-gray-700 cursor-default overflow-hidden"
      style={{
        minHeight: "128px",
        padding: "22px 12px",
        transformStyle: "preserve-3d",
        perspective: "600px",
      }}
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={
        inView
          ? {
              opacity: 1,
              scale: 1,
              y: 0,
              rotateX: tilt.x,
              rotateY: tilt.y,
              boxShadow: hovered
                ? "0 16px 40px rgba(20,184,166,0.3), 0 0 0 1.5px rgba(20,184,166,0.5)"
                : "0 1px 4px rgba(0,0,0,0.06)",
            }
          : {}
      }
      transition={
        hovered
          ? { type: "spring", stiffness: 280, damping: 18, delay: 0 }
          : { delay, duration: 0.5, type: "spring", stiffness: 200 }
      }
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Sparkles */}
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute w-1 h-1 rounded-full bg-teal-400 pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          initial={{ opacity: 1, scale: 0 }}
          animate={{ opacity: 0, scale: 2.5, y: -16 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
      ))}

      {/* Animated background glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          background: hovered
            ? "radial-gradient(circle at 50% 50%, rgba(20,184,166,0.12), transparent 70%)"
            : "radial-gradient(circle at 50% 50%, transparent, transparent)",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Default view */}
      <motion.div
        className="flex flex-col items-center gap-3 w-full"
        animate={{
          opacity: hovered ? 0 : 1,
          y: hovered ? -10 : 0,
          scale: hovered ? 0.85 : 1,
          filter: hovered ? "blur(2px)" : "blur(0px)",
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Icon with float animation */}
        <motion.div
          className="flex items-center justify-center w-12 h-12"
          animate={
            hovered
              ? {}
              : {
                  y: [0, -4, 0],
                }
          }
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay * 0.5,
          }}
        >
          {skill.icon}
        </motion.div>
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 text-center leading-tight px-1">
          {skill.name}
        </span>
      </motion.div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl p-4 text-white"
        style={{ background: "linear-gradient(135deg, #0d9488, #0f766e)" }}
        initial={{ opacity: 0, scale: 0.8, y: 12 }}
        animate={{
          opacity: hovered ? 1 : 0,
          scale: hovered ? 1 : 0.8,
          y: hovered ? 0 : 12,
        }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        {/* Spinning ring behind content */}
        <motion.div
          className="absolute w-16 h-16 rounded-full border border-teal-300/30 pointer-events-none"
          animate={{ rotate: hovered ? 360 : 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-24 h-24 rounded-full border border-teal-200/10 pointer-events-none"
          animate={{ rotate: hovered ? -360 : 0 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />

        <motion.span
          className="text-xs font-bold text-center leading-tight relative z-10"
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: hovered ? 0 : 6, opacity: hovered ? 1 : 0 }}
          transition={{ delay: 0.05, duration: 0.2 }}
        >
          {skill.name}
        </motion.span>
        <motion.span
          className="text-[10px] text-teal-100 text-center leading-snug relative z-10"
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: hovered ? 0 : 8, opacity: hovered ? 1 : 0 }}
          transition={{ delay: 0.1, duration: 0.2 }}
        >
          {skill.desc}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="bg-white dark:bg-gray-950 py-20 px-6"
      style={{ paddingTop: "80px", paddingBottom: "80px" }}
    >
      <div className="w-full section-container mx-auto  pb-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-center"
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2 text-center">
            What I Work With
          </p>
          <div className="inline-flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center">
              Technical Skills
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 1, 0.5, 1] }}
              transition={{
                duration: 2.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="w-full h-1 bg-teal-500 mt-4 rounded-full origin-center"
            />
          </div>
        </motion.div>

        {/* Skill Groups */}
        <div className="flex flex-col gap-10 ">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.2, duration: 0.6 }}
              className="pb-8"
            >
              {/* Group title with left accent bar */}
              <div className="flex items-center gap-3 mb-6">
                <span
                  className={`w-1 h-6 rounded-full ${group.dotColor} flex-shrink-0`}
                />
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 tracking-wide uppercase">
                  {group.title}
                </h3>
                {/* Fading line after title */}
                <div className="flex-1 h-px bg-gradient-to-r from-gray-200 dark:from-gray-700 to-transparent" />
              </div>

              {/* Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-3">
                {group.skills.map((skill, si) => (
                  <SkillCard
                    key={si}
                    skill={skill}
                    delay={gi * 0.15 + si * 0.06}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
