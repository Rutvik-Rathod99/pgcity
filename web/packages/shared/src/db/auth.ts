import crypto from 'node:crypto';
import type { NextRequest, NextResponse } from 'next/server';
import { queryPg, withPgTransaction } from './database';
import {
  ADMIN_ALLOWED_ROLES,
  PORTAL_ALLOWED_ROLES,
  getRoleLabel,
  isAdminRole,
  isPortalRole,
  normalizeLegacyRole,
} from '../lib/auth-roles';
import type { AdminUserRole, PortalUserRole, UserModel, UserRole } from '../types/pgcity';

export type AuthPortal = 'portal' | 'admin';

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

export function getSessionCookieName(portal: AuthPortal): string {
  return portal === 'admin' ? 'pgcity_admin_session' : 'pgcity_portal_session';
}

function getSessionSecret(): string {
  return (
    process.env.PGCITY_SESSION_SECRET ||
    process.env.PGCITY_PG_PASSWORD ||
    'pgcity-dev-signing-secret-fallback'
  );
}

export function getAdminInviteCode(): string {
  return process.env.PGCITY_ADMIN_INVITE_CODE || 'PGCITY-OPS-2026';
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const digest = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${digest}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.startsWith('scrypt:')) return false;
  const parts = storedHash.split(':');
  if (parts.length !== 3) return false;
  const [, salt, hexDigest] = parts;
  if (!salt || !hexDigest) return false;
  const expected = Buffer.from(hexDigest, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function signTokenPayload(sessionId: string, secretPart: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(`${sessionId}.${secretPart}`)
    .digest('hex');
}

function buildSignedCookieValue(sessionId: string, secretPart: string): string {
  const sig = signTokenPayload(sessionId, secretPart);
  return `${sessionId}.${secretPart}.${sig}`;
}

function parseAndVerifyCookieValue(rawCookie: string | undefined): {
  sessionId: string;
  secretPart: string;
} | null {
  if (!rawCookie) return null;
  const parts = rawCookie.split('.');
  if (parts.length !== 3) return null;
  const [sessionId, secretPart, sig] = parts;
  if (!sessionId || !secretPart || !sig) return null;
  const expectedSig = signTokenPayload(sessionId, secretPart);
  const sigBuf = Buffer.from(sig, 'hex');
  const expectedBuf = Buffer.from(expectedSig, 'hex');
  if (sigBuf.length === 0 || sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;
  return { sessionId, secretPart };
}

function mapUserFromDb(row: Record<string, unknown>): UserModel {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    mobileNumber: String(row.mobile_number),
    email: String(row.email),
    gender: (String(row.gender) as UserModel['gender']) || 'male',
    age: Number(row.age),
    occupation: String(row.occupation),
    isVerified: Boolean(row.is_verified),
    isActive: row.is_active === undefined ? true : Boolean(row.is_active),
    moveInDate: String(row.move_in_date),
    preferredSharing: String(row.preferred_sharing),
    currentCity: String(row.current_city),
    emergencyContact: String(row.emergency_contact ?? ''),
    authProvider: String(row.auth_provider),
    role: String(row.role) as UserRole,
    biometricEnabled: Boolean(row.biometric_enabled),
    lastLoginAt: row.last_login_at != null ? String(row.last_login_at) : null,
    createdAt: String(row.created_at),
  };
}

export async function createUserSession(
  userId: string,
  role: UserRole,
  portal: AuthPortal
): Promise<{ token: string; expiresAt: string; sessionId: string }> {
  const sessionId = `ses_${crypto.randomBytes(10).toString('hex')}`;
  const secretPart = crypto.randomBytes(24).toString('hex');
  const tokenHash = sha256Hex(secretPart);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_MS).toISOString();

  await queryPg(
    `INSERT INTO user_sessions (id, user_id, portal, role, token_hash, expires_at, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [sessionId, userId, portal, role, tokenHash, expiresAt, now.toISOString()]
  );

  return {
    sessionId,
    token: buildSignedCookieValue(sessionId, secretPart),
    expiresAt,
  };
}

export async function deleteUserSessionFromCookie(
  request: NextRequest,
  portal: AuthPortal
): Promise<void> {
  const raw = request.cookies.get(getSessionCookieName(portal))?.value;
  const parsed = parseAndVerifyCookieValue(raw);
  if (!parsed) return;
  await queryPg('DELETE FROM user_sessions WHERE id = $1 AND portal = $2', [
    parsed.sessionId,
    portal,
  ]);
}

export function attachSessionCookie(
  response: NextResponse,
  request: NextRequest,
  portal: AuthPortal,
  token: string,
  expiresAt: string
): void {
  const proto = request.headers.get('x-forwarded-proto') || request.nextUrl.protocol;
  const isHttps = proto.startsWith('https');
  response.cookies.set({
    name: getSessionCookieName(portal),
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    expires: new Date(expiresAt),
  });
}

export function clearSessionCookie(
  response: NextResponse,
  request: NextRequest,
  portal: AuthPortal
): void {
  const proto = request.headers.get('x-forwarded-proto') || request.nextUrl.protocol;
  const isHttps = proto.startsWith('https');
  response.cookies.set({
    name: getSessionCookieName(portal),
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 0,
  });
}

export async function getSessionUser(
  request: NextRequest,
  portal: AuthPortal
): Promise<UserModel | null> {
  const raw = request.cookies.get(getSessionCookieName(portal))?.value;
  const parsed = parseAndVerifyCookieValue(raw);
  if (!parsed) return null;

  const res = await queryPg(
    `SELECT s.id AS session_id, s.token_hash, s.expires_at, s.portal, u.*
     FROM user_sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = $1 AND s.portal = $2`,
    [parsed.sessionId, portal]
  );

  const row = res.rows[0];
  if (!row) return null;

  const actualHash = sha256Hex(parsed.secretPart);
  const storedHash = String(row.token_hash || '');
  const aBuf = Buffer.from(actualHash, 'hex');
  const bBuf = Buffer.from(storedHash, 'hex');
  if (aBuf.length === 0 || aBuf.length !== bBuf.length || !crypto.timingSafeEqual(aBuf, bBuf)) {
    return null;
  }

  if (new Date(String(row.expires_at)).getTime() <= Date.now()) {
    await queryPg('DELETE FROM user_sessions WHERE id = $1', [parsed.sessionId]).catch(() => {});
    return null;
  }

  if (row.is_active === false) return null;

  const user = mapUserFromDb(row);
  if (portal === 'admin' && !isAdminRole(user.role)) return null;
  if (portal === 'portal' && !isPortalRole(user.role)) return null;
  return user;
}

export class AuthError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function requirePortalSession(
  request: NextRequest,
  allowedRoles: UserRole[] = PORTAL_ALLOWED_ROLES
): Promise<UserModel> {
  const user = await getSessionUser(request, 'portal');
  if (!user) {
    throw new AuthError(401, 'Please sign in to WebPortal to perform this action.');
  }
  const normalizedUserRole = normalizeLegacyRole(user.role);
  const normalizedAllowed = allowedRoles.map((r) => normalizeLegacyRole(r));
  if (!normalizedAllowed.includes(user.role) && !normalizedAllowed.includes(normalizedUserRole)) {
    throw new AuthError(
      403,
      `Your role (${getRoleLabel(user.role)}) does not have permission for this action.`
    );
  }
  return user;
}

export async function requireAdminSession(
  request: NextRequest,
  allowedRoles: UserRole[] = ADMIN_ALLOWED_ROLES
): Promise<UserModel> {
  const user = await getSessionUser(request, 'admin');
  if (!user) {
    throw new AuthError(401, 'Admin authentication required. Please sign in.');
  }
  const normalizedUserRole = normalizeLegacyRole(user.role);
  const normalizedAllowed = allowedRoles.map((r) => normalizeLegacyRole(r));
  if (!normalizedAllowed.includes(user.role) && !normalizedAllowed.includes(normalizedUserRole)) {
    throw new AuthError(
      403,
      `Role "${getRoleLabel(user.role)}" is not authorized for this operation.`
    );
  }
  return user;
}

export async function loginForPortal(params: {
  portal: AuthPortal;
  email: string;
  password: string;
  expectedRole?: UserRole | 'any';
}): Promise<{ user: UserModel; token: string; expiresAt: string }> {
  const res = await queryPg('SELECT * FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1', [
    params.email.trim(),
  ]);
  const row = res.rows[0];
  if (!row || !verifyPassword(params.password, String(row.password_hash || ''))) {
    throw new AuthError(401, 'Invalid email, role selection, or password.');
  }
  if (row.is_active === false) {
    throw new AuthError(403, 'This account is currently disabled. Contact PGCity Support.');
  }

  const user = mapUserFromDb(row);

  if (params.portal === 'admin' && !isAdminRole(user.role)) {
    throw new AuthError(
      403,
      'This account belongs to WebPortal residents/owners and cannot sign in to the Admin Console.'
    );
  }
  if (params.portal === 'portal' && !isPortalRole(user.role)) {
    throw new AuthError(
      403,
      'This account is an Admin Console operator account. Please sign in via Admin Portal.'
    );
  }

  if (params.expectedRole && params.expectedRole !== 'any') {
    const expectedNorm = normalizeLegacyRole(params.expectedRole);
    const actualNorm = normalizeLegacyRole(user.role);
    if (expectedNorm !== actualNorm) {
      throw new AuthError(
        403,
        `Account is registered as "${getRoleLabel(user.role)}". Switch the role tab to "${getRoleLabel(user.role)}" to sign in.`
      );
    }
  }

  const nowIso = new Date().toISOString();
  await queryPg('UPDATE users SET last_login_at = $1 WHERE id = $2', [nowIso, user.id]);
  user.lastLoginAt = nowIso;

  const session = await createUserSession(user.id, user.role, params.portal);
  return { user, token: session.token, expiresAt: session.expiresAt };
}

export async function registerPortalUser(input: {
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
  role: PortalUserRole;
  occupation: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  currentCity: string;
  preferredSharing: string;
  emergencyContact: string;
}): Promise<{ user: UserModel; token: string; expiresAt: string }> {
  const existing = await queryPg('SELECT id FROM users WHERE LOWER(email) = LOWER($1)', [
    input.email.trim(),
  ]);
  if ((existing.rowCount ?? 0) > 0) {
    throw new AuthError(409, 'An account with this email already exists. Try signing in instead.');
  }

  const id = `usr_${crypto.randomBytes(5).toString('hex')}`;
  const now = new Date();
  const moveIn = new Date(now.getTime() + 14 * 86400_000).toISOString().slice(0, 10);
  const passwordHash = hashPassword(input.password);

  const createdRow = await withPgTransaction(async (client) => {
    const res = await client.query(
      `INSERT INTO users (
        id, full_name, mobile_number, email, gender, age, occupation, is_verified, is_active,
        move_in_date, preferred_sharing, current_city, emergency_contact, auth_provider, role,
        password_hash, biometric_enabled, last_login_at, created_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, TRUE, TRUE,
        $8, $9, $10, $11, 'emailPassword', $12,
        $13, FALSE, $14, $14
      ) RETURNING *`,
      [
        id,
        input.fullName.trim(),
        input.mobileNumber.trim(),
        input.email.trim().toLowerCase(),
        input.gender,
        input.age,
        input.occupation.trim(),
        moveIn,
        input.preferredSharing,
        input.currentCity.trim(),
        input.emergencyContact.trim(),
        input.role,
        passwordHash,
        now.toISOString(),
      ]
    );

    await client.query(
      `INSERT INTO notifications (id, user_id, title, message, type, pg_id, is_read, created_at)
       VALUES ($1, $2, $3, $4, 'system', NULL, FALSE, $5)`,
      [
        `notif_${crypto.randomBytes(5).toString('hex')}`,
        id,
        `Welcome to PGCity (${getRoleLabel(input.role)})`,
        `Your ${getRoleLabel(input.role)} account is active in PostgreSQL. Explore verified PGs, compare rents, and manage enrollments.`,
        now.toISOString(),
      ]
    );

    return res.rows[0];
  });

  const user = mapUserFromDb(createdRow);
  const session = await createUserSession(user.id, user.role, 'portal');
  return { user, token: session.token, expiresAt: session.expiresAt };
}

export async function registerAdminUser(input: {
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
  role: AdminUserRole;
  occupation: string;
  currentCity: string;
  inviteCode: string;
}): Promise<{ user: UserModel; token: string; expiresAt: string }> {
  if (input.inviteCode.trim() !== getAdminInviteCode()) {
    throw new AuthError(
      403,
      'Invalid Admin Workspace Access Code. Request authorization from PGCity City Ops.'
    );
  }

  const existing = await queryPg('SELECT id FROM users WHERE LOWER(email) = LOWER($1)', [
    input.email.trim(),
  ]);
  if ((existing.rowCount ?? 0) > 0) {
    throw new AuthError(409, 'An account with this email already exists.');
  }

  const id = `adm_${crypto.randomBytes(5).toString('hex')}`;
  const nowIso = new Date().toISOString();
  const passwordHash = hashPassword(input.password);

  const res = await queryPg(
    `INSERT INTO users (
      id, full_name, mobile_number, email, gender, age, occupation, is_verified, is_active,
      move_in_date, preferred_sharing, current_city, emergency_contact, auth_provider, role,
      password_hash, biometric_enabled, last_login_at, created_at
    ) VALUES (
      $1, $2, $3, $4, 'other', 28, $5, TRUE, TRUE,
      $6, 'Single Suite', $7, '', 'emailPassword', $8,
      $9, FALSE, $10, $10
    ) RETURNING *`,
    [
      id,
      input.fullName.trim(),
      input.mobileNumber.trim(),
      input.email.trim().toLowerCase(),
      input.occupation.trim(),
      nowIso.slice(0, 10),
      input.currentCity.trim(),
      input.role,
      passwordHash,
      nowIso,
    ]
  );

  const user = mapUserFromDb(res.rows[0]);
  const session = await createUserSession(user.id, user.role, 'admin');
  return { user, token: session.token, expiresAt: session.expiresAt };
}
