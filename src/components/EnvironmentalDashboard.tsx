import { useState } from 'react';
import { useApp } from '../App';
import { temperatureData, pollutionData, floodRiskData, environmentalIndicators } from '../mockData';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts';
import { Thermometer, Droplets, Wind, TrendingUp, TrendingDown, Minus, Activity, Waves } from 'lucide-react';

export function EnvironmentalDashboard() {
  const { dark, t, lang } = useApp();
  const [activeChart, setActiveChart] = useState<'temp' | 'pollution' | 'flood' | 'combined'>('temp');

  const cardStyle = {
    background: dark ? 'rgba(26,40,30,0.8)' : 'rgba(255,255,255,0.9)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 10px 40px rgba(0,0,0,0.05)',
  };

  const indicators = [
    { ...environmentalIndicators.temperature, icon: <Thermometer className="w-5 h-5" />, label: t('Temperature', 'درجة الحرارة'), color: '#ef4444' },
    { ...environmentalIndicators.humidity, icon: <Droplets className="w-5 h-5" />, label: t('Humidity', 'الرطوبة'), color: '#3b82f6' },
    { ...environmentalIndicators.airQuality, icon: <Wind className="w-5 h-5" />, label: t('Air Quality', 'جودة الهواء'), color: '#f59e0b' },
    { ...environmentalIndicators.groundwater, icon: <Waves className="w-5 h-5" />, label: t('Groundwater', 'المياه الجوفية'), color: '#06b6d4' },
    { ...environmentalIndicators.vibration, icon: <Activity className="w-5 h-5" />, label: t('Vibration', 'الاهتزاز'), color: '#8b5cf6' },
    { ...environmentalIndicators.uvIndex, icon: <TrendingUp className="w-5 h-5" />, label: t('UV Index', 'مؤشر الأشعة'), color: '#ec4899' },
  ];

  const trendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-3 h-3 text-red-400" />;
    if (trend === 'down') return <TrendingDown className="w-3 h-3 text-green-400" />;
    return <Minus className="w-3 h-3 text-yellow-400" />;
  };

  const chartTabs = [
    { key: 'temp' as const, label: t('Temperature & Humidity', 'الحرارة والرطوبة') },
    { key: 'pollution' as const, label: t('Pollution', 'التلوث') },
    { key: 'flood' as const, label: t('Flood Risk', 'خطر الفيضان') },
    { key: 'combined' as const, label: t('Combined Analysis', 'تحليل مشترك') },
  ];

  const textColor = dark ? '#e4d5b8' : '#3f2e1c';
  const gridColor = dark ? 'rgba(196,163,106,0.1)' : 'rgba(0,0,0,0.06)';

  return (
    <section id="dashboard" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
            style={{ background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)', color: dark ? '#c4a36a' : '#1a5632' }}>
            {t('Environmental Monitoring', 'المراقبة البيئية')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t('Live Environmental Indicators', 'المؤشرات البيئية المباشرة')}
          </h2>
          <p className="text-lg opacity-60 max-w-2xl mx-auto">
            {t('Real-time data from IoT sensors deployed across heritage zones.',
              'بيانات في الوقت الفعلي من أجهزة استشعار إنترنت الأشياء المنشورة عبر المناطق التراثية.')}
          </p>
        </div>

        {/* Indicator Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {indicators.map((ind, i) => (
            <div key={i} className="rounded-2xl p-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              style={cardStyle}>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg" style={{ background: `${ind.color}15`, color: ind.color }}>
                  {ind.icon}
                </div>
                <div className="flex items-center gap-1">
                  {trendIcon(ind.trend)}
                  <span className="text-xs opacity-60">{ind.change}</span>
                </div>
              </div>
              <div className="text-2xl font-black" style={{ color: ind.color }}>
                {ind.value}<span className="text-sm font-normal opacity-60">{ind.unit}</span>
              </div>
              <div className="text-xs opacity-50 mt-1">{ind.label}</div>
            </div>
          ))}
        </div>

        {/* Alert Banner */}
        <div className="rounded-2xl p-4 mb-8 flex items-center gap-4 flex-wrap"
          style={{
            background: dark ? 'rgba(239,68,68,0.1)' : 'rgba(239,68,68,0.05)',
            border: '1px solid rgba(239,68,68,0.3)',
          }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center animate-pulse"
            style={{ background: 'rgba(239,68,68,0.2)' }}>
            <Activity className="w-5 h-5 text-red-500" />
          </div>
          <div className="flex-1">
            <div className="font-bold text-red-500 text-sm">
              {t('⚠ FLOOD ALERT: Elevated groundwater levels detected near Bab Zuweila',
                '⚠ تنبيه فيضان: اكتشاف ارتفاع في مستويات المياه الجوفية بالقرب من باب زويلة')}
            </div>
            <div className="text-xs opacity-50 mt-1">{t('Last updated: 2 minutes ago', 'آخر تحديث: منذ دقيقتين')}</div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold text-red-500" style={{ background: 'rgba(239,68,68,0.15)' }}>
            {t('ACTIVE', 'نشط')}
          </span>
        </div>

        {/* Chart Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {chartTabs.map(tab => (
            <button key={tab.key}
              onClick={() => setActiveChart(tab.key)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
              style={{
                background: activeChart === tab.key
                  ? (dark ? 'rgba(196,163,106,0.2)' : 'rgba(26,86,50,0.1)')
                  : 'transparent',
                color: activeChart === tab.key
                  ? (dark ? '#c4a36a' : '#1a5632')
                  : (dark ? '#e4d5b880' : '#5f452980'),
                border: `1px solid ${activeChart === tab.key
                  ? (dark ? 'rgba(196,163,106,0.3)' : 'rgba(26,86,50,0.2)')
                  : 'transparent'}`,
              }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {activeChart === 'temp' && (
            <>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('Temperature Trend (°C)', 'اتجاه درجة الحرارة (°م)')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} />
                    <YAxis tick={{ fill: textColor, fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{ background: dark ? '#1a281e' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
                      labelStyle={{ color: textColor }}
                    />
                    <defs>
                      <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="temp" stroke="#ef4444" fill="url(#tempGrad)" strokeWidth={2} name={lang === 'ar' ? 'درجة الحرارة' : 'Temperature'} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('Humidity & Rainfall', 'الرطوبة وهطول الأمطار')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} />
                    <YAxis tick={{ fill: textColor, fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{ background: dark ? '#1a281e' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} name={lang === 'ar' ? 'الرطوبة %' : 'Humidity %'} />
                    <Line type="monotone" dataKey="rainfall" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} name={lang === 'ar' ? 'هطول الأمطار مم' : 'Rainfall mm'} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {activeChart === 'pollution' && (
            <>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('PM2.5 & PM10 Levels', 'مستويات PM2.5 و PM10')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={pollutionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} />
                    <YAxis tick={{ fill: textColor, fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: dark ? '#1a281e' : '#fff', border: 'none', borderRadius: 12 }} />
                    <Legend />
                    <Bar dataKey="pm25" fill="#f59e0b" radius={[4, 4, 0, 0]} name="PM2.5" />
                    <Bar dataKey="pm10" fill="#f97316" radius={[4, 4, 0, 0]} name="PM10" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('CO₂ Concentration (ppm)', 'تركيز ثاني أكسيد الكربون')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={pollutionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} />
                    <YAxis tick={{ fill: textColor, fontSize: 12 }} domain={[380, 460]} />
                    <Tooltip contentStyle={{ background: dark ? '#1a281e' : '#fff', border: 'none', borderRadius: 12 }} />
                    <defs>
                      <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="co2" stroke="#8b5cf6" fill="url(#co2Grad)" strokeWidth={2} name="CO₂" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {activeChart === 'flood' && (
            <>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('Flood Risk by Area', 'خطر الفيضان حسب المنطقة')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={floodRiskData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis type="number" tick={{ fill: textColor, fontSize: 12 }} domain={[0, 100]} />
                    <YAxis dataKey="area" type="category" tick={{ fill: textColor, fontSize: 11 }} width={100} />
                    <Tooltip contentStyle={{ background: dark ? '#1a281e' : '#fff', border: 'none', borderRadius: 12 }} />
                    <Bar dataKey="risk" radius={[0, 6, 6, 0]} name={lang === 'ar' ? 'مستوى الخطر' : 'Risk Level'}>
                      {floodRiskData.map((entry, idx) => (
                        <rect key={idx} fill={entry.risk > 70 ? '#ef4444' : entry.risk > 50 ? '#f97316' : entry.risk > 35 ? '#f59e0b' : '#22c55e'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('Heat Map Overlay', 'خريطة حرارية')}</h3>
                <div className="grid grid-cols-7 gap-1" style={{ aspectRatio: '7/5' }}>
                  {Array.from({ length: 35 }, (_, i) => {
                    const intensity = Math.sin(i * 0.5) * 0.3 + Math.cos(i * 0.3) * 0.2 + 0.5;
                    const r = Math.round(255 * Math.min(1, intensity * 1.5));
                    const g = Math.round(255 * Math.max(0, 1 - intensity * 1.5));
                    return (
                      <div key={i} className="rounded-sm transition-all duration-300 hover:scale-110"
                        style={{
                          background: `rgba(${r}, ${g}, 50, ${0.3 + intensity * 0.5})`,
                          aspectRatio: '1',
                        }}
                        title={`Zone ${i + 1}: ${Math.round(intensity * 100)}% risk`} />
                    );
                  })}
                </div>
                <div className="flex justify-between mt-3 text-xs opacity-50">
                  <span>{t('Low Risk', 'خطر منخفض')}</span>
                  <div className="flex-1 mx-4 h-2 rounded-full" style={{
                    background: 'linear-gradient(90deg, #22c55e, #f59e0b, #ef4444)',
                  }} />
                  <span>{t('High Risk', 'خطر مرتفع')}</span>
                </div>
              </div>
            </>
          )}

          {activeChart === 'combined' && (
            <>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('Multi-Factor Risk Radar', 'رادار المخاطر متعدد العوامل')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={[
                    { factor: t('Heat', 'حرارة'), value: 78, safe: 40 },
                    { factor: t('Flood', 'فيضان'), value: 65, safe: 30 },
                    { factor: t('Pollution', 'تلوث'), value: 72, safe: 35 },
                    { factor: t('Vibration', 'اهتزاز'), value: 45, safe: 25 },
                    { factor: t('Humidity', 'رطوبة'), value: 60, safe: 40 },
                    { factor: t('UV', 'أشعة'), value: 82, safe: 35 },
                  ]}>
                    <PolarGrid stroke={gridColor} />
                    <PolarAngleAxis dataKey="factor" tick={{ fill: textColor, fontSize: 11 }} />
                    <PolarRadiusAxis tick={{ fill: textColor, fontSize: 10 }} />
                    <Radar name={lang === 'ar' ? 'المستوى الحالي' : 'Current'} dataKey="value" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} strokeWidth={2} />
                    <Radar name={lang === 'ar' ? 'الحد الآمن' : 'Safe Limit'} dataKey="safe" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} strokeWidth={2} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-2xl p-6" style={cardStyle}>
                <h3 className="font-bold mb-4">{t('Environmental Impact Timeline', 'الجدول الزمني للأثر البيئي')}</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} />
                    <YAxis tick={{ fill: textColor, fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: dark ? '#1a281e' : '#fff', border: 'none', borderRadius: 12 }} />
                    <Legend />
                    <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2} name={lang === 'ar' ? 'حرارة' : 'Temp'} />
                    <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} name={lang === 'ar' ? 'رطوبة' : 'Humidity'} />
                    <Line type="monotone" dataKey="rainfall" stroke="#06b6d4" strokeWidth={2} name={lang === 'ar' ? 'أمطار' : 'Rain'} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
