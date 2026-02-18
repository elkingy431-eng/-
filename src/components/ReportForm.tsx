import { useState, useRef } from 'react';
import { useApp } from '../App';
import { Upload, MapPin, Camera, Send, CheckCircle, X, FileImage } from 'lucide-react';

export function ReportForm() {
  const { dark, t } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [pinLocation, setPinLocation] = useState<{ x: number; y: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const cardStyle = {
    background: dark ? 'rgba(26,40,30,0.8)' : 'rgba(255,255,255,0.9)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 10px 40px rgba(0,0,0,0.05)',
  };

  const inputStyle = {
    background: dark ? 'rgba(15,26,20,0.6)' : 'rgba(250,246,240,0.6)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    color: dark ? '#e4d5b8' : '#3f2e1c',
  };

  const categories = [
    { value: 'structural', label: t('Structural Damage', 'ضرر هيكلي') },
    { value: 'flooding', label: t('Flooding', 'فيضان') },
    { value: 'pollution', label: t('Pollution', 'تلوث') },
    { value: 'vandalism', label: t('Vandalism', 'تخريب') },
    { value: 'erosion', label: t('Erosion', 'تآكل') },
    { value: 'other', label: t('Other', 'أخرى') },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const names = Array.from(e.dataTransfer.files).map(f => f.name);
      setFiles(prev => [...prev, ...names]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const names = Array.from(e.target.files).map(f => f.name);
      setFiles(prev => [...prev, ...names]);
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPinLocation({ x, y });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFiles([]);
      setCategory('');
      setPinLocation(null);
    }, 4000);
  };

  if (submitted) {
    return (
      <section id="report" className="py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="rounded-3xl p-12 animate-slide-up" style={cardStyle}>
            <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6"
              style={{ background: 'rgba(34,197,94,0.15)' }}>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-2xl font-black mb-4 text-green-500">
              {t('Report Submitted Successfully!', 'تم إرسال البلاغ بنجاح!')}
            </h3>
            <p className="opacity-60 mb-2">
              {t('Your incident report has been received and will be reviewed by our heritage monitoring team.',
                'تم استلام بلاغ الحادث الخاص بك وسيتم مراجعته من قبل فريق مراقبة التراث.')}
            </p>
            <p className="text-sm opacity-40">
              {t('Reference #: HRM-2024-', 'رقم المرجع: HRM-2024-')}{Math.floor(Math.random() * 9000) + 1000}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="report" className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
            style={{ background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)', color: dark ? '#c4a36a' : '#1a5632' }}>
            {t('Community Reporting', 'إبلاغ المجتمع')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t('Report an Incident', 'الإبلاغ عن حادث')}
          </h2>
          <p className="text-lg opacity-60 max-w-2xl mx-auto">
            {t('Help protect our heritage by reporting any observed damage, risks, or concerns.',
              'ساعد في حماية تراثنا من خلال الإبلاغ عن أي أضرار أو مخاطر أو مخاوف ملحوظة.')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
          {/* Left column */}
          <div className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold mb-2">{t('Incident Category', 'فئة الحادث')} *</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map(cat => (
                  <button key={cat.value} type="button"
                    onClick={() => setCategory(cat.value)}
                    className="p-3 rounded-xl text-sm font-medium transition-all duration-200"
                    style={{
                      background: category === cat.value
                        ? (dark ? 'rgba(196,163,106,0.2)' : 'rgba(26,86,50,0.1)')
                        : (dark ? 'rgba(15,26,20,0.6)' : 'rgba(250,246,240,0.6)'),
                      border: `1px solid ${category === cat.value
                        ? (dark ? '#c4a36a' : '#1a5632')
                        : (dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)')}`,
                      color: category === cat.value ? (dark ? '#c4a36a' : '#1a5632') : undefined,
                    }}>
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-semibold mb-2">{t('Report Title', 'عنوان البلاغ')} *</label>
              <input type="text" required placeholder={t('Brief description of the incident...', 'وصف موجز للحادث...')}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 transition-all"
                style={{
                  ...inputStyle,
                  '--tw-ring-color': dark ? '#c4a36a40' : '#1a563240',
                } as React.CSSProperties} />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold mb-2">{t('Detailed Description', 'الوصف التفصيلي')}</label>
              <textarea rows={4} placeholder={t('Provide details about what you observed...', 'قدم تفاصيل عما لاحظته...')}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 resize-none transition-all"
                style={{
                  ...inputStyle,
                  '--tw-ring-color': dark ? '#c4a36a40' : '#1a563240',
                } as React.CSSProperties} />
            </div>

            {/* Severity */}
            <div>
              <label className="block text-sm font-semibold mb-2">{t('Severity Level', 'مستوى الخطورة')}</label>
              <div className="flex gap-2">
                {[
                  { level: t('Low', 'منخفض'), color: '#22c55e' },
                  { level: t('Medium', 'متوسط'), color: '#f59e0b' },
                  { level: t('High', 'مرتفع'), color: '#f97316' },
                  { level: t('Critical', 'حرج'), color: '#ef4444' },
                ].map(s => (
                  <label key={s.level} className="flex-1 p-3 rounded-xl text-center text-xs font-semibold cursor-pointer transition-all hover:scale-105"
                    style={{
                      background: `${s.color}15`,
                      border: `1px solid ${s.color}30`,
                      color: s.color,
                    }}>
                    <input type="radio" name="severity" value={s.level} className="sr-only" />
                    {s.level}
                  </label>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">{t('Your Name', 'اسمك')}</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">{t('Email', 'البريد الإلكتروني')}</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                <Camera className="w-4 h-4 inline-block mr-1" />
                {t('Upload Images', 'رفع الصور')}
              </label>
              <div
                className={`rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${dragActive ? 'scale-[1.02]' : ''}`}
                style={{
                  ...inputStyle,
                  borderWidth: '2px',
                  borderStyle: 'dashed',
                  borderColor: dragActive ? (dark ? '#c4a36a' : '#1a5632') : (dark ? 'rgba(196,163,106,0.3)' : 'rgba(196,163,106,0.4)'),
                  background: dragActive ? (dark ? 'rgba(196,163,106,0.08)' : 'rgba(26,86,50,0.05)') : inputStyle.background,
                }}
                onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag}
                onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}>
                <Upload className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm font-medium mb-1">
                  {t('Drag & drop images here', 'اسحب وأفلت الصور هنا')}
                </p>
                <p className="text-xs opacity-40">
                  {t('or click to browse (JPG, PNG, max 10MB)', 'أو انقر للتصفح (JPG, PNG, أقصى 10MB)')}
                </p>
                <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={handleFileSelect} />
              </div>

              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((name, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg text-sm" style={inputStyle}>
                      <FileImage className="w-4 h-4 opacity-50" />
                      <span className="flex-1 truncate text-xs">{name}</span>
                      <button type="button" onClick={() => setFiles(f => f.filter((_, idx) => idx !== i))}>
                        <X className="w-4 h-4 opacity-40 hover:opacity-100" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pin Location */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                <MapPin className="w-4 h-4 inline-block mr-1" />
                {t('Pin Location on Map', 'تحديد الموقع على الخريطة')}
              </label>
              <div ref={mapRef} className="rounded-2xl overflow-hidden relative cursor-crosshair"
                style={{ ...inputStyle, aspectRatio: '16/9' }}
                onClick={handleMapClick}>
                {/* Mini map */}
                <svg viewBox="0 0 100 56" className="w-full h-full">
                  <rect width="100" height="56" fill={dark ? 'rgba(15,26,20,0.8)' : 'rgba(240,232,216,0.8)'} />
                  <path d="M8 0Q12 15 10 28Q8 40 12 56" fill="none" stroke={dark ? 'rgba(100,160,200,0.2)' : 'rgba(59,130,246,0.15)'} strokeWidth="2" />
                  {/* Grid */}
                  {Array.from({ length: 10 }, (_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 5.6} x2="100" y2={i * 5.6}
                      stroke={dark ? 'rgba(196,163,106,0.05)' : 'rgba(0,0,0,0.03)'} />
                  ))}
                  {Array.from({ length: 10 }, (_, i) => (
                    <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="56"
                      stroke={dark ? 'rgba(196,163,106,0.05)' : 'rgba(0,0,0,0.03)'} />
                  ))}
                  <text x="50" y="28" textAnchor="middle" fill={dark ? 'rgba(196,163,106,0.2)' : 'rgba(26,86,50,0.15)'} fontSize="4">
                    {t('Click to place pin', 'انقر لوضع الدبوس')}
                  </text>
                </svg>
                {pinLocation && (
                  <div className="absolute animate-bounce" style={{
                    left: `${pinLocation.x}%`, top: `${pinLocation.y}%`,
                    transform: 'translate(-50%, -100%)',
                  }}>
                    <MapPin className="w-8 h-8 text-red-500 drop-shadow-lg" fill="rgba(239,68,68,0.3)" />
                  </div>
                )}
              </div>
              {pinLocation && (
                <p className="text-xs opacity-40 mt-2">
                  📍 {t(`Location set at (${pinLocation.x.toFixed(1)}%, ${pinLocation.y.toFixed(1)}%)`,
                    `تم تحديد الموقع عند (${pinLocation.x.toFixed(1)}%، ${pinLocation.y.toFixed(1)}%)`)}
                </p>
              )}
            </div>

            {/* Submit */}
            <button type="submit"
              className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #1a5632, #3d8a55)' }}>
              <Send className="w-5 h-5" />
              {t('Submit Report', 'إرسال البلاغ')}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
