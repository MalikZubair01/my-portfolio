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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 ">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={
                inView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 60, scale: 0.95 }
              }
              transition={{
                delay: i * 0.12,
                duration: 0.7,
                ease: [0.34, 1.2, 0.64, 1],
              }}
              className="flex flex-col min-h-[230px] bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* TOP GRADIENT LINE */}
              {/* <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="h-0.5 origin-left bg-gradient-to-r from-teal-400 via-teal-300 to-teal-500"
              /> */}

              <div
                className="flex flex-col flex-1 p-6 gap-5"
                style={{
                  padding: "12px",
                }}
              >
                {/* TITLE + UNDERLINE */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center gap-2"
                >
                  <h3 className="text-lg font-bold text-center text-gray-900 dark:text-white leading-snug">
                    {project.title}
                  </h3>

                  {/* animated underline */}
                  <motion.span
                    initial={{ width: 0 }}
                    animate={inView ? { width: "60%" } : {}}
                    transition={{ duration: 0.6, delay: i * 0.2 }}
                    className="h-0.5 bg-gradient-to-r from-teal-400 via-teal-300 to-teal-500 rounded-full"
                  />
                </motion.div>

                {/* DESCRIPTION */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.25,
                    ease: "easeOut",
                  }}
                  className="text-sm text-center text-gray-500 dark:text-gray-400 leading-relaxed"
                >
                  {project.description}
                </motion.p>

                {/* LINK */}
                {project.link && (
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.3,
                    }}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto flex justify-center items-center gap-1 text-teal-500 text-xs font-semibold"
                  >
                    Visit site <FaExternalLinkAlt size={9} />
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
