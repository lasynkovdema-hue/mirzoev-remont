export default function Footer() {
  return (
    <footer className="bg-navy border-t border-navy-border py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          <div>
            <img src="/logo.png" alt="Mirzoev Remont"
              className="h-12 w-auto mb-4"
            />
            <p className="text-white/30 text-xs leading-relaxed">
              Ремонт квартир в Краснодаре.<br />
              Ремонт под ключ с гарантией.
            </p>
          </div>

          <div>
            <p className="text-xs text-white/30 tracking-widest uppercase mb-4">Услуги</p>
            <ul className="space-y-2">
              {['Косметический ремонт', 'Капитальный ремонт', 'Ремонт под ключ', 'Отделочные работы'].map(s => (
                <li key={s}>
                  <a href="#services" className="text-white/40 hover:text-blue-light text-xs transition-colors tracking-wide">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs text-white/30 tracking-widest uppercase mb-4">Контакты</p>
            <div className="space-y-2">
              <a href="tel:+79384089052" className="block text-white/50 hover:text-white text-xs transition-colors">
                +7 (938) 408-90-52
              </a>
              <p className="text-white/30 text-xs">Краснодар</p>
              <p className="text-white/30 text-xs">Пн–Сб: 8:00 – 20:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-border pt-6 flex flex-col sm:flex-row justify-between gap-2">
          <p className="text-white/20 text-xs">© {new Date().getFullYear()} Mirzoev Remont</p>
          <p className="text-white/10 text-xs">Ремонт квартир · Краснодар</p>
        </div>
      </div>
    </footer>
  )
}
