import { useState } from 'react';
import { useApp } from '../App';
import { riskSites } from '../mockData';
import { AlertTriangle, CheckCircle, AlertCircle, Brain, Building2, Leaf, ChevronDown, ChevronUp } from 'lucide-react';

const riskConfig = {
  low: { color: '#22c55e', bg: 'rgba(34,197,94,0.12)', label: 'Low', labelAr: 'منخفض', icon: <CheckCircle className="w-5 h-5" /> },
  medium: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', label: 'Medium', labelAr: 'متوسط', icon: <AlertCircle className="w-5 h-5" /> },
  high: { color: '#f97316', bg: 'rgba(249,115,22,0.12)', label: 'High', labelAr: 'مرتفع', icon: <AlertTriangle className="w-5 h-5" /> },
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', label: 'Critical', labelAr: 'حرج', icon: <AlertTriangle className="w-5 h-5" /> },
};

export function RiskAssessment() {
  const { dark, t, lang } = useApp();
  const [expandedSite, setExpandedSite] = useState<number | null>(null);
  const [filterRisk, setFilterRisk] = useState<string>('all');

  const filteredSites = filterRisk === 'all' ? riskSites : riskSites.filter(s => s.risk === filterRisk);

  const cardStyle = {
    background: dark ? 'rgba(26,40,30,0.8)' : 'rgba(255,255,255,0.9)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 10px 40px rgba(0,0,0,0.05)',
  };

  return (
    <section id="risk" className="py-20 px-4 sm:px-6" style={{
      background: dark ? 'rgba(15,26,20,0.5)' : 'rgba(250,246,240,0.5)',
    }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
            style={{ background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)', color: dark ? '#c4a36a' : '#1a5632' }}>
            {t('AI-Powered Analysis', 'تحليل بالذكاء الاصطناعي')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t('Risk Assessment', 'تقييم المخاطر')}
          </h2>
          <p className="text-lg opacity-60 max-w-2xl mx-auto">
            {t('Color-coded risk levels with AI predictive scoring for each heritage site.',
              'مستويات مخاطر مرمزة بالألوان مع تسجيل تنبؤي بالذكاء الاصطناعي لكل موقع تراثي.')}
          </p>
        </div>

        {/* Risk Level Legend */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <button onClick={() => setFilterRisk('all')}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: filterRisk === 'all' ? (dark ? 'rgba(196,163,106,0.2)' : 'rgba(26,86,50,0.1)') : 'transparent',
              border: `1px solid ${filterRisk === 'all' ? (dark ? 'rgba(196,163,106,0.3)' : 'rgba(26,86,50,0.2)') : 'transparent'}`,
              color: dark ? '#c4a36a' : '#1a5632',
            }}>
            {t('All', 'الكل')}
          </button>
          {(['low', 'medium', 'high', 'critical'] as const).map(risk => (
            <button key={risk} onClick={() => setFilterRisk(risk)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2"
              style={{
                background: filterRisk === risk ? riskConfig[risk].bg : 'transparent',
                border: `1px solid ${filterRisk === risk ? riskConfig[risk].color + '40' : 'transparent'}`,
                color: riskConfig[risk].color,
              }}>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: riskConfig[risk].color }} />
              {lang === 'ar' ? riskConfig[risk].labelAr : riskConfig[risk].label}
            </button>
          ))}
        </div>

        {/* Site Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSites.map((site) => {
            const config = riskConfig[site.risk];
            const isExpanded = expandedSite === site.id;

            return (
              <div key={site.id}
                className="rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1"
                style={{
                  ...cardStyle,
                  borderColor: config.color + '30',
                }}>
                {/* Risk banner */}
                <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${config.color}, ${config.color}60)` }} />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg mb-1">{lang === 'ar' ? site.nameAr : site.name}</h3>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{ background: config.bg, color: config.color }}>
                        {config.icon}
                        {lang === 'ar' ? config.labelAr : config.label}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black" style={{ color: config.color }}>{site.score}</div>
                      <div className="text-xs opacity-40">/100</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm opacity-60 mb-4">{lang === 'ar' ? site.descriptionAr : site.description}</p>

                  {/* Progress bars */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="flex items-center gap-1"><Building2 className="w-3 h-3" /> {t('Structural', 'هيكلي')}</span>
                        <span className="font-bold">{site.structural}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(0,0,0,0.05)' }}>
                        <div className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${site.structural}%`,
                            background: site.structural > 70 ? '#ef4444' : site.structural > 50 ? '#f59e0b' : '#22c55e',
                          }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="flex items-center gap-1"><Leaf className="w-3 h-3" /> {t('Environmental', 'بيئي')}</span>
                        <span className="font-bold">{site.environmental}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(0,0,0,0.05)' }}>
                        <div className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${site.environmental}%`,
                            background: site.environmental > 70 ? '#ef4444' : site.environmental > 50 ? '#f59e0b' : '#22c55e',
                          }} />
                      </div>
                    </div>
                  </div>

                  {/* AI Score */}
                  <button onClick={() => setExpandedSite(isExpanded ? null : site.id)}
                    className="w-full flex items-center justify-between p-3 rounded-xl text-sm transition-all"
                    style={{
                      background: dark ? 'rgba(139,92,246,0.08)' : 'rgba(139,92,246,0.05)',
                      border: '1px solid rgba(139,92,246,0.15)',
                    }}>
                    <span className="flex items-center gap-2 text-purple-400 font-semibold">
                      <Brain className="w-4 h-4" />
                      {t('AI Prediction', 'تنبؤ الذكاء الاصطناعي')}: <span className="text-purple-300 font-black">{site.aiPrediction}</span>
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 opacity-50" /> : <ChevronDown className="w-4 h-4 opacity-50" />}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 p-3 rounded-xl text-xs space-y-2 animate-slide-up"
                      style={{
                        background: dark ? 'rgba(139,92,246,0.05)' : 'rgba(139,92,246,0.03)',
                        border: '1px solid rgba(139,92,246,0.1)',
                      }}>
                      <div className="flex justify-between">
                        <span>{t('6-Month Forecast', 'توقعات 6 أشهر')}</span>
                        <span className="font-bold text-purple-400">+{Math.round(site.aiPrediction * 0.08)}pts</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t('Degradation Rate', 'معدل التدهور')}</span>
                        <span className="font-bold text-orange-400">{(site.aiPrediction * 0.12).toFixed(1)}%/yr</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t('Intervention Urgency', 'إلحاح التدخل')}</span>
                        <span className="font-bold" style={{ color: config.color }}>
                          {site.risk === 'critical' ? t('Immediate', 'فوري') : site.risk === 'high' ? t('High', 'مرتفع') : t('Moderate', 'معتدل')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t('Confidence Level', 'مستوى الثقة')}</span>
                        <span className="font-bold text-green-400">{85 + Math.floor(Math.random() * 10)}%</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
