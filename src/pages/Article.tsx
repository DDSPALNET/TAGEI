import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/news';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { EditorialImage } from '../components/EditorialImage';
import { NewsCard } from '../components/NewsCard';
import { Button } from '../components/Button';
import { BookmarkButton } from '../components/BookmarkButton';

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  useDocumentMeta({
    title: article ? article.title : 'Publication Not Found',
    description: article
      ? article.excerpt
      : 'The requested TAGEI article or policy brief could not be found.',
    path: slug ? `/news/${slug}` : '/news',
  });

  if (!article) {
    return (
      <section className="py-20 px-4 max-w-3xl mx-auto text-center">
        <h1 className="font-heading text-3xl font-bold text-[#222222] mb-4">
          Article Not Found
        </h1>
        <p className="text-base text-[#666666] mb-8">
          The publication you requested may have been moved or has not yet been published.
        </p>
        <Button to="/news" variant="primary">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to News & Publications</span>
        </Button>
      </section>
    );
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div>
      <article className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#006400] hover:text-[#004b00] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to News & Publications</span>
          </Link>

          <header className="mb-8 pb-6 border-b border-neutral-200">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#666666] mb-3">
              <span className="font-semibold uppercase tracking-wider text-[#006400]">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {article.author}</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] leading-tight mb-5">
              {article.title}
            </h1>

            <BookmarkButton
              item={{
                id: `article-${article.slug}`,
                type: 'article',
                title: article.title,
                subtitle: `${article.category} · ${article.date}`,
                to: `/news/${article.slug}`,
              }}
            />
          </header>

          {article.isPlaceholder && (
            <div className="mb-8 p-4 bg-[#F7F9F6] border border-neutral-200 rounded-sm flex items-start gap-3 text-xs text-[#666666]">
              <Info className="w-4 h-4 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Editorial Template Notice: This item is a structured placeholder stored in{' '}
                <code className="font-mono text-[#222222]">src/data/news.ts</code> for layout
                demonstration. Replace with verified TAGEI text prior to public publication.
              </p>
            </div>
          )}

          <figure className="mb-10">
            <div className="aspect-[16/9] border border-neutral-200 rounded-sm overflow-hidden bg-[#F7F9F6]">
              <EditorialImage
                src={article.image}
                alt={article.imageAlt}
                loading="eager"
                fallbackTitle={article.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#666666] italic">
              {article.imageAlt}
            </figcaption>
          </figure>

          <div className="max-w-prose space-y-5 text-base text-[#222222] leading-[1.8]">
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-14 bg-[#F7F9F6] border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[#222222] mb-6">
              More from TAGEI
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <NewsCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
