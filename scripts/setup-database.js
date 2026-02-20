const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function setupDatabase() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? {
      rejectUnauthorized: false
    } : false,
  });

  try {
    console.log('🔧 Setting up DSF Global database...');

    // Users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255),
        passport_number VARCHAR(50),
        full_name VARCHAR(255),
        country VARCHAR(100),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Users table created');

    // Appointments table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        reference_id VARCHAR(100) UNIQUE,
        user_id INTEGER REFERENCES users(id),
        country VARCHAR(100),
        center VARCHAR(255),
        appointment_date DATE,
        appointment_time TIME,
        status VARCHAR(50) DEFAULT 'confirmed',
        pdf_url TEXT,
        qr_code TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Appointments table created');

    // Documents table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS documents (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        document_type VARCHAR(100),
        country VARCHAR(100),
        pdf_data BYTEA,
        download_url TEXT,
        generated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Documents table created');

    // Interviews table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS interviews (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        interview_id VARCHAR(100) UNIQUE,
        type VARCHAR(50),
        status VARCHAR(50) DEFAULT 'scheduled',
        scheduled_for TIMESTAMP,
        completed_at TIMESTAMP,
        transcript TEXT,
        recording_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Interviews table created');

    // Admin logs table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_logs (
        id SERIAL PRIMARY KEY,
        admin_username VARCHAR(100),
        action VARCHAR(255),
        target_user INTEGER REFERENCES users(id),
        ip_address VARCHAR(50),
        user_agent TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Admin logs table created');

    // Admin users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Admin users table created');

    // Create indexes
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);`);
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_appointments_ref ON appointments(reference_id);`);
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_appointments_country ON appointments(country);`);
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_interviews_status ON interviews(status);`);
    console.log('✅ Indexes created');

    // Insert admin user
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('Community@1', 10);
    
    await pool.query(
      `INSERT INTO admin_users (username, password_hash) 
       VALUES ($1, $2) 
       ON CONFLICT (username) DO NOTHING`,
      ['admin', hashedPassword]
    );
    console.log('✅ Admin user created');

    console.log('\n🎉 Database setup complete!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔐 Admin credentials:');
    console.log('   Username: admin');
    console.log('   Password: Community@1');
    console.log('   URL: /admin/login');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setupDatabase();
