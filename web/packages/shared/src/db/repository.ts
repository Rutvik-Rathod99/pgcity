import crypto from 'node:crypto';
import { queryPg, withPgTransaction } from './database';
import type {
  AdminStatsSummary,
  ChatMessageModel,
  CommunityAnswer,
  CommunityQAModel,
  EnrollmentModel,
  EnrollmentStatus,
  LandmarkInfo,
  NotificationModel,
  PGAvailability,
  PGModel,
  PGType,
  PGVerificationStatus,
  PagedResult,
  PartnerInquiryModel,
  PartnerInquiryStatus,
  RentReceiptModel,
  RoommateModel,
  UserModel,
  VirtualTourScene,
} from '../types/pgcity';

export interface PaginationInput {
  page?: number;
  pageSize?: number;
}

export function normalizePagination(input: PaginationInput = {}): {
  page: number;
  pageSize: number;
  offset: number;
} {
  const rawPage = Number(input.page ?? 1);
  const rawSize = Number(input.pageSize ?? 5);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const pageSize = Number.isFinite(rawSize) && rawSize >= 1 ? Math.min(2000, Math.floor(rawSize)) : 5;
  return { page, pageSize, offset: (page - 1) * pageSize };
}

function buildPaged<T>(items: T[], totalItems: number, page: number, pageSize: number): PagedResult<T> {
  return {
    items,
    totalItems,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
  };
}

export const DEFAULT_USER_ID = 'usr_yuvraj_01';

