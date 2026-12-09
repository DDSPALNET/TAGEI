import { useState, type FormEvent } from 'react';
import { Loader2, Send } from 'lucide-react';
import {
  isValidEmail,
  submitInstitutionalForm,
  type FormSubmissionResult,
} from '../lib/formSubmission';
import { useBrowserDraft } from '../hooks/useBrowserDraft';
import { FormStatusBanner } from './FormStatusBanner';

const inputClass =
  'w-full px-3.5 py-2.5 min-h-[44px] text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white';
const labelClass = 'block text-sm font-medium text-[#222222] mb-1.5';

export function ResearchAssociateForm() {
  const { values, setField, resetDraft } = useBrowserDraft('research_associate', {
    fullName: '',
    email: '',
    phone: '',
    institution: '',
    background: '',
    expertise: '',
    researchInterest: '',
    motivation: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    const next: Record<string, string> = {};
    if (!values.fullName.trim()) next.fullName = 'Full name is required.';
    if (!values.email.trim() || !isValidEmail(values.email))
      next.email = 'Valid email address is required.';
    if (!values.phone.trim()) next.phone = 'Phone number is required.';
    if (!values.institution.trim()) next.institution = 'Institution or organization is required.';
    if (!values.background.trim())
      next.background = 'Academic or professional background is required.';
    if (!values.expertise.trim()) next.expertise = 'Area of expertise is required.';
    if (!values.researchInterest.trim()) next.researchInterest = 'Research interest is required.';
    if (!values.motivation.trim())
      next.motivation = 'Please explain why you would like to join TAGEI.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setIsSubmitting(true);
    const outcome = await submitInstitutionalForm({
      formName: 'Research Associate Application',
      subject: `[TAGEI Research Associate] Application from ${values.fullName.trim()}`,
      honeypot,
      fields: {
        'Full Name': values.fullName.trim(),
        'Email Address': values.email.trim(),
        'Phone Number': values.phone.trim(),
        'Institution / Organization': values.institution.trim(),
        'Academic or Professional Background': values.background.trim(),
        'Area of Expertise': values.expertise.trim(),
        'Research Interest': values.researchInterest.trim(),
        'Motivation to Join TAGEI': values.motivation.trim(),
      },
    });
    setIsSubmitting(false);
    setResult(outcome);
    if (outcome.status === 'saved') {
      resetDraft();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ra-name" className={labelClass}>
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="ra-name"
            type="text"
            value={values.fullName}
            onChange={(e) => setField('fullName', e.target.value)}
            className={inputClass}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="ra-email" className={labelClass}>
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="ra-email"
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ra-phone" className={labelClass}>
            Phone Number <span className="text-red-700">*</span>
          </label>
          <input
            id="ra-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setField('phone', e.target.value)}
            className={inputClass}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="ra-inst" className={labelClass}>
            Institution or Organization <span className="text-red-700">*</span>
          </label>
          <input
            id="ra-inst"
            type="text"
            value={values.institution}
            onChange={(e) => setField('institution', e.target.value)}
            className={inputClass}
          />
          {errors.institution && <p className="mt-1 text-xs text-red-700">{errors.institution}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ra-bg" className={labelClass}>
            Academic or Professional Background <span className="text-red-700">*</span>
          </label>
          <input
            id="ra-bg"
            type="text"
            value={values.background}
            onChange={(e) => setField('background', e.target.value)}
            placeholder="e.g. PhD Economics, Policy Analyst"
            className={inputClass}
          />
          {errors.background && <p className="mt-1 text-xs text-red-700">{errors.background}</p>}
        </div>
        <div>
          <label htmlFor="ra-exp" className={labelClass}>
            Area of Expertise <span className="text-red-700">*</span>
          </label>
          <input
            id="ra-exp"
            type="text"
            value={values.expertise}
            onChange={(e) => setField('expertise', e.target.value)}
            placeholder="e.g. Public Finance, Agro-processing"
            className={inputClass}
          />
          {errors.expertise && <p className="mt-1 text-xs text-red-700">{errors.expertise}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="ra-interest" className={labelClass}>
          Research Interest <span className="text-red-700">*</span>
        </label>
        <input
          id="ra-interest"
          type="text"
          value={values.researchInterest}
          onChange={(e) => setField('researchInterest', e.target.value)}
          placeholder="Which chapter or sector of The Kwara Development Thesis interests you?"
          className={inputClass}
        />
        {errors.researchInterest && (
          <p className="mt-1 text-xs text-red-700">{errors.researchInterest}</p>
        )}
      </div>

      <div>
        <label htmlFor="ra-why" className={labelClass}>
          Why would you like to join TAGEI? <span className="text-red-700">*</span>
        </label>
        <textarea
          id="ra-why"
          rows={4}
          value={values.motivation}
          onChange={(e) => setField('motivation', e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
        />
        {errors.motivation && <p className="mt-1 text-xs text-red-700">{errors.motivation}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting Application...' : 'Submit Research Application'}</span>
      </button>

      <FormStatusBanner result={result} />
    </form>
  );
}

export function PartnershipEnquiryForm() {
  const { values, setField, resetDraft } = useBrowserDraft('partnership', {
    name: '',
    organization: '',
    position: '',
    email: '',
    phone: '',
    partnershipType: 'Institutional Partner',
    proposal: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = 'Name is required.';
    if (!values.organization.trim()) next.organization = 'Organization is required.';
    if (!values.position.trim()) next.position = 'Position is required.';
    if (!values.email.trim() || !isValidEmail(values.email)) next.email = 'Valid email is required.';
    if (!values.phone.trim()) next.phone = 'Phone number is required.';
    if (!values.proposal.trim())
      next.proposal = 'Please provide your partnership proposal or message.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setIsSubmitting(true);
    const outcome = await submitInstitutionalForm({
      formName: 'Trustee or Institutional Partnership Enquiry',
      subject: `[TAGEI Partnership] ${values.partnershipType} — ${values.organization.trim()}`,
      honeypot,
      fields: {
        Name: values.name.trim(),
        Organization: values.organization.trim(),
        Position: values.position.trim(),
        Email: values.email.trim(),
        Phone: values.phone.trim(),
        'Partnership Type': values.partnershipType,
        'Proposal or Message': values.proposal.trim(),
      },
    });
    setIsSubmitting(false);
    setResult(outcome);
    if (outcome.status === 'saved') {
      resetDraft();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="part-name" className={labelClass}>
            Name <span className="text-red-700">*</span>
          </label>
          <input
            id="part-name"
            type="text"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="part-org" className={labelClass}>
            Organization <span className="text-red-700">*</span>
          </label>
          <input
            id="part-org"
            type="text"
            value={values.organization}
            onChange={(e) => setField('organization', e.target.value)}
            className={inputClass}
          />
          {errors.organization && <p className="mt-1 text-xs text-red-700">{errors.organization}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="part-pos" className={labelClass}>
            Position <span className="text-red-700">*</span>
          </label>
          <input
            id="part-pos"
            type="text"
            value={values.position}
            onChange={(e) => setField('position', e.target.value)}
            className={inputClass}
          />
          {errors.position && <p className="mt-1 text-xs text-red-700">{errors.position}</p>}
        </div>
        <div>
          <label htmlFor="part-email" className={labelClass}>
            Email <span className="text-red-700">*</span>
          </label>
          <input
            id="part-email"
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="part-phone" className={labelClass}>
            Phone <span className="text-red-700">*</span>
          </label>
          <input
            id="part-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setField('phone', e.target.value)}
            className={inputClass}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="part-type" className={labelClass}>
          Partnership Type <span className="text-red-700">*</span>
        </label>
        <select
          id="part-type"
          value={values.partnershipType}
          onChange={(e) => setField('partnershipType', e.target.value)}
          className={inputClass}
        >
          <option value="Institutional Partner">Institutional Partner</option>
          <option value="Board of Trustees Nomination / Expression of Interest">
            Board of Trustees Expression of Interest
          </option>
          <option value="Academic & Research Collaboration">
            Academic & Research Collaboration
          </option>
          <option value="Development Partner / Foundation">
            Development Partner / Foundation
          </option>
          <option value="Private Sector / Diaspora Investment Partner">
            Private Sector / Diaspora Investment Partner
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="part-proposal" className={labelClass}>
          Proposal or Message <span className="text-red-700">*</span>
        </label>
        <textarea
          id="part-proposal"
          rows={4}
          value={values.proposal}
          onChange={(e) => setField('proposal', e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
        />
        {errors.proposal && <p className="mt-1 text-xs text-red-700">{errors.proposal}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Partnership Enquiry'}</span>
      </button>

      <FormStatusBanner result={result} />
    </form>
  );
}

export function VolunteerApplicationForm() {
  const { values, setField, resetDraft } = useBrowserDraft('volunteer', {
    name: '',
    email: '',
    phone: '',
    skills: '',
    area: 'Community Outreach & Town Halls',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = 'Name is required.';
    if (!values.email.trim() || !isValidEmail(values.email)) next.email = 'Valid email is required.';
    if (!values.phone.trim()) next.phone = 'Phone number is required.';
    if (!values.skills.trim()) next.skills = 'Please list your relevant skills.';
    if (!values.message.trim()) next.message = 'Please include a short message.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setIsSubmitting(true);
    const outcome = await submitInstitutionalForm({
      formName: 'Volunteer Application',
      subject: `[TAGEI Volunteer] ${values.name.trim()} — ${values.area}`,
      honeypot,
      fields: {
        Name: values.name.trim(),
        Email: values.email.trim(),
        Phone: values.phone.trim(),
        Skills: values.skills.trim(),
        'Preferred Area of Contribution': values.area,
        Message: values.message.trim(),
      },
    });
    setIsSubmitting(false);
    setResult(outcome);
    if (outcome.status === 'saved') {
      resetDraft();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="vol-name" className={labelClass}>
            Name <span className="text-red-700">*</span>
          </label>
          <input
            id="vol-name"
            type="text"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="vol-email" className={labelClass}>
            Email <span className="text-red-700">*</span>
          </label>
          <input
            id="vol-email"
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="vol-phone" className={labelClass}>
            Phone <span className="text-red-700">*</span>
          </label>
          <input
            id="vol-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setField('phone', e.target.value)}
            className={inputClass}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="vol-skills" className={labelClass}>
            Skills <span className="text-red-700">*</span>
          </label>
          <input
            id="vol-skills"
            type="text"
            value={values.skills}
            onChange={(e) => setField('skills', e.target.value)}
            placeholder="e.g. Data analysis, event coordination, translation"
            className={inputClass}
          />
          {errors.skills && <p className="mt-1 text-xs text-red-700">{errors.skills}</p>}
        </div>
        <div>
          <label htmlFor="vol-area" className={labelClass}>
            Preferred Area of Contribution <span className="text-red-700">*</span>
          </label>
          <select
            id="vol-area"
            value={values.area}
            onChange={(e) => setField('area', e.target.value)}
            className={inputClass}
          >
            <option value="Community Outreach & Town Halls">
              Community Outreach & Town Halls
            </option>
            <option value="Research Support & Data Collection">
              Research Support & Data Collection
            </option>
            <option value="Communications & Editorial">Communications & Editorial</option>
            <option value="Capacity Building & Youth Training">
              Capacity Building & Youth Training
            </option>
            <option value="Diaspora Mobilization">Diaspora Mobilization</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="vol-msg" className={labelClass}>
          Message <span className="text-red-700">*</span>
        </label>
        <textarea
          id="vol-msg"
          rows={3}
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Submit Volunteer Application'}</span>
      </button>

      <FormStatusBanner result={result} />
    </form>
  );
}

export function DonationEnquiryForm() {
  const { values, setField, resetDraft } = useBrowserDraft('donation', {
    name: '',
    email: '',
    organization: '',
    supportType: 'Research & Thesis Publication Support',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = 'Name is required.';
    if (!values.email.trim() || !isValidEmail(values.email)) next.email = 'Valid email is required.';
    if (!values.message.trim()) next.message = 'Please describe your intended support or enquiry.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setIsSubmitting(true);
    const outcome = await submitInstitutionalForm({
      formName: 'Donation & Grant Support Enquiry',
      subject: `[TAGEI Donation Enquiry] ${values.supportType} — ${values.name.trim()}`,
      honeypot,
      fields: {
        Name: values.name.trim(),
        Email: values.email.trim(),
        'Organization / Donor Type': values.organization.trim() || 'Individual Supporter',
        'Area of Support': values.supportType,
        Message: values.message.trim(),
      },
    });
    setIsSubmitting(false);
    setResult(outcome);
    if (outcome.status === 'saved') {
      resetDraft();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="don-name" className={labelClass}>
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="don-name"
            type="text"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="don-email" className={labelClass}>
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="don-email"
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="don-org" className={labelClass}>
            Organization <span className="text-xs text-[#666666]">(Optional)</span>
          </label>
          <input
            id="don-org"
            type="text"
            value={values.organization}
            onChange={(e) => setField('organization', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="don-type" className={labelClass}>
            Area of Support
          </label>
          <select
            id="don-type"
            value={values.supportType}
            onChange={(e) => setField('supportType', e.target.value)}
            className={inputClass}
          >
            <option value="Research & Thesis Publication Support">
              Research & Thesis Publication Support
            </option>
            <option value="Town & Gown Dialogues Across 16 LGAs">
              Town & Gown Dialogues Across 16 LGAs
            </option>
            <option value="Capacity Building & Youth Fellowship">
              Capacity Building & Youth Fellowship
            </option>
            <option value="General Institutional Endowment">
              General Institutional Endowment
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="don-msg" className={labelClass}>
          Enquiry Details <span className="text-red-700">*</span>
        </label>
        <textarea
          id="don-msg"
          rows={3}
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          placeholder="Request verified institutional remittance details or discuss sponsorship/grant terms..."
          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold bg-[#D4AF37] text-[#111111] hover:bg-[#c39e28] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Submit Donation Enquiry'}</span>
      </button>

      <FormStatusBanner result={result} />
    </form>
  );
}

export function PolicyBriefRequestForm() {
  const { values, setField, resetDraft } = useBrowserDraft('policy_brief', {
    name: '',
    email: '',
    institution: '',
    topic: 'Executive Summary & Full Thesis',
    notes: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = 'Full name is required.';
    if (!values.email.trim() || !isValidEmail(values.email)) next.email = 'Valid email is required.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setIsSubmitting(true);
    const outcome = await submitInstitutionalForm({
      formName: 'Policy Brief Request',
      subject: `[TAGEI Brief Request] ${values.topic} — ${values.name.trim()}`,
      honeypot,
      fields: {
        'Full Name': values.name.trim(),
        'Email Address': values.email.trim(),
        'Institution / Agency': values.institution.trim() || 'Not specified',
        'Requested Publication': values.topic,
        Notes: values.notes.trim() || 'None',
      },
    });
    setIsSubmitting(false);
    setResult(outcome);
    if (outcome.status === 'saved') {
      resetDraft();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="brief-name" className={labelClass}>
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="brief-name"
            type="text"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="brief-email" className={labelClass}>
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="brief-email"
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="brief-inst" className={labelClass}>
            Institution / Agency <span className="text-xs text-[#666666]">(Optional)</span>
          </label>
          <input
            id="brief-inst"
            type="text"
            value={values.institution}
            onChange={(e) => setField('institution', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="brief-topic" className={labelClass}>
            Publication / Brief Focus
          </label>
          <select
            id="brief-topic"
            value={values.topic}
            onChange={(e) => setField('topic', e.target.value)}
            className={inputClass}
          >
            <option value="Executive Summary & Full Thesis">
              Executive Summary & Full Thesis
            </option>
            <option value="Agriculture & Agro-processing">Agriculture & Agro-processing</option>
            <option value="Solid Minerals & Building Materials">
              Solid Minerals & Building Materials
            </option>
            <option value="Creative Economy & Cultural Tourism">
              Creative Economy & Cultural Tourism
            </option>
            <option value="Education, Technology & Skills">
              Education, Technology & Skills
            </option>
            <option value="Healthcare & Pharmaceuticals">Healthcare & Pharmaceuticals</option>
            <option value="Custom Institutional Policy Brief">
              Custom Institutional Policy Brief
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="brief-notes" className={labelClass}>
          Request Notes <span className="text-xs text-[#666666]">(Optional)</span>
        </label>
        <textarea
          id="brief-notes"
          rows={3}
          value={values.notes}
          onChange={(e) => setField('notes', e.target.value)}
          placeholder="Specify any legislative, research, or investment context..."
          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:border-[#006400] bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting Request...' : 'Request Policy Brief'}</span>
      </button>

      <FormStatusBanner result={result} />
    </form>
  );
}
