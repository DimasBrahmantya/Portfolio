import { motion } from "framer-motion";
import { link } from "framer-motion/client";

type projects = { 
  title: string; 
  desc: string ;
  link: string
}

const projects = [
  {
    title: "Design UI/UX — Sale Pisang (2024)",
    desc: "UI/UX e-commerce produk olahan pisang.",
    link: "https://www.figma.com/design/pO33hTo6vxXsdHI7UqNmmZ/sale-pisang-malang-web?node-id=0-1&t=NDtySA5gcj78EPi2-1"
  },
  {
    title: "Design UI/UX — Readly (2024)",
    desc: "UI/UX aplikasi perpustakaan online.",
    link: "https://www.figma.com/design/dgaeEnl2KOLXDfcm1klSyY/IMK-Prototype?node-id=0-1&t=fYZ2nmb3rOeo3wpo-1"
  },
  {
    title: "Design UI/UX — Smart Laundry (2025)",
    desc: "UI/UX aplikasi pemesanan laundry.",
    link: "https://www.figma.com/design/RyEi7OnUZznUxftePXkO9z/Smart-Laundry?t=LdewnybwLElc1tkV-1"
  },
  {
    title: "Sistem Pendaftaran Rawat Jalan",
    desc: "Sistem pendaftaran pasien rawat jalan dengan Laravel.",
    link: "https://github.com/DimasBrahmantya/PendaftaranRawatJalan.git"
  },
  { title: "Desain UI/UX - Secure Hub", 
    desc: "Desain UI/UX Website Keamanan Digital.",
    link: "https://www.figma.com/design/hlSgP8imJuh3keRAnNIJKB/SecureHub-RI?node-id=0-1&t=3ApRnCQWktY1YIPH-1" 
  },
  { title: "Website Secure Hub", 
    desc: "Website Keamanan Digital dengan React + Tailwind CSS dan Nest.js + MongoDB.",
    link: "https://github.com/DimasBrahmantya/Secure-Hub.git" 
  },
  { title: "Website Portfolio Dimas", 
    desc: "Website portfolio dengan React + Tailwind CSS.",
    link: "https://github.com/DimasBrahmantya/Portfolio.git",
  }
];

export function Projects() {
  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold">Projects & Experience</h2>

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.link}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="bg-gray-900 p-6 rounded-xl shadow-md cursor-pointer"
          >
            <h3 className="text-sky-400 font-semibold">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