function parseJson<T>(raw: unknown, fallback: T): T {
  if (raw === null || raw === undefined) return fallback;
  if (typeof raw === 'object') return raw as T;
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function toBool(v: unknown): boolean {
  return v === true || v === 1 || v === 'true' || v === 't';
}

function mapPgRow(row: Record<string, unknown>): PGModel {
  return {
    id: String(row.id),
    name: String(row.name),
    type: String(row.type) as PGType,
    description: String(row.description),
    monthlyRent: Number(row.monthly_rent),
    securityDeposit: Number(row.security_deposit),
    sharingType: String(row.sharing_type),
    minimumStay: String(row.minimum_stay),
    foodOption: String(row.food_option),
    electricityOption: String(row.electricity_option),
    address: String(row.address),
    locality: String(row.locality),
    city: String(row.city),
    latitude: Number(row.latitude),
    longitude: Number(row.longitude),
    distanceKm: Number(row.distance_km),
    contactNumber: String(row.contact_number),
    isVerified: toBool(row.is_verified),
    availability: String(row.availability) as PGAvailability,
    verificationStatus: String(row.verification_status) as PGVerificationStatus,
    photos: parseJson<string[]>(row.photos_json, []),
    amenities: parseJson<string[]>(row.amenities_json, []),
    rules: parseJson<string[]>(row.rules_json, []),
    nearbyLandmarks: parseJson<LandmarkInfo[]>(row.landmarks_json, []),
    virtualTourScenes: parseJson<VirtualTourScene[]>(row.virtual_scenes_json, []),
    youtubeVideoTitle: String(row.youtube_video_title),
    youtubeVideoId: String(row.youtube_video_id),
    likesCount: Number(row.likes_count),
    viewsCount: Number(row.views_count),
    contactUnlocksCount: Number(row.contact_unlocks_count),
    enrollmentsCount: Number(row.enrollments_count),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapUserRow(row: Record<string, unknown>): UserModel {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    mobileNumber: String(row.mobile_number),
    email: String(row.email),
    gender: (String(row.gender) as UserModel['gender']) || 'male',
    age: Number(row.age),
    occupation: String(row.occupation),
    isVerified: toBool(row.is_verified),
    isActive: row.is_active === undefined ? true : toBool(row.is_active),
    moveInDate: String(row.move_in_date),
    preferredSharing: String(row.preferred_sharing),
    currentCity: String(row.current_city),
    emergencyContact: String(row.emergency_contact ?? ''),
    authProvider: String(row.auth_provider),
    role: String(row.role) as UserModel['role'],
    biometricEnabled: toBool(row.biometric_enabled),
    lastLoginAt: row.last_login_at != null ? String(row.last_login_at) : null,
    createdAt: String(row.created_at),
  };
}

function mapEnrollmentRow(row: Record<string, unknown>): EnrollmentModel {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    pgId: String(row.pg_id),
    pgName: String(row.pg_name),
    pgType: String(row.pg_type),
    pgRent: Number(row.pg_rent),
    applicantName: String(row.applicant_name),
    applicantPhone: String(row.applicant_phone),
    applicantEmail: String(row.applicant_email),
    applicantGender: String(row.applicant_gender),
    applicantAge: Number(row.applicant_age),
    occupation: String(row.occupation),
    moveInDate: String(row.move_in_date),
    sharingType: String(row.sharing_type),
    message: String(row.message ?? ''),
    status: String(row.status) as EnrollmentStatus,
    adminNote: row.admin_note != null ? String(row.admin_note) : null,
    submittedAt: String(row.submitted_at),
    updatedAt: row.updated_at != null ? String(row.updated_at) : null,
  };
}

export interface ListPGsFilter {
  search?: string;
  type?: string;
  locality?: string;
  maxRent?: number;
  minRent?: number;
  onlyAvailable?: boolean;
  includeAllStatuses?: boolean;
  likedByUserId?: string;
  sort?: 'recommended' | 'rentAsc' | 'rentDesc' | 'nearest' | 'mostViewed';
}

function buildPgQueryParts(filter: ListPGsFilter = {}) {
  const clauses: string[] = [];
  const params: unknown[] = [];
  const pushParam = (val: unknown) => {
    params.push(val);
    return `$${params.length}`;
  };

  if (!filter.includeAllStatuses) {
    clauses.push(`verification_status = 'published'`);
  }
  if (filter.type && ['girls', 'boys', 'coLiving'].includes(filter.type)) {
    clauses.push(`type = ${pushParam(filter.type)}`);
  }
  if (filter.locality && filter.locality !== 'All') {
    clauses.push(`LOWER(locality) = LOWER(${pushParam(filter.locality)})`);
  }
  if (typeof filter.minRent === 'number' && !Number.isNaN(filter.minRent)) {
    clauses.push(`monthly_rent >= ${pushParam(filter.minRent)}`);
  }
  if (typeof filter.maxRent === 'number' && !Number.isNaN(filter.maxRent)) {
    clauses.push(`monthly_rent <= ${pushParam(filter.maxRent)}`);
  }
  if (filter.onlyAvailable) {
    clauses.push(`availability IN ('available', 'limited')`);
  }
  if (filter.likedByUserId) {
    const pUser = pushParam(filter.likedByUserId);
    clauses.push(`EXISTS (SELECT 1 FROM pg_likes pl WHERE pl.pg_id = pgs.id AND pl.user_id = ${pUser})`);
  }
  if (filter.search && filter.search.trim()) {
    const p = pushParam(`%${filter.search.trim().toLowerCase()}%`);
    clauses.push(
      `(LOWER(name) LIKE ${p} OR LOWER(locality) LIKE ${p} OR LOWER(address) LIKE ${p} OR LOWER(description) LIKE ${p} OR LOWER(amenities_json::text) LIKE ${p})`
    );
  }

  let orderBy = 'is_verified DESC, views_count DESC, monthly_rent ASC';
  if (filter.sort === 'rentAsc') orderBy = 'monthly_rent ASC';
  else if (filter.sort === 'rentDesc') orderBy = 'monthly_rent DESC';
  else if (filter.sort === 'nearest') orderBy = 'distance_km ASC';
  else if (filter.sort === 'mostViewed') orderBy = 'views_count DESC';

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  return { whereSql, orderBy, params };
}

export async function listPGs(filter: ListPGsFilter = {}): Promise<PGModel[]> {
  const { whereSql, orderBy, params } = buildPgQueryParts(filter);
  const res = await queryPg(`SELECT * FROM pgs ${whereSql} ORDER BY ${orderBy}`, params);
  return res.rows.map(mapPgRow);
}

export async function listPGsPaged(
  filter: ListPGsFilter & PaginationInput = {}
): Promise<PagedResult<PGModel> & { lowestRent: number }> {
  const { page, pageSize, offset } = normalizePagination(filter);
  const { whereSql, orderBy, params } = buildPgQueryParts(filter);
  const limitParam = `$${params.length + 1}`;
  const offsetParam = `$${params.length + 2}`;

  const [countRes, rowsRes] = await Promise.all([
    queryPg(
      `SELECT COUNT(*)::int AS total, COALESCE(MIN(monthly_rent), 0)::int AS lowest_rent FROM pgs ${whereSql}`,
      params
    ),
    queryPg(
      `SELECT * FROM pgs ${whereSql} ORDER BY ${orderBy} LIMIT ${limitParam} OFFSET ${offsetParam}`,
      [...params, pageSize, offset]
    ),
  ]);

  const totalItems = Number(countRes.rows[0]?.total ?? 0);
  const lowestRent = Number(countRes.rows[0]?.lowest_rent ?? 0);
  return {
    ...buildPaged(rowsRes.rows.map(mapPgRow), totalItems, page, pageSize),
    lowestRent,
  };
}

export async function getPGById(id: string): Promise<PGModel | null> {
  const res = await queryPg('SELECT * FROM pgs WHERE id = $1', [id]);
  return res.rows[0] ? mapPgRow(res.rows[0]) : null;
}

export async function incrementPGView(id: string): Promise<PGModel | null> {
  const res = await queryPg(
    'UPDATE pgs SET views_count = views_count + 1 WHERE id = $1 RETURNING *',
    [id]
  );
  return res.rows[0] ? mapPgRow(res.rows[0]) : null;
}

export interface CreatePGInput {
  id?: string;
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
}

export async function createPG(input: CreatePGInput): Promise<PGModel> {
  const slug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 32);
  const id = input.id?.trim() || `pg_${slug || 'space'}_${crypto.randomBytes(3).toString('hex')}`;
  const now = new Date().toISOString();

  const res = await queryPg(
    `INSERT INTO pgs (
      id, name, type, description, monthly_rent, security_deposit, sharing_type, minimum_stay,
      food_option, electricity_option, address, locality, city, latitude, longitude, distance_km,
      contact_number, is_verified, availability, verification_status, photos_json, amenities_json,
      rules_json, landmarks_json, virtual_scenes_json, youtube_video_title, youtube_video_id,
      likes_count, views_count, contact_unlocks_count, enrollments_count, created_at, updated_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8,
      $9, $10, $11, $12, $13, $14, $15, $16,
      $17, $18, $19, $20, $21::jsonb, $22::jsonb,
      $23::jsonb, $24::jsonb, $25::jsonb, $26, $27,
      0, 1, 0, 0, $28, $29
    ) RETURNING *`,
    [
      id,
      input.name,
      input.type,
      input.description,
      input.monthlyRent,
      input.securityDeposit,
      input.sharingType,
      input.minimumStay,
      input.foodOption,
      input.electricityOption,
      input.address,
      input.locality,
      input.city,
      input.latitude,
      input.longitude,
      input.distanceKm,
      input.contactNumber,
      input.isVerified,
      input.availability,
      input.verificationStatus,
      JSON.stringify(input.photos),
      JSON.stringify(input.amenities),
      JSON.stringify(input.rules),
      JSON.stringify(input.nearbyLandmarks),
      JSON.stringify(input.virtualTourScenes),
      input.youtubeVideoTitle,
      input.youtubeVideoId,
      now,
      now,
    ]
  );

  if (!res.rows[0]) throw new Error('Failed to create PG in PostgreSQL.');
  return mapPgRow(res.rows[0]);
}

