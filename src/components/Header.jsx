import { useState, useEffect } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Услуги', href: '#services' },
    { label: 'Калькулятор', href: '#calculator' },
    { label: 'Портфолио', href: '#portfolio' },
    { label: 'Отзывы', href: '#trust' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-navy/95 backdrop-blur-sm shadow-lg shadow-navy/50 border-b border-navy-border' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Логотип */}
          <a href="#" className="flex-shrink-0">
            <img
              src="/logo.png"
              alt="Mirzoev Remont"
              className="h-10 w-auto transition-all duration-300"
            />
          </a>

          {/* Навигация */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}
                className="text-sm tracking-wide transition-colors duration-200 text-white/60 hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Телефон + CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+79384089052"
              className="text-sm font-medium transition-colors text-white/80 hover:text-white">
              +7 (938) 408-90-52
            </a>
            <a href="#contact"
              className="text-sm font-medium px-5 py-2.5 border border-blue text-blue hover:bg-blue hover:text-white transition-all duration-200">
              Получить расчёт
            </a>
          </div>

          {/* Бургер */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 flex flex-col gap-1.5">
            <span className="block w-6 h-px bg-white transition-all" />
            <span className="block w-6 h-px bg-white transition-all" />
            <span className="block w-4 h-px bg-white transition-all" />
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <div className="md:hidden bg-navy-mid border-t border-navy-border px-6 pb-6">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className="block py-3 text-white/60 border-b border-navy-border text-sm tracking-wide hover:text-white">
              {link.label}
            </a>
          ))}
          <a href="tel:+79384089052" className="block py-3 text-silver font-medium text-sm">
            +7 (938) 408-90-52
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}
            className="block mt-3 text-center bg-blue text-white text-sm font-medium py-3">
            Получить расчёт
          </a>
        </div>
      )}
    </header>
  )
}
