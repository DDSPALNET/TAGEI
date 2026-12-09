import { useState, type FormEvent } from 'react';
import { Loader2, Send } from 'lucide-react';
import {
  isValidEmail,
  submitInstitutionalForm,
  type FormSubmissionResult,
} from '../lib/formSubmission';
import { useBrowserDraft } from '../hooks/useBrowserDraft';
import { FormStatusBanner } from './FormStatusBanner';

interface ContactErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const { values, setField, resetDraft } = useBrowserDraft('contact', {
    fullName: '',
    email: '',
    subject: '',
    organization: '',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const validate = (): boolean => {
    const next: ContactErrors = {};
    if (!values.fullName.trim()) next.fullName = 'Full name is required.';
    if (!values.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!isValidEmail(values.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Subject is required.';
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    if (!validate()) return;

    setIsSubmitting(true);
    const outcome = await submitInstitutionalForm({
      formName: 'TAGEI Contact Form',
      subject: `[TAGEI Contact] ${values.subject.trim()}`,
      honeypot,
      fields: {
        'Full Name': values.fullName.trim(),
        'Email Address': values.email.trim(),
        Subject: values.subject.trim(),
        Organization: values.organization.trim() || 'Not specified',
        Message: values.message.trim(),
      },
    });
    setIsSubmitting(false);
    setResult(outcome);

    if (outcome.status === 'saved') {
      resetDraft();
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8">
      <h2 className="font-heading text-xl font-bold text-[#222222] mb-2">
        Send Us a Message
      </h2>
      <p className="text-sm text-[#666666] mb-6">
        Complete the form to save your message locally and open a pre-filled Email (
        <span className="font-medium text-[#222222]">info@tagei.org</span>) or WhatsApp message to
        the TAGEI secretariat.
      </p>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-[#222222] mb-1.5">
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={values.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
              placeholder="e.g. Amina Abdullahi"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-[#222222] mb-1.5">
              Email Address <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={values.email}
              onChange={(e) => setField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
              placeholder="you@organization.org"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-[#222222] mb-1.5">
              Subject <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={values.subject}
              onChange={(e) => setField('subject', e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
              placeholder="Policy dialogue, partnership, or media inquiry"
            />
            {errors.subject && (
              <p className="mt-1 text-xs text-red-700">{errors.subject}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-org" className="block text-sm font-medium text-[#222222] mb-1.5">
              Organization <span className="text-xs text-[#666666]">(Optional)</span>
            </label>
            <input
              id="contact-org"
              type="text"
              value={values.organization}
              onChange={(e) => setField('organization', e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
              placeholder="University, Ministry, NGO, or Company"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-[#222222] mb-1.5">
            Message <span className="text-red-700">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => setField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
            placeholder="Share details of your inquiry or how you would like to collaborate with TAGEI..."
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-700">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>

      <FormStatusBanner result={result} />
    </form>
  );
}
