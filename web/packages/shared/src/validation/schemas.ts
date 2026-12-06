import { z } from 'zod';

export const pgCreateSchema = z.object({
  id: z.string().min(2).max(80).optional(),
  name: z.string().trim().min(3, 'PG name must be at least 3 characters').max(120),
  type: z.enum(['girls', 'boys', 'coLiving']),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(2000),
  monthlyRent: z.coerce.number().min(2000, 'Rent must be at least ₹2,000').max(100000),
  securityDeposit: z.coerce.number().min(0).max(200000),
  sharingType: z.string().trim().min(2).max(80).default('2 & 3 Sharing'),
  minimumStay: z.string().trim().min(2).max(60).default('3 Months'),
  foodOption: z.string().trim().min(2).max(120).default('3 Meals Included (Pure Veg)'),
  electricityOption: z.string().trim().min(2).max(120).default('Included up to 50 units/mo'),
  address: z.string().trim().min(5, 'Address is required').max(240),
  locality: z.string().trim().min(2, 'Locality is required').max(100),
  city: z.string().trim().min(2).max(80).default('Ahmedabad'),
  latitude: z.coerce.number().min(20).max(26).default(23.035),
  longitude: z.coerce.number().min(70).max(76).default(72.545),
  distanceKm: z.coerce.number().min(0).max(50).default(1.5),
  contactNumber: z.string().trim().min(8, 'Valid phone number required').max(24),
  isVerified: z.boolean().default(true),
  availability: z.enum(['available', 'limited', 'full']).default('available'),
  verificationStatus: z
    .enum(['draft', 'pendingVerification', 'verified', 'published', 'suspended', 'archived'])
    .default('published'),
  photos: z.array(z.string().url()).min(1, 'At least one photo URL is required'),
  amenities: z.array(z.string().min(1)).default(['Wi-Fi', 'Food', 'CCTV']),
  rules: z.array(z.string().min(1)).default(['No smoking or alcohol', 'Keep shared areas tidy']),
  nearbyLandmarks: z
    .array(z.object({ name: z.string().min(1), distance: z.string().min(1) }))
    .default([{ name: 'University Hub', distance: '500 m' }]),
  virtualTourScenes: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        roomType: z.string().min(1),
        imageUrl: z.string().url(),
        description: z.string().min(1),
      })
    )
    .default([]),
  youtubeVideoTitle: z.string().trim().max(160).default('Complete Property Tour'),
  youtubeVideoId: z.string().trim().max(40).default('dQw4w9WgXcQ'),
});

export const pgUpdateSchema = pgCreateSchema.partial();

export const enrollmentCreateSchema = z.object({
  userId: z.string().trim().min(1).default('usr_yuvraj_01'),
  pgId: z.string().trim().min(1, 'Property is required'),
  applicantName: z.string().trim().min(2, 'Full name is required').max(100),
  applicantPhone: z.string().trim().min(8, 'Valid mobile number required').max(24),
  applicantEmail: z.string().trim().email('Valid email address required'),
  applicantGender: z.string().trim().min(1).default('Male'),
  applicantAge: z.coerce.number().int().min(16).max(80).default(21),
  occupation: z.string().trim().min(2, 'College or employer required').max(120),
  moveInDate: z.string().trim().min(4, 'Move-in date required'),
  sharingType: z.string().trim().min(2, 'Sharing preference required'),
  message: z.string().trim().max(500).default(''),
  otpCode: z.string().trim().min(4).max(8).optional(),
});

export const enrollmentStatusPatchSchema = z.object({
  status: z.enum(['submitted', 'underReview', 'accepted', 'rejected', 'cancelled']),
  adminNote: z.string().trim().max(400).optional(),
});

export const roommateCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name required').max(100),
  gender: z.enum(['Male', 'Female']),
  age: z.coerce.number().int().min(18).max(45),
  collegeOrCompany: z.string().trim().min(2, 'College or company required').max(120),
  targetLocality: z.string().trim().min(2, 'Target locality required').max(120),
  budgetMax: z.coerce.number().min(3000).max(50000),
  foodHabit: z.enum(['pureVeg', 'jain', 'vegEgg', 'nonVeg']),
  sleepHabit: z.enum(['earlyBird', 'nightOwl', 'flexible']),
  isSmokingAllowed: z.boolean().default(false),
  isAlcoholAllowed: z.boolean().default(false),
  bio: z.string().trim().min(8, 'Share a quick intro').max(400),
  contactNumber: z.string().trim().min(8).max(24),
  avatarUrl: z
    .string()
    .url()
    .default('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80'),
});

