import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GALLERY_PHOTOS, NEWS_ARTICLES, type NewsCategory } from '../data/news';
import {
  getSavedReadingItems,
  toggleSavedReadingItem,
  type SavedReadingItem,
} from '../lib/browserStorage';
import { NewsCard } from '../components/NewsCard';
import { Gallery } from '../components/Gallery';
import { EditorialImage } from '../components/EditorialImage';

type FilterTab = 'All' | NewsCategory | 'Photo Gallery' | 'Saved Reading List';

const TABS: FilterTab[] = [
  'All',
  'Press Releases',
  'Policy Briefs',
  'Op-Eds',
  'Event Reports',
  'Photo Gallery',
  'Saved Reading List',
];

const PAGE_SIZE = 3;

export default function News() {
  useDocumentMeta({
    title: 'News, Insights & Publications',
    description:
      'Stay informed about TAGEI research, policy briefs, press releases, op-eds, event reports, and photo documentation.',
    path: '/news',
  });

  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [savedItems, setSavedItems] = useState<SavedReadingItem[]>(() =>
    getSavedReadingItems()
  );

  useEffect(() => {
    const sync = () => setSavedItems(getSavedReadingItems());
    window.addEventListener('tagei-browser-storage-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tagei-browser-storage-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const featuredArticle = useMemo(
    () => NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    if (activeTab === 'Photo Gallery' || activeTab === 'Saved Reading List') return [];

    const query = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCategory = activeTab === 'All' || article.category === activeTab;
      if (!matchesCategory) return false;

      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query)
      );
    });
  }, [activeTab, searchQuery]);

  const showFeatured =
    activeTab === 'All' && searchQuery.trim().length === 0 && Boolean(featuredArticle);

  const gridArticles = showFeatured
    ? filteredArticles.filter((a) => a.slug !== featuredArticle?.slug)
    : filteredArticles;

  const displayedArticles = gridArticles.slice(0, visibleCount);
  const hasMore = displayedArticles.length < gridArticles.length;

  return (
    <div>
      {/* Header */}
      <section className="bg-[#004b00] text-white py-16 lg:py-20 border-b border-[#003800]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
            Editorial & Research Desk
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white mb-5">
            News, Insights & Publications
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Stay informed about TAGEI's research, policy recommendations, engagements, and
            development initiatives.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-[#F7F9F6] border-b border-neutral-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Publication categories">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              const label =
                tab === 'Saved Reading List' ? `Saved (${savedItems.length})` : tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-4 py-2 min-h-[40px] text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#006400] text-white border-[#006400]'
                      : 'bg-white text-[#222222] border-neutral-200 hover:border-[#006400]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {activeTab !== 'Photo Gallery' && activeTab !== 'Saved Reading List' && (
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search publications..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2 min-h-[40px] text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#006400]"
              />
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      {activeTab === 'Saved Reading List' ? (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-2">
                Saved Reading List
              </h2>
              <p className="text-sm sm:text-base text-[#666666]">
                Publications and thesis chapters bookmarked locally in your browser’s storage.
              </p>
            </div>

            {savedItems.length === 0 ? (
              <div className="py-12 px-6 text-center bg-[#F7F9F6] border border-neutral-200 rounded-sm">
                <Bookmark className="w-6 h-6 text-[#006400] mx-auto mb-3" aria-hidden="true" />
                <p className="font-heading text-lg font-semibold text-[#222222] mb-2">
                  Your reading list is empty
                </p>
                <p className="text-sm text-[#666666] mb-5">
                  Use the Save button on any article or Thesis chapter to bookmark it in your
                  browser.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('All')}
                  className="px-4 py-2 min-h-[40px] text-xs font-medium bg-[#006400] text-white rounded-sm cursor-pointer"
                >
                  Browse Publications
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-neutral-200 border border-neutral-200 rounded-sm bg-white">
                {savedItems.map((item) => (
                  <li
                    key={item.id}
                    className="p-5 flex items-center justify-between gap-4 hover:bg-[#F7F9F6]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#006400] font-medium mb-1">
                        {item.type === 'chapter' ? 'Thesis Chapter' : 'Publication'} ·{' '}
                        {item.subtitle}
                      </p>
                      <Link
                        to={item.to}
                        className="font-heading text-base font-semibold text-[#222222] hover:text-[#006400] block truncate"
                      >
                        {item.title}
                      </Link>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        to={item.to}
                        className="px-3 py-1.5 min-h-[36px] inline-flex items-center text-xs font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm"
                      >
                        Open
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSavedReadingItem(item)}
                        aria-label={`Remove ${item.title} from reading list`}
                        className="p-2 text-[#666666] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ) : activeTab === 'Photo Gallery' ? (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-2">
                Photo Gallery
              </h2>
              <p className="text-sm sm:text-base text-[#666666]">
                Editorial documentation placeholders prepared for verified TAGEI events, town
                halls, and sector visits. Select any photograph to view it in full resolution.
              </p>
            </div>
            <Gallery photos={GALLERY_PHOTOS} />
          </div>
        </section>
      ) : (
        <>
          <section className="py-14 lg:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Featured Lead Article */}
              {showFeatured && featuredArticle && (
                <article className="mb-14 grid grid-cols-1 lg:grid-cols-12 border border-neutral-200 rounded-sm overflow-hidden bg-[#F7F9F6] items-stretch">
                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    className="lg:col-span-6 min-h-[280px] overflow-hidden bg-white block"
                  >
                    <EditorialImage
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      loading="eager"
                      fallbackTitle={featuredArticle.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] mb-3">
                      <span className="font-semibold uppercase tracking-wider text-[#006400]">
                        Featured · {featuredArticle.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.readTime}</span>
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-4 leading-snug">
                      <Link
                        to={`/news/${featuredArticle.slug}`}
                        className="hover:text-[#006400] transition-colors"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h2>
                    <p className="text-sm sm:text-base text-[#666666] leading-relaxed mb-6">
                      {featuredArticle.excerpt}
                    </p>
                    <div>
                      <Link
                        to={`/news/${featuredArticle.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#006400] hover:text-[#004b00]"
                      >
                        <span>Read Full Statement</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Article Grid */}
              {displayedArticles.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedArticles.map((article) => (
                      <NewsCard key={article.slug} article={article} />
                    ))}
                  </div>

                  {hasMore && (
                    <div className="mt-10 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                        className="px-6 py-3 min-h-[44px] text-sm font-medium border border-[#006400] text-[#006400] hover:bg-[#006400] hover:text-white rounded-sm transition-colors cursor-pointer"
                      >
                        Load More Publications
                      </button>
                    </div>
                  )}
                </>
              ) : (
                !showFeatured && (
                  <div className="py-12 px-6 text-center bg-[#F7F9F6] border border-neutral-200 rounded-sm">
                    <p className="font-heading text-lg font-semibold text-[#222222] mb-2">
                      No matching publications found
                    </p>
                    <p className="text-sm text-[#666666] mb-4">
                      Try clearing your search term or selecting another category filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('All');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 min-h-[40px] text-xs font-medium bg-[#006400] text-white rounded-sm cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )
              )}
            </div>
          </section>

          {/* Photo Gallery Section below articles when viewing All */}
          {activeTab === 'All' && (
            <section className="py-14 lg:py-20 bg-[#F7F9F6] border-t border-neutral-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-8">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                    Visual Archive
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-2">
                    Photo Gallery
                  </h2>
                  <p className="text-sm sm:text-base text-[#666666]">
                    Browse thematic visual records and editorial placeholders. Click any image
                    to expand in the lightbox viewer.
                  </p>
                </div>
                <Gallery photos={GALLERY_PHOTOS} />
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
