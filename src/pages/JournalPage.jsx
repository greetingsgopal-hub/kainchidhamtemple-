import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { JOURNAL_ARTICLES } from '../data/journal';

export default function JournalPage() {
  const [lead, ...rest] = JOURNAL_ARTICLES;

  return (
    <>
      <PageMeta
        title="Journal — Reflections on Heritage & Devotion"
        description="Editorial essays on Kainchi Dham, the ethos of Neem Karoli Baba, Tulsi & Rudraksha japa traditions, Hanuman devotion, and Indian spiritual craftsmanship."
        path="/journal"
      />

      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="eyebrow">The Editorial Journal</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-earth mt-2.5 leading-tight">
            Reflections &amp; Heritage
          </h1>
          <p className="mt-4 text-sm sm:text-base text-earth-muted max-w-2xl leading-relaxed">
            Unhurried essays exploring the Kumaon hills, devotional traditions, Indian craft
            lineages, and the practice of simplicity in everyday life.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-16">
        {/* Featured Lead Essay */}
        {lead && (
          <Link
            to={`/journal/${lead.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-hairline"
          >
            <div className="lg:col-span-7 editorial-image-wrap aspect-[16/10]">
              <img src={lead.image} alt={lead.title} className="editorial-image" />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="eyebrow">
                {lead.category} • {lead.readTime}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-earth leading-tight group-hover:text-saffron transition-colors">
                {lead.title}
              </h2>
              <p className="text-sm sm:text-base text-earth-muted leading-relaxed">
                {lead.excerpt}
              </p>
              <span className="pt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-saffron">
                <span>Read Essay</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        )}

        {/* Remaining Essays */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rest.map((article) => (
            <article key={article.slug} className="group">
              <Link to={`/journal/${article.slug}`} className="block">
                <div className="editorial-image-wrap aspect-[4/3] mb-5">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="editorial-image"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-olive">
                  {article.category} • {article.readTime}
                </p>
                <h2 className="font-serif text-2xl sm:text-[26px] text-earth leading-snug mt-2 group-hover:text-saffron transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm text-earth-muted leading-relaxed">{article.excerpt}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
