import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { NewsArticle } from '../data/news';
import { EditorialImage } from './EditorialImage';
import { BookmarkButton } from './BookmarkButton';

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <article className="group flex flex-col bg-white border border-neutral-200 rounded-sm overflow-hidden hover:border-[#006400] transition-colors">
      <Link to={`/news/${article.slug}`} className="aspect-[4/3] overflow-hidden bg-[#F7F9F6] block">
        <EditorialImage
          src={article.image}
          alt={article.imageAlt}
          fallbackTitle={article.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] mb-3">
          <span className="font-semibold text-[#006400]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="font-heading text-lg font-semibold text-[#222222] mb-2.5 leading-snug">
          <Link
            to={`/news/${article.slug}`}
            className="hover:text-[#006400] transition-colors"
          >
            {article.title}
          </Link>
        </h3>

        <p className="text-sm text-[#666666] leading-relaxed mb-5 flex-1">
          {article.excerpt}
        </p>

        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-2">
          <Link
            to={`/news/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#006400] hover:text-[#004b00]"
          >
            <span>Read More</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <BookmarkButton
            compact
            item={{
              id: `article-${article.slug}`,
              type: 'article',
              title: article.title,
              subtitle: `${article.category} · ${article.date}`,
              to: `/news/${article.slug}`,
            }}
          />
        </div>
      </div>
    </article>
  );
}
