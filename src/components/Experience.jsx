import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MdWork, MdSchool } from "react-icons/md";

const experiences = [
  {
    title: "Frontend Developer",
    company: "Berry Boost",
    period: "July 2024 – Present",
    type: "work",
    points: [
      "Developed scalable React.js interfaces for dynamic multi-dashboard web applications.",
      "Integrated Next.js for server-side rendering and optimised page performance.",
      "Built fully responsive layouts using Tailwind CSS and Material UI.",
      "Translated Figma mockups into pixel-perfect, high-quality UI components.",
      "Integrated RESTful APIs via Axios to deliver dynamic, data-driven interfaces.",
    ],
  },
  {
    title: "Junior Frontend Developer",
    company: "Voltonic Solutions",
    period: "August 2023 – July 2024",
    type: "work",
    points: [
      "Built reusable UI components for a corporate website using React.js and Tailwind CSS.",
      "Delivered responsive landing pages with cross-browser compatibility.",
      "Collaborated with design and backend teams to meet project goals.",
    ],
  },
  {
    title: "Junior Frontend Developer (Internship)",
    company: "Webbuggs",
    period: "January 2023 – April 2023",
    type: "work",
    points: [
      "Built responsive landing pages and contributed to UI development.",
      "Applied Git version control and responsive design principles.",
    ],
  },
  {
    title: "Computer Science Lecturer",
    company: "Superior College Raiwind",
    period: "January 2021 – April 2023",
    type: "education",
    points: [
      "Taught programming fundamentals and computer science to intermediate students.",
      "Served as Head of the Debating Society, organising inter-college events.",
    ],
  },
];

function ExperienceCard({ exp, index }) {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-60px" });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      className={`relative flex mb-10 ${isLeft ? "md:justify-start" : "md:justify-end"}`}
      initial={{ opacity: 0, y: 50 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Timeline dot */}
      <div className="absolute left-5 md:left-1/2 top-6 w-4 h-4 bg-teal-500 rounded-full border-4 border-white dark:border-gray-900 -translate-x-1/2 z-10 shadow-md shadow-teal-500/40" />

      {/* Card */}
      <div className="ml-12 md:ml-0 md:w-[calc(50%-2rem)]">
        <div className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-teal-500/50 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1 transition-all duration-300 h-full overflow-hidden">
          {/* Top accent bar — animates on hover */}
          <div className="h-1 w-full bg-gradient-to-r from-teal-500 to-teal-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-t-2xl" />

          {/* Card content */}
          <div
            className="p-6"
            style={{
              padding: "24px",
            }}
          >
            {/* Badge row */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span
                className={`flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0 ${
                  exp.type === "work"
                    ? "bg-teal-50 dark:bg-teal-900/30"
                    : "bg-purple-50 dark:bg-purple-900/30"
                }`}
              >
                {exp.type === "work" ? (
                  <MdWork className="text-teal-500" size={16} />
                ) : (
                  <MdSchool className="text-purple-400" size={16} />
                )}
              </span>
              <span className="text-xs text-teal-600 dark:text-teal-400 font-semibold bg-teal-50 dark:bg-teal-900/30 px-3 py-1.5 rounded-full tracking-wide">
                {exp.period}
              </span>
            </div>

            {/* Divider */}
            <div
              className="h-px bg-gray-100 dark:bg-gray-700 my-6"
              style={{
                marginTop: "3px",
                marginBottom: "3px",
              }}
            />

            {/* Title & Company */}
            <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-1 leading-snug">
              {exp.title}
            </h3>
            <p className="text-teal-500 font-semibold text-sm mb-5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 inline-block" />
              {exp.company}
            </p>

            {/* Points */}
            <ul className="space-y-2.5">
              {exp.points.map((point, pi) => (
                <li
                  key={pi}
                  className="text-gray-500 dark:text-gray-400 text-sm flex gap-2.5 leading-relaxed"
                >
                  <span className="text-teal-500 mt-0.5 flex-shrink-0 text-xs">
                    ▹
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="bg-gray-50 dark:bg-gray-900 py-24 px-6">
      <div
        className="w-full section-container mx-auto"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
          style={{ marginBottom: "20px" }}
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2">
            My Journey
          </p>
          <div className="inline-flex flex-col items-center my-3">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center">
              Experience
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

        {/* Timeline */}
        <div className="relative mt-2.5">
          {/* Vertical line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/60 via-teal-500/30 to-transparent -translate-x-1/2" />

          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
