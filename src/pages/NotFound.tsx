import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page on TAGEI could not be located.',
    path: '/404',
  });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F9F6]">
      <div className="max-w-2xl mx-auto text-center bg-white border border-neutral-200 rounded-sm p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-[#006400] mb-3">
          404 · Page Not Found
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222] mb-4">
          We couldn’t find that page.
        </h1>
        <p className="text-sm sm:text-base text-[#666666] leading-relaxed mb-8">
          The page you are looking for may have moved or does not exist. Return to the
          homepage or explore The Kwara Development Thesis.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button to="/" variant="primary">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Button>
          <Button to="/thesis" variant="outline">
            <span>Explore The Thesis</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
