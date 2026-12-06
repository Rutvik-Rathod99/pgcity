import type { AdminUserRole, PortalUserRole, UserRole } from '../types/pgcity';

export interface RoleMeta {
  id: UserRole;
  label: string;
  shortLabel: string;
  portal: 'portal' | 'admin';
  tagline: string;
  permissions: string[];
  occupationLabel: string;
  occupationPlaceholder: string;
}

export const PORTAL_ROLE_OPTIONS: Array<RoleMeta & { id: PortalUserRole }> = [
  {
    id: 'student',
    label: 'Student / College Resident',
    shortLabel: 'Student',
    portal: 'portal',
    tagline: 'University PG search, tiffin RSVP, roommate matcher, and parent-verified stays.',
    permissions: ['Explore verified PGs & maps', 'Apply for bed enrollments', 'Match student roommates & tiffin'],
    occupationLabel: 'College / University',
    occupationPlaceholder: 'e.g. CEPT University — Architecture',
  },
  {
    id: 'professional',
    label: 'Working Professional',
    shortLabel: 'Professional',
    portal: 'portal',
    tagline: 'Managed co-living studios, corporate zones, rent receipts & fast warden chat.',
    permissions: ['Book executive co-living suites', 'Download GST & UPI rent invoices', 'Match corporate flatmates'],
    occupationLabel: 'Company & Designation',
    occupationPlaceholder: 'e.g. Software Engineer — SG Highway',
  },
  {
    id: 'pg_owner',
    label: 'PG Owner / House Warden',
    shortLabel: 'PG Owner',
    portal: 'portal',
    tagline: 'Inspect resident demand, preview listings & track property inquiries.',
    permissions: ['Preview listed residences & pricing', 'Reply in community Q&A', 'Connect directly with resident leads'],
    occupationLabel: 'Property / Hostel Group',
    occupationPlaceholder: 'e.g. Sunrise Hostels & Co-Living',
  },
];

export const ADMIN_ROLE_OPTIONS: Array<RoleMeta & { id: AdminUserRole }> = [
  {
    id: 'super_admin',
    label: 'Super Admin',
    shortLabel: 'Super Admin',
    portal: 'admin',
    tagline: 'Full platform governance: publish/delete residences, lead decisions & team oversight.',
    permissions: ['Create, publish & delete PG inventory', 'Approve/decline student enrollments', 'Manage partner onboarding & analytics'],
    occupationLabel: 'Department / Title',
    occupationPlaceholder: 'e.g. Platform Operations Director',
  },
  {
    id: 'ops_admin',
    label: 'City Ops Manager',
    shortLabel: 'City Ops',
    portal: 'admin',
    tagline: 'Physical audit verification, property editing, enrollment pipeline & owner onboarding.',
    permissions: ['Add & update PG listings', 'Process enrollment approvals', 'Review owner partner inquiries'],
    occupationLabel: 'City Zone',
    occupationPlaceholder: 'e.g. Ahmedabad West Zone Ops',
  },
  {
    id: 'warden_admin',
    label: 'Warden / Trust Moderator',
    shortLabel: 'Moderator',
    portal: 'admin',
    tagline: 'Answer resident Q&As with Verified Staff badge, moderate roommates & view audits.',
    permissions: ['Post official staff Q&A answers', 'Moderate roommate profiles', 'Inspect analytics & live occupancy'],
    occupationLabel: 'Assigned Cluster',
    occupationPlaceholder: 'e.g. Navrangpura & Chharodi Wardens',
  },
];

export const PORTAL_ALLOWED_ROLES: UserRole[] = ['student', 'professional', 'pg_owner', 'tenant'];
export const ADMIN_ALLOWED_ROLES: UserRole[] = ['super_admin', 'ops_admin', 'warden_admin', 'admin'];

export function isAdminRole(role: string | undefined | null): boolean {
  if (!role) return false;
  return (ADMIN_ALLOWED_ROLES as string[]).includes(role);
}

export function isPortalRole(role: string | undefined | null): boolean {
  if (!role) return false;
  return (PORTAL_ALLOWED_ROLES as string[]).includes(role);
}

export function normalizeLegacyRole(role: string): UserRole {
  if (role === 'tenant') return 'student';
  if (role === 'admin') return 'super_admin';
  return role as UserRole;
}

export function getRoleLabel(role: string | undefined | null): string {
  switch (role) {
    case 'student':
    case 'tenant':
      return 'Student';
    case 'professional':
      return 'Working Pro';
    case 'pg_owner':
      return 'PG Owner';
    case 'super_admin':
    case 'admin':
      return 'Super Admin';
    case 'ops_admin':
      return 'City Ops';
    case 'warden_admin':
      return 'Moderator';
    default:
      return 'Member';
  }
}
