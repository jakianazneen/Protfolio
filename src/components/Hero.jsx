import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import github from "../assets/github.png";
import youtube from "../assets/youtube.png";
import CV from "../assets/CV.pdf";
import hi from "../assets/hi.png";
import hero from "../assets/hero.png";
import { DownloadIcon, Mail } from "lucide-react";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    { icon: instagram, alt: "Instagram", link: "#" },
    { icon: facebook, alt: "Facebook", link: "https://www.facebook.com/share/1GYceCG3UE/" },
    { icon: github, alt: "GitHub", link: "https://github.com/prrithwin-creator" },
    { icon: youtube, alt: "YouTube", link: "#" },
  ];

  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    decorativeCircle: "bg-orange-500",
    buttonSecondary:
      "bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white",
  };

  const lightTheme = {
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    decorativeCircle: "bg-orange-500",
    buttonSecondary:
      "bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white",
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col">
      <section
        id="home"
        data-aos="fade-up"
        data-aos-delay="250"
        className="body-font z-10"
      >
        <div
          className="container mx-auto flex px-4 sm:px-8 lg:px-14
          py-12 lg:py-32 flex-col lg:flex-row items-center justify-between
          lg:mt-0 mt-14"
        >
          {/* LEFT CONTENT */}
          <div
            className="lg:w-1/2 w-full flex flex-col items-center
            lg:items-start text-center lg:text-left mb-12 lg:mb-0"
          >
            {/* SOCIAL ICONS */}
            <div
              className="flex justify-center lg:justify-start
              gap-4 sm:gap-6 mb-6 sm:mb-7 w-full"
            >
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${social.alt} profile (opens in a new tab)`}
                  data-aos-delay={400 + index * 100}
                  className="transform hover:scale-110 transition-transform duration-300"
                >
                  <img
                    src={social.icon}
                    alt={social.alt}
                    className={`w-8 h-8 sm:w-10 sm:h-10 object-contain ${
                      darkMode ? "" : "filter brightness-75"
                    }`}
                  />
                </a>
              ))}
            </div>

            {/* HEADING */}
            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${theme.textPrimary}`}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Hi, I'm Prrithwi
            </h1>

            {/* DESCRIPTION */}
            <p
              className={`mb-6 sm:mb-8 leading-relaxed max-w-lg ${theme.textSecondary}`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
           Hi, I’m Jakia Naxneen Prrithwi, a Frontend Developer dedicated to crafting responsive and visually 
           appealing web applications. I turn ideas into interactive 
           experiences using modern web technologies and clean, maintainable code.
            </p>

            {/* BUTTONS */}
            <div className="w-full pt-4 sm:pt-6">
              <div
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <a href={CV} download>
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center text-white
                    bg-gradient-to-r from-orange-500 to-amber-500
                    py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold
                    hover:shadow-[0_0_40px_rgba(255,165,0,0.7)]
                    transition-all duration-300"
                  >
                    <DownloadIcon className="w-5 h-5 mr-2" />
                    Download CV
                  </button>
                </a>

                <a href="#contact" className="w-full sm:w-auto">
                  <button
                    className={`w-full sm:w-auto inline-flex items-center justify-center
                    ${theme.buttonSecondary}
                    py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold
                    hover:shadow-[0_0_40px_rgba(255,165,0,0.7)]
                    transition-all duration-300`}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Me
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="relative w-4/5 sm:w-3/4 lg:w-full">
              <div className="relative overflow-hidden">
                <img
                  src={hero}
                  alt="Hero"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              <img
                src={hi}
                alt="Hi"
                className="absolute -top-4 sm:top-4 left-6 sm:left-20
                w-14 h-14 sm:w-20 sm:h-20 object-contain
                animate-bounce opacity-90 z-10"
              />
            </div>
          </div>
        </div>

        {/* DECORATIVE CIRCLE */}
        <div
          className={`absolute -top-20 -left-20 w-40 h-40 sm:w-64 sm:h-64
          ${theme.decorativeCircle} rounded-full mix-blend-multiply
          filter blur-3xl opacity-10 animate-pulse hidden sm:block`}
        ></div>
      </section>
    </div>
  );
};

export default Hero;
