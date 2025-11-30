import { motion } from "framer-motion"

type Skill = { name: string; logo: string }

const skills: Skill[] = [
  { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Laravel', logo: 'https://raw.githubusercontent.com/laravel/art/master/laravel-logo.svg' },
  { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
]

export default function Skills() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gray-800 p-8 rounded-2xl shadow-xl backdrop-blur-lg"
    >
      <h2 className="text-3xl font-bold mb-6">Skills</h2>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-8 justify-items-center">
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            whileHover={{ scale: 1.15 }}
            className="flex flex-col items-center group cursor-pointer"
          >
            <img
              src={skill.logo}
              className="w-12 h-12 drop-shadow-[0_0_10px_#38bdf8]"
            />
            <motion.span
              whileHover={{ color: "#38bdf8" }}
              className="mt-2 text-sm text-gray-300"
            >
              {skill.name}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
