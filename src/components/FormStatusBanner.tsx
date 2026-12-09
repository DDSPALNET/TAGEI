import { AlertCircle, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { type FormSubmissionResult } from '../lib/formSubmission';
import { SITE_CONFIG } from '../data/siteConfig';

export function FormStatusBanner({ result }: { result: FormSubmissionResult | null }) {
  if (!result) return null;

  if (result.status === 'saved') {
    return (
      <div
        role="status"
        className="mt-5 p-4 bg-[#F7F9F6] border border-[#006400] rounded-sm flex items-start gap-3 text-sm text-[#222222]"
      >
        <CheckCircle2 className="w-5 h-5 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-[#006400]">Ready to Send · Saved in Browser</p>
            <p className="text-[#666666] mt-1 leading-relaxed">{result.message}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {result.mailtoHref && (
              <a
                href={result.mailtoHref}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send via Email ({SITE_CONFIG.contact.primaryEmail})</span>
              </a>
            )}
            {result.whatsappHref && (
              <a
                href={result.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-white border border-[#006400] text-[#006400] hover:bg-[#006400] hover:text-white rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="mt-5 p-4 bg-red-50 border border-red-300 rounded-sm flex items-start gap-3 text-sm text-red-900"
    >
      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
      <div className="space-y-2">
        <p className="font-semibold">Unable to Process Entry</p>
        <p className="text-red-800 leading-relaxed">{result.message}</p>
      </div>
    </div>
  );
}