export async function updatePG(id: string, patch: Partial<CreatePGInput>): Promise<PGModel | null> {
  const existing = await getPGById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const merged = {
    name: patch.name ?? existing.name,
    type: patch.type ?? existing.type,
    description: patch.description ?? existing.description,
    monthlyRent: patch.monthlyRent ?? existing.monthlyRent,
    securityDeposit: patch.securityDeposit ?? existing.securityDeposit,
    sharingType: patch.sharingType ?? existing.sharingType,
    minimumStay: patch.minimumStay ?? existing.minimumStay,
    foodOption: patch.foodOption ?? existing.foodOption,
    electricityOption: patch.electricityOption ?? existing.electricityOption,
    address: patch.address ?? existing.address,
    locality: patch.locality ?? existing.locality,
    city: patch.city ?? existing.city,
    latitude: patch.latitude ?? existing.latitude,
    longitude: patch.longitude ?? existing.longitude,
    distanceKm: patch.distanceKm ?? existing.distanceKm,
    contactNumber: patch.contactNumber ?? existing.contactNumber,
    isVerified: patch.isVerified ?? existing.isVerified,
    availability: patch.availability ?? existing.availability,
    verificationStatus: patch.verificationStatus ?? existing.verificationStatus,
    photos: patch.photos ?? existing.photos,
    amenities: patch.amenities ?? existing.amenities,
    rules: patch.rules ?? existing.rules,
    nearbyLandmarks: patch.nearbyLandmarks ?? existing.nearbyLandmarks,
    virtualTourScenes: patch.virtualTourScenes ?? existing.virtualTourScenes,
    youtubeVideoTitle: patch.youtubeVideoTitle ?? existing.youtubeVideoTitle,
    youtubeVideoId: patch.youtubeVideoId ?? existing.youtubeVideoId,
  };

  const res = await queryPg(
    `UPDATE pgs SET
      name = $1, type = $2, description = $3, monthly_rent = $4, security_deposit = $5,
      sharing_type = $6, minimum_stay = $7, food_option = $8, electricity_option = $9,
      address = $10, locality = $11, city = $12, latitude = $13, longitude = $14, distance_km = $15,
      contact_number = $16, is_verified = $17, availability = $18, verification_status = $19,
      photos_json = $20::jsonb, amenities_json = $21::jsonb, rules_json = $22::jsonb, landmarks_json = $23::jsonb,
      virtual_scenes_json = $24::jsonb, youtube_video_title = $25, youtube_video_id = $26, updated_at = $27
     WHERE id = $28 RETURNING *`,
    [
      merged.name,
      merged.type,
      merged.description,
      merged.monthlyRent,
      merged.securityDeposit,
      merged.sharingType,
      merged.minimumStay,
      merged.foodOption,
      merged.electricityOption,
      merged.address,
      merged.locality,
      merged.city,
      merged.latitude,
      merged.longitude,
      merged.distanceKm,
      merged.contactNumber,
      merged.isVerified,
      merged.availability,
      merged.verificationStatus,
      JSON.stringify(merged.photos),
      JSON.stringify(merged.amenities),
      JSON.stringify(merged.rules),
      JSON.stringify(merged.nearbyLandmarks),
      JSON.stringify(merged.virtualTourScenes),
      merged.youtubeVideoTitle,
      merged.youtubeVideoId,
      now,
      id,
    ]
  );

  return res.rows[0] ? mapPgRow(res.rows[0]) : null;
}

export async function deletePG(id: string): Promise<boolean> {
  const res = await queryPg('DELETE FROM pgs WHERE id = $1', [id]);
  return (res.rowCount ?? 0) > 0;
}

