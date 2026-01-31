export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ahmad Rizki',
      role: 'Owner Restaurant',
      quote: 'Kualitas banner yang dicetak sangat memuaskan. Warna tajam dan hasil sesuai dengan desain yang kami berikan. Pelayanan juga sangat responsif.',
      rating: 5,
    },
    {
      name: 'Sari Dewi',
      role: 'Marketing Manager',
      quote: 'Sudah langganan dari 2 tahun lalu. Harga terjangkau tapi kualitas tidak murahan. Recommended untuk kebutuhan printing bisnis.',
      rating: 5,
    },
    {
      name: 'Budi Santoso',
      role: 'Event Organizer',
      quote: 'Pengerjaan cepat dan tepat waktu. Kemarin pesan undangan untuk acara mendadak, hasilnya bagus dan selesai tepat waktu.',
      rating: 5,
    },
  ]

  return (
    <section id="testimoni" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Apa Kata Klien Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kepuasan klien adalah prioritas utama kami. Berikut testimoni dari berbagai klien yang telah mempercayai layanan kami.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-lg shadow-lg flex flex-col h-full"
            >
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-6 italic flex-grow">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                  <i className="fas fa-user text-blue-700 text-xl"></i>
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
