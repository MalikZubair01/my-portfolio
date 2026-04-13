import { useRef } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    title: "Meditour",
    description:
      "A large-scale healthcare multi-dashboard platform with 15+ vendor and service panels. Built modular UI components using React.js and Modular CSS to serve diverse user roles.",
    link: "https://meditour.global",
  },
  {
    title: "Vehicle Listings Platform",
    description:
      "A responsive vehicle listings web app with advanced search, dynamic filtering, and detailed vehicle profiles. Built with Next.js for SEO-friendly server-side rendering.",
    link: "https://vehiclesforsalenearme.com/",
  },
  {
    title: "Finance Balance Dashboard",
    description:
      "A comprehensive personal finance dashboard to track income, expenses, and account balances. Features interactive charts and category-based filtering.",
    link: null,
  },
  {
    title: "Berry Boost",
    description:
      "Built the official company website using Next.js and Tailwind CSS with interactive UI components, smooth animations, and a consistent experience across all devices.",
    link: "https://berryboost.us/",
  },
  {
    title: "Industry Mall",
    description:
      "An industrial e-commerce platform for automation and electrical components with product listings, vendor-based filtering, and quote request functionality.",
    link: "https://www.industry-mall.net",
  },
  {
    title: "Voltonic",
    description:
      "Developed key sections of the corporate website with React.js and Tailwind CSS. Designed reusable components for services, products, and client showcases.",
    link: "https://voltonic.net",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, {
    once: false,
    margin: "-60px",
  });

  return (
    <section id="projects" className="bg-white dark:bg-gray-950 py-24 px-6">
      <div
        ref={ref}
        className="w-full section-container mx-auto"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        {/* HEADER */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2">
            My Work
          </p>

          <div className="inline-flex flex-col items-center mt-3">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Projects
            </h2>

            {/* Animated line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 1, 0.6, 1] }}
              transition={{
                duration: 2.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="w-full h-1 bg-teal-500 mt-4 mb-6 rounded-full origin-center"
              style={{ marginBottom: "20px" }}
            />
          </div>
        </motion.div>

        {/* CARDS */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          style={{
            padding: "12px",
          }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              animate={
                inView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 50, scale: 0.96 }
              }
              transition={{
                delay: i * 0.08,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col min-h-[200px] bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:border-teal-500/40 transition-all duration-300"
            >
              {/* top line */}
              <div className="h-0.5 w-full bg-gradient-to-r from-teal-400 via-teal-300 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex flex-col flex-1 p-6">
                {/* TITLE SECTION */}
                <div className="flex justify-between items-start gap-3 transition-all duration-300 md:group-hover:opacity-0 md:group-hover:-translate-y-2 p-4">
                  <h3
                    className="text-lg text-center font-bold text-gray-900 dark:text-white leading-snug flex-1"
                    style={{
                      padding: "12px",
                    }}
                  >
                    {project.title}
                  </h3>
                </div>

                {/* HOVER / MOBILE OVERLAY */}
                <div
                  className="
            absolute inset-0 flex flex-col items-center justify-center px-5 gap-3
            bg-gray-50/95 dark:bg-gray-800/95 backdrop-blur-sm

            translate-y-0 md:translate-y-full
            md:group-hover:translate-y-0

            transition-all duration-500
          "
                  style={{
                    transitionTimingFunction:
                      "cubic-bezier(0.34, 1.2, 0.64, 1)",
                  }}
                >
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center leading-relaxed">
                    {project.description}
                  </p>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-teal-500 text-xs font-semibold hover:underline"
                    >
                      Visit site <FaExternalLinkAlt size={9} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