export async function getLikedPGIds(userId: string = DEFAULT_USER_ID): Promise<string[]> {
  const res = await queryPg(
    'SELECT pg_id FROM pg_likes WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return res.rows.map((r) => String(r.pg_id));
}

export async function togglePGLike(
  pgId: string,
  userId: string = DEFAULT_USER_ID
): Promise<{ liked: boolean; likesCount: number }> {
  return withPgTransaction(async (client) => {
    const pgCheck = await client.query('SELECT id, likes_count FROM pgs WHERE id = $1', [pgId]);
    if (pgCheck.rowCount === 0) throw new Error('PG property not found');

    const existing = await client.query(
      'SELECT 1 FROM pg_likes WHERE user_id = $1 AND pg_id = $2',
      [userId, pgId]
    );
    const now = new Date().toISOString();
    let liked = false;
    let updatedCount = Number(pgCheck.rows[0].likes_count);

    if ((existing.rowCount ?? 0) > 0) {
      await client.query('DELETE FROM pg_likes WHERE user_id = $1 AND pg_id = $2', [userId, pgId]);
      const dec = await client.query(
        'UPDATE pgs SET likes_count = GREATEST(0, likes_count - 1) WHERE id = $1 RETURNING likes_count',
        [pgId]
      );
      liked = false;
      updatedCount = Number(dec.rows[0].likes_count);
    } else {
      await client.query(
        'INSERT INTO pg_likes (user_id, pg_id, created_at) VALUES ($1, $2, $3)',
        [userId, pgId, now]
      );
      const inc = await client.query(
        'UPDATE pgs SET likes_count = likes_count + 1 WHERE id = $1 RETURNING likes_count',
        [pgId]
      );
      liked = true;
      updatedCount = Number(inc.rows[0].likes_count);
    }

    return { liked, likesCount: updatedCount };
  });
}

export async function getUnlockedPGIds(userId: string = DEFAULT_USER_ID): Promise<string[]> {
  const res = await queryPg('SELECT pg_id FROM pg_contact_unlocks WHERE user_id = $1', [userId]);
  return res.rows.map((r) => String(r.pg_id));
}

export async function unlockPGContact(
  pgId: string,
  userId: string = DEFAULT_USER_ID
): Promise<{ unlocked: boolean; contactNumber: string; contactUnlocksCount: number }> {
  return withPgTransaction(async (client) => {
    const pgRes = await client.query(
      'SELECT contact_number, contact_unlocks_count FROM pgs WHERE id = $1',
      [pgId]
    );
    if (pgRes.rowCount === 0) throw new Error('PG property not found');

    const contactNumber = String(pgRes.rows[0].contact_number);
    let contactUnlocksCount = Number(pgRes.rows[0].contact_unlocks_count);

    const existing = await client.query(
      'SELECT id FROM pg_contact_unlocks WHERE user_id = $1 AND pg_id = $2',
      [userId, pgId]
    );
    if (existing.rowCount === 0) {
      const unlockId = `unl_${crypto.randomBytes(5).toString('hex')}`;
      await client.query(
        'INSERT INTO pg_contact_unlocks (id, user_id, pg_id, ad_completed, created_at) VALUES ($1, $2, $3, TRUE, $4)',
        [unlockId, userId, pgId, new Date().toISOString()]
      );
      const inc = await client.query(
        'UPDATE pgs SET contact_unlocks_count = contact_unlocks_count + 1 WHERE id = $1 RETURNING contact_unlocks_count',
        [pgId]
      );
      contactUnlocksCount = Number(inc.rows[0].contact_unlocks_count);
    }

    return { unlocked: true, contactNumber, contactUnlocksCount };
  });
}

export async function listEnrollments(
  filter: { userId?: string; status?: string } = {}
): Promise<EnrollmentModel[]> {
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filter.userId) {
    params.push(filter.userId);
    clauses.push(`user_id = $${params.length}`);
  }
  if (filter.status && filter.status !== 'all') {
    params.push(filter.status);
    clauses.push(`status = $${params.length}`);
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const res = await queryPg(
    `SELECT * FROM enrollments ${whereSql} ORDER BY submitted_at DESC`,
    params
  );
  return res.rows.map(mapEnrollmentRow);
}

export async function listEnrollmentsPaged(
  filter: { userId?: string; status?: string; search?: string } & PaginationInput = {}
): Promise<PagedResult<EnrollmentModel>> {
  const { page, pageSize, offset } = normalizePagination(filter);
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filter.userId) {
    params.push(filter.userId);
    clauses.push(`user_id = $${params.length}`);
  }
  if (filter.status && filter.status !== 'all') {
    params.push(filter.status);
    clauses.push(`status = $${params.length}`);
  }
  if (filter.search && filter.search.trim()) {
    params.push(`%${filter.search.trim().toLowerCase()}%`);
    const p = `$${params.length}`;
    clauses.push(`(LOWER(applicant_name) LIKE ${p} OR LOWER(pg_name) LIKE ${p} OR LOWER(applicant_email) LIKE ${p})`);
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const [countRes, rowsRes] = await Promise.all([
    queryPg(`SELECT COUNT(*)::int AS total FROM enrollments ${whereSql}`, params),
    queryPg(
      `SELECT * FROM enrollments ${whereSql} ORDER BY submitted_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, pageSize, offset]
    ),
  ]);
  return buildPaged(rowsRes.rows.map(mapEnrollmentRow), Number(countRes.rows[0]?.total ?? 0), page, pageSize);
}

export interface CreateEnrollmentInput {
  userId: string;
  pgId: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  applicantGender: string;
  applicantAge: number;
  occupation: string;
  moveInDate: string;
  sharingType: string;
  message: string;
}

export async function createEnrollment(input: CreateEnrollmentInput): Promise<EnrollmentModel> {
  return withPgTransaction(async (client) => {
    const pgRes = await client.query('SELECT id, name, type, monthly_rent FROM pgs WHERE id = $1', [
      input.pgId,
    ]);
    if (pgRes.rowCount === 0) throw new Error('Target PG property does not exist');

    const pg = pgRes.rows[0];
    const id = `enr_${crypto.randomBytes(5).toString('hex')}`;
    const now = new Date().toISOString();

    const enrRes = await client.query(
      `INSERT INTO enrollments (
        id, user_id, pg_id, pg_name, pg_type, pg_rent, applicant_name, applicant_phone,
        applicant_email, applicant_gender, applicant_age, occupation, move_in_date,
        sharing_type, message, status, admin_note, submitted_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, 'submitted', NULL, $16, NULL)
      RETURNING *`,
      [
        id,
        input.userId,
        pg.id,
        pg.name,
        pg.type,
        pg.monthly_rent,
        input.applicantName,
        input.applicantPhone,
        input.applicantEmail,
        input.applicantGender,
        input.applicantAge,
        input.occupation,
        input.moveInDate,
        input.sharingType,
        input.message,
        now,
      ]
    );

    await client.query('UPDATE pgs SET enrollments_count = enrollments_count + 1 WHERE id = $1', [
      pg.id,
    ]);

    const notifId = `notif_${crypto.randomBytes(5).toString('hex')}`;
    await client.query(
      'INSERT INTO notifications (id, user_id, title, message, type, pg_id, is_read, created_at) VALUES ($1, $2, $3, $4, $5, $6, FALSE, $7)',
      [
        notifId,
        input.userId,
        `Enrollment Submitted: ${pg.name}`,
        `Your ${input.sharingType} enrollment request (${id}) is submitted and queued for PGCity verification.`,
        'enrollmentSubmitted',
        pg.id,
        now,
      ]
    );

    return mapEnrollmentRow(enrRes.rows[0]);
  });
}

export async function updateEnrollmentStatus(
  id: string,
  status: EnrollmentStatus,
  adminNote?: string
): Promise<EnrollmentModel | null> {
  return withPgTransaction(async (client) => {
    const existingRes = await client.query('SELECT * FROM enrollments WHERE id = $1', [id]);
    if (existingRes.rowCount === 0) return null;

    const existing = mapEnrollmentRow(existingRes.rows[0]);
    const now = new Date().toISOString();
    const noteToSave = adminNote !== undefined ? adminNote : existing.adminNote ?? null;

    const updatedRes = await client.query(
      'UPDATE enrollments SET status = $1, admin_note = $2, updated_at = $3 WHERE id = $4 RETURNING *',
      [status, noteToSave, now, id]
    );

    const notifType =
      status === 'accepted'
        ? 'enrollmentAccepted'
        : status === 'rejected'
          ? 'enrollmentRejected'
          : 'system';
    const title =
      status === 'accepted'
        ? `Visit & Seat Approved — ${existing.pgName}`
        : status === 'rejected'
          ? `Enrollment Declined — ${existing.pgName}`
          : status === 'underReview'
            ? `Enrollment Under Review — ${existing.pgName}`
            : `Enrollment Cancelled — ${existing.pgName}`;
    const body = noteToSave?.trim()
      ? noteToSave
      : `Your enrollment status for ${existing.pgName} changed to ${status}.`;

    await client.query(
      'INSERT INTO notifications (id, user_id, title, message, type, pg_id, is_read, created_at) VALUES ($1, $2, $3, $4, $5, $6, FALSE, $7)',
      [
        `notif_${crypto.randomBytes(5).toString('hex')}`,
        existing.userId,
        title,
        body,
        notifType,
        existing.pgId,
        now,
      ]
    );

    return mapEnrollmentRow(updatedRes.rows[0]);
  });
}

export async function listNotifications(
  userId: string = DEFAULT_USER_ID
): Promise<NotificationModel[]> {
  const res = await queryPg(
    'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return res.rows.map((r) => ({
    id: String(r.id),
    userId: String(r.user_id),
    title: String(r.title),
    message: String(r.message),
    type: String(r.type) as NotificationModel['type'],
    pgId: r.pg_id != null ? String(r.pg_id) : null,
    isRead: toBool(r.is_read),
    createdAt: String(r.created_at),
  }));
}

export async function listNotificationsPaged(
  userId: string = DEFAULT_USER_ID,
  pagination: PaginationInput = {}
): Promise<PagedResult<NotificationModel> & { unreadCount: number }> {
  const { page, pageSize, offset } = normalizePagination(pagination);
  const [countRes, rowsRes] = await Promise.all([
    queryPg(
      `SELECT COUNT(*)::int AS total,
              COALESCE(SUM(CASE WHEN is_read = FALSE THEN 1 ELSE 0 END), 0)::int AS unread_count
       FROM notifications WHERE user_id = $1`,
      [userId]
    ),
    queryPg(
      'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [userId, pageSize, offset]
    ),
  ]);
  const mapped: NotificationModel[] = rowsRes.rows.map((r) => ({
    id: String(r.id),
    userId: String(r.user_id),
    title: String(r.title),
    message: String(r.message),
    type: String(r.type) as NotificationModel['type'],
    pgId: r.pg_id != null ? String(r.pg_id) : null,
    isRead: toBool(r.is_read),
    createdAt: String(r.created_at),
  }));
  return {
    ...buildPaged(mapped, Number(countRes.rows[0]?.total ?? 0), page, pageSize),
    unreadCount: Number(countRes.rows[0]?.unread_count ?? 0),
  };
}

export async function markNotificationsRead(
  userId: string = DEFAULT_USER_ID,
  notificationId?: string
): Promise<void> {
  if (notificationId) {
    await queryPg('UPDATE notifications SET is_read = TRUE WHERE id = $1 AND user_id = $2', [
      notificationId,
      userId,
    ]);
  } else {
    await queryPg('UPDATE notifications SET is_read = TRUE WHERE user_id = $1', [userId]);
  }
}

function mapRoommateRow(r: Record<string, unknown>): RoommateModel {
  return {
    id: String(r.id),
    fullName: String(r.full_name),
    gender: (String(r.gender) === 'Female' ? 'Female' : 'Male') as RoommateModel['gender'],
    age: Number(r.age),
    collegeOrCompany: String(r.college_or_company),
    targetLocality: String(r.target_locality),
    budgetMax: Number(r.budget_max),
    foodHabit: String(r.food_habit) as RoommateModel['foodHabit'],
    sleepHabit: String(r.sleep_habit) as RoommateModel['sleepHabit'],
    isSmokingAllowed: toBool(r.is_smoking_allowed),
    isAlcoholAllowed: toBool(r.is_alcohol_allowed),
    bio: String(r.bio),
    contactNumber: String(r.contact_number),
    isVerifiedStudent: toBool(r.is_verified_student),
    avatarUrl: String(r.avatar_url),
    postedAt: String(r.posted_at),
  };
}

export async function listRoommates(): Promise<RoommateModel[]> {
  const res = await queryPg('SELECT * FROM roommates ORDER BY posted_at DESC');
  return res.rows.map(mapRoommateRow);
}

export async function listRoommatesPaged(
  filter: { gender?: string; foodHabit?: string; search?: string } & PaginationInput = {}
): Promise<PagedResult<RoommateModel>> {
  const { page, pageSize, offset } = normalizePagination(filter);
  const clauses: string[] = [];
  const params: unknown[] = [];
  if (filter.gender && filter.gender !== 'All') {
    params.push(filter.gender);
    clauses.push(`gender = $${params.length}`);
  }
  if (filter.foodHabit && filter.foodHabit !== 'All') {
    params.push(filter.foodHabit);
    clauses.push(`food_habit = $${params.length}`);
  }
  if (filter.search && filter.search.trim()) {
    params.push(`%${filter.search.trim().toLowerCase()}%`);
    const p = `$${params.length}`;
    clauses.push(`(LOWER(full_name) LIKE ${p} OR LOWER(college_or_company) LIKE ${p} OR LOWER(target_locality) LIKE ${p})`);
  }
  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const [countRes, rowsRes] = await Promise.all([
    queryPg(`SELECT COUNT(*)::int AS total FROM roommates ${whereSql}`, params),
    queryPg(
      `SELECT * FROM roommates ${whereSql} ORDER BY posted_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, pageSize, offset]
    ),
  ]);
  return buildPaged(rowsRes.rows.map(mapRoommateRow), Number(countRes.rows[0]?.total ?? 0), page, pageSize);
}

