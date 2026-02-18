import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../App';
import { historicalSites } from '../mockData';
import {
  X, MapPin, Clock, ExternalLink, Star, AlertTriangle,
  ChevronRight, Navigation, Landmark, Compass
} from 'lucide-react';

type HistoricalSite = (typeof historicalSites)[number];

const riskColors: Record<string, string> = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#f97316',
  critical: '#ef4444',
};

const riskLabels: Record<string, { en: string; ar: string }> = {
  low: { en: 'Low Risk', ar: 'خطر منخفض' },
  medium: { en: 'Medium Risk', ar: 'خطر متوسط' },
  high: { en: 'High Risk', ar: 'خطر مرتفع' },
  critical: { en: 'Critical Risk', ar: 'خطر حرج' },
};

function createMarkerIcon(riskLevel: string, isSelected: boolean): L.DivIcon {
  const color = riskColors[riskLevel] || '#888';
  const size = isSelected ? 34 : 26;
  const isCritical = riskLevel === 'critical';

  return L.divIcon({
    className: '',
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 3px 12px rgba(0,0,0,0.35);
      cursor: pointer;
      transition: all 0.3s ease;
      ${isSelected ? 'transform: scale(1.15);' : ''}
      ${isCritical ? 'animation: marker-pulse 2s ease-in-out infinite;' : ''}
    "></div>
    ${isSelected ? `<div style="
      position: absolute;
      top: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: ${size + 16}px;
      height: ${size + 16}px;
      border: 2px solid ${color};
      border-radius: 50%;
      opacity: 0.4;
      pointer-events: none;
    "></div>` : ''}`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -(size / 2 + 4)],
  });
}

function MapController({ lat, lng, zoom }: { lat: number; lng: number; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], zoom, { duration: 1.5 });
  }, [map, lat, lng, zoom]);
  return null;
}

export function InteractiveMap() {
  const { dark, t, lang } = useApp();
  const [selectedSite, setSelectedSite] = useState<HistoricalSite | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [infoTab, setInfoTab] = useState<'overview' | 'travel'>('overview');

  const filteredSites = filter === 'all'
    ? historicalSites
    : historicalSites.filter(s => s.riskLevel === filter);

  const mapCenter = selectedSite
    ? { lat: selectedSite.lat, lng: selectedSite.lng, zoom: 13 }
    : { lat: 27.0, lng: 30.5, zoom: 6 };

  const handleMarkerClick = (site: HistoricalSite) => {
    setSelectedSite(site);
    setInfoTab('overview');
  };

  const handleClose = () => {
    setSelectedSite(null);
  };

  const openDirections = (lat: number, lng: number) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`,
      '_blank'
    );
  };

  const openOnMap = (lat: number, lng: number, name: string) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodeURIComponent(name)}`,
      '_blank'
    );
  };

  const cardStyle = {
    background: dark ? 'rgba(26,40,30,0.85)' : 'rgba(255,255,255,0.95)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.3)' : '0 10px 40px rgba(0,0,0,0.08)',
  };

  const tileUrl = dark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  const filterOptions = [
    { key: 'all', label: t('All Sites', 'جميع المواقع'), color: dark ? '#c4a36a' : '#1a5632' },
    { key: 'low', label: t('Low', 'منخفض'), color: '#22c55e' },
    { key: 'medium', label: t('Medium', 'متوسط'), color: '#f59e0b' },
    { key: 'high', label: t('High', 'مرتفع'), color: '#f97316' },
    { key: 'critical', label: t('Critical', 'حرج'), color: '#ef4444' },
  ];

  return (
    <section id="map" className="py-20 px-4 sm:px-6" style={{
      background: dark ? 'rgba(15,26,20,0.5)' : 'rgba(250,246,240,0.5)',
    }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)',
              color: dark ? '#c4a36a' : '#1a5632',
            }}>
            <Compass className="w-4 h-4" />
            {t('Interactive Heritage Map', 'خريطة التراث التفاعلية')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t('Explore Egypt\'s Historical Areas', 'استكشف المناطق التاريخية في مصر')}
          </h2>
          <p className="text-lg opacity-60 max-w-2xl mx-auto">
            {t('Click on any marker to view detailed information about the heritage site and discover the best ways to travel there.',
              'انقر على أي علامة لعرض معلومات تفصيلية عن الموقع التراثي واكتشاف أفضل طرق السفر إليه.')}
          </p>
        </div>

        {/* Risk Filter Buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {filterOptions.map(f => (
            <button
              key={f.key}
              onClick={() => { setFilter(f.key); setSelectedSite(null); }}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2"
              style={{
                background: filter === f.key
                  ? `${f.color}18`
                  : 'transparent',
                border: `1.5px solid ${filter === f.key ? `${f.color}50` : 'transparent'}`,
                color: filter === f.key ? f.color : (dark ? '#e4d5b880' : '#5f452980'),
              }}>
              {f.key !== 'all' && (
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: f.color }} />
              )}
              {f.label}
              {f.key !== 'all' && (
                <span className="text-xs opacity-60">
                  ({historicalSites.filter(s => s.riskLevel === f.key).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Map + Panel Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden" style={cardStyle}>
              {/* Map Header Bar */}
              <div className="px-5 py-3 flex items-center justify-between border-b"
                style={{ borderColor: dark ? 'rgba(196,163,106,0.15)' : 'rgba(196,163,106,0.2)' }}>
                <div className="flex items-center gap-2">
                  <Landmark className="w-4 h-4" style={{ color: dark ? '#c4a36a' : '#1a5632' }} />
                  <span className="text-sm font-semibold">
                    {t('Heritage Sites of Egypt', 'المواقع التراثية في مصر')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs opacity-50">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  {t(`${filteredSites.length} sites visible`, `${filteredSites.length} مواقع مرئية`)}
                </div>
              </div>

              {/* Leaflet Map */}
              <MapContainer
                center={[27.0, 30.5]}
                zoom={6}
                style={{ height: '560px', width: '100%' }}
                scrollWheelZoom={true}
                zoomControl={true}
              >
                <TileLayer
                  key={dark ? 'dark' : 'light'}
                  url={tileUrl}
                  attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                />
                <MapController lat={mapCenter.lat} lng={mapCenter.lng} zoom={mapCenter.zoom} />

                {filteredSites.map(site => (
                  <Marker
                    key={site.id}
                    position={[site.lat, site.lng]}
                    icon={createMarkerIcon(site.riskLevel, selectedSite?.id === site.id)}
                    eventHandlers={{
                      click: () => handleMarkerClick(site),
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -4]} opacity={1}>
                      <div style={{ textAlign: 'center', lineHeight: 1.4 }}>
                        <div style={{ fontWeight: 700, fontSize: '13px' }}>
                          {site.emoji} {lang === 'ar' ? site.nameAr : site.name}
                        </div>
                        <div style={{
                          fontSize: '11px',
                          color: riskColors[site.riskLevel],
                          fontWeight: 600,
                          marginTop: '2px',
                        }}>
                          {lang === 'ar' ? riskLabels[site.riskLevel].ar : riskLabels[site.riskLevel].en}
                          {' · '}{site.riskScore}/100
                        </div>
                      </div>
                    </Tooltip>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Map Legend */}
            <div className="flex flex-wrap gap-4 sm:gap-6 mt-4 justify-center">
              {Object.entries(riskColors).map(([risk, color]) => (
                <div key={risk} className="flex items-center gap-2 text-sm">
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white"
                    style={{ background: color, boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
                  <span className="capitalize opacity-70">
                    {lang === 'ar' ? riskLabels[risk].ar : riskLabels[risk].en}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-1 space-y-4">
            {selectedSite ? (
              <div
                className="rounded-2xl overflow-hidden animate-slide-up"
                style={{
                  ...cardStyle,
                  borderColor: riskColors[selectedSite.riskLevel] + '40',
                  maxHeight: '620px',
                  display: 'flex',
                  flexDirection: 'column',
                }}>
                {/* Risk Color Banner */}
                <div className="h-1.5" style={{
                  background: `linear-gradient(90deg, ${riskColors[selectedSite.riskLevel]}, ${riskColors[selectedSite.riskLevel]}60)`,
                }} />

                {/* Site Header */}
                <div className="p-5 border-b flex-shrink-0"
                  style={{ borderColor: dark ? 'rgba(196,163,106,0.12)' : 'rgba(196,163,106,0.15)' }}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-3xl flex-shrink-0">{selectedSite.emoji}</span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-base leading-snug truncate">
                          {lang === 'ar' ? selectedSite.nameAr : selectedSite.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
                            style={{
                              background: riskColors[selectedSite.riskLevel] + '18',
                              color: riskColors[selectedSite.riskLevel],
                            }}>
                            <AlertTriangle className="w-3 h-3" />
                            {lang === 'ar' ? riskLabels[selectedSite.riskLevel].ar : riskLabels[selectedSite.riskLevel].en}
                          </span>
                          <span className="text-xs font-bold" style={{ color: riskColors[selectedSite.riskLevel] }}>
                            {selectedSite.riskScore}/100
                          </span>
                        </div>
                      </div>
                    </div>
                    <button onClick={handleClose}
                      className="p-1.5 rounded-lg hover:opacity-70 transition-opacity flex-shrink-0"
                      style={{
                        background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(0,0,0,0.05)',
                      }}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b flex-shrink-0"
                  style={{ borderColor: dark ? 'rgba(196,163,106,0.12)' : 'rgba(196,163,106,0.15)' }}>
                  {([
                    { key: 'overview' as const, label: t('Overview', 'نظرة عامة'), icon: <Star className="w-3.5 h-3.5" /> },
                    { key: 'travel' as const, label: t('How to Get There', 'كيفية الوصول'), icon: <Navigation className="w-3.5 h-3.5" /> },
                  ]).map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setInfoTab(tab.key)}
                      className="flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                      style={{
                        color: infoTab === tab.key
                          ? (dark ? '#c4a36a' : '#1a5632')
                          : (dark ? '#e4d5b860' : '#5f452960'),
                        borderBottom: infoTab === tab.key
                          ? `2px solid ${dark ? '#c4a36a' : '#1a5632'}`
                          : '2px solid transparent',
                        background: infoTab === tab.key
                          ? (dark ? 'rgba(196,163,106,0.06)' : 'rgba(26,86,50,0.03)')
                          : 'transparent',
                      }}>
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="p-5 space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                  {infoTab === 'overview' ? (
                    <>
                      {/* Description */}
                      <p className="text-sm leading-relaxed opacity-70">
                        {lang === 'ar' ? selectedSite.descriptionAr : selectedSite.description}
                      </p>

                      {/* Meta info */}
                      <div className="space-y-2.5">
                        {[
                          { label: t('Period', 'الفترة'), value: lang === 'ar' ? selectedSite.periodAr : selectedSite.period, icon: <Clock className="w-3.5 h-3.5" /> },
                          { label: t('Category', 'الفئة'), value: lang === 'ar' ? selectedSite.categoryAr : selectedSite.category, icon: <Landmark className="w-3.5 h-3.5" /> },
                          { label: 'UNESCO', value: lang === 'ar' ? selectedSite.unescoStatusAr : selectedSite.unescoStatus, icon: <Star className="w-3.5 h-3.5" /> },
                        ].map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl text-sm"
                            style={{
                              background: dark ? 'rgba(196,163,106,0.06)' : 'rgba(26,86,50,0.03)',
                            }}>
                            <span className="mt-0.5 flex-shrink-0 opacity-50">{item.icon}</span>
                            <div>
                              <span className="text-xs font-bold opacity-40 uppercase tracking-wider">{item.label}</span>
                              <div className="text-xs mt-0.5 opacity-80">{item.value}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Highlights */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider opacity-40 mb-2">
                          {t('Highlights', 'أبرز المعالم')}
                        </h4>
                        <div className="grid grid-cols-2 gap-1.5">
                          {(lang === 'ar' ? selectedSite.highlightsAr : selectedSite.highlights).map((h, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-xs p-2 rounded-lg"
                              style={{
                                background: dark ? 'rgba(196,163,106,0.06)' : 'rgba(26,86,50,0.03)',
                              }}>
                              <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: dark ? '#c4a36a' : '#1a5632' }} />
                              <span className="opacity-70 leading-tight">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Risk Gauge */}
                      <div className="p-3 rounded-xl"
                        style={{
                          background: `${riskColors[selectedSite.riskLevel]}08`,
                          border: `1px solid ${riskColors[selectedSite.riskLevel]}20`,
                        }}>
                        <div className="flex justify-between text-xs mb-2">
                          <span className="font-bold">{t('Risk Score', 'درجة الخطر')}</span>
                          <span className="font-black" style={{ color: riskColors[selectedSite.riskLevel] }}>
                            {selectedSite.riskScore}/100
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full overflow-hidden"
                          style={{ background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(0,0,0,0.05)' }}>
                          <div className="h-full rounded-full transition-all duration-1000"
                            style={{
                              width: `${selectedSite.riskScore}%`,
                              background: `linear-gradient(90deg, ${riskColors[selectedSite.riskLevel]}90, ${riskColors[selectedSite.riskLevel]})`,
                            }} />
                        </div>
                      </div>

                      {/* View on Map link */}
                      <button
                        onClick={() => openOnMap(selectedSite.lat, selectedSite.lng, lang === 'ar' ? selectedSite.nameAr : selectedSite.name)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02]"
                        style={{
                          background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(26,86,50,0.06)',
                          color: dark ? '#c4a36a' : '#1a5632',
                        }}>
                        <ExternalLink className="w-4 h-4" />
                        {t('View on Google Maps', 'عرض على خرائط جوجل')}
                      </button>
                    </>
                  ) : (
                    <>
                      {/* Distance from Cairo */}
                      <div className="p-3.5 rounded-xl flex items-center gap-3"
                        style={{
                          background: dark ? 'rgba(59,130,246,0.08)' : 'rgba(59,130,246,0.05)',
                          border: '1px solid rgba(59,130,246,0.15)',
                        }}>
                        <MapPin className="w-5 h-5 flex-shrink-0 text-blue-400" />
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider opacity-40">
                            {t('Distance from Cairo', 'المسافة من القاهرة')}
                          </div>
                          <div className="text-sm font-semibold mt-0.5">
                            {lang === 'ar' ? selectedSite.travel.distanceFromCairoAr : selectedSite.travel.distanceFromCairo}
                          </div>
                        </div>
                      </div>

                      {/* Nearest Airport */}
                      <div className="p-3.5 rounded-xl flex items-center gap-3"
                        style={{
                          background: dark ? 'rgba(139,92,246,0.08)' : 'rgba(139,92,246,0.05)',
                          border: '1px solid rgba(139,92,246,0.15)',
                        }}>
                        <span className="text-xl flex-shrink-0">✈️</span>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider opacity-40">
                            {t('Nearest Airport', 'أقرب مطار')}
                          </div>
                          <div className="text-sm font-semibold mt-0.5">
                            {lang === 'ar' ? selectedSite.travel.nearestAirportAr : selectedSite.travel.nearestAirport}
                          </div>
                        </div>
                      </div>

                      {/* Recommended Way - highlighted */}
                      <div className="p-3.5 rounded-xl"
                        style={{
                          background: dark ? 'rgba(34,197,94,0.1)' : 'rgba(34,197,94,0.06)',
                          border: '2px solid rgba(34,197,94,0.25)',
                        }}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm">⭐</span>
                          <span className="text-xs font-bold text-green-500 uppercase tracking-wider">
                            {t('Recommended', 'الطريقة المُوصى بها')}
                          </span>
                        </div>
                        <div className="text-sm font-bold mt-1">
                          {lang === 'ar' ? selectedSite.travel.bestWayAr : selectedSite.travel.bestWay}
                        </div>
                      </div>

                      {/* Transport Options */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider opacity-40 mb-3">
                          {t('All Transport Options', 'جميع خيارات النقل')}
                        </h4>
                        <div className="space-y-2">
                          {selectedSite.travel.transportOptions.map((option, i) => (
                            <div key={i} className="p-3 rounded-xl transition-all duration-200 hover:scale-[1.01]"
                              style={{
                                background: dark ? 'rgba(196,163,106,0.06)' : 'rgba(26,86,50,0.03)',
                                border: `1px solid ${dark ? 'rgba(196,163,106,0.1)' : 'rgba(26,86,50,0.06)'}`,
                              }}>
                              <div className="flex items-start gap-3">
                                <span className="text-xl mt-0.5 flex-shrink-0">{option.icon}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-bold">
                                      {lang === 'ar' ? option.modeAr : option.mode}
                                    </span>
                                    <span className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                                      style={{
                                        background: dark ? 'rgba(196,163,106,0.12)' : 'rgba(26,86,50,0.08)',
                                        color: dark ? '#c4a36a' : '#1a5632',
                                      }}>
                                      {option.duration}
                                    </span>
                                  </div>
                                  <p className="text-xs opacity-50 mt-1 leading-relaxed">
                                    {lang === 'ar' ? option.detailsAr : option.details}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Local Tips */}
                      <div className="p-3.5 rounded-xl"
                        style={{
                          background: dark ? 'rgba(245,158,11,0.08)' : 'rgba(245,158,11,0.05)',
                          border: '1px solid rgba(245,158,11,0.15)',
                        }}>
                        <div className="flex items-start gap-2.5">
                          <span className="text-lg flex-shrink-0">💡</span>
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
                              {t('Local Tips', 'نصائح محلية')}
                            </div>
                            <p className="text-xs opacity-70 leading-relaxed">
                              {lang === 'ar' ? selectedSite.travel.localTipsAr : selectedSite.travel.localTips}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Get Directions Button — always visible */}
                <div className="p-4 border-t flex-shrink-0"
                  style={{ borderColor: dark ? 'rgba(196,163,106,0.12)' : 'rgba(196,163,106,0.15)' }}>
                  <button
                    onClick={() => openDirections(selectedSite.lat, selectedSite.lng)}
                    className="w-full py-3.5 rounded-xl text-white font-bold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #1a5632, #3d8a55)' }}>
                    <Navigation className="w-4 h-4" />
                    {t('Get Directions', 'احصل على الاتجاهات')}
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </button>
                  <p className="text-center text-xs opacity-30 mt-2">
                    {t('Opens Google Maps with navigation', 'يفتح خرائط جوجل مع الملاحة')}
                  </p>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="rounded-2xl p-10 text-center" style={cardStyle}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                  style={{
                    background: dark ? 'rgba(196,163,106,0.1)' : 'rgba(26,86,50,0.06)',
                  }}>
                  <MapPin className="w-8 h-8 opacity-30" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  {t('Select a Heritage Site', 'اختر موقعاً تراثياً')}
                </h3>
                <p className="text-sm opacity-50 leading-relaxed mb-6">
                  {t('Click on any marker on the map to view detailed information about the site, its historical significance, and the best ways to travel there.',
                    'انقر على أي علامة على الخريطة لعرض معلومات تفصيلية عن الموقع وأهميته التاريخية وأفضل طرق السفر إليه.')}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {historicalSites.slice(0, 4).map(site => (
                    <button
                      key={site.id}
                      onClick={() => handleMarkerClick(site)}
                      className="p-2.5 rounded-xl text-left transition-all hover:scale-[1.03]"
                      style={{
                        background: dark ? 'rgba(196,163,106,0.06)' : 'rgba(26,86,50,0.03)',
                        border: `1px solid ${dark ? 'rgba(196,163,106,0.1)' : 'rgba(26,86,50,0.06)'}`,
                      }}>
                      <span className="text-lg">{site.emoji}</span>
                      <div className="font-semibold mt-1 truncate opacity-70" style={{ fontSize: '11px' }}>
                        {lang === 'ar' ? site.nameAr : site.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: t('Total Sites', 'إجمالي المواقع'),
                  value: String(historicalSites.length),
                  color: dark ? '#c4a36a' : '#1a5632',
                },
                {
                  label: t('Critical', 'حرج'),
                  value: String(historicalSites.filter(s => s.riskLevel === 'critical').length),
                  color: '#ef4444',
                },
                {
                  label: t('High Risk', 'خطر مرتفع'),
                  value: String(historicalSites.filter(s => s.riskLevel === 'high').length),
                  color: '#f97316',
                },
                {
                  label: t('UNESCO Listed', 'مُدرج باليونسكو'),
                  value: String(historicalSites.filter(s => s.unescoStatus.includes('World Heritage') || s.unescoStatus.includes('تراث عالمي')).length),
                  color: '#3b82f6',
                },
              ].map((stat, i) => (
                <div key={i} className="p-3.5 rounded-xl text-center transition-all hover:scale-[1.03]"
                  style={cardStyle}>
                  <div className="text-2xl font-black" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-xs opacity-50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
