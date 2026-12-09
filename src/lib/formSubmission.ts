import { SITE_CONFIG } from '../data/siteConfig';
import { saveBrowserSubmission } from './browserStorage';

export interface FormSubmissionResult {
  status: 'saved' | 'error';
  message: string;
  mailtoHref?: string;
  whatsappHref?: string;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function formatSubmissionBody(fields: Record<string, string>): string {
  return Object.entries(fields)
    .filter(([key, value]) => key !== '_gotcha' && value.trim().length > 0)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
}

export function buildMailtoHref(subject: string, fields: Record<string, string>): string {
  const params = new URLSearchParams({
    subject,
    body: formatSubmissionBody(fields),
  });

  return `mailto:${SITE_CONFIG.contact.primaryEmail}?${params.toString()}`;
}

export function buildWhatsAppHref(subject: string, fields: Record<string, string>): string {
  const text = `${subject}\n\n${formatSubmissionBody(fields)}`;
  return `${SITE_CONFIG.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
}

export async function submitInstitutionalForm(params: {
  formName: string;
  subject: string;
  honeypot?: string;
  fields: Record<string, string>;
}): Promise<FormSubmissionResult> {
  const { formName, subject, honeypot, fields } = params;

  if (honeypot && honeypot.trim().length > 0) {
    return {
      status: 'error',
      message: 'Submission could not be verified. Please try again.',
    };
  }

  const mailtoHref = buildMailtoHref(subject, fields);
  const whatsappHref = buildWhatsAppHref(subject, fields);

  saveBrowserSubmission({
    formName,
    subject,
    fields,
    deliveryStatus: 'browser-saved',
  });

  return {
    status: 'saved',
    message:
      'Your entry has been saved in this browser. Choose Email or WhatsApp below to send your message directly to the TAGEI secretariat.',
    mailtoHref,
    whatsappHref,
  };
}
