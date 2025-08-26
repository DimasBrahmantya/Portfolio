function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 animate-fade-in">
      <img src="src\assets\avatar.png" alt="Foto Dimas"
           className="w-40 h-40 rounded-xl border-4 border-sky-400 shadow-lg 
             hover:scale-105 transition-transform duration-300 object-cover"/>
      <div>
        <h1 className="text-4xl md:text-5xl font-bold">Dimas Brahmantya Aryasena</h1>
        <p className="mt-4 text-gray-400 max-w-xl">
          Active Informatics Engineering student at Universitas Muhammadiyah Malang
          focusing on Front-End Development, Web Developer, and UI/UX Design.
        </p>
        <div className="mt-6 flex gap-4">
          <a href="#projects" className="px-5 py-2 bg-sky-500 rounded-xl hover:bg-sky-600 transition">Lihat Project</a>
          <a href="#contact" className="px-5 py-2 border border-sky-400 rounded-xl hover:bg-sky-400/20 transition">Kontak</a>
        </div>
      </div>
    </div>
  )
}

export default Hero
