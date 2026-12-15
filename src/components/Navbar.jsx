import { motion as Motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const lightColors = {
    navBg: "bg-gradient-to-br from-orange-200 to-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-800",
    textActive: "text-orange-600",
  };

  const darkColors = {
    navBg: "bg-gradient-to-br from-gray-700 to-black",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    textActive: "text-orange-400",
  };

  const colors = darkMode ? darkColors : lightColors;

  const handleNavClick = (itemName) => {
    setActiveSection(itemName.toLowerCase());
    setIsMenuOpen(false);
  };

  return (
    <div className="fixed z-50 mt-4 flex w-full justify-center px-3 sm:px-4">
      <Motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`relative flex w-full max-w-fit items-center justify-center rounded-2xl px-3 py-2 shadow-lg backdrop-blur-lg sm:px-4 lg:px-8 ${colors.navBg}`}
      >
        <div className="flex w-full items-center justify-between space-x-2 sm:space-x-4 lg:space-x-8">
          {/* Logo */}
          <Motion.a
            href="./"
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <span className={`text-lg font-bold sm:text-xl ${colors.textPrimary}`}>
              Portfolio<span className="text-orange-500">.</span>
            </span>
          </Motion.a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => handleNavClick(item.name)}
                className="relative"
              >
                <Motion.span
                  className={`font-medium transition-colors duration-300 ${
                    activeSection === item.name.toLowerCase()
                      ? colors.textActive
                      : `${colors.textSecondary} hover:text-orange-500`
                  }`}
                >
                  {item.name}
                </Motion.span>

                {activeSection === item.name.toLowerCase() && (
                  <Motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"
                  />
                )}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            {/* Dark mode */}
            <Motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${
                darkMode ? "bg-gray-700" : "bg-gray-200"
              }`}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-300" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </Motion.button>

            {/* Hire Me (Desktop) */}
            <Motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:block px-6 py-2 font-semibold rounded-full 
              bg-gradient-to-r from-orange-500 to-orange-600 
              text-white shadow-md hover:shadow-lg"
            >
              Hire Me
            </Motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center px-2">
            <Motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-lg ${
                darkMode ? "bg-gray-700" : "bg-gray-200"
              }`}
            >
              {isMenuOpen ? (
                <X
                  className={`w-5 h-5 ${
                    darkMode ? "text-white" : "text-gray-700"
                  }`}
                />
              ) : (
                <Menu
                  className={`w-5 h-5 ${
                    darkMode ? "text-white" : "text-gray-700"
                  }`}
                />
              )}
            </Motion.button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <Motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`absolute top-full left-0 right-0 mt-2 lg:hidden
                ${darkMode ? "bg-gray-900/95" : "bg-white/95"}
                backdrop-blur-lg rounded-xl shadow-lg border ${
                  darkMode ? "border-gray-700" : "border-gray-200"
                }`}
            >
              <div className="px-4 py-3 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    onClick={() => handleNavClick(item.name)}
                    className="block"
                  >
                    <Motion.div
                      whileHover={{ x: 5 }}
                      className={`py-3 px-4 rounded-lg text-center ${
                        activeSection === item.name.toLowerCase()
                          ? darkMode
                            ? "bg-gray-800"
                            : "bg-orange-50"
                          : ""
                      }`}
                    >
                      <span
                        className={`font-medium ${
                          activeSection === item.name.toLowerCase()
                            ? colors.textActive
                            : colors.textSecondary
                        }`}
                      >
                        {item.name}
                      </span>
                    </Motion.div>
                  </a>
                ))}

                {/* Hire Me (Mobile) */}
                <Motion.a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  whileTap={{ scale: 0.95 }}
                  className="block py-3 px-4 text-center font-semibold
                  rounded-lg bg-gradient-to-r from-orange-500 to-orange-600
                  text-white shadow-md"
                >
                  Hire Me
                </Motion.a>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </Motion.nav>
    </div>
  );
};

export default Navbar;