export async function createRoommate(
  input: Omit<RoommateModel, 'id' | 'postedAt' | 'isVerifiedStudent'>
): Promise<RoommateModel> {
  const id = `rm_${crypto.randomBytes(5).toString('hex')}`;
  const now = new Date().toISOString();

  await queryPg(
    `INSERT INTO roommates (
      id, full_name, gender, age, college_or_company, target_locality, budget_max,
      food_habit, sleep_habit, is_smoking_allowed, is_alcohol_allowed, bio,
      contact_number, is_verified_student, avatar_url, posted_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, TRUE, $14, $15)`,
    [
      id,
      input.fullName,
      input.gender,
      input.age,
      input.collegeOrCompany,
      input.targetLocality,
      input.budgetMax,
      input.foodHabit,
      input.sleepHabit,
      input.isSmokingAllowed,
      input.isAlcoholAllowed,
      input.bio,
      input.contactNumber,
      input.avatarUrl,
      now,
    ]
  );

  return {
    id,
    ...input,
    isVerifiedStudent: true,
    postedAt: now,
  };
}

export async function deleteRoommate(id: string): Promise<boolean> {
  const res = await queryPg('DELETE FROM roommates WHERE id = $1', [id]);
  return (res.rowCount ?? 0) > 0;
}

export async function listChatMessages(pgId?: string): Promise<ChatMessageModel[]> {
  const res = pgId
    ? await queryPg('SELECT * FROM chat_messages WHERE pg_id = $1 ORDER BY timestamp ASC', [pgId])
    : await queryPg('SELECT * FROM chat_messages ORDER BY timestamp ASC');
  return res.rows.map((r) => ({
    id: String(r.id),
    pgId: String(r.pg_id),
    pgName: String(r.pg_name),
    text: String(r.text),
    sender: String(r.sender) === 'landlord' ? 'landlord' : 'user',
    timestamp: String(r.timestamp),
  }));
}

