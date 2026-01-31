'use client'

import { useRef, useEffect, useState } from 'react'

interface Service {
  id: string
  name: string
  description: string
  price: string
  priceLabel: string
  badge: string
  image: string
  gradient: string
}

const services: Service[] = [
  {
    id: 'cetak-a3',
    name: 'Cetak A3+',
    description: 'Kualitas cetak premium di berbagai bahan. Ide besar Anda, kami wujudkan!',
    price: 'Rp 20.000',
    priceLabel: 'Mulai dari',
    badge: '🎯 BEST QUALITY',
    image: '/images/services/cetak-a3.jpg',
    gradient: 'from-white to-blue-50',
  },
  {
    id: 'cetak-brosur',
    name: 'Cetak Brosur',
    description: 'Promosi efektif, harga hemat. Cetak Brosur untuk menjangkau lebih banyak pelanggan!',
    price: 'Rp 7.000',
    priceLabel: 'Mulai dari',
    badge: '📈 MARKETING',
    image: '/images/services/cetak-brosur.jpg',
    gradient: 'from-white to-yellow-50',
  },
  {
    id: 'cetak-dtf',
    name: 'Cetak DTF',
    description: 'Sablon kaos modern. Hasil kuat, detail, anti pecah. Tingkatkan apparel Anda!',
    price: 'Rp 50.000',
    priceLabel: 'Harga per meter',
    badge: '🔥 HOT TREND',
    image: '/images/services/cetak-dtf.jpg',
    gradient: 'from-white to-blue-50',
  },
  {
    id: 'cetak-id-card',
    name: 'Cetak ID Card',
    description: 'Tampil profesional. Cetak ID Card berkualitas, langsung siap pakai!',
    price: 'Rp 15.000',
    priceLabel: 'Mulai dari',
    badge: '⭐ TERLARIS',
    image: '/images/services/cetak-id-card.jpg',
    gradient: 'from-white to-blue-50',
  },
  {
    id: 'cetak-kalender',
    name: 'Cetak Kalender',
    description: 'Branding 365 hari! Cetak Kalender Custom untuk promosi atau hadiah.',
    price: 'Rp 6.000',
    priceLabel: 'Mulai dari',
    badge: '🎨 CUSTOM',
    image: '/images/services/cetak-kalender.jpg',
    gradient: 'from-white to-yellow-50',
  },
  {
    id: 'pin-ganci-tag',
    name: 'PIN Ganci & Tag',
    description: 'Souvenir keren & identitas unik. PIN, Ganci, Name Tag custom, pesan sekarang!',
    price: 'Rp 8.000',
    priceLabel: 'Mulai dari',
    badge: '🎨 CREATIVE',
    image: '/images/services/pin-ganci.jpg',
    gradient: 'from-white to-blue-50',
  },
  {
    id: 'cetak-undangan',
    name: 'Cetak Undangan',
    description: 'Momen spesial, hasil maksimal! Cetak Undangan elegan dan custom.',
    price: 'Rp 2.500',
    priceLabel: 'Mulai dari',
    badge: '💕 POPULER',
    image: '/images/services/cetak-undangan.jpg',
    gradient: 'from-white to-yellow-50',
  },
  {
    id: 'nota-kupon-undian',
    name: 'Nota & Kupon Undian',
    description: 'Atur bisnis dan sukseskan acara. Cetak Nota dan Kupon Undian custom cepat!',
    price: 'Rp 50.000',
    priceLabel: 'Mulai dari',
    badge: '💼 BISNIS',
    image: '/images/services/nota-kupon.jpg',
    gradient: 'from-white to-blue-50',
  },
  {
    id: 'sablon-mug',
    name: 'Sablon Mug',
    description: 'Hadiah personal dan bermanfaat. Mug custom untuk merchandise atau souvenir terbaik!',
    price: 'Rp 25.000',
    priceLabel: 'Mulai dari',
    badge: '☕ MERCHANDISE',
    image: '/images/services/sablon-mug.jpg',
    gradient: 'from-white to-yellow-50',
  },
  {
    id: 'yasin-cover',
    name: 'Buku Yasin + Cover',
    description: 'Yasin + Cover Custom dengan desain eksklusif, bahkan bisa pakai foto!',
    price: 'Rp 7.000',
    priceLabel: 'Mulai dari',
    badge: '📿 RELIGI',
    image: '/images/services/yasin-cover.jpg',
    gradient: 'from-white to-yellow-50',
  },
  {
    id: 'yasin-kosongan',
    name: 'Buku Yasin Kosongan',
    description: 'Yasin Kosongan siap diisi, dengan harga sangat terjangkau.',
    price: 'Rp 2.700',
    priceLabel: 'Mulai dari',
    badge: '✨ RECOMMENDED',
    image: '/images/services/yasin-kosongan.jpg',
    gradient: 'from-white to-blue-50',
  },
]

