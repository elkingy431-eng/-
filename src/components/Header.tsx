import { useState } from 'react';
import { useApp } from '../App';
import { Sun, Moon, Globe, Menu, X, Shield } from 'lucide-react';

export function Header() {
  const { lang, setLang, dark, setDark, t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#hero', label: t('Home', 'الرئيسية') },
    { href: '#map', label: t('Map', 'الخريطة') },
    { href: '#dashboard', label: t('Dashboard', 'لوحة البيانات') },
    { href: '#risk', label: t('Risk Assessment', 'تقييم المخاطر') },
    { href: '#report', label: t('Report', 'إبلاغ') },
    { href: '#mitigation', label: t('Mitigation', 'التخفيف') },
    { href: '#news', label: t('News', 'الأخبار') },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300"
      style={{
        background: dark ? 'rgba(15,26,20,0.92)' : 'rgba(250,246,240,0.92)',
        borderColor: dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)',
      }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1a5632, #c4a36a)' }}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold leading-tight" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
                {t('Heritage Risk Monitor', 'مراقبة مخاطر التراث')}
              </h1>
              <p className="text-xs opacity-60">{t('Historic Cairo', 'القاهرة التاريخية')}</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}
                className="px-3 py-2 text-sm rounded-lg transition-all duration-200 hover:scale-105"
                style={{
                  color: dark ? '#e4d5b8' : '#5f4529',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)';
                  e.currentTarget.style.color = dark ? '#c4a36a' : '#1a5632';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = dark ? '#e4d5b8' : '#5f4529';
                }}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)}
              className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
              style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="p-2 rounded-lg transition-all duration-200 hover:scale-110 flex items-center gap-1"
              style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              <Globe className="w-5 h-5" />
              <span className="text-xs font-bold">{lang === 'en' ? 'عر' : 'EN'}</span>
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg"
              style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden pb-4 border-t pt-3" style={{ borderColor: dark ? 'rgba(196,163,106,0.15)' : 'rgba(196,163,106,0.2)' }}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm rounded-lg transition-colors mb-1"
                style={{ color: dark ? '#e4d5b8' : '#5f4529' }}>
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
