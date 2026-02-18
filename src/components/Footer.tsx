import { useApp } from '../App';
import { Shield, Heart } from 'lucide-react';

export function Footer() {
  const { dark, t } = useApp();

  return (
    <footer className="py-12 px-4 sm:px-6 border-t"
      style={{
        background: dark ? 'rgba(10,18,14,0.9)' : 'rgba(245,240,230,0.9)',
        borderColor: dark ? 'rgba(196,163,106,0.15)' : 'rgba(196,163,106,0.25)',
      }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #1a5632, #c4a36a)' }}>
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
                  {t('Heritage Risk Monitor', 'مراقبة مخاطر التراث')}
                </h3>
                <p className="text-xs opacity-40">{t('Historic Cairo', 'القاهرة التاريخية')}</p>
              </div>
            </div>
            <p className="text-sm opacity-50 leading-relaxed">
              {t('Protecting Egypt\'s invaluable cultural heritage through advanced monitoring technology and community engagement.',
                'حماية التراث الثقافي المصري الذي لا يقدر بثمن من خلال تكنولوجيا المراقبة المتقدمة والمشاركة المجتمعية.')}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-4" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              {t('Quick Links', 'روابط سريعة')}
            </h4>
            <div className="space-y-2">
              {[
                { href: '#map', label: t('Interactive Map', 'الخريطة التفاعلية') },
                { href: '#dashboard', label: t('Dashboard', 'لوحة البيانات') },
                { href: '#risk', label: t('Risk Assessment', 'تقييم المخاطر') },
                { href: '#report', label: t('Report Incident', 'إبلاغ عن حادث') },
              ].map(link => (
                <a key={link.href} href={link.href}
                  className="block text-sm opacity-50 hover:opacity-100 transition-opacity">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-4" style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              {t('Partners', 'الشركاء')}
            </h4>
            <div className="space-y-2 text-sm opacity-50">
              <p>{t('Ministry of Tourism & Antiquities', 'وزارة السياحة والآثار')}</p>
              <p>{t('UNESCO World Heritage Centre', 'مركز التراث العالمي - اليونسكو')}</p>
              <p>{t('Egyptian National Institute', 'المعهد القومي المصري')}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm opacity-40"
          style={{ borderColor: dark ? 'rgba(196,163,106,0.1)' : 'rgba(196,163,106,0.2)' }}>
          <p className="flex items-center justify-center gap-1">
            {t('Built with', 'بُني بـ')} <Heart className="w-3.5 h-3.5 text-red-400" fill="currentColor" />
            {t(' for Heritage Preservation', ' للحفاظ على التراث')}
          </p>
          <p className="mt-1">© 2024 {t('Heritage Risk Monitoring Platform', 'منصة مراقبة مخاطر التراث')}</p>
        </div>
      </div>
    </footer>
  );
}
