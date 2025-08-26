function Contact() {
  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold">Contact</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div>
          <p><strong>Lokasi:</strong> Malang, Indonesia</p>
          <p><strong>Telepon:</strong> 0812-3582-9634</p>
          <p><strong>Email:</strong> <a className="text-sky-400" href="mailto:dimasbrahmantyaaryasena@gmail.com">dimasbrahmantyaaryasena@gmail.com</a></p>
        </div>
        <div>
          <p><strong>LinkedIn:</strong> <a className="text-sky-400" href="https://www.linkedin.com/in/dimas-brahmantya-aryasena-169a51174/" target="_blank">linkedin.com/in/dimas</a></p>
          <p><strong>Instagram:</strong> <a className="text-sky-400" href="https://instagram.com/dimasbas_" target="_blank">@dimasbas_</a></p>
          <p><strong>GitHub:</strong> <a className="text-sky-400" href="#">https://github.com/DimasBrahmantya</a></p>
        </div>
      </div>
    </div>
  )
}

export default Contact