export async function listChatMessagesPaged(
  pgId?: string,
  pagination: PaginationInput = {}
): Promise<PagedResult<ChatMessageModel>> {
  const { page, pageSize, offset } = normalizePagination(pagination);
  const whereSql = pgId ? 'WHERE pg_id = $1' : '';
  const baseParams = pgId ? [pgId] : [];
  const limitParam = `$${baseParams.length + 1}`;
  const offsetParam = `$${baseParams.length + 2}`;

  const [countRes, rowsRes] = await Promise.all([
    queryPg(`SELECT COUNT(*)::int AS total FROM chat_messages ${whereSql}`, baseParams),
    queryPg(
      `SELECT * FROM chat_messages ${whereSql} ORDER BY timestamp ASC LIMIT ${limitParam} OFFSET ${offsetParam}`,
      [...baseParams, pageSize, offset]
    ),
  ]);
  const mapped: ChatMessageModel[] = rowsRes.rows.map((r) => ({
    id: String(r.id),
    pgId: String(r.pg_id),
    pgName: String(r.pg_name),
    text: String(r.text),
    sender: String(r.sender) === 'landlord' ? 'landlord' : 'user',
    timestamp: String(r.timestamp),
  }));
  return buildPaged(mapped, Number(countRes.rows[0]?.total ?? 0), page, pageSize);
}

export async function sendChatMessage(
  pgId: string,
  text: string
): Promise<{ userMessage: ChatMessageModel; replyMessage: ChatMessageModel }> {
  const pg = await getPGById(pgId);
  if (!pg) throw new Error('Target PG property not found');

  const now = Date.now();
  const userMsg: ChatMessageModel = {
    id: `msg_${crypto.randomBytes(5).toString('hex')}`,
    pgId: pg.id,
    pgName: pg.name,
    text,
    sender: 'user',
    timestamp: new Date(now).toISOString(),
  };
  const replyMsg: ChatMessageModel = {
    id: `msg_${crypto.randomBytes(5).toString('hex')}`,
    pgId: pg.id,
    pgName: pg.name,
    text: `Thanks for reaching out about ${pg.name} (${pg.locality})! ${pg.sharingType} beds are ₹${pg.monthlyRent.toLocaleString('en-IN')}/mo with ${pg.foodOption}. Our warden is ready for a visit between 10 AM and 7 PM.`,
    sender: 'landlord',
    timestamp: new Date(now + 1200).toISOString(),
  };

  await withPgTransaction(async (client) => {
    const sql =
      'INSERT INTO chat_messages (id, pg_id, pg_name, text, sender, timestamp) VALUES ($1, $2, $3, $4, $5, $6)';
    await client.query(sql, [
      userMsg.id,
      userMsg.pgId,
      userMsg.pgName,
      userMsg.text,
      userMsg.sender,
      userMsg.timestamp,
    ]);
    await client.query(sql, [
      replyMsg.id,
      replyMsg.pgId,
      replyMsg.pgName,
      replyMsg.text,
      replyMsg.sender,
      replyMsg.timestamp,
    ]);
  });

  return { userMessage: userMsg, replyMessage: replyMsg };
}

export async function listRentReceipts(
  userId: string = DEFAULT_USER_ID
): Promise<RentReceiptModel[]> {
  const res = await queryPg(
    'SELECT * FROM rent_receipts WHERE user_id = $1 ORDER BY paid_date DESC',
    [userId]
  );
  return res.rows.map((r) => ({
    invoiceId: String(r.invoice_id),
    userId: String(r.user_id),
    monthYear: String(r.month_year),
    pgName: String(r.pg_name),
    amount: Number(r.amount),
    electricityCharges: Number(r.electricity_charges),
    maintenanceCharges: Number(r.maintenance_charges),
    transactionReference: String(r.transaction_reference),
    paidDate: String(r.paid_date),
    status: String(r.status) as RentReceiptModel['status'],
  }));
}

export async function listRentReceiptsPaged(
  userId: string = DEFAULT_USER_ID,
  pagination: PaginationInput = {}
): Promise<PagedResult<RentReceiptModel>> {
  const { page, pageSize, offset } = normalizePagination(pagination);
  const [countRes, rowsRes] = await Promise.all([
    queryPg('SELECT COUNT(*)::int AS total FROM rent_receipts WHERE user_id = $1', [userId]),
    queryPg(
      'SELECT * FROM rent_receipts WHERE user_id = $1 ORDER BY paid_date DESC LIMIT $2 OFFSET $3',
      [userId, pageSize, offset]
    ),
  ]);
  const mapped: RentReceiptModel[] = rowsRes.rows.map((r) => ({
    invoiceId: String(r.invoice_id),
    userId: String(r.user_id),
    monthYear: String(r.month_year),
    pgName: String(r.pg_name),
    amount: Number(r.amount),
    electricityCharges: Number(r.electricity_charges),
    maintenanceCharges: Number(r.maintenance_charges),
    transactionReference: String(r.transaction_reference),
    paidDate: String(r.paid_date),
    status: String(r.status) as RentReceiptModel['status'],
  }));
  return buildPaged(mapped, Number(countRes.rows[0]?.total ?? 0), page, pageSize);
}

function mapQaRow(r: Record<string, unknown>): CommunityQAModel {
  return {
    id: String(r.id),
    pgId: r.pg_id != null ? String(r.pg_id) : null,
    pgName: r.pg_name != null ? String(r.pg_name) : null,
    question: String(r.question),
    asker: String(r.asker),
    upvotes: Number(r.upvotes),
    answers: parseJson<CommunityAnswer[]>(r.answers_json, []),
    createdAt: String(r.created_at),
  };
}

export async function listCommunityQA(): Promise<CommunityQAModel[]> {
  const res = await queryPg('SELECT * FROM community_qa ORDER BY upvotes DESC, created_at DESC');
  return res.rows.map(mapQaRow);
}

