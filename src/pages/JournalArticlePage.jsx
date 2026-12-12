import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import NotFoundPage from './NotFoundPage';
import { getArticleBySlug, JOURNAL_ARTICLES } from '../data/journal';
import { BRAND } from '../data/brand';

export default function JournalArticlePage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const others = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `${BRAND.domain}${article.image}`,
    publisher: {
      '@type': 'Organization',
      name: BRAND.name,
    },
  };

  return (
    <>
      <PageMeta
        title={article.title}
        description={article.excerpt}
        path={`/journal/${article.slug}`}
        structuredData={articleSchema}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Link
          to="/journal"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-earth-muted hover:text-earth mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>

        <header className="space-y-4">
          <p className="eyebrow">
            {article.category} • {article.readTime}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-earth leading-[1.14]">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-earth-muted leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="my-10 aspect-[16/10] overflow-hidden bg-ivory-deep">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-6 text-base sm:text-[17px] text-earth-muted leading-[1.9]">
          {article.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {article.pullQuote && (
          <blockquote className="my-12 pl-6 border-l-2 border-gold py-1">
            <p className="font-serif italic text-2xl sm:text-3xl text-earth leading-snug">
              “{article.pullQuote}”
            </p>
          </blockquote>
        )}

        <div className="mt-12 p-6 bg-white border border-hairline text-xs text-earth-muted leading-relaxed">
          <strong className="text-earth uppercase tracking-wider mr-1.5">Editorial Note:</strong>
          {BRAND.disclaimerShort}
        </div>

        {/* Continue Reading */}
        <section className="mt-16 pt-12 border-t border-hairline">
          <p className="eyebrow mb-6">Continue Reading</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {others.map((item) => (
              <Link key={item.slug} to={`/journal/${item.slug}`} className="group block">
                <p className="text-[10px] uppercase tracking-[0.16em] text-olive">{item.category}</p>
                <h2 className="font-serif text-2xl text-earth group-hover:text-saffron transition-colors mt-1 leading-snug">
                  {item.title}
                </h2>
                <span className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-saffron">
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
