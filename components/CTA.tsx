export default function CTA() {
  return (
    <section className="py-16 bg-yellow-400 text-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Dapatkan Penawaran Spesial Hari Ini!
        </h2>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          Konsultasi gratis + diskon hingga 20% untuk pemesanan pertama. Jangan lewatkan kesempatan emas ini!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#kontak" 
            className="bg-blue-700 text-white hover:bg-blue-800 px-8 py-4 rounded-lg font-semibold text-lg transition duration-300 inline-flex items-center justify-center gap-2"
          >
            <i className="fas fa-gift"></i>
            Klaim Promo Sekarang
          </a>
          <a 
            href="https://wa.me/6282144888116" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition duration-300 inline-flex items-center justify-center gap-2"
          >
            <i className="fab fa-whatsapp"></i>
            Chat Langsung
          </a>
        </div>
      </div>
    </section>
  )
}
