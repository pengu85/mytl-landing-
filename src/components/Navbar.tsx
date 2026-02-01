import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      setIsScrolled(currentScrollY > 50)

      // 스크롤 방향 감지: 아래로 스크롤 시 보이기, 위로 스크롤 시 숨기기
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // 아래로 스크롤 중
        setIsVisible(true)
      } else {
        // 위로 스크롤 중 또는 최상단
        setIsVisible(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // UrgencyBanner 상태 감지
  useEffect(() => {
    const checkBannerStatus = () => {
      const closed = sessionStorage.getItem('urgencyBannerClosed')
      setBannerVisible(!closed)
    }
    checkBannerStatus()

    // sessionStorage 변경 감지를 위한 interval
    const interval = setInterval(checkBannerStatus, 500)
    return () => clearInterval(interval)
  }, [])

  const navLinks = [
    { name: '서비스 소개', href: '#solution' },
    { name: '가격', href: '#pricing' },
    { name: '사전신청 혜택', href: '#earlybird' },
    { name: 'FAQ', href: '#faq' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        bannerVisible ? 'top-[46px]' : 'top-0'
      } ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className={`flex items-center transition-all hover:scale-105 ${
              !isScrolled ? 'bg-white rounded-xl px-3 py-1.5 shadow-lg' : ''
            }`}
          >
            <img
              src="/logo.png"
              alt="수학비서"
              className="h-7 md:h-8 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isScrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#cta"
              className="btn-accent text-sm py-2 px-6"
            >
              사전신청하기
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-dark' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-dark' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white rounded-2xl shadow-xl mb-4 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#cta"
                className="block w-full text-center btn-accent py-3 mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                사전신청하기
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

export default Navbar
