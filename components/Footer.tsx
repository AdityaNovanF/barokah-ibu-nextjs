import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4">Barokah Ibu Digital Printing</h3>
            <p className="text-gray-300 mb-4">
              Solusi terpercaya untuk semua kebutuhan percetakan Anda. Dengan teknologi modern dan tim berpengalaman, kami siap memberikan hasil terbaik.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/barokahibu.percetakan" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition duration-300"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a 
                href="https://wa.me/6282144888116" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition duration-300"
              >
                <i className="fab fa-whatsapp text-xl"></i>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition duration-300">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#layanan" className="text-gray-300 hover:text-white transition duration-300">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-300 hover:text-white transition duration-300">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#tentang" className="text-gray-300 hover:text-white transition duration-300">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#kontak" className="text-gray-300 hover:text-white transition duration-300">
                  Kontak
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2"></i>
                <span>Jln. Raya Mangaran, Situbondo</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-phone mr-2"></i>
                <span>+62 821-4488-8116</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-envelope mr-2"></i>
                <span>barokahibu.percetakan@gmail.com</span>
              </div>
              <div className="flex items-start">
                <i className="fas fa-clock mr-2 mt-1"></i>
                <div>
                  <div>Senin - Sabtu: 08:00 - 21:00</div>
                  <div>Jumat: 08:00 - 11:00 & 13:00 - 21:00</div>
                  <div className="text-sm text-gray-400 mt-1">Minggu: Tutup</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <hr className="border-gray-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Barokah Ibu Digital Printing. Semua hak cipta dilindungi.
          </p>
          <div className="mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm mr-4 transition duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
