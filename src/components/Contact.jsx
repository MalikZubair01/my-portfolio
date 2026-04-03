import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { MdEmail, MdDownload } from "react-icons/md";

const contacts = [
  {
    icon: <FaWhatsapp size={34} className="text-green-500" />,
    label: "WhatsApp",
    value: "+92 309 9734471",
    href: "https://wa.me/923099734471",
    hoverBg: "hover:bg-green-50 dark:hover:bg-green-900/20",
    hoverBorder: "hover:border-green-400",
    accentColor: "text-green-500",
  },
  {
    icon: <MdEmail size={34} className="text-teal-500" />,
    label: "Email",
    value: "malikzubairmaqsood@gmail.com",
    href: "mailto:malikzubairmaqsood@gmail.com",
    hoverBg: "hover:bg-teal-50 dark:hover:bg-teal-900/20",
    hoverBorder: "hover:border-teal-400",
    accentColor: "text-teal-500",
  },
  {
    icon: <FaLinkedin size={34} className="text-blue-500" />,
    label: "LinkedIn",
    value: "linkedin.com/in/zubair-malik",
    href: "https://www.linkedin.com/in/zubair-malik-480a29139",
    hoverBg: "hover:bg-blue-50 dark:hover:bg-blue-900/20",
    hoverBorder: "hover:border-blue-400",
    accentColor: "text-blue-500",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="bg-gray-50 dark:bg-gray-900 py-24 px-6">
      <div className="w-full section-container mx-auto" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Contact Me
          </h2>
          <div className="w-16 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 dark:text-gray-400 mt-5 max-w-md mx-auto text-sm md:text-base leading-relaxed">
            I'm currently open to new opportunities. Whether you have a project
            in mind or just want to say hi — feel free to reach out!
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {contacts.map((c, i) => (
            <motion.a
              key={i}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`flex flex-col items-center gap-4 p-8 bg-white dark:bg-gray-800 rounded-2xl border-2 border-transparent ${c.hoverBorder} ${c.hoverBg} shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group`}
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-700 group-hover:scale-110 transition-transform duration-300">
                {c.icon}
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-900 dark:text-white mb-1">
                  {c.label}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 break-all">
                  {c.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Download CV Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <a
            href="/myassets/Zubair_CV.pdf"
            download
            className="inline-flex items-center gap-3 bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-teal-500/30"
          >
            <MdDownload size={22} />
            Download My CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}
