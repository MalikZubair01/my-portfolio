import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import emailjs from "@emailjs/browser";

// ✅ Replace these with your real EmailJS credentials
// Sign up at https://www.emailjs.com → Service ID + Template ID + Public Key
// In your EmailJS template, set "To Email" to: malikzubairmaqsood@gmail.com
const EMAILJS_PUBLIC_KEY = "SrQXEwlk2HZPGIDQX";
const EMAILJS_SERVICE_ID = "service_cgq5qpt";
const EMAILJS_TEMPLATE_ID = "template_oa2jbu9";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Per-field error state
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear error as user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    const newErrors = { name: "", email: "", message: "" };
    let valid = true;

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
      valid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email.";
      valid = false;
    }

    if (!form.message.trim()) {
      newErrors.message = "Message cannot be empty.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus({ msg: "", type: "" });

    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || "Portfolio Contact",
          message: form.message,
          reply_to: form.email,
          to_name: "Zubair",
        },
      );

      if (result.status === 200) {
        setStatus({
          msg: "Message sent successfully! I'll get back to you soon.",
          type: "success",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(`Status ${result.status}`);
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      const errDetail = error?.text || error?.message || "Unknown error";
      setStatus({
        msg: `Failed (${errDetail}). Please check console or email: malikzubairmaqsood@gmail.com`,
        type: "error",
      });
    }

    setLoading(false);
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      window.open("https://wa.me/923099734471", "_blank");
    }, 2500);
  };

  const socials = [
    {
      key: "wa",
      icon: <FaWhatsapp size={22} />,
      label: "WhatsApp",
      href: "https://wa.me/923099734471",
      onClick: handleWhatsApp,
      hoverColor: "hover:text-green-500",
      hoverBorder: "hover:border-green-400",
      hoverBg: "hover:bg-green-50 dark:hover:bg-green-900/20",
    },
    {
      key: "li",
      icon: <FaLinkedin size={20} />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/zubair-malik-480a29139",
      hoverColor: "hover:text-blue-500",
      hoverBorder: "hover:border-blue-400",
      hoverBg: "hover:bg-blue-50 dark:hover:bg-blue-900/20",
    },
    {
      key: "gh",
      icon: <FaGithub size={21} />,
      label: "GitHub",
      href: "https://github.com/MalikZubair01",
      hoverColor: "hover:text-gray-900 dark:hover:text-white",
      hoverBorder: "hover:border-gray-400",
      hoverBg: "hover:bg-gray-100 dark:hover:bg-gray-700",
    },

    //    {
    //   key: "gh",
    //   icon: <FaGithub size={21} />,
    //   label: "GitHub",
    //   href: "https://github.com/MalikZubair01",
    //   hoverColor: "hover:text-gray-900 dark:hover:text-white",
    //   hoverBorder: "hover:border-gray-400",
    //   hoverBg: "hover:bg-gray-100 dark:hover:bg-gray-700",
    // },
  ];

  // Input field shared classes// 
  console.log("here show")
  const baseInput =
    "w-full bg-transparent border-b py-3 text-sm outline-none placeholder-gray-400 transition";
  const normalBorder =
    "border-gray-300 dark:border-gray-600 focus:border-teal-500";
  const errorBorder = "border-red-400 focus:border-red-500";

  return (
    <section
      id="contact"
      className="bg-gray-50 dark:bg-gray-900 py-24 px-6 relative"
      style={{ paddingTop: "80px", paddingBottom: "80px" }}
    >
      {/* WhatsApp Toast */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white text-sm px-5 py-3 rounded-full shadow-lg"
        >
          Opening WhatsApp…
        </motion.div>
      )}

      <div className="w-full section-container mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-2">
            Get In Touch
          </p>

          <div className="inline-flex flex-col items-center mt-3">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Contact Me
            </h2>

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

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} noValidate className="w-full mx-auto">
            <div className="flex flex-col gap-6">
              {/* Name + Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                {/* Name Field */}
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`${baseInput} ${errors.name ? errorBorder : normalBorder} text-gray-900 dark:text-white`}
                  />
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-400 mt-1 flex items-center gap-1"
                    >
                      <span>⚠</span> {errors.name}
                    </motion.p>
                  )}
                </div>

                {/* Email Field */}
                <div className="flex flex-col gap-1">
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`${baseInput} ${errors.email ? errorBorder : normalBorder} text-gray-900 dark:text-white`}
                  />
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-400 mt-1 flex items-center gap-1"
                    >
                      <span>⚠</span> {errors.email}
                    </motion.p>
                  )}
                </div>
              </div>

              {/* Subject (optional, no validation) */}
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                className={`${baseInput} ${normalBorder} text-gray-900 dark:text-white`}
              />

              {/* Message Field */}
              <div className="flex flex-col gap-1">
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Enter your message"
                  className={`${baseInput} ${errors.message ? errorBorder : normalBorder} text-gray-900 dark:text-white resize-none`}
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 mt-1 flex items-center gap-1"
                  >
                    <span>⚠</span> {errors.message}
                  </motion.p>
                )}
              </div>

              {/* Status Message */}
              {status.msg && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-sm text-center ${
                    status.type === "success" ? "text-teal-500" : "text-red-400"
                  }`}
                >
                  {status.msg}
                </motion.p>
              )}

              {/* Submit Button */}
              <div
                className="flex justify-center pt-4"
                style={{ marginBottom: "20px" }}
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="relative inline-flex items-center justify-center
                    w-36 h-8
                    cursor-pointer
                    text-sm font-medium text-white
                    bg-gradient-to-r from-teal-500 to-emerald-500
                    rounded-full shadow-md shadow-teal-500/20
                    hover:shadow-lg hover:scale-105 active:scale-95
                    transition-all duration-300
                    disabled:opacity-60 disabled:cursor-not-allowed
                    whitespace-nowrap overflow-hidden"
                >
                  <span className="flex items-center gap-2">
                    {loading && (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    )}
                    <span className="truncate">
                      {loading ? "Sending..." : "Send Message"}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </form>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center items-center gap-8 mt-10"
        >
          {socials.map((s, i) => (
            <motion.a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              onClick={s.onClick}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 1.8,
                ease: "easeInOut",
                repeat: Infinity,
                delay: i * 0.2, // 👈 slight stagger (looks premium)
              }}
              whileHover={{ scale: 1.1, y: -8 }}
              className={`flex flex-col items-center gap-2 text-gray-400 dark:text-gray-500 ${s.hoverColor} transition-all duration-200 group`}
            >
              <div
                className={`w-11 h-11 flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 ${s.hoverBorder} ${s.hoverBg} transition-all duration-200`}
              >
                {s.icon}
              </div>
              <span className="text-xs font-medium">{s.label}</span>
            </motion.a>
          ))}

          {/* Download CV */}
          <motion.a
            href="/myassets/Zubair_CV.pdf.pdf"
            download
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
              repeat: Infinity,
              delay: socials.length * 0.2,
            }}
            whileHover={{ scale: 1.1, y: -8 }}
            className="flex flex-col items-center gap-2 text-gray-400 dark:text-gray-500 
      hover:text-teal-500 transition-colors duration-200 cursor-pointer"
          >
            <div className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              ⬇️
            </div>
            <span className="text-xs font-medium">Download CV</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