export async function listCommunityQAPaged(
  filter: { pgId?: string; search?: string } & PaginationInput = {}
): Promise<PagedResult<CommunityQAModel>> {
  const { page, pageSize, offset } = normalizePagination(filter);
  const clauses: string[] = [];
  const params: unknown[] = [];
  if (filter.pgId) {
    params.push(filter.pgId);
    clauses.push(`pg_id = $${params.length}`);
  }
  if (filter.search && filter.search.trim()) {
    params.push(`%${filter.search.trim().toLowerCase()}%`);
    const p = `$${params.length}`;
    clauses.push(`(LOWER(question) LIKE ${p} OR LOWER(COALESCE(pg_name, '')) LIKE ${p} OR LOWER(asker) LIKE ${p})`);
  }
  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const [countRes, rowsRes] = await Promise.all([
    queryPg(`SELECT COUNT(*)::int AS total FROM community_qa ${whereSql}`, params),
    queryPg(
      `SELECT * FROM community_qa ${whereSql} ORDER BY upvotes DESC, created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, pageSize, offset]
    ),
  ]);
  return buildPaged(rowsRes.rows.map(mapQaRow), Number(countRes.rows[0]?.total ?? 0), page, pageSize);
}

export async function createCommunityQuestion(input: {
  pgId?: string | null;
  pgName?: string | null;
  question: string;
  asker: string;
}): Promise<CommunityQAModel> {
  const id = `qa_${crypto.randomBytes(5).toString('hex')}`;
  const now = new Date().toISOString();
  await queryPg(
    'INSERT INTO community_qa (id, pg_id, pg_name, question, asker, upvotes, answers_json, created_at) VALUES ($1, $2, $3, $4, $5, 1, $6::jsonb, $7)',
    [id, input.pgId ?? null, input.pgName ?? null, input.question, input.asker, '[]', now]
  );

  return {
    id,
    pgId: input.pgId ?? null,
    pgName: input.pgName ?? null,
    question: input.question,
    asker: input.asker,
    upvotes: 1,
    answers: [],
    createdAt: now,
  };
}

export async function addCommunityAnswer(
  questionId: string,
  answer: { text: string; responder: string; isStaff: boolean }
): Promise<CommunityQAModel | null> {
  const res = await queryPg('SELECT * FROM community_qa WHERE id = $1', [questionId]);
  if (res.rowCount === 0) return null;

  const existing = mapQaRow(res.rows[0]);
  const nextAnswers: CommunityAnswer[] = [
    ...existing.answers,
    {
      text: answer.text,
      responder: answer.responder,
      isStaff: answer.isStaff,
      createdAt: new Date().toISOString(),
    },
  ];
  const upd = await queryPg(
    'UPDATE community_qa SET answers_json = $1::jsonb WHERE id = $2 RETURNING *',
    [JSON.stringify(nextAnswers), questionId]
  );
  return upd.rows[0] ? mapQaRow(upd.rows[0]) : null;
}

export async function upvoteCommunityQuestion(
  questionId: string
): Promise<CommunityQAModel | null> {
  const upd = await queryPg(
    'UPDATE community_qa SET upvotes = upvotes + 1 WHERE id = $1 RETURNING *',
    [questionId]
  );
  return upd.rows[0] ? mapQaRow(upd.rows[0]) : null;
}

export async function getTiffinRsvps(): Promise<Record<string, boolean>> {
  const res = await queryPg('SELECT day, meal, attending FROM tiffin_rsvps');
  const result: Record<string, boolean> = {};
  for (const r of res.rows) {
    result[`${r.day}_${r.meal}`] = toBool(r.attending);
  }
  return result;
}

export async function setTiffinRsvp(
  day: string,
  meal: string,
  attending: boolean
): Promise<Record<string, boolean>> {
  const now = new Date().toISOString();
  await queryPg(
    `INSERT INTO tiffin_rsvps (day, meal, attending, updated_at) VALUES ($1, $2, $3, $4)
     ON CONFLICT(day, meal) DO UPDATE SET attending = EXCLUDED.attending, updated_at = EXCLUDED.updated_at`,
    [day, meal, attending, now]
  );
  return getTiffinRsvps();
}

function mapInquiryRow(r: Record<string, unknown>): PartnerInquiryModel {
  return {
    id: String(r.id),
    ownerName: String(r.owner_name),
    propertyName: String(r.property_name),
    phone: String(r.phone),
    email: String(r.email),
    city: String(r.city),
    locality: String(r.locality),
    pgType: String(r.pg_type) as PGType,
    bedsCount: Number(r.beds_count),
    notes: String(r.notes ?? ''),
    status: String(r.status) as PartnerInquiryStatus,
    createdAt: String(r.created_at),
  };
}

export async function listPartnerInquiries(): Promise<PartnerInquiryModel[]> {
  const res = await queryPg('SELECT * FROM partner_inquiries ORDER BY created_at DESC');
  return res.rows.map(mapInquiryRow);
}

export async function listPartnerInquiriesPaged(
  filter: { status?: string; search?: string } & PaginationInput = {}
): Promise<PagedResult<PartnerInquiryModel>> {
  const { page, pageSize, offset } = normalizePagination(filter);
  const clauses: string[] = [];
  const params: unknown[] = [];
  if (filter.status && filter.status !== 'all') {
    params.push(filter.status);
    clauses.push(`status = $${params.length}`);
  }
  if (filter.search && filter.search.trim()) {
    params.push(`%${filter.search.trim().toLowerCase()}%`);
    const p = `$${params.length}`;
    clauses.push(`(LOWER(property_name) LIKE ${p} OR LOWER(owner_name) LIKE ${p} OR LOWER(locality) LIKE ${p})`);
  }
  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const [countRes, rowsRes] = await Promise.all([
    queryPg(`SELECT COUNT(*)::int AS total FROM partner_inquiries ${whereSql}`, params),
    queryPg(
      `SELECT * FROM partner_inquiries ${whereSql} ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, pageSize, offset]
    ),
  ]);
  return buildPaged(rowsRes.rows.map(mapInquiryRow), Number(countRes.rows[0]?.total ?? 0), page, pageSize);
}

export async function createPartnerInquiry(
  input: Omit<PartnerInquiryModel, 'id' | 'status' | 'createdAt'>
): Promise<PartnerInquiryModel> {
  const id = `inq_${crypto.randomBytes(5).toString('hex')}`;
  const now = new Date().toISOString();
  await queryPg(
    `INSERT INTO partner_inquiries (
      id, owner_name, property_name, phone, email, city, locality, pg_type, beds_count, notes, status, created_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'new', $11)`,
    [
      id,
      input.ownerName,
      input.propertyName,
      input.phone,
      input.email,
      input.city,
      input.locality,
      input.pgType,
      input.bedsCount,
      input.notes,
      now,
    ]
  );

  return {
    id,
    ...input,
    status: 'new',
    createdAt: now,
  };
}

