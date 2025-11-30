import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12">
      <motion.img
        src="/src/assets/avatar.png"
        alt="Foto Dimas"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-40 h-40 rounded-xl object-cover border-4 border-sky-400 shadow-lg"
      />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl md:text-5xl font-bold">
          Dimas Brahmantya Aryasena
        </h1>

        <p className="mt-4 text-gray-400 max-w-xl">
          Active Informatics Engineering student at Universitas Muhammadiyah
          Malang focusing on Front-End Development, Web Developer, and UI/UX
          Designer.
        </p>

        <div className="mt-6 flex gap-4">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            className="px-5 py-2 bg-sky-500 rounded-xl flex items-center gap-2"
          >
            Lihat Project <ArrowRight size={18} />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            className="px-5 py-2 border border-sky-400 rounded-xl"
          >
            Kontak
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
