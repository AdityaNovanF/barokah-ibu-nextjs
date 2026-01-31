export default function About() {
  const currentYear = new Date().getFullYear()
  const yearsExperience = currentYear - 2015

  const stats = [
    { value: `${yearsExperience}+`, label: 'Tahun Pengalaman', color: 'text-blue-700' },
    { value: '2000+', label: 'Klien Puas', color: 'text-green-600' },
    { value: '11+', label: 'Jenis Layanan', color: 'text-yellow-500' },
    { value: '99%', label: 'Tingkat Kepuasan', color: 'text-purple-600' },
  ]

  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Tentang Barokah Printing
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Didirikan sejak 2015, Barokah Printing telah menjadi partner terpercaya untuk berbagai kebutuhan percetakan. 
              Dengan komitmen pada kualitas dan kepuasan pelanggan, kami terus berinovasi menggunakan teknologi terdepan.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Tim profesional kami siap membantu mewujudkan ide kreatif Anda dengan hasil yang melampaui ekspektasi. 
              Dari konsep hingga produk jadi, kami pastikan setiap detail sesuai dengan keinginan Anda.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative flex justify-center items-center">
            <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-yellow-100 rounded-3xl shadow-2xl shadow-yellow-200 p-8 flex items-center justify-center">
              <img 
                src="https://via.placeholder.com/256x256/3B82F6/FFFFFF?text=BAROKAH+IBU"
                alt="Logo Barokah Ibu Printing" 
                className="w-64 h-64 object-contain rounded-2xl shadow-lg border-4 border-white"
              />
            </div>
            
            {/* Achievement Badges */}
            <div className="absolute top-12 right-12 bg-yellow-400 text-blue-800 p-3 rounded-lg shadow-lg text-center z-10">
              <i className="fas fa-award text-xl mb-1"></i>
              <div className="text-xs font-semibold">ISO Certified</div>
            </div>
            
            <div className="absolute bottom-12 left-12 bg-green-500 text-white p-3 rounded-lg shadow-lg text-center z-10">
              <i className="fas fa-leaf text-xl mb-1"></i>
              <div className="text-xs font-semibold">Eco Friendly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
