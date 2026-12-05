import type {
  EnrollmentStatus,
  PGAvailability,
  PGType,
  PGVerificationStatus,
  PartnerInquiryStatus,
} from '../types/pgcity';

export const APP_URLS = {
  landing: process.env.NEXT_PUBLIC_LANDING_URL || 'http://localhost:4000',
  portal: process.env.NEXT_PUBLIC_PORTAL_URL || 'http://localhost:4001',
  admin: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:4002',
};

export function formatInr(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

export function getPgTypeLabel(type: PGType | string): string {
  if (type === 'girls') return 'Girls PG';
  if (type === 'boys') return 'Boys PG';
  return 'Co-Living';
}

export function getAvailabilityMeta(avail: PGAvailability): {
  label: string;
  color: 'success' | 'warning' | 'danger';
} {
  if (avail === 'available') return { label: 'Available', color: 'success' };
  if (avail === 'limited') return { label: 'Limited Beds', color: 'warning' };
  return { label: 'Full', color: 'danger' };
}

export function getVerificationMeta(status: PGVerificationStatus): {
  label: string;
  color: 'success' | 'warning' | 'primary' | 'danger' | 'neutral';
} {
  switch (status) {
    case 'published':
      return { label: 'Published', color: 'success' };
    case 'verified':
      return { label: 'Verified', color: 'primary' };
    case 'pendingVerification':
      return { label: 'Pending Audit', color: 'warning' };
    case 'suspended':
      return { label: 'Suspended', color: 'danger' };
    case 'archived':
      return { label: 'Archived', color: 'neutral' };
    default:
      return { label: 'Draft', color: 'neutral' };
  }
}

export function getEnrollmentStatusMeta(status: EnrollmentStatus): {
  label: string;
  color: 'success' | 'warning' | 'primary' | 'danger' | 'neutral';
} {
  switch (status) {
    case 'accepted':
      return { label: 'Accepted', color: 'success' };
    case 'underReview':
      return { label: 'Under Review', color: 'warning' };
    case 'submitted':
      return { label: 'Submitted', color: 'primary' };
    case 'rejected':
      return { label: 'Rejected', color: 'danger' };
    case 'cancelled':
      return { label: 'Cancelled', color: 'neutral' };
  }
}

export function getInquiryStatusMeta(status: PartnerInquiryStatus): {
  label: string;
  color: 'success' | 'warning' | 'primary' | 'neutral';
} {
  switch (status) {
    case 'onboarded':
      return { label: 'Onboarded', color: 'success' };
    case 'contacted':
      return { label: 'Contacted', color: 'warning' };
    case 'new':
      return { label: 'New Lead', color: 'primary' };
    case 'archived':
      return { label: 'Archived', color: 'neutral' };
  }
}
