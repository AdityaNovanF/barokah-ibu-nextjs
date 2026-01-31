export default function Features() {
  const features = [
    {
      icon: 'fas fa-print',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-700',
      title: 'Kualitas Premium',
      description: 'Menggunakan mesin dan bahan berkualitas tinggi untuk hasil yang sempurna dan tahan lama.',
    },
    {
      icon: 'fas fa-clock',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      title: 'Pengerjaan Cepat',
      description: 'Proses produksi yang efisien dengan waktu pengerjaan yang sesuai deadline Anda.',
    },
    {
      icon: 'fas fa-dollar-sign',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-500',
      title: 'Harga Kompetitif',
      description: 'Dapatkan kualitas terbaik dengan harga yang bersaing dan berbagai paket hemat.',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Mengapa Memilih Kami?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dengan pengalaman bertahun-tahun dan teknologi terdepan, kami memberikan layanan percetakan terbaik
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
            >
              <div className={`${feature.iconBg} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                <i className={`${feature.icon} text-2xl ${feature.iconColor}`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
