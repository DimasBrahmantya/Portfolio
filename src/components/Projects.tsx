const projects = [
  { title: 'Design UI/UX — Sale Pisang (2024)', desc: 'UI/UX e-commerce produk olahan pisang.' },
  { title: 'Design UI/UX — Readly (2024)', desc: 'UI/UX aplikasi perpustakaan online.' },
  { title: 'Design UI/UX — Smart Laundry (2025)', desc: 'UI/UX aplikasi pemesanan laundry.' },
  { title: 'Website Pemilu', desc: 'Sistem voting dengan Laravel & Vue.js.' },
  { title: "Sistem Pendaftaran Rawat Jalan", desc: 'Sistem pendaftaran pasien rawat jalan dengan Laravel.' },
]

function Projects() {
  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold">Projects & Experience</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {projects.map((p) => (
          <div key={p.title}
               className="bg-gray-900 p-6 rounded-xl hover:scale-[1.02] transition-transform">
            <h3 className="text-sky-400 font-semibold">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
