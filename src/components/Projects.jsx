import { ExternalLink } from 'lucide-react'
import sushiConveyorMenu from '../assets/10.png'
import ecmJewelry from '../assets/11.png'
import restaurantManagement from '../assets/12.png'
import uixFood from '../assets/13.png'
import abandonedHospital from '../assets/15.png'
import nodiDelta from '../assets/16.png'

const projects = [
  {
    name: 'Sushi Conveyor Menu',
    category: 'Restaurant Website',
    url: 'https://sushi-conveyor-menu-new.vercel.app/',
    image: sushiConveyorMenu,
  },
  {
    name: 'ECM Jewelry',
    category: 'Jewelry Store',
    url: 'https://ecm-jewelry-c57c.vercel.app/',
    image: ecmJewelry,
  },
  {
    name: 'Restaurant Management',
    category: 'Management Application',
    url: 'https://restaurent-management-2-gold.vercel.app/',
    image: restaurantManagement,
  },
  {
    name: 'UIX Food',
    category: 'Food Website',
    url: 'https://uixfood-website.vercel.app/',
    image: uixFood,
  },
  {
    name: 'Abandoned Hospital Experience',
    category: 'Interactive Experience',
    url: 'https://abandoned-hospital-experience-2.vercel.app/',
    image: abandonedHospital,
  },
  {
    name: 'Nodi Delta',
    category: 'Web Project',
    url: 'https://nodi-delta.vercel.app/',
    image: nodiDelta,
  },
]

const Projects = ({ darkMode }) => (
  <section
    id="projects"
    className={`px-5 py-20 sm:py-24 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}
  >
    <div className="mx-auto max-w-6xl">
      <header className="mb-12 text-center" data-aos="fade-up">
        <h2
          className={`mb-4 text-3xl font-bold sm:text-4xl ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          My <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Projects</span>
        </h2>
        <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
          Explore some of the websites and experiences I have built.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} website (opens in a new tab)`}
            className={`group rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/60 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 ${
              darkMode
                ? 'border-gray-700 bg-gray-800/80'
                : 'border-gray-200 bg-white'
            }`}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="mb-6 aspect-[1500/938] overflow-hidden rounded-xl bg-gray-950">
              <img
                src={project.image}
                alt={`${project.name} project preview`}
                loading="lazy"
                className="h-full w-full object-fill transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-medium text-orange-500">
                  {project.category}
                </p>
                <h3
                  className={`text-xl font-bold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {project.name}
                </h3>
              </div>
              <ExternalLink
                aria-hidden="true"
                className="mt-1 h-5 w-5 shrink-0 text-orange-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
            <span className="mt-5 inline-block text-sm font-semibold text-orange-500">
              Visit Website
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
)

export default Projects
