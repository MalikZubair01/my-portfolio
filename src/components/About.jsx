import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { number: "2+", label: "Years Experience" },
  { number: "10+", label: "Projects Delivered" },
  { number: "4+", label: "Companies Worked" },
  { number: "15+", label: "UI Components Built" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="bg-gray-50 dark:bg-gray-900 py-24 px-6 ">
      <div className="w-full max-w-6xl mx-auto section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2">
            Get To Know
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-16 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
          {/* Text */}
          <motion.div
            className="flex-1 space-y-5"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base md:text-lg">
              I'm{" "}
              <span className="text-teal-500 font-semibold">
                Muhammad Zubair Maqsood
              </span>
              , a Frontend Developer specialising in{" "}
              <span className="text-teal-500 font-semibold">
                React.js and Next.js
              </span>
              , with a growing expertise in the MERN stack.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
              With over 2 years of professional experience, I've delivered
              dynamic multi-dashboard web applications across healthcare,
              e-commerce, and corporate domains. I focus on writing clean,
              maintainable code and building pixel-perfect, fully responsive
              UIs.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
              I'm currently expanding into backend development with Node.js,
              Express.js, and MongoDB — working towards becoming a well-rounded
              full-stack developer.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="w-full md:w-auto md:flex-shrink-0 grid grid-cols-2 gap-4 md:gap-5"
            style={{ minWidth: "320px" }}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 text-center shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:border-teal-500/40 hover:-translate-y-2 transition-all duration-300 cursor-default"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-bold text-teal-500 mb-2">
                  {stat.number}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
