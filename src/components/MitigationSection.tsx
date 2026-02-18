import { useState } from 'react';
import { useApp } from '../App';
import { mitigationStrategies } from '../mockData';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';

export function MitigationSection() {
  const { dark, t, lang } = useApp();
  const [sliderPos, setSliderPos] = useState(50);
  const [activeStrategy, setActiveStrategy] = useState(0);

  const cardStyle = {
    background: dark ? 'rgba(26,40,30,0.8)' : 'rgba(255,255,255,0.9)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 10px 40px rgba(0,0,0,0.05)',
  };

  const timelineItems = [
    { year: '2024 Q1', title: t('Assessment & Planning', 'التقييم والتخطيط'), done: true },
    { year: '2024 Q2', title: t('Sensor Deployment', 'نشر المستشعرات'), done: true },
    { year: '2024 Q3', title: t('Digital Twin Creation', 'إنشاء التوأم الرقمي'), done: true },
    { year: '2024 Q4', title: t('Smart Drainage Phase 1', 'التصريف الذكي المرحلة 1'), done: false },
    { year: '2025 Q1', title: t('AI Model Training', 'تدريب نموذج الذكاء'), done: false },
    { year: '2025 Q2', title: t('Full System Integration', 'تكامل النظام الكامل'), done: false },
  ];

  return (
    <section id="mitigation" className="py-20 px-4 sm:px-6" style={{
      background: dark ? 'rgba(15,26,20,0.5)' : 'rgba(250,246,240,0.5)',
    }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
            style={{ background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)', color: dark ? '#c4a36a' : '#1a5632' }}>
            {t('Smart Solutions', 'حلول ذكية')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t('Mitigation Strategies', 'استراتيجيات التخفيف')}
          </h2>
          <p className="text-lg opacity-60 max-w-2xl mx-auto">
            {t('Creative technology-driven approaches to protect and preserve heritage structures.',
              'مناهج إبداعية مدفوعة بالتكنولوجيا لحماية وحفظ المباني التراثية.')}
          </p>
        </div>

        {/* Strategy Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mitigationStrategies.map((strategy, i) => (
            <div key={strategy.id}
              onClick={() => setActiveStrategy(i)}
              className={`rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 ${activeStrategy === i ? 'ring-2' : ''}`}
              style={{
                ...cardStyle,
                '--tw-ring-color': dark ? '#c4a36a' : '#1a5632',
              } as React.CSSProperties}>
              <div className="text-4xl mb-4">{strategy.icon}</div>
              <h3 className="font-bold mb-2">{lang === 'ar' ? strategy.titleAr : strategy.title}</h3>
              <p className="text-sm opacity-60 mb-4 line-clamp-3">
                {lang === 'ar' ? strategy.descriptionAr : strategy.description}
              </p>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>{strategy.status}</span>
                  <span className="font-bold">{strategy.progress}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(0,0,0,0.05)' }}>
                  <div className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${strategy.progress}%`,
                      background: 'linear-gradient(90deg, #1a5632, #c4a36a)',
                    }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Before/After Slider */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5" style={{ color: dark ? '#c4a36a' : '#1a5632' }} />
                {t('Before / After Restoration', 'قبل / بعد الترميم')}
              </h3>
              <p className="text-sm opacity-50 mb-4">
                {t('Drag the slider to compare restoration progress', 'اسحب المنزلق للمقارنة بين قبل وبعد الترميم')}
              </p>
            </div>
            <div className="relative h-64 overflow-hidden cursor-ew-resize select-none"
              onMouseMove={(e) => {
                if (e.buttons === 1) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pos = ((e.clientX - rect.left) / rect.width) * 100;
                  setSliderPos(Math.max(5, Math.min(95, pos)));
                }
              }}
              onTouchMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
                setSliderPos(Math.max(5, Math.min(95, pos)));
              }}>
              {/* "Before" side */}
              <div className="absolute inset-0 flex items-center justify-center"
                style={{ background: dark ? '#1a1008' : '#e8d5b0' }}>
                <div className="text-center">
                  <div className="text-6xl mb-3">🏚️</div>
                  <span className="text-sm font-bold px-3 py-1 rounded-full"
                    style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}>
                    {t('Before Restoration', 'قبل الترميم')}
                  </span>
                  <div className="mt-2 text-xs opacity-50">{t('Visible damage • Erosion • Cracks', 'أضرار مرئية • تآكل • تشققات')}</div>
                </div>
              </div>
              {/* "After" side */}
              <div className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: dark ? '#0b2f1a' : '#d0e6d8',
                  clipPath: `inset(0 0 0 ${sliderPos}%)`,
                }}>
                <div className="text-center">
                  <div className="text-6xl mb-3">🕌</div>
                  <span className="text-sm font-bold px-3 py-1 rounded-full"
                    style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>
                    {t('After Restoration', 'بعد الترميم')}
                  </span>
                  <div className="mt-2 text-xs opacity-50">{t('Restored • Preserved • Protected', 'مرمم • محفوظ • محمي')}</div>
                </div>
              </div>
              {/* Slider line */}
              <div className="absolute top-0 bottom-0 w-1 z-10 pointer-events-none"
                style={{ left: `${sliderPos}%`, background: 'white', boxShadow: '0 0 10px rgba(0,0,0,0.3)' }}>
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <ChevronLeft className="w-3 h-3 text-gray-600" />
                  <ChevronRight className="w-3 h-3 text-gray-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Restoration Timeline */}
          <div className="rounded-2xl p-6" style={cardStyle}>
            <h3 className="font-bold text-lg mb-6">
              {t('Restoration Timeline', 'الجدول الزمني للترميم')}
            </h3>
            <div className="space-y-4">
              {timelineItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all duration-300 ${item.done ? 'scale-110' : ''}`}
                      style={{
                        borderColor: item.done ? '#22c55e' : dark ? 'rgba(196,163,106,0.3)' : 'rgba(196,163,106,0.5)',
                        background: item.done ? '#22c55e' : 'transparent',
                      }} />
                    {i < timelineItems.length - 1 && (
                      <div className="w-0.5 h-8 mt-1" style={{
                        background: item.done ? '#22c55e' : dark ? 'rgba(196,163,106,0.15)' : 'rgba(196,163,106,0.3)',
                      }} />
                    )}
                  </div>
                  <div className={`flex-1 pb-4 ${!item.done ? 'opacity-50' : ''}`}>
                    <div className="text-xs font-bold mb-1" style={{ color: item.done ? '#22c55e' : (dark ? '#c4a36a' : '#1a5632') }}>
                      {item.year}
                    </div>
                    <div className="text-sm font-medium">{item.title}</div>
                  </div>
                  {item.done && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                      style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}>
                      ✓
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