const additionalServices = [
  { icon: '📄', name: 'Banner & Spanduk' },
  { icon: '📋', name: 'Brosur & Flyer' },
  { icon: '💳', name: 'Kartu Nama' },
  { icon: '🏷️', name: 'Stiker & Label' },
  { icon: '📦', name: 'Packaging' },
  { icon: '🎨', name: 'Design Grafis' },
]

export default function Services() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Auto scroll effect
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let animationId: number
    let currentPosition = 0
    const scrollSpeed = 1
    const cardWidth = 350 + 32 // card width + gap
    const totalWidth = cardWidth * services.length

    const autoScroll = () => {
      if (!isHovering && !isDragging) {
        currentPosition += scrollSpeed
        if (currentPosition >= totalWidth) {
          currentPosition = 0
        }
        container.scrollLeft = currentPosition
      }
      animationId = requestAnimationFrame(autoScroll)
    }

    animationId = requestAnimationFrame(autoScroll)

    return () => cancelAnimationFrame(animationId)
  }, [isHovering, isDragging])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0))
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const goToContactForm = (serviceId: string) => {
    const contactSection = document.getElementById('kontak')
    const serviceSelect = document.getElementById('contact_service') as HTMLSelectElement
    
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
      
      setTimeout(() => {
        if (serviceSelect) {
          serviceSelect.value = serviceId
          serviceSelect.dispatchEvent(new Event('change'))
          serviceSelect.style.border = '2px solid #3B82F6'
          serviceSelect.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'
          
          setTimeout(() => {
            serviceSelect.style.border = ''
            serviceSelect.style.boxShadow = ''
          }, 3000)
        }
      }, 800)
    }
  }

  return (
    <section id="layanan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Layanan Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kami menyediakan berbagai layanan percetakan untuk memenuhi kebutuhan bisnis dan personal Anda
          </p>
        </div>
        
        {/* Services Horizontal Scroll */}
        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => {
              setIsHovering(false)
              setIsDragging(false)
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          >
            <div className="flex gap-8 pb-4" style={{ width: 'max-content', minHeight: '600px' }}>
              {/* Duplicate services for infinite scroll effect */}
              {[...services, ...services, ...services].map((service, index) => (
                <div 
                  key={`${service.id}-${index}`}
                  className={`group relative bg-gradient-to-br ${service.gradient} backdrop-blur-sm border border-blue-200/30 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-[580px] flex-none`}
                  style={{ width: '350px' }}
                  onMouseEnter={() => setIsHovering(true)}
                >
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-blue-500/20 rounded-full blur-xl group-hover:scale-150 transition-all duration-700"></div>
                  <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-yellow-400/20 rounded-full blur-lg group-hover:rotate-45 transition-all duration-500"></div>
                  
                  {/* Image */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center h-52">
                    <img 
                      src={`https://via.placeholder.com/350x208/3B82F6/FFFFFF?text=${encodeURIComponent(service.name)}`}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 filter group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent group-hover:from-blue-900/30 transition-all duration-500"></div>
                    <div className="absolute top-3 left-3 bg-yellow-500 text-blue-900 px-3 py-1 rounded-full text-xs font-black shadow-lg">
                      {service.badge}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow relative z-10">
                    <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-700 transition-colors duration-300 min-h-[60px] flex items-center">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 flex-grow leading-relaxed text-sm mb-6">
                      {service.description}
                    </p>
                    
                    <div className="flex flex-col gap-4 mt-auto">
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                            {service.priceLabel}
                          </span>
                          <span className="text-2xl font-black text-blue-700">
                            {service.price}
                          </span>
                        </div>
                        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full p-3 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"></path>
                          </svg>
                        </div>
                      </div>
                      <button 
                        onClick={() => goToContactForm(service.id)}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <span>Pesan Sekarang</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Services Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Layanan Lainnya</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition duration-300"
              >
                <div className="text-2xl mb-2">{service.icon}</div>
                <div className="text-sm font-medium">{service.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
