import { MapPin, Phone, Mail, Linkedin, Instagram, Github } from "lucide-react";

export function Contact() {
  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold">Contact</h2>

      <div className="grid md:grid-cols-2 gap-6 mt-6 text-gray-300">

        {/* Lokasi - Bukan link */}
        <p className="flex items-center gap-2">
          <MapPin size={18} /> Malang, Indonesia
        </p>

        {/* Telepon */}
        <a
          href="tel:081235829634"
          className="flex items-center gap-2 hover:text-sky-400 transition"
          target="_blank"
        >
          <Phone size={18} /> 0812-3582-9634
        </a>

        {/* Email */}
        <a
          href="mailto:dimasbrahmantyaaryasena@gmail.com"
          className="flex items-center gap-2 hover:text-sky-400 transition"
          target="_blank"
        >
          <Mail size={18} /> dimasbrahmantyaaryasena@gmail.com
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/dimas-brahmantya-aryasena-169a51174/"
          className="flex items-center gap-2 hover:text-sky-400 transition"
          target="_blank"
        >
          <Linkedin size={18} /> LinkedIn Profile
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com/dimasbas_"
          className="flex items-center gap-2 hover:text-sky-400 transition"
          target="_blank"
        >
          <Instagram size={18} /> @dimasbas_
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/DimasBrahmantya"
          className="flex items-center gap-2 hover:text-sky-400 transition"
          target="_blank"
        >
          <Github size={18} /> github.com/DimasBrahmantya
        </a>

      </div>
    </div>
  );
}
