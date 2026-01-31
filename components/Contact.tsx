'use client'

import { useState, FormEvent } from 'react'

const serviceOptions = [
  { value: '', label: 'Pilih Layanan' },
  { value: 'yasin-cover', label: 'Buku Yasin + Cover' },
  { value: 'yasin-kosongan', label: 'Buku Yasin Kosongan' },
  { value: 'cetak-a3', label: 'Cetak A3+' },
  { value: 'cetak-brosur', label: 'Cetak Brosur' },
  { value: 'cetak-dtf', label: 'Cetak DTF' },
  { value: 'cetak-id-card', label: 'Cetak ID Card' },
  { value: 'cetak-kalender', label: 'Cetak Kalender' },
  { value: 'pin-ganci-tag', label: 'PIN Ganci & Tag' },
  { value: 'cetak-undangan', label: 'Cetak Undangan' },
  { value: 'nota-kupon-undian', label: 'Nota & Kupon Undian' },
  { value: 'sablon-mug', label: 'Sablon Mug' },
  { value: 'lainnya', label: 'Lainnya' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage(null)

    // Validate form
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      setSubmitMessage({ type: 'error', text: '❌ Mohon lengkapi semua field yang wajib diisi!' })
      setIsSubmitting(false)
      return
    }

    // Simulate form submission
    try {
      // In production, you would send this to your API
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setSubmitMessage({ 
        type: 'success', 
        text: '✅ Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.' 
      })
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: '',
      })
    } catch {
      setSubmitMessage({ type: 'error', text: '❌ Terjadi kesalahan. Silakan coba lagi.' })
    } finally {
      setIsSubmitting(false)
    }

    // Auto hide message after 5 seconds
    setTimeout(() => setSubmitMessage(null), 5000)
  }

  return (
    <section id="kontak" className="py-20 bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hubungi Kami Sekarang
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Siap membantu mewujudkan kebutuhan percetakan Anda. Konsultasi gratis dan penawaran terbaik menanti Anda.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">Informasi Kontak</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-500 p-3 rounded-lg mr-4">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Alamat</h4>
                  <p className="text-blue-100">
                    Jln. Raya Mangaran<br />
                    Curah Jeru, Kecamatan Panji, Situbondo<br />
                    Jawa Timur 68323
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-500 p-3 rounded-lg mr-4">
                  <i className="fas fa-phone text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Telepon</h4>
                  <p className="text-blue-100">
                    +62 821-4488-8116
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-500 p-3 rounded-lg mr-4">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <p className="text-blue-100">
                    barokahibu.percetakan@gmail.com
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-500 p-3 rounded-lg mr-4">
                  <i className="fas fa-clock text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Jam Operasional</h4>
                  <p className="text-blue-100">
                    Senin - Sabtu: 08:00 - 21:00<br />
                    Jumat: 08:00 - 11:00 &amp; 13:00 - 21:00<br />
                    <span className="text-blue-200">Minggu: Tutup</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-white text-gray-800 p-8 rounded-lg shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
            
            {submitMessage && (
              <div 
                className={`mb-4 p-4 rounded-lg ${
                  submitMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {submitMessage.text}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Nama dan Telepon */}
              <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap *
                  </label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    No. Telepon *
                  </label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  />
                </div>
              </div>
              
              {/* Row 2: Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                />
              </div>
              
              {/* Row 3: Layanan */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Layanan yang Diinginkan
                </label>
                <select 
                  id="contact_service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                >
                  {serviceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Row 4: Pesan */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pesan *
                </label>
                <textarea 
                  required 
                  rows={4} 
                  placeholder="Ceritakan detail kebutuhan percetakan Anda..." 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-vertical"
                ></textarea>
              </div>
              
              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    <span>Kirim Pesan</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
