import { useApp } from '../App';
import { ChevronDown, Activity, MapPin, AlertTriangle } from 'lucide-react';

export function HeroSection() {
  const { dark, t } = useApp();

  const stats = [
    { icon: <MapPin className="w-5 h-5" />, value: '47', label: t('Sites Monitored', 'مواقع مراقبة') },
    { icon: <Activity className="w-5 h-5" />, value: '156', label: t('Active Sensors', 'مستشعر نشط') },
    { icon: <AlertTriangle className="w-5 h-5" />, value: '12', label: t('Active Alerts', 'تنبيه نشط') },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Islamic pattern background */}
      <div className={`absolute inset-0 ${dark ? 'islamic-pattern-dark' : 'islamic-pattern'}`} />

      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{
        background: dark
          ? 'radial-gradient(ellipse at 30% 50%, rgba(26,86,50,0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(196,163,106,0.15) 0%, transparent 50%)'
          : 'radial-gradient(ellipse at 30% 50%, rgba(26,86,50,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(196,163,106,0.12) 0%, transparent 50%)',
      }} />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full animate-float opacity-20"
        style={{ background: 'radial-gradient(circle, #c4a36a, transparent)', animationDelay: '0s' }} />
      <div className="absolute bottom-32 right-16 w-24 h-24 rounded-full animate-float opacity-15"
        style={{ background: 'radial-gradient(circle, #1a5632, transparent)', animationDelay: '2s' }} />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full animate-float opacity-10"
        style={{ background: 'radial-gradient(circle, #c4a36a, transparent)', animationDelay: '4s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-8 animate-slide-up"
          style={{
            background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)',
            border: `1px solid ${dark ? 'rgba(196,163,106,0.3)' : 'rgba(26,86,50,0.15)'}`,
            color: dark ? '#c4a36a' : '#1a5632',
          }}>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          {t('Live Monitoring Active', 'المراقبة المباشرة نشطة')}
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-6 animate-slide-up"
          style={{ animationDelay: '0.2s', opacity: 0 }}>
          <span style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
            {t('Heritage Risk', 'مخاطر التراث')}
          </span>
          <br />
          <span style={{ color: dark ? '#e4d5b8' : '#3f2e1c' }}>
            {t('Monitoring Platform', 'منصة المراقبة')}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl mb-4 max-w-3xl mx-auto animate-slide-up font-light"
          style={{ animationDelay: '0.4s', opacity: 0, color: dark ? '#a3ceaf' : '#3d8a55' }}>
          {t('Historic Cairo, Fustat, Souq Al-Silah & the Religious Complex',
            'القاهرة التاريخية، الفسطاط، سوق السلاح والمجمع الديني')}
        </p>

        {/* Mission Statement */}
        <p className="text-base sm:text-lg mb-12 max-w-2xl mx-auto animate-slide-up opacity-70"
          style={{ animationDelay: '0.6s', opacity: 0 }}>
          {t('Protecting Egypt\'s invaluable heritage through advanced environmental monitoring, AI-driven risk assessment, and community-powered preservation.',
            'حماية تراث مصر الذي لا يقدر بثمن من خلال المراقبة البيئية المتقدمة وتقييم المخاطر بالذكاء الاصطناعي والحفاظ المدعوم من المجتمع.')}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto mb-12 animate-slide-up"
          style={{ animationDelay: '0.8s', opacity: 0 }}>
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-4 rounded-2xl transition-all duration-300 hover:scale-105"
              style={{
                background: dark ? 'rgba(196,163,106,0.08)' : 'rgba(26,86,50,0.05)',
                border: `1px solid ${dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.1)'}`,
              }}>
              <div className="flex justify-center mb-2" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
                {stat.icon}
              </div>
              <div className="text-2xl sm:text-3xl font-black" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
                {stat.value}
              </div>
              <div className="text-xs opacity-60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up"
          style={{ animationDelay: '1s', opacity: 0 }}>
          <a href="#dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{ background: 'linear-gradient(135deg, #1a5632, #3d8a55)' }}>
            {t('View Dashboard', 'عرض لوحة البيانات')}
          </a>
          <a href="#report"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            style={{
              border: `2px solid ${dark ? '#c4a36a' : '#1a5632'}`,
              color: dark ? '#c4a36a' : '#1a5632',
            }}>
            {t('Report Incident', 'إبلاغ عن حادث')}
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 opacity-40" />
        </div>
      </div>
    </section>
  );
}