export const chatMessageSchema = z.object({
  pgId: z.string().trim().min(1),
  text: z.string().trim().min(1, 'Message cannot be empty').max(600),
});

export const communityQuestionSchema = z.object({
  pgId: z.string().trim().optional().nullable(),
  pgName: z.string().trim().optional().nullable(),
  question: z.string().trim().min(8, 'Question must be at least 8 characters').max(400),
  asker: z.string().trim().min(2).max(100).default('Student Explorer'),
});

export const communityAnswerSchema = z.object({
  questionId: z.string().trim().min(1),
  text: z.string().trim().min(3, 'Answer cannot be empty').max(600),
  responder: z.string().trim().min(2).max(100),
  isStaff: z.boolean().default(false),
});

export const tiffinRsvpSchema = z.object({
  day: z.string().trim().min(3).max(20),
  meal: z.string().trim().min(3).max(30),
  attending: z.boolean(),
});

export const partnerInquirySchema = z.object({
  ownerName: z.string().trim().min(2, 'Owner or manager name is required').max(100),
  propertyName: z.string().trim().min(2, 'Property name is required').max(120),
  phone: z.string().trim().min(8, 'Valid contact number is required').max(24),
  email: z.string().trim().email('Valid email address is required'),
  city: z.string().trim().min(2).max(80).default('Ahmedabad'),
  locality: z.string().trim().min(2, 'Locality is required').max(100),
  pgType: z.enum(['girls', 'boys', 'coLiving']),
  bedsCount: z.coerce.number().int().min(4, 'Minimum 4 beds required').max(1000),
  notes: z.string().trim().max(500).default(''),
});

export const partnerInquiryPatchSchema = z.object({
  status: z.enum(['new', 'contacted', 'onboarded', 'archived']),
});

export const userProfileUpdateSchema = z.object({
  id: z.string().trim().min(1).default('usr_yuvraj_01'),
  fullName: z.string().trim().min(2).max(100),
  mobileNumber: z.string().trim().min(8).max(24),
  email: z.string().trim().email(),
  gender: z.enum(['male', 'female', 'other']).default('male'),
  age: z.coerce.number().int().min(16).max(80).default(21),
  occupation: z.string().trim().min(2).max(120),
  preferredSharing: z.string().trim().max(60).default('2 Sharing'),
  currentCity: z.string().trim().max(80).default('Ahmedabad'),
  emergencyContact: z.string().trim().max(30).default(''),
  biometricEnabled: z.boolean().optional(),
});

export const sosAlertSchema = z.object({
  userId: z.string().trim().min(1).default('usr_yuvraj_01'),
  locationLabel: z.string().trim().min(2).max(200).default('Navrangpura / Ahmedabad University Zone'),
});

export const aiChatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Prompt is required').max(1000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .max(12)
    .default([]),
});

export const authLoginSchema = z.object({
  email: z.string().trim().email('Valid email address is required').max(140),
  password: z.string().min(6, 'Password must be at least 6 characters').max(120),
  expectedRole: z
    .enum([
      'any',
      'student',
      'professional',
      'pg_owner',
      'tenant',
      'super_admin',
      'ops_admin',
      'warden_admin',
      'admin',
    ])
    .optional(),
});

export const portalSignupSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(100),
  email: z.string().trim().email('Valid email address is required').max(140),
  mobileNumber: z.string().trim().min(8, 'Valid mobile number is required').max(24),
  password: z.string().min(8, 'Password must be at least 8 characters').max(120),
  role: z.enum(['student', 'professional', 'pg_owner']),
  occupation: z.string().trim().min(2, 'College, company, or hostel name is required').max(120),
  gender: z.enum(['male', 'female', 'other']).default('male'),
  age: z.coerce.number().int().min(16).max(80).default(21),
  currentCity: z.string().trim().min(2).max(80).default('Ahmedabad'),
  preferredSharing: z.string().trim().min(2).max(60).default('2 Sharing'),
  emergencyContact: z.string().trim().max(30).default(''),
});

export const adminSignupSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(100),
  email: z.string().trim().email('Valid official email is required').max(140),
  mobileNumber: z.string().trim().min(8, 'Valid contact number is required').max(24),
  password: z.string().min(8, 'Password must be at least 8 characters').max(120),
  role: z.enum(['super_admin', 'ops_admin', 'warden_admin']),
  occupation: z.string().trim().min(2, 'Department or title is required').max(120),
  currentCity: z.string().trim().min(2).max(80).default('Ahmedabad'),
  inviteCode: z.string().trim().min(4, 'Admin access code is required').max(80),
});
