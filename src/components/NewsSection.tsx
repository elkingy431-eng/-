import { useState } from 'react';
import { useApp } from '../App';
import { newsArticles } from '../mockData';
import { Calendar, Tag, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export function NewsSection() {
  const { dark, t, lang } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 4;

  const categories = ['All', 'Technology', 'Funding', 'Alert', 'Community', 'Infrastructure', 'Reports', 'Restoration'];
  const catAr: Record<string, string> = {
    'All': 'الكل', 'Technology': 'تكنولوجيا', 'Funding': 'تمويل', 'Alert': 'تنبيه',
    'Community': 'مجتمع', 'Infrastructure': 'بنية تحتية', 'Reports': 'تقارير', 'Restoration': 'ترميم'
  };

  const filtered = activeFilter === 'All' ? newsArticles : newsArticles.filter(a => a.category === activeFilter);
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const featured = newsArticles.find(a => a.featured);

  const cardStyle = {
    background: dark ? 'rgba(26,40,30,0.8)' : 'rgba(255,255,255,0.9)',
    border: `1px solid ${dark ? 'rgba(196,163,106,0.2)' : 'rgba(196,163,106,0.3)'}`,
    boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 10px 40px rgba(0,0,0,0.05)',
  };

  const catColors: Record<string, string> = {
    'Technology': '#3b82f6', 'Funding': '#22c55e', 'Alert': '#ef4444',
    'Community': '#8b5cf6', 'Infrastructure': '#f59e0b', 'Reports': '#06b6d4', 'Restoration': '#ec4899',
  };

  return (
    <section id="news" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
            style={{ background: dark ? 'rgba(196,163,106,0.15)' : 'rgba(26,86,50,0.08)', color: dark ? '#c4a36a' : '#1a5632' }}>
            {t('Latest Updates', 'آخر التحديثات')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t('Heritage News & Reports', 'أخبار وتقارير التراث')}
          </h2>
        </div>

        {/* Featured Article */}
        {featured && (
          <div className="rounded-2xl overflow-hidden mb-10 transition-all duration-300 hover:-translate-y-1"
            style={{
              ...cardStyle,
              background: dark
                ? 'linear-gradient(135deg, rgba(26,86,50,0.3), rgba(26,40,30,0.8))'
                : 'linear-gradient(135deg, rgba(26,86,50,0.05), rgba(255,255,255,0.9))',
            }}>
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-2 flex items-center justify-center p-12"
                style={{ background: dark ? 'rgba(196,163,106,0.05)' : 'rgba(196,163,106,0.08)' }}>
                <div className="text-8xl">{featured.image}</div>
              </div>
              <div className="md:col-span-3 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Star className="w-5 h-5" style={{ color: '#c4a36a' }} fill="#c4a36a" />
                  <span className="text-sm font-bold" style={{ color: '#c4a36a' }}>
                    {t('Featured', 'مميز')}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ background: `${catColors[featured.category] || '#888'}20`, color: catColors[featured.category] || '#888' }}>
                    {lang === 'ar' ? featured.categoryAr : featured.category}
                  </span>
                </div>
                <h3 className="text-2xl font-black mb-3">
                  {lang === 'ar' ? featured.titleAr : featured.title}
                </h3>
                <p className="opacity-60 mb-4 leading-relaxed">
                  {lang === 'ar' ? featured.excerptAr : featured.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm opacity-40">
                  <Calendar className="w-4 h-4" />
                  {featured.date}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map(cat => (
            <button key={cat}
              onClick={() => { setActiveFilter(cat); setPage(1); }}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: activeFilter === cat
                  ? (dark ? 'rgba(196,163,106,0.2)' : 'rgba(26,86,50,0.1)')
                  : 'transparent',
                border: `1px solid ${activeFilter === cat
                  ? (dark ? 'rgba(196,163,106,0.3)' : 'rgba(26,86,50,0.2)')
                  : 'transparent'}`,
                color: activeFilter === cat
                  ? (dark ? '#c4a36a' : '#1a5632')
                  : (dark ? '#e4d5b880' : '#5f452980'),
              }}>
              {lang === 'ar' ? catAr[cat] || cat : cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {paginated.map(article => (
            <div key={article.id}
              className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group"
              style={cardStyle}>
              <div className="h-36 flex items-center justify-center transition-all duration-300 group-hover:scale-[1.02]"
                style={{ background: dark ? 'rgba(196,163,106,0.06)' : 'rgba(196,163,106,0.1)' }}>
                <span className="text-5xl">{article.image}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-3 h-3" style={{ color: catColors[article.category] || '#888' }} />
                  <span className="text-xs font-bold" style={{ color: catColors[article.category] || '#888' }}>
                    {lang === 'ar' ? article.categoryAr : article.category}
                  </span>
                  <span className="text-xs opacity-30 ml-auto">{article.date}</span>
                </div>
                <h4 className="font-bold text-sm mb-2 line-clamp-2 leading-snug">
                  {lang === 'ar' ? article.titleAr : article.title}
                </h4>
                <p className="text-xs opacity-50 line-clamp-2 leading-relaxed">
                  {lang === 'ar' ? article.excerptAr : article.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg transition-all disabled:opacity-30"
              style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i + 1} onClick={() => setPage(i + 1)}
                className="w-10 h-10 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: page === i + 1 ? (dark ? 'rgba(196,163,106,0.2)' : 'rgba(26,86,50,0.1)') : 'transparent',
                  color: page === i + 1 ? (dark ? '#c4a36a' : '#1a5632') : undefined,
                  border: page === i + 1 ? `1px solid ${dark ? 'rgba(196,163,106,0.3)' : 'rgba(26,86,50,0.2)'}` : '1px solid transparent',
                }}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg transition-all disabled:opacity-30"
              style={{ color: dark ? '#c4a36a' : '#1a5632' }}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
