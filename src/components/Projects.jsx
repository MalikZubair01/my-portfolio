import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Meditour",
    description:
      "A large-scale healthcare multi-dashboard platform with 15+ vendor and service panels. Built modular UI components using React.js and Modular CSS to serve diverse user roles and improve performance.",
    tags: ["React.js", "Modular CSS", "REST API"],
    link: "https://meditour.global",
    color: "from-teal-500 to-cyan-600",
  },
  {
    title: "Vehicle Listings Platform",
    description:
      "A responsive vehicle listings web app with advanced search, dynamic filtering, and detailed vehicle profiles. Built with Next.js for SEO-friendly server-side rendering and fast load times.",
    tags: ["Next.js", "Tailwind CSS", "REST API"],
    link: "https://vehiclesforsalenearme.com/",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Finance Balance Dashboard",
    description:
      "A comprehensive personal finance dashboard to track income, expenses, and account balances. Features interactive charts, transaction history, and category-based filtering with a clean responsive UI.",
    tags: ["Next.js", "Tailwind CSS", "MUI"],
    link: null,
    color: "from-purple-500 to-violet-600",
  },
  {
    title: "Berry Boost",
    description:
      "Built the official company website using Next.js and Tailwind CSS with interactive UI components, smooth animations, and a consistent engaging user experience across all devices.",
    tags: ["Next.js", "Tailwind CSS"],
    link: "https://berryboost.us/",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Industry Mall",
    description:
      "An industrial e-commerce platform for automation and electrical components with product listings, vendor-based filtering, and quote request functionality built with React.js and Bootstrap.",
    tags: ["React.js", "Bootstrap", "REST API"],
    link: "https://www.industry-mall.net",
    color: "from-orange-500 to-amber-600",
  },
  {
    title: "Voltonic",
    description:
      "Developed key sections of the corporate website with React.js and Tailwind CSS. Designed reusable components for services, products, and client showcases with optimised responsive layouts.",
    tags: ["React.js", "Tailwind CSS"],
    link: "https://voltonic.net",
    color: "from-rose-500 to-pink-600",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="bg-white dark:bg-gray-950 py-24 px-6">
      <div className="w-full section-container mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2">
            My Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Projects
          </h2>
          <div className="w-16 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Cards Grid — equal height rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="relative group flex flex-col bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl hover:border-teal-500/40 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Gradient top bar */}
              <div
                className={`h-1.5 bg-gradient-to-r ${project.color} flex-shrink-0`}
              />

              {/* Card Body — flex-1 ensures equal height */}
              <div className="flex flex-col flex-1 p-6">
                {/* Title + Link icon */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-teal-500 transition-colors duration-200 leading-tight">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 hover:text-teal-500 hover:bg-teal-50 dark:hover:bg-gray-600 transition-all duration-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaExternalLinkAlt size={13} />
                    </a>
                  )}
                </div>

                {/* Description — flex-1 pushes tags to bottom */}
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>

                {/* Tags — always at bottom */}
                <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-gray-100 dark:border-gray-700">
                  {project.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover overlay — full description + live button */}
              <AnimatePresence>
                {hovered === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/10 flex flex-col justify-end p-5 gap-3"
                  >
                    <p className="text-white/90 text-xs leading-relaxed line-clamp-4">
                      {project.description}
                    </p>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full text-center bg-teal-500 hover:bg-teal-400 text-white py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 shadow-lg"
                      >
                        View Live →
                      </a>
                    ) : (
                      <span className="w-full text-center bg-gray-600 text-gray-300 py-2.5 rounded-full text-sm font-semibold cursor-default">
                        Private Project
                      </span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