export async function updatePartnerInquiryStatus(
  id: string,
  status: PartnerInquiryStatus
): Promise<PartnerInquiryModel | null> {
  const res = await queryPg(
    'UPDATE partner_inquiries SET status = $1 WHERE id = $2 RETURNING *',
    [status, id]
  );
  return res.rows[0] ? mapInquiryRow(res.rows[0]) : null;
}

export async function getUserProfile(userId: string = DEFAULT_USER_ID): Promise<UserModel | null> {
  const res = await queryPg('SELECT * FROM users WHERE id = $1', [userId]);
  return res.rows[0] ? mapUserRow(res.rows[0]) : null;
}

export async function updateUserProfile(
  userId: string,
  patch: Partial<Omit<UserModel, 'id' | 'createdAt' | 'role' | 'authProvider'>>
): Promise<UserModel | null> {
  const existing = await getUserProfile(userId);
  if (!existing) return null;

  const res = await queryPg(
    `UPDATE users SET
      full_name = $1, mobile_number = $2, email = $3, gender = $4, age = $5,
      occupation = $6, preferred_sharing = $7, current_city = $8,
      emergency_contact = $9, biometric_enabled = $10
     WHERE id = $11 RETURNING *`,
    [
      patch.fullName ?? existing.fullName,
      patch.mobileNumber ?? existing.mobileNumber,
      patch.email ?? existing.email,
      patch.gender ?? existing.gender,
      patch.age ?? existing.age,
      patch.occupation ?? existing.occupation,
      patch.preferredSharing ?? existing.preferredSharing,
      patch.currentCity ?? existing.currentCity,
      patch.emergencyContact ?? existing.emergencyContact,
      patch.biometricEnabled ?? existing.biometricEnabled,
      userId,
    ]
  );

  return res.rows[0] ? mapUserRow(res.rows[0]) : null;
}

export async function triggerSosAlert(
  userId: string,
  locationLabel: string
): Promise<{ id: string; createdAt: string; notifiedContact: string }> {
  return withPgTransaction(async (client) => {
    const userRes = await client.query(
      'SELECT full_name, emergency_contact FROM users WHERE id = $1',
      [userId]
    );
    const user = userRes.rows[0];
    const id = `sos_${crypto.randomBytes(5).toString('hex')}`;
    const now = new Date().toISOString();
    const contact = user?.emergency_contact ? String(user.emergency_contact) : '+91 98250 11223';

    await client.query(
      'INSERT INTO sos_alerts (id, user_id, user_name, emergency_contact, location_label, created_at) VALUES ($1, $2, $3, $4, $5, $6)',
      [id, userId, user?.full_name || 'PGCity Resident', contact, locationLabel, now]
    );

    await client.query(
      'INSERT INTO notifications (id, user_id, title, message, type, pg_id, is_read, created_at) VALUES ($1, $2, $3, $4, $5, NULL, FALSE, $6)',
      [
        `notif_${crypto.randomBytes(5).toString('hex')}`,
        userId,
        'SOS Safety Dispatch Logged',
        `Live location ping (${locationLabel}) queued for ${contact} and PGCity 24x7 Warden Desk.`,
        'system',
        now,
      ]
    );

    return { id, createdAt: now, notifiedContact: contact };
  });
}

export async function getAdminStats(): Promise<AdminStatsSummary> {
  const [totalsRes, enrRes, inqRes, localityRes, typeRes] = await Promise.all([
    queryPg(`
      SELECT
        COUNT(*)::int AS total_pgs,
        COALESCE(SUM(CASE WHEN verification_status = 'published' THEN 1 ELSE 0 END), 0)::int AS published_pgs,
        COALESCE(SUM(CASE WHEN is_verified THEN 1 ELSE 0 END), 0)::int AS verified_pgs,
        COALESCE(SUM(views_count), 0)::int AS total_views,
        COALESCE(SUM(likes_count), 0)::int AS total_likes,
        COALESCE(SUM(contact_unlocks_count), 0)::int AS total_unlocks,
        COALESCE(AVG(monthly_rent), 0)::double precision AS avg_rent
      FROM pgs
    `),
    queryPg(`
      SELECT
        COUNT(*)::int AS total_enrollments,
        COALESCE(SUM(CASE WHEN status = 'accepted' THEN 1 ELSE 0 END), 0)::int AS accepted_enrollments,
        COALESCE(SUM(CASE WHEN status IN ('submitted', 'underReview') THEN 1 ELSE 0 END), 0)::int AS pending_enrollments
      FROM enrollments
    `),
    queryPg('SELECT COUNT(*)::int AS total_inquiries FROM partner_inquiries'),
    queryPg(`
      SELECT
        locality,
        COUNT(*)::int AS count,
        COALESCE(SUM(views_count), 0)::int AS views,
        COALESCE(SUM(contact_unlocks_count), 0)::int AS unlocks,
        COALESCE(SUM(enrollments_count), 0)::int AS leads
      FROM pgs
      GROUP BY locality
      ORDER BY views DESC
    `),
    queryPg('SELECT type, COUNT(*)::int AS count FROM pgs GROUP BY type ORDER BY count DESC'),
  ]);

  const totalsRow = totalsRes.rows[0] ?? {};
  const enrRow = enrRes.rows[0] ?? {};
  const inqRow = inqRes.rows[0] ?? {};

  return {
    totalPGs: Number(totalsRow.total_pgs ?? 0),
    publishedPGs: Number(totalsRow.published_pgs ?? 0),
    verifiedPGs: Number(totalsRow.verified_pgs ?? 0),
    totalViews: Number(totalsRow.total_views ?? 0),
    totalLikes: Number(totalsRow.total_likes ?? 0),
    totalUnlocks: Number(totalsRow.total_unlocks ?? 0),
    totalEnrollments: Number(enrRow.total_enrollments ?? 0),
    acceptedEnrollments: Number(enrRow.accepted_enrollments ?? 0),
    pendingEnrollments: Number(enrRow.pending_enrollments ?? 0),
    totalInquiries: Number(inqRow.total_inquiries ?? 0),
    avgMonthlyRent: Math.round(Number(totalsRow.avg_rent ?? 0)),
    localityBreakdown: localityRes.rows.map((r) => ({
      locality: String(r.locality),
      count: Number(r.count),
      views: Number(r.views),
      unlocks: Number(r.unlocks),
      leads: Number(r.leads),
    })),
    typeBreakdown: typeRes.rows.map((r) => ({
      type: String(r.type),
      count: Number(r.count),
    })),
  };
}
