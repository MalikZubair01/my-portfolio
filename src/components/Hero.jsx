import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  "Frontend Developer",
  "React.js Specialist",
  "Next.js Developer",
  "MERN Stack Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          80,
        );
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="hero"
      className="min-h-screen bg-white dark:bg-gray-950 section-container"
    >
      <div
        className="w-full max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-16"
        style={{ paddingTop: "120px", paddingBottom: "40px" }}
      >
        {/* Photo — first in DOM = top on mobile, pushed right on desktop via order */}
        <motion.div
          className="shrink-0 flex justify-center md:justify-end md:order-2"
          style={{ zIndex: 0 }}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="relative w-52 h-52 sm:w-60 sm:h-60 md:w-80 md:h-80 overflow-hidden rounded-full"
            style={{ zIndex: 0 }}
          >
            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-teal-400 to-teal-600 opacity-20 blur-2xl animate-pulse" />
            <div
              className="absolute inset-0 rounded-full border-4 border-teal-500/60 animate-spin"
              style={{ animationDuration: "8s" }}
            />
            <div className="absolute inset-1 rounded-full border-2 border-teal-500/20" />
            <img
              src="/myassets/profile.jpg"
              alt="Muhammad Zubair"
              className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] rounded-full object-cover object-top shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Text — second in DOM = below image on mobile, pushed left on desktop */}
        <motion.div
          className="flex-1 text-left flex flex-col gap-6 md:gap-7 md:order-1"
          style={{ zIndex: 0 }}
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-3xl sm:text-5xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Muhammad <span className="text-teal-500">Zubair Maqsood</span>
          </motion.h1>

          <motion.div
            className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-600 dark:text-gray-300 h-9 flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-teal-400">{displayed}</span>
            <span className="animate-pulse text-teal-400 ml-0.5">|</span>
          </motion.div>

          <motion.p
            className="text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed text-sm sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            A passionate Frontend Developer with a strong specialisation in
            React.js and Next.js, and growing expertise in backend development
            as part of the MERN stack. I have a proven track record of
            delivering clean, responsive, and high-performance web applications
            across healthcare, e-commerce, and corporate domains. Experienced in
            building dynamic multi-dashboard platforms with a focus on
            component-based architecture, intuitive UI design, and seamless API
            integration. Expanding my skill set into Node.js, Express.js, and
            MongoDB, I am committed to growing into a well-rounded full-stack
            developer while maintaining excellence on the frontend.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
