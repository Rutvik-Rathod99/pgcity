import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from 'pg';

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${hash}`;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..', '..', '..');

function loadEnvFile() {
  const envFile = path.join(webRoot, '.env');
  if (!fs.existsSync(envFile)) return;
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile();

const host = process.env.PGCITY_PG_HOST || '127.0.0.1';
const port = Number(process.env.PGCITY_PG_PORT || 5432);
const user = process.env.PGCITY_PG_USER || 'postgres';
const password = process.env.PGCITY_PG_PASSWORD || 'Rut@152003';
const dbName = process.env.PGCITY_PG_DATABASE || 'pgcity_db';

async function ensureDatabaseExists() {
  const adminClient = new Client({
    host,
    port,
    user,
    password,
    database: 'postgres',
  });
  await adminClient.connect();
  try {
    const existsRes = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [dbName]
    );
    if (existsRes.rowCount === 0) {
      const safeIdent = `"${dbName.replace(/"/g, '""')}"`;
      await adminClient.query(`CREATE DATABASE ${safeIdent}`);
      console.log(`Created PostgreSQL database "${dbName}" on ${host}:${port}`);
    }
  } finally {
    await adminClient.end();
  }
}

async function migrateSchemaAndData() {
  const client = new Client({
    host,
    port,
    user,
    password,
    database: dbName,
  });
  await client.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS pgs (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        type TEXT NOT NULL CHECK(type IN ('girls', 'boys', 'coLiving')),
        description TEXT NOT NULL,
        monthly_rent DOUBLE PRECISION NOT NULL CHECK(monthly_rent > 0),
        security_deposit DOUBLE PRECISION NOT NULL CHECK(security_deposit >= 0),
        sharing_type TEXT NOT NULL,
        minimum_stay TEXT NOT NULL,
        food_option TEXT NOT NULL,
        electricity_option TEXT NOT NULL,
        address TEXT NOT NULL,
        locality TEXT NOT NULL,
        city TEXT NOT NULL,
        latitude DOUBLE PRECISION NOT NULL,
        longitude DOUBLE PRECISION NOT NULL,
        distance_km DOUBLE PRECISION NOT NULL DEFAULT 1.5,
        contact_number TEXT NOT NULL,
        is_verified BOOLEAN NOT NULL DEFAULT TRUE,
        availability TEXT NOT NULL CHECK(availability IN ('available', 'limited', 'full')),
        verification_status TEXT NOT NULL CHECK(verification_status IN ('draft', 'pendingVerification', 'verified', 'published', 'suspended', 'archived')),
        photos_json JSONB NOT NULL,
        amenities_json JSONB NOT NULL,
        rules_json JSONB NOT NULL,
        landmarks_json JSONB NOT NULL,
        virtual_scenes_json JSONB NOT NULL,
        youtube_video_title TEXT NOT NULL,
        youtube_video_id TEXT NOT NULL,
        likes_count INTEGER NOT NULL DEFAULT 0,
        views_count INTEGER NOT NULL DEFAULT 0,
        contact_unlocks_count INTEGER NOT NULL DEFAULT 0,
        enrollments_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_pgs_locality ON pgs(locality);
      CREATE INDEX IF NOT EXISTS idx_pgs_type ON pgs(type);
      CREATE INDEX IF NOT EXISTS idx_pgs_status ON pgs(verification_status);

      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        mobile_number TEXT NOT NULL,
        email TEXT NOT NULL,
        gender TEXT NOT NULL,
        age INTEGER NOT NULL,
        occupation TEXT NOT NULL,
        is_verified BOOLEAN NOT NULL DEFAULT TRUE,
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        move_in_date TEXT NOT NULL,
        preferred_sharing TEXT NOT NULL,
        current_city TEXT NOT NULL,
        emergency_contact TEXT NOT NULL DEFAULT '',
        auth_provider TEXT NOT NULL,
        role TEXT NOT NULL,
        password_hash TEXT NOT NULL DEFAULT '',
        biometric_enabled BOOLEAN NOT NULL DEFAULT FALSE,
        last_login_at TEXT,
        created_at TEXT NOT NULL
      );

      ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash TEXT NOT NULL DEFAULT '';
      ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;
      ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login_at TEXT;
      ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
      ALTER TABLE users ADD CONSTRAINT users_role_check
        CHECK(role IN ('student', 'professional', 'pg_owner', 'tenant', 'super_admin', 'ops_admin', 'warden_admin', 'admin'));
      CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower ON users (LOWER(email));

      CREATE TABLE IF NOT EXISTS user_sessions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        portal TEXT NOT NULL CHECK(portal IN ('portal', 'admin')),
        role TEXT NOT NULL,
        token_hash TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_user_sessions_user ON user_sessions(user_id);
      CREATE INDEX IF NOT EXISTS idx_user_sessions_expires ON user_sessions(expires_at);

      CREATE TABLE IF NOT EXISTS pg_likes (
        user_id TEXT NOT NULL,
        pg_id TEXT NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, pg_id)
      );

      CREATE TABLE IF NOT EXISTS pg_contact_unlocks (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        pg_id TEXT NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
        ad_completed BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TEXT NOT NULL,
        UNIQUE(user_id, pg_id)
      );

      CREATE TABLE IF NOT EXISTS enrollments (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        pg_id TEXT NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
        pg_name TEXT NOT NULL,
        pg_type TEXT NOT NULL,
        pg_rent DOUBLE PRECISION NOT NULL,
        applicant_name TEXT NOT NULL,
        applicant_phone TEXT NOT NULL,
        applicant_email TEXT NOT NULL,
        applicant_gender TEXT NOT NULL,
        applicant_age INTEGER NOT NULL,
        occupation TEXT NOT NULL,
        move_in_date TEXT NOT NULL,
        sharing_type TEXT NOT NULL,
        message TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL CHECK(status IN ('submitted', 'underReview', 'accepted', 'rejected', 'cancelled')),
        admin_note TEXT,
        submitted_at TEXT NOT NULL,
        updated_at TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_enrollments_user ON enrollments(user_id);
      CREATE INDEX IF NOT EXISTS idx_enrollments_status ON enrollments(status);

      CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        type TEXT NOT NULL,
        pg_id TEXT,
        is_read BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS roommates (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        gender TEXT NOT NULL CHECK(gender IN ('Male', 'Female')),
        age INTEGER NOT NULL,
        college_or_company TEXT NOT NULL,
        target_locality TEXT NOT NULL,
        budget_max DOUBLE PRECISION NOT NULL,
        food_habit TEXT NOT NULL CHECK(food_habit IN ('pureVeg', 'jain', 'vegEgg', 'nonVeg')),
        sleep_habit TEXT NOT NULL CHECK(sleep_habit IN ('earlyBird', 'nightOwl', 'flexible')),
        is_smoking_allowed BOOLEAN NOT NULL DEFAULT FALSE,
        is_alcohol_allowed BOOLEAN NOT NULL DEFAULT FALSE,
        bio TEXT NOT NULL,
        contact_number TEXT NOT NULL,
        is_verified_student BOOLEAN NOT NULL DEFAULT TRUE,
        avatar_url TEXT NOT NULL,
        posted_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS chat_messages (
        id TEXT PRIMARY KEY,
        pg_id TEXT NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
        pg_name TEXT NOT NULL,
        text TEXT NOT NULL,
        sender TEXT NOT NULL CHECK(sender IN ('user', 'landlord')),
        timestamp TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS rent_receipts (
        invoice_id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        month_year TEXT NOT NULL,
        pg_name TEXT NOT NULL,
        amount DOUBLE PRECISION NOT NULL,
        electricity_charges DOUBLE PRECISION NOT NULL,
        maintenance_charges DOUBLE PRECISION NOT NULL,
        transaction_reference TEXT NOT NULL,
        paid_date TEXT NOT NULL,
        status TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS community_qa (
        id TEXT PRIMARY KEY,
        pg_id TEXT,
        pg_name TEXT,
        question TEXT NOT NULL,
        asker TEXT NOT NULL,
        upvotes INTEGER NOT NULL DEFAULT 1,
        answers_json JSONB NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS tiffin_rsvps (
        day TEXT NOT NULL,
        meal TEXT NOT NULL,
        attending BOOLEAN NOT NULL,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (day, meal)
      );

      CREATE TABLE IF NOT EXISTS partner_inquiries (
        id TEXT PRIMARY KEY,
        owner_name TEXT NOT NULL,
        property_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        city TEXT NOT NULL,
        locality TEXT NOT NULL,
        pg_type TEXT NOT NULL,
        beds_count INTEGER NOT NULL,
        notes TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL CHECK(status IN ('new', 'contacted', 'onboarded', 'archived')),
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sos_alerts (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        user_name TEXT NOT NULL,
        emergency_contact TEXT NOT NULL,
        location_label TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    const countRes = await client.query('SELECT COUNT(*)::int AS cnt FROM pgs');
    const existingCount = countRes.rows[0].cnt;
    const now = new Date();
    const daysAgo = (d) => new Date(now.getTime() - d * 86400_000).toISOString();
    const daysAhead = (d) => new Date(now.getTime() + d * 86400_000).toISOString().slice(0, 10);

    if (existingCount === 0) {
      await client.query('BEGIN');
      try {
        const insertPgSql = `
          INSERT INTO pgs (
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
            $28, $29, $30, $31, $32, $33
          )
        `;

        const seedPGs = [
          [
            'pg_sunrise_girls',
            'Sunrise Girls PG',
            'girls',
            'Sunrise Girls PG provides fully furnished premium accommodation tailored for college students and working professionals. Features 3 hygienic meals daily, high-speed Wi-Fi, bi-weekly housekeeping, laundry service, and biometric 24/7 security. Located in the heart of Navrangpura within walking distance from major universities and cafes.',
            8500,
            10000,
            '2 & 3 Sharing',
            '3 Months',
            '3 Meals Included (Pure Veg)',
            'Included up to 50 units/mo',
            'Plot 42, Opposite CEPT Gate 3, Navrangpura',
            'Navrangpura',
            'Ahmedabad',
            23.0372,
            72.5531,
            1.2,
            '+91 98765 43210',
            true,
            'available',
            'published',
            JSON.stringify([
              'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80',
            ]),
            JSON.stringify(['Wi-Fi', 'Food', 'AC', 'Power backup', '24/7 security', 'Parking', 'Washing machine', 'CCTV', 'Study table', 'Hot water', 'Refrigerator', 'Common room']),
            JSON.stringify(['No smoking or alcohol strictly prohibited', 'Entry by 10:00 PM', 'Male visitors allowed only in ground floor visitor lounge', 'Minimum stay: 3 months', '1 month advance notice before leaving']),
            JSON.stringify([
              { name: 'CEPT University', distance: '400 m' },
              { name: 'Commerce Six Roads Metro', distance: '800 m' },
              { name: 'Navrangpura Central Market', distance: '500 m' },
              { name: 'Sardar Patel Stadium', distance: '1.4 km' },
            ]),
            JSON.stringify([
              { id: 'scene_bed_1', title: 'Deluxe Twin Bedroom', roomType: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80', description: 'Spacious 2-sharing room with individual study tables, ergonomic chairs, and large wardrobes.' },
              { id: 'scene_study_1', title: 'Dedicated Study Lounge', roomType: 'Study Area', imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', description: 'Quiet 24/7 study hall equipped with high-speed fiber internet and power outlets.' },
              { id: 'scene_dining_1', title: 'Hygienic Dining Area', roomType: 'Dining & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', description: 'Buffet dining hall serving hot, nutritious breakfast, lunch, and dinner.' },
            ]),
            'Complete Sunrise Girls PG Tour | Navrangpura Ahmedabad',
            'dQw4w9WgXcQ',
            1284,
            5240,
            430,
            84,
            daysAgo(45),
            now.toISOString(),
          ],
          [
            'pg_green_residency',
            'Green Residency PG',
            'boys',
            'Modern boys PG in Satellite near ISRO and SG Highway. Fully air-conditioned rooms, daily housekeeping, high-speed Wi-Fi, North & South Indian meals, gym facility, and two-wheeler parking.',
            9200,
            12000,
            '1 & 2 Sharing',
            '2 Months',
            'Breakfast & Dinner Included',
            'Metered per room',
            '14, Shivalik High Street, Satellite',
            'Satellite',
            'Ahmedabad',
            23.0285,
            72.5298,
            2.5,
            '+91 98234 56781',
            true,
            'available',
            'published',
            JSON.stringify([
              'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
            ]),
            JSON.stringify(['Wi-Fi', 'Food', 'AC', 'Power backup', '24/7 security', 'Parking', 'Washing machine', 'CCTV', 'Attached bathroom']),
            JSON.stringify(['No smoking or substance abuse', 'Entry by 11:30 PM', 'Visitors allowed in common room only', 'Minimum stay: 2 months']),
            JSON.stringify([
              { name: 'ISRO Colony', distance: '600 m' },
              { name: 'Shivranjani Cross Roads', distance: '900 m' },
              { name: 'SG Highway Tech Park', distance: '1.8 km' },
            ]),
            JSON.stringify([
              { id: 'green_scene_1', title: 'Single Executive Bedroom', roomType: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80', description: 'Private single room with attached bath, AC, and high-speed LAN port.' },
              { id: 'green_scene_2', title: 'Modern Common Lounge', roomType: 'Common Area', imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', description: 'Equipped with 65-inch Smart TV, sofa sets, and indoor games.' },
            ]),
            'Green Residency Boys PG Room Tour | Satellite Ahmedabad',
            'L_LUpnjgPso',
            840,
            3400,
            290,
            62,
            daysAgo(30),
            now.toISOString(),
          ],
          [
            'pg_apex_elite_boys',
            'Apex Elite Boys PG',
            'boys',
            'Budget-friendly yet premium living for male students near Gujarat University. Offers 3 healthy meals, high-speed broadband, power backup, CCTV surveillance, RO drinking water, and hot water.',
            7200,
            8000,
            '2 & 3 Sharing',
            '1 Month',
            'All 3 Meals Included',
            'Included',
            'B-12, Near University Tower, University Road',
            'University Area',
            'Ahmedabad',
            23.0410,
            72.5450,
            0.8,
            '+91 97112 34567',
            true,
            'available',
            'published',
            JSON.stringify([
              'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
            ]),
            JSON.stringify(['Wi-Fi', 'Food', 'Power backup', '24/7 security', 'Parking', 'Washing machine', 'CCTV', 'Hot water']),
            JSON.stringify(['Strict study hours: 10 PM to 6 AM', 'No loud music in rooms', 'Monthly rent due on 5th of each month']),
            JSON.stringify([
              { name: 'Gujarat University Main Gate', distance: '300 m' },
              { name: 'LD College of Engineering', distance: '700 m' },
              { name: 'Law Garden Food Street', distance: '1.6 km' },
            ]),
            JSON.stringify([
              { id: 'apex_scene_1', title: 'Triple Sharing Student Room', roomType: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80', description: 'Cost-effective triple sharing bedroom with individual storage lockers.' },
            ]),
            'Apex Elite Boys PG Walkthrough',
            'kXYiU_JCYtU',
            512,
            2190,
            175,
            41,
            daysAgo(20),
            now.toISOString(),
          ],
          [
            'pg_stanza_oasis_coliving',
            'Stanza Oasis Co-living',
            'coLiving',
            'Premium managed co-living space designed for the modern millennial. Enjoy private en-suite studios or shared rooms, barista coffee bar, community events, gaming zone, fitness gym, and app-based smart maintenance.',
            13500,
            20000,
            'Single & 2 Sharing',
            '3 Months',
            'Breakfast & Gourmet Dinner',
            'Prepaid smart card',
            'Building 7, Corporate Road, Prahlad Nagar',
            'Prahlad Nagar',
            'Ahmedabad',
            23.0112,
            72.5085,
            4.1,
            '+91 99090 12345',
            true,
            'limited',
            'published',
            JSON.stringify([
              'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
            ]),
            JSON.stringify(['Wi-Fi', 'Food', 'AC', 'Power backup', '24/7 security', 'Parking', 'Washing machine', 'CCTV', 'Study table', 'Hot water', 'Refrigerator', 'Common room', 'Attached bathroom']),
            JSON.stringify(['Respectful community guidelines', 'Quiet hours after 11 PM', 'Designated smoking terrace only']),
            JSON.stringify([
              { name: 'Prahlad Nagar Garden', distance: '400 m' },
              { name: 'Titanium City Centre', distance: '900 m' },
              { name: 'Makarba IT SEZ', distance: '1.2 km' },
            ]),
            JSON.stringify([
              { id: 'stanza_scene_1', title: 'Studio Suite', roomType: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', description: 'Designer studio suite with smart LED lighting and orthopedic mattress.' },
              { id: 'stanza_scene_2', title: 'Co-working & Coffee Bar', roomType: 'Common Area', imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', description: 'Dedicated work pods, ergonomic seating, and high-speed Wi-Fi 6.' },
            ]),
            'Life at Stanza Oasis Co-living Ahmedabad',
            'fJ9rUzIMcZQ',
            2190,
            8900,
            780,
            145,
            daysAgo(60),
            now.toISOString(),
          ],
          [
            'pg_lotus_girls_maninagar',
            'Lotus Luxury Girls PG',
            'girls',
            'A peaceful, family-managed residential PG exclusively for female students and bank/corporate employees. Located in Maninagar near Kankaria Lake with 24-hour warden and home-style Gujarati & Punjabi food.',
            6800,
            7000,
            '2 & 3 Sharing',
            '3 Months',
            'Pure Veg Home Cooked Meals',
            'Included',
            '5, Rambaug Society, Near Maninagar Railway Station',
            'Maninagar',
            'Ahmedabad',
            22.9975,
            72.6025,
            3.8,
            '+91 98450 98765',
            true,
            'available',
            'published',
            JSON.stringify([
              'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
            ]),
            JSON.stringify(['Wi-Fi', 'Food', 'Power backup', '24/7 security', 'Washing machine', 'CCTV', 'Hot water', 'Study table']),
            JSON.stringify(['Strict 9:30 PM entry curfew', 'Daily attendance recorded by warden', 'Clean and hygienic habits required']),
            JSON.stringify([
              { name: 'Kankaria Lake Front', distance: '700 m' },
              { name: 'Maninagar Railway Station', distance: '500 m' },
              { name: 'LG Hospital', distance: '1.1 km' },
            ]),
            JSON.stringify([
              { id: 'lotus_scene_1', title: 'Sunny Bedroom', roomType: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80', description: 'Sunlit bedroom overlooking lush residential gardens.' },
            ]),
            'Lotus Girls PG Maninagar Room Tour',
            'kJQP7kiw5Fk',
            670,
            2900,
            210,
            48,
            daysAgo(15),
            now.toISOString(),
          ],
          [
            'pg_royal_palms_executive',
            'Royal Palms Executive PG',
            'boys',
            'Premium executive PG for corporate professionals and IT executives in Bodakdev / Vastrapur. High-speed 300 Mbps Wi-Fi, daily deep cleaning, laundry & ironing, AC rooms, and modular wardrobes.',
            11000,
            15000,
            'Single & 2 Sharing',
            '1 Month',
            'All Meals Included (Veg/Egg)',
            'Included up to 75 units',
            'Opposite Vastrapur Lake, Near AlphaOne Mall',
            'Bodakdev / Vastrapur',
            'Ahmedabad',
            23.0398,
            72.5312,
            1.9,
            '+91 97234 11223',
            true,
            'available',
            'published',
            JSON.stringify([
              'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80',
            ]),
            JSON.stringify(['Wi-Fi', 'Food', 'AC', 'Power backup', '24/7 security', 'Parking', 'Washing machine', 'CCTV', 'Study table', 'Hot water', 'Refrigerator', 'Attached bathroom']),
            JSON.stringify(['Professional decorum maintained at all times', 'Biometric entry access 24/7', '15 days notice period']),
            JSON.stringify([
              { name: 'Vastrapur Lake', distance: '250 m' },
              { name: 'Ahmedabad One Mall', distance: '600 m' },
              { name: 'IIM Ahmedabad', distance: '1.3 km' },
            ]),
            JSON.stringify([
              { id: 'royal_scene_1', title: 'Executive Master Suite', roomType: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80', description: 'Luxury master bedroom with private balcony, split AC, and workstation.' },
            ]),
            'Royal Palms Executive PG Tour | Bodakdev',
            '3JZ_D3ELwOQ',
            1450,
            6100,
            520,
            95,
            daysAgo(40),
            now.toISOString(),
          ],
        ];

        for (const row of seedPGs) {
          await client.query(insertPgSql, row);
        }

        const insertUserSql = `
          INSERT INTO users (id, full_name, mobile_number, email, gender, age, occupation, is_verified, is_active, move_in_date, preferred_sharing, current_city, emergency_contact, auth_provider, role, password_hash, biometric_enabled, created_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE, $9, $10, $11, $12, $13, $14, $15, $16, $17)
        `;
        await client.query(insertUserSql, [
          'usr_yuvraj_01', 'Yuvraj Mehta', '+91 98765 43210', 'yuvraj@email.com', 'male', 21,
          'CEPT University — Architecture', true, daysAhead(25), '2 Sharing', 'Ahmedabad',
          '+91 98221 12233', 'emailPassword', 'student', hashPassword('Resident@123'), false, daysAgo(12),
        ]);
        await client.query(insertUserSql, [
          'adm_pgcity_01', 'Aarohi Trivedi (Ops Admin)', '+91 99000 11100', 'admin@pgcity.in', 'female', 29,
          'PGCity Platform Operations', true, daysAhead(0), 'Single Suite', 'Ahmedabad',
          '+91 99000 11101', 'emailPassword', 'super_admin', hashPassword('Admin@123'), true, daysAgo(120),
        ]);

        const insertEnrollSql = `
          INSERT INTO enrollments (id, user_id, pg_id, pg_name, pg_type, pg_rent, applicant_name, applicant_phone, applicant_email, applicant_gender, applicant_age, occupation, move_in_date, sharing_type, message, status, admin_note, submitted_at, updated_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
        `;
        await client.query(insertEnrollSql, [
          'enr_sunrise_001', 'usr_yuvraj_01', 'pg_sunrise_girls', 'Sunrise Girls PG', 'Girls PG', 8500,
          'Priya Mehta', '+91 98765 43210', 'priya@email.com', 'Female', 21, 'CEPT University',
          daysAhead(28), '2 Sharing', 'Looking for a quiet room near CEPT Gate 3.',
          'underReview', 'Verification call scheduled tomorrow at 4 PM', daysAgo(4), daysAgo(2),
        ]);
        await client.query(insertEnrollSql, [
          'enr_green_002', 'usr_yuvraj_01', 'pg_green_residency', 'Green Residency PG', 'Boys PG', 9200,
          'Yuvraj Mehta', '+91 98765 43210', 'yuvraj@email.com', 'Male', 21, 'CEPT University',
          daysAhead(14), '1 & 2 Sharing', 'Need covered two-wheeler parking slot.',
          'accepted', 'Room 304 confirmed. Booking token received.', daysAgo(14), daysAgo(10),
        ]);

        const insertNotifSql = `
          INSERT INTO notifications (id, user_id, title, message, type, pg_id, is_read, created_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `;
        await client.query(insertNotifSql, [
          'notif_1', 'usr_yuvraj_01', 'Welcome to PGCity WebPortal!',
          'Explore 360° tours, verified PG availability, and AI matches across Ahmedabad.',
          'system', null, false, daysAgo(1),
        ]);
        await client.query(insertNotifSql, [
          'notif_2', 'usr_yuvraj_01', 'Green Residency PG Accepted',
          'Your enrollment application has been accepted by property management.',
          'enrollmentAccepted', 'pg_green_residency', false, daysAgo(3),
        ]);

        const insertRmSql = `
          INSERT INTO roommates (id, full_name, gender, age, college_or_company, target_locality, budget_max, food_habit, sleep_habit, is_smoking_allowed, is_alcohol_allowed, bio, contact_number, is_verified_student, avatar_url, posted_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        `;
        await client.query(insertRmSql, ['rm_1', 'Aarav Patel', 'Male', 21, 'CEPT University (Architecture)', 'Navrangpura / University Road', 9500, 'pureVeg', 'nightOwl', false, false, 'Final year Architecture student. Quiet, focused on thesis, clean habits. Looking for a neat 2-sharing room.', '+91 98250 11223', true, 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80', daysAgo(2)]);
        await client.query(insertRmSql, ['rm_2', 'Diya Shah', 'Female', 22, 'Nirma University (MBA)', 'SG Highway / Gota', 11000, 'jain', 'earlyBird', false, false, 'MBA student at Nirma. Early riser, prepares Jain food, loves a peaceful hygienic space.', '+91 97240 44556', true, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', daysAgo(4)]);
        await client.query(insertRmSql, ['rm_3', 'Rohan Mehta', 'Male', 24, 'TCS Gandhinagar (Software Engineer)', 'Infocity / Kudasan', 12500, 'vegEgg', 'flexible', false, false, 'Software engineer at TCS. Hybrid schedule, looking for flatmate valuing cleanliness and dual-band fiber.', '+91 99099 77889', true, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', daysAgo(1)]);
        await client.query(insertRmSql, ['rm_4', 'Pooja Joshi', 'Female', 20, 'HL College of Commerce', 'Commerce Six Roads / Navrangpura', 8000, 'pureVeg', 'earlyBird', false, false, 'B.Com student. Friendly, studious, non-smoker. Seeking budget PG roommate near Navrangpura.', '+91 98980 33445', true, 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80', daysAgo(1)]);

        const insertReceiptSql = `
          INSERT INTO rent_receipts (invoice_id, user_id, month_year, pg_name, amount, electricity_charges, maintenance_charges, transaction_reference, paid_date, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `;
        await client.query(insertReceiptSql, ['INV-2026-0801', 'usr_yuvraj_01', 'August 2026', 'Green Residency PG, Satellite', 9200, 620, 350, 'UPI-AXIS-9928172648', '2026-08-01', 'paid']);
        await client.query(insertReceiptSql, ['INV-2026-0701', 'usr_yuvraj_01', 'July 2026', 'Green Residency PG, Satellite', 9200, 780, 350, 'UPI-HDFC-1102938475', '2026-07-01', 'paid']);
        await client.query(insertReceiptSql, ['INV-2026-0601', 'usr_yuvraj_01', 'June 2026', 'Green Residency PG, Satellite', 9200, 540, 350, 'UPI-ICICI-8849201948', '2026-06-01', 'paid']);

        const insertQaSql = `
          INSERT INTO community_qa (id, pg_id, pg_name, question, asker, upvotes, answers_json, created_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
        `;
        await client.query(insertQaSql, [
          'qa_1', 'pg_sunrise_girls', 'Sunrise Girls PG',
          'How is the Wi-Fi speed during evening hours and online exams?',
          'Priya P. (LD College)', 14,
          JSON.stringify([
            { text: 'We run dual 300 Mbps Airtel Fiber lines with mesh routers per floor. Speed stays 180+ Mbps during peak hours.', responder: 'Property Warden (Verified Staff)', isStaff: true },
            { text: 'I do coding assessments every week; ping is under 15ms and zero drops.', responder: 'Meera S. (Current Resident)', isStaff: false },
          ]),
          daysAgo(2),
        ]);
        await client.query(insertQaSql, [
          'qa_2', 'pg_stanza_oasis_coliving', 'Stanza Oasis Co-living',
          'Are late-night food deliveries allowed at the gate?',
          'Rohan M. (Nirma Univ)', 9,
          JSON.stringify([
            { text: 'Yes! Night security collects parcels at the front gate intercom desk up to 2:00 AM.', responder: 'Security Supervisor', isStaff: true },
          ]),
          daysAgo(5),
        ]);

        await client.query(
          `INSERT INTO partner_inquiries (id, owner_name, property_name, phone, email, city, locality, pg_type, beds_count, notes, status, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
          ['inq_1', 'Karanbhai Desai', 'Shanti Niketan Hostels', '+91 98251 99002', 'karan.desai@hostels.in', 'Ahmedabad', 'Gota / SG Highway', 'boys', 48, 'New 4-storey building near Nirma University ready for physical inspection.', 'new', daysAgo(1)]
        );

        await client.query(`INSERT INTO pg_likes (user_id, pg_id, created_at) VALUES ($1, $2, $3)`, ['usr_yuvraj_01', 'pg_sunrise_girls', daysAgo(3)]);
        await client.query(`INSERT INTO pg_likes (user_id, pg_id, created_at) VALUES ($1, $2, $3)`, ['usr_yuvraj_01', 'pg_stanza_oasis_coliving', daysAgo(2)]);

        await client.query(`INSERT INTO tiffin_rsvps (day, meal, attending, updated_at) VALUES ($1, $2, $3, $4)`, ['Monday', 'Breakfast', true, now.toISOString()]);
        await client.query(`INSERT INTO tiffin_rsvps (day, meal, attending, updated_at) VALUES ($1, $2, $3, $4)`, ['Monday', 'Lunch', true, now.toISOString()]);

        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      }
    }

    // Idempotently ensure starter role-based accounts have valid password hashes & roles
    const starterRoleUsers = [
      {
        id: 'usr_yuvraj_01',
        fullName: 'Yuvraj Mehta',
        mobileNumber: '+91 98765 43210',
        email: 'yuvraj@email.com',
        gender: 'male',
        age: 21,
        occupation: 'CEPT University — Architecture',
        preferredSharing: '2 Sharing',
        emergencyContact: '+91 98221 12233',
        role: 'student',
        passwordHash: hashPassword('Resident@123'),
        biometricEnabled: false,
      },
      {
        id: 'usr_meera_pro',
        fullName: 'Meera Shah',
        mobileNumber: '+91 98250 77881',
        email: 'meera.pro@pgcity.in',
        gender: 'female',
        age: 25,
        occupation: 'Senior UX Engineer — SG Highway Tech Park',
        preferredSharing: 'Single Suite',
        emergencyContact: '+91 98250 77880',
        role: 'professional',
        passwordHash: hashPassword('Resident@123'),
        biometricEnabled: false,
      },
      {
        id: 'usr_karan_owner',
        fullName: 'Karanbhai Desai',
        mobileNumber: '+91 98251 99002',
        email: 'owner@pgcity.in',
        gender: 'male',
        age: 38,
        occupation: 'Shanti Niketan Hostels & PG Group',
        preferredSharing: 'Single Suite',
        emergencyContact: '+91 98251 99001',
        role: 'pg_owner',
        passwordHash: hashPassword('Resident@123'),
        biometricEnabled: false,
      },
      {
        id: 'adm_pgcity_01',
        fullName: 'Aarohi Trivedi',
        mobileNumber: '+91 99000 11100',
        email: 'admin@pgcity.in',
        gender: 'female',
        age: 29,
        occupation: 'PGCity Platform Super Admin',
        preferredSharing: 'Single Suite',
        emergencyContact: '+91 99000 11101',
        role: 'super_admin',
        passwordHash: hashPassword('Admin@123'),
        biometricEnabled: true,
      },
      {
        id: 'adm_ops_02',
        fullName: 'Rohan Patel',
        mobileNumber: '+91 99000 22200',
        email: 'ops@pgcity.in',
        gender: 'male',
        age: 31,
        occupation: 'Ahmedabad West City Ops Manager',
        preferredSharing: 'Single Suite',
        emergencyContact: '+91 99000 22201',
        role: 'ops_admin',
        passwordHash: hashPassword('Admin@123'),
        biometricEnabled: false,
      },
      {
        id: 'adm_warden_03',
        fullName: 'Kavita Nair',
        mobileNumber: '+91 99000 33300',
        email: 'warden@pgcity.in',
        gender: 'female',
        age: 34,
        occupation: 'Navrangpura Warden & Trust Moderator',
        preferredSharing: 'Single Suite',
        emergencyContact: '+91 99000 33301',
        role: 'warden_admin',
        passwordHash: hashPassword('Admin@123'),
        biometricEnabled: false,
      },
    ];

    for (const u of starterRoleUsers) {
      await client.query(
        `INSERT INTO users (
          id, full_name, mobile_number, email, gender, age, occupation, is_verified, is_active,
          move_in_date, preferred_sharing, current_city, emergency_contact, auth_provider, role,
          password_hash, biometric_enabled, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, TRUE, TRUE, $8, $9, 'Ahmedabad', $10, 'emailPassword', $11, $12, $13, $14)
        ON CONFLICT (id) DO UPDATE SET
          role = CASE
            WHEN users.role IN ('tenant', 'admin') THEN EXCLUDED.role
            ELSE users.role
          END,
          password_hash = CASE
            WHEN COALESCE(users.password_hash, '') = '' THEN EXCLUDED.password_hash
            ELSE users.password_hash
          END,
          is_active = TRUE`,
        [
          u.id,
          u.fullName,
          u.mobileNumber,
          u.email,
          u.gender,
          u.age,
          u.occupation,
          daysAhead(15),
          u.preferredSharing,
          u.emergencyContact,
          u.role,
          u.passwordHash,
          u.biometricEnabled,
          daysAgo(10),
        ]
      );
    }

    console.log(`PGCity PostgreSQL database "${dbName}" migrated successfully on ${host}:${port}`);
  } finally {
    await client.end();
  }
}

await ensureDatabaseExists();
await migrateSchemaAndData();
