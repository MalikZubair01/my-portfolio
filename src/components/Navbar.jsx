import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { HiMenu, HiX } from "react-icons/hi";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const navLinks = [
  { name: "Home", to: "hero" },
  { name: "Skills", to: "skills" },
  { name: "Experience", to: "experience" },
  { name: "Projects", to: "projects" },
  { name: "Contact", to: "contact" },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="w-full mx-auto px-6 h-20 flex items-center justify-between section-container">
        {/* Logo */}
        <Link to="hero" className="cursor-pointer">
          <span className="text-2xl font-bold text-teal-500">Zubair</span>
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6">
          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-64}
                  className="cursor-pointer text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors duration-200 relative group py-1"
                >
                  {link.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-teal-500 group-hover:w-full rounded-full transition-all duration-200" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-yellow-400 transition-colors duration-200"
            >
              {darkMode ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
            </button>

            <button
              className="lg:hidden p-1 text-gray-700 dark:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden  bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-6 overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-96 py-4 flex flex-col gap-1 shadow-xl"
            : "max-h-0 py-0"
        }`}
      >
        {menuOpen &&
          navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth
              duration={600}
              offset={-64}
              onClick={() => setMenuOpen(false)}
              className="py-3 px-2 text-gray-700 dark:text-gray-300 hover:text-teal-500 font-medium border-b last:border-0 section-container"
            >
              {link.name}
            </Link>
          ))}
      </div>
    </nav>
  );
}
