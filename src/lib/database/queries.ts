import pool from './pool';

export interface User {
  id: number;
  email: string;
  password_hash: string;
  passport_number: string;
  full_name: string;
  country: string;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: number;
  reference_id: string;
  user_id: number;
  country: string;
  center: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  pdf_url: string;
  qr_code: string;
  created_at: string;
}

export interface Interview {
  id: number;
  user_id: number;
  interview_id: string;
  type: string;
  status: string;
  scheduled_for: string;
  completed_at: string;
  transcript: string;
  recording_url: string;
  created_at: string;
}

// User queries
export async function createUser(data: {
  email: string;
  passwordHash: string;
  passportNumber: string;
  fullName: string;
  country: string;
}): Promise<User> {
  const result = await pool.query(
    `INSERT INTO users (email, password_hash, passport_number, full_name, country) 
     VALUES ($1, $2, $3, $4, $5) 
     RETURNING *`,
    [data.email, data.passwordHash, data.passportNumber, data.fullName, data.country]
  );
  return result.rows[0];
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0] || null;
}

export async function getAllUsers(): Promise<User[]> {
  const result = await pool.query(
    'SELECT id, email, full_name, country, passport_number, created_at FROM users ORDER BY created_at DESC'
  );
  return result.rows;
}

// Appointment queries
export async function createAppointment(data: {
  userId: number;
  country: string;
  center: string;
  date: string;
  time: string;
  qrCode?: string;
}): Promise<Appointment> {
  const referenceId = `DSF-${data.country.slice(0, 3).toUpperCase()}-${Date.now()}`;

  const result = await pool.query(
    `INSERT INTO appointments (reference_id, user_id, country, center, appointment_date, appointment_time, qr_code) 
     VALUES ($1, $2, $3, $4, $5, $6, $7) 
     RETURNING *`,
    [referenceId, data.userId, data.country, data.center, data.date, data.time, data.qrCode || '']
  );

  return result.rows[0];
}

export async function getAppointmentsByCountry(country: string): Promise<(Appointment & { email: string; full_name: string })[]> {
  const result = await pool.query(
    `SELECT a.*, u.email, u.full_name 
     FROM appointments a 
     JOIN users u ON a.user_id = u.id 
     WHERE a.country = $1 
     ORDER BY a.appointment_date DESC`,
    [country]
  );
  return result.rows;
}

export async function getAllAppointments(): Promise<(Appointment & { email: string; full_name: string })[]> {
  const result = await pool.query(
    `SELECT a.*, u.email, u.full_name 
     FROM appointments a 
     JOIN users u ON a.user_id = u.id 
     ORDER BY a.created_at DESC`
  );
  return result.rows;
}

export async function getAppointmentByRef(referenceId: string): Promise<Appointment | null> {
  const result = await pool.query(
    'SELECT * FROM appointments WHERE reference_id = $1',
    [referenceId]
  );
  return result.rows[0] || null;
}

// Interview queries
export async function createInterview(data: {
  userId: number;
  type: string;
  scheduledFor: string;
}): Promise<Interview> {
  const interviewId = `INT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const result = await pool.query(
    `INSERT INTO interviews (user_id, interview_id, type, scheduled_for) 
     VALUES ($1, $2, $3, $4) 
     RETURNING *`,
    [data.userId, interviewId, data.type, data.scheduledFor]
  );

  return result.rows[0];
}

export async function getAllInterviews(): Promise<(Interview & { email: string; full_name: string })[]> {
  const result = await pool.query(
    `SELECT i.*, u.email, u.full_name 
     FROM interviews i 
     JOIN users u ON i.user_id = u.id 
     ORDER BY i.created_at DESC`
  );
  return result.rows;
}

// Admin log queries
export async function logAdminAction(data: {
  adminUsername: string;
  action: string;
  targetUser?: number;
  ipAddress: string;
  userAgent: string;
}): Promise<void> {
  await pool.query(
    `INSERT INTO admin_logs (admin_username, action, target_user, ip_address, user_agent) 
     VALUES ($1, $2, $3, $4, $5)`,
    [data.adminUsername, data.action, data.targetUser || null, data.ipAddress, data.userAgent]
  );
}

export async function getAdminLogs(): Promise<{
  id: number;
  admin_username: string;
  action: string;
  target_user: number;
  ip_address: string;
  created_at: string;
}[]> {
  const result = await pool.query(
    'SELECT * FROM admin_logs ORDER BY created_at DESC LIMIT 100'
  );
  return result.rows;
}

// Stats queries
export async function getDashboardStats(): Promise<{
  totalUsers: number;
  totalAppointments: number;
  totalInterviews: number;
  appointmentsByCountry: { country: string; count: number }[];
}> {
  const [usersResult, appointmentsResult, interviewsResult, byCountryResult] = await Promise.all([
    pool.query('SELECT COUNT(*) as count FROM users'),
    pool.query('SELECT COUNT(*) as count FROM appointments'),
    pool.query('SELECT COUNT(*) as count FROM interviews'),
    pool.query('SELECT country, COUNT(*) as count FROM appointments GROUP BY country ORDER BY count DESC'),
  ]);

  return {
    totalUsers: parseInt(usersResult.rows[0].count),
    totalAppointments: parseInt(appointmentsResult.rows[0].count),
    totalInterviews: parseInt(interviewsResult.rows[0].count),
    appointmentsByCountry: byCountryResult.rows.map(r => ({
      country: r.country,
      count: parseInt(r.count),
    })),
  };
}
