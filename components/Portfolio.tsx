'use client'

import { useState } from 'react'

interface PortfolioItem {
  id: number
  title: string
  category: string
  categorySlug: string
  image: string
  description: string
  date: string
  color: string
}

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: 'Banner Promosi Restaurant',
    category: 'Banner',
    categorySlug: 'banner',
    image: 'https://via.placeholder.com/800x600/3B82F6/FFFFFF?text=Banner+Promosi',
    description: 'Desain banner promosi untuk restaurant dengan tampilan menarik dan eye-catching.',
    date: '15 Januari 2026',
    color: 'blue',
  },
  {
    id: 2,
    title: 'Brosur Event Festival',
    category: 'Brosur',
    categorySlug: 'brosur',
    image: 'https://via.placeholder.com/800x600/10B981/FFFFFF?text=Brosur+Event',
    description: 'Brosur lipat 3 untuk event festival tahunan dengan desain colorful.',
    date: '10 Januari 2026',
    color: 'green',
  },
  {
    id: 3,
    title: 'Packaging Produk UMKM',
    category: 'Packaging',
    categorySlug: 'packaging',
    image: 'https://via.placeholder.com/800x600/F59E0B/FFFFFF?text=Packaging+UMKM',
    description: 'Packaging custom untuk produk UMKM dengan branding yang kuat.',
    date: '5 Januari 2026',
    color: 'yellow',
  },
  {
    id: 4,
    title: 'Kartu Nama Eksekutif',
    category: 'Kartu Nama',
    categorySlug: 'kartu-nama',
    image: 'https://via.placeholder.com/800x600/8B5CF6/FFFFFF?text=Kartu+Nama',
    description: 'Kartu nama premium dengan finishing emboss dan laminating doff.',
    date: '1 Januari 2026',
    color: 'purple',
  },
  {
    id: 5,
    title: 'Stiker Produk Makanan',
    category: 'Stiker',
    categorySlug: 'stiker',
    image: 'https://via.placeholder.com/800x600/EF4444/FFFFFF?text=Stiker+Produk',
    description: 'Stiker label produk makanan dengan bahan food grade.',
    date: '28 Desember 2025',
    color: 'red',
  },
  {
    id: 6,
    title: 'Poster Event Musik',
    category: 'Poster',
    categorySlug: 'poster',
    image: 'https://via.placeholder.com/800x600/6366F1/FFFFFF?text=Poster+Musik',
    description: 'Poster A2 untuk event musik live dengan desain modern.',
    date: '20 Desember 2025',
    color: 'indigo',
  },
]

const categories = [
  { name: 'Semua', slug: 'semua' },
  { name: 'Banner', slug: 'banner' },
  { name: 'Brosur', slug: 'brosur' },
  { name: 'Packaging', slug: 'packaging' },
  { name: 'Kartu Nama', slug: 'kartu-nama' },
  { name: 'Stiker', slug: 'stiker' },
  { name: 'Poster', slug: 'poster' },
]

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('semua')
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null)
  const [showAllModal, setShowAllModal] = useState(false)

  const filteredPortfolio = activeFilter === 'semua' 
    ? portfolioData 
    : portfolioData.filter(item => item.categorySlug === activeFilter)

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-600',
      green: 'bg-green-600',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-600',
      red: 'bg-red-600',
      indigo: 'bg-indigo-600',
      pink: 'bg-pink-600',
    }
    return colorMap[color] || 'bg-blue-600'
  }

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Portfolio Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Lihat hasil karya terbaik kami yang telah dipercaya oleh berbagai klien
          </p>
        </div>
        
        {/* Portfolio Filter */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {categories.map((category) => (
            <button
              key={category.slug}
              onClick={() => setActiveFilter(category.slug)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                activeFilter === category.slug
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPortfolio.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPortfolio(item)}
              className="portfolio-item group relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <img 
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover transition-all duration-500 ease-out group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center z-20">
                <button 
                  className="bg-white bg-opacity-20 backdrop-blur-sm text-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-30 transition-all duration-300 opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 shadow-xl"
                >
                  Lihat Detail
                </button>
              </div>
              
              {/* Bottom Info Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 z-10">
                <h3 className="text-white text-lg font-bold mb-1">{item.title}</h3>
                <span className={`inline-block ${getColorClasses(item.color)} text-white px-2 py-1 rounded text-xs font-medium`}>
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center">
          <button 
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center justify-center bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 transform hover:scale-105"
          >
            Lihat Semua Portfolio
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Portfolio Detail Modal */}
      {selectedPortfolio && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 pt-24"
          onClick={() => setSelectedPortfolio(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex justify-between items-center">
              <div className="flex items-center">
                <span className="text-2xl mr-3">🎯</span>
                <h2 className="text-2xl font-bold">{selectedPortfolio.title}</h2>
              </div>
              <button 
                onClick={() => setSelectedPortfolio(null)}
                className="hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="overflow-y-auto max-h-[55vh] modal-scroll">
              <div className="px-6 py-6">
                <div className="mb-6">
                  <img 
                    src={selectedPortfolio.image}
                    alt={selectedPortfolio.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                
                <p className="text-gray-700 leading-relaxed text-base mb-6">
                  {selectedPortfolio.description}
                </p>
                
                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <div className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="font-semibold">Kategori:</span> 
                    <span className={`${getColorClasses(selectedPortfolio.color)} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                      {selectedPortfolio.category}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-2">
                    <span className="font-semibold">Tanggal:</span> 
                    <span>{selectedPortfolio.date}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer Modal */}
            <div className="bg-gray-50 p-4 flex justify-center gap-3">
              <button 
                onClick={() => setSelectedPortfolio(null)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300"
              >
                Tutup
              </button>
              <a 
                href="#kontak"
                onClick={() => setSelectedPortfolio(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      )}

      {/* All Portfolio Modal */}
      {showAllModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 pt-24"
          onClick={() => setShowAllModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[85vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">📂 Semua Portfolio Barokah Ibu</h2>
              <button 
                onClick={() => setShowAllModal(false)}
                className="hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content Modal */}
            <div className="overflow-y-auto max-h-[55vh] modal-scroll">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
                {portfolioData.map((portfolio) => (
                  <div 
                    key={portfolio.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => {
                      setShowAllModal(false)
                      setTimeout(() => setSelectedPortfolio(portfolio), 100)
                    }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={portfolio.image} 
                        alt={portfolio.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3">
                        <span className={`${getColorClasses(portfolio.color)} text-white px-2 py-1 rounded-full text-xs font-medium`}>
                          {portfolio.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{portfolio.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                        {portfolio.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">{portfolio.date}</span>
                        <span className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          Lihat Detail →
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Modal */}
            <div className="bg-gray-50 p-4 flex justify-center gap-3">
              <button 
                onClick={() => setShowAllModal(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
