import { UserCheck, ExternalLink, User } from 'lucide-react';
import type { BoardMember } from '../data/board';
import { EditorialImage } from './EditorialImage';

export function BoardCard({ member }: { member: BoardMember }) {
  return (
    <article
      className={`flex flex-col border rounded-sm overflow-hidden transition-colors ${
        member.isPlaceholder
          ? 'bg-[#F7F9F6] border-neutral-200 border-dashed'
          : 'bg-white border-neutral-200 hover:border-[#006400]'
      }`}
    >
      <div className="aspect-[4/3] bg-[#F7F9F6] border-b border-neutral-200 flex items-center justify-center overflow-hidden">
        {member.photoUrl ? (
          <EditorialImage
            src={member.photoUrl}
            alt={`${member.name} — ${member.role}`}
            fallbackTitle={member.name}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-white border border-neutral-200 flex items-center justify-center mb-3">
              {member.isPlaceholder ? (
                <User className="w-7 h-7 text-[#666666]" aria-hidden="true" />
              ) : (
                <UserCheck className="w-7 h-7 text-[#006400]" aria-hidden="true" />
              )}
            </div>
            <span className="text-xs font-mono text-[#666666]">
              {member.isPlaceholder
                ? 'Trustee Portrait Placeholder'
                : 'Official Portrait Pending Upload'}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs font-medium text-[#006400] mb-1">{member.role}</p>
        <h3 className="font-heading text-lg font-semibold text-[#222222] mb-2">
          {member.name}
        </h3>
        <p className="text-sm text-[#666666] leading-relaxed flex-1">{member.bio}</p>

        {member.linkedinUrl && (
          <div className="pt-4 mt-4 border-t border-neutral-100">
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#006400] hover:text-[#004b00]"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
