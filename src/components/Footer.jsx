import { FaWhatsapp, FaLinkedin, FaGithub, FaHeart } from "react-icons/fa";
import { Link } from "react-scroll";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
      <div className="w-full section-container mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Logo */}
        <Link
          to="hero"
          smooth
          duration={600}
          className="cursor-pointer flex-shrink-0"
        >
          <span className="text-xl font-bold text-teal-500">Zubair</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            .
          </span>
        </Link>

        {/* Credit */}
        <p className="text-gray-400 dark:text-gray-500 text-sm flex items-center gap-1.5 text-center">
          Made with <FaHeart className="text-red-500 flex-shrink-0" size={13} />{" "}
          by Muhammad Zubair Maqsood
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {[
            {
              icon: <FaLinkedin size={18} />,
              href: "https://www.linkedin.com/in/zubair-malik-480a29139",
            },
            { icon: <FaGithub size={18} />, href: "https://github.com" },
            {
              icon: <FaWhatsapp size={18} />,
              href: "https://wa.me/923099734471",
            },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-gray-700 hover:scale-110 transition-all duration-200"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
