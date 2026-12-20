export type PGType = 'girls' | 'boys' | 'coLiving';
export type PGAvailability = 'available' | 'limited' | 'full';
export type PGVerificationStatus =
  | 'draft'
  | 'pendingVerification'
  | 'verified'
  | 'published'
  | 'suspended'
  | 'archived';

export type EnrollmentStatus = 'submitted' | 'underReview' | 'accepted' | 'rejected' | 'cancelled';
export type FoodHabit = 'pureVeg' | 'jain' | 'vegEgg' | 'nonVeg';
export type SleepHabit = 'earlyBird' | 'nightOwl' | 'flexible';
export type MessageSender = 'user' | 'landlord';
export type PartnerInquiryStatus = 'new' | 'contacted' | 'onboarded' | 'archived';

export interface LandmarkInfo {
  name: string;
  distance: string;
}

export interface VirtualTourScene {
  id: string;
  title: string;
  roomType: string;
  imageUrl: string;
  description: string;
}

export interface PGModel {
  id: string;
  name: string;
  type: PGType;
  description: string;
  monthlyRent: number;
  securityDeposit: number;
  sharingType: string;
  minimumStay: string;
  foodOption: string;
  electricityOption: string;
  address: string;
  locality: string;
  city: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  contactNumber: string;
  isVerified: boolean;
  availability: PGAvailability;
  verificationStatus: PGVerificationStatus;
  photos: string[];
  amenities: string[];
  rules: string[];
  nearbyLandmarks: LandmarkInfo[];
  virtualTourScenes: VirtualTourScene[];
  youtubeVideoTitle: string;
  youtubeVideoId: string;
  likesCount: number;
  viewsCount: number;
  contactUnlocksCount: number;
  enrollmentsCount: number;
  createdAt: string;
  updatedAt: string;
}

export type PortalUserRole = 'student' | 'professional' | 'pg_owner';
export type AdminUserRole = 'super_admin' | 'ops_admin' | 'warden_admin';
export type UserRole = PortalUserRole | AdminUserRole | 'tenant' | 'admin';

export interface UserModel {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  occupation: string;
  isVerified: boolean;
  isActive?: boolean;
  moveInDate: string;
  preferredSharing: string;
  currentCity: string;
  emergencyContact: string;
  authProvider: string;
  role: UserRole;
  biometricEnabled: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
}

export interface EnrollmentModel {
  id: string;
  userId: string;
  pgId: string;
  pgName: string;
  pgType: string;
  pgRent: number;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  applicantGender: string;
  applicantAge: number;
  occupation: string;
  moveInDate: string;
  sharingType: string;
  message: string;
  status: EnrollmentStatus;
  adminNote?: string | null;
  submittedAt: string;
  updatedAt?: string | null;
}

export interface RoommateModel {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female';
  age: number;
  collegeOrCompany: string;
  targetLocality: string;
  budgetMax: number;
  foodHabit: FoodHabit;
  sleepHabit: SleepHabit;
  isSmokingAllowed: boolean;
  isAlcoholAllowed: boolean;
  bio: string;
  contactNumber: string;
  isVerifiedStudent: boolean;
  avatarUrl: string;
  postedAt: string;
}

export interface NotificationModel {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'enrollmentSubmitted' | 'enrollmentAccepted' | 'enrollmentRejected' | 'availabilityAlert' | 'system';
  pgId?: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface ChatMessageModel {
  id: string;
  pgId: string;
  pgName: string;
  text: string;
  sender: MessageSender;
  timestamp: string;
}

export interface RentReceiptModel {
  invoiceId: string;
  userId: string;
  monthYear: string;
  pgName: string;
  amount: number;
  electricityCharges: number;
  maintenanceCharges: number;
  transactionReference: string;
  paidDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface CommunityAnswer {
  text: string;
  responder: string;
  isStaff: boolean;
  createdAt?: string;
}

export interface CommunityQAModel {
  id: string;
  pgId?: string | null;
  pgName?: string | null;
  question: string;
  asker: string;
  upvotes: number;
  answers: CommunityAnswer[];
  createdAt: string;
}

export interface PartnerInquiryModel {
  id: string;
  ownerName: string;
  propertyName: string;
  phone: string;
  email: string;
  city: string;
  locality: string;
  pgType: PGType;
  bedsCount: number;
  notes: string;
  status: PartnerInquiryStatus;
  createdAt: string;
}

export const DEFAULT_PAGE_SIZE = 5;
export const MAX_PAGE_SIZE = 2000;
export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50, 100, 500, 1000, 2000] as const;

export interface PagedResult<T> {
  items: T[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface AdminStatsSummary {
  totalPGs: number;
  publishedPGs: number;
  verifiedPGs: number;
  totalViews: number;
  totalLikes: number;
  totalUnlocks: number;
  totalEnrollments: number;
  acceptedEnrollments: number;
  pendingEnrollments: number;
  totalInquiries: number;
  avgMonthlyRent: number;
  localityBreakdown: Array<{ locality: string; count: number; views: number; unlocks: number; leads: number }>;
  typeBreakdown: Array<{ type: string; count: number }>;
}
