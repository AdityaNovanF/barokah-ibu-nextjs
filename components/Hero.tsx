import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Solusi Percetakan <span className="text-yellow-400">Berkualitas</span> untuk Bisnis Anda
            </h1>
            <p className="text-lg mb-8 text-blue-100">
              Wujudkan ide kreatif Anda dengan layanan percetakan profesional. Kualitas terbaik, harga terjangkau, dan layanan yang memuaskan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/6282144888116" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow-400 text-blue-800 hover:bg-yellow-300 px-8 py-4 rounded-lg font-semibold text-lg transition duration-300 text-center flex items-center justify-center gap-2"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                Mulai Cetak
              </a>
              <a 
                href="https://wa.me/6282144888116" 
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-4 rounded-lg font-semibold text-lg transition duration-300 text-center flex items-center justify-center gap-2"
              >
                <i className="fas fa-phone text-lg"></i>
                Hubungi Kami
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white p-8 rounded-lg shadow-2xl">
              <img 
                src="https://via.placeholder.com/500x400/4F46E5/FFFFFF?text=PRINTING+MACHINE" 
                alt="Mesin Percetakan" 
                className="w-full h-auto rounded-lg"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-blue-800 p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm">Proyek Selesai</div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white text-blue-800 p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
