# DSF Global Portal - Vercel Deployment

A full-featured international document services portal built with Next.js 16, PostgreSQL, and deployed on Vercel.

## 🌍 Features

- **6 Country Portals**: UAE, Canada, Singapore, Germany, Australia, UK
- **Appointment Booking**: Schedule appointments at official centers with instant confirmation
- **PDF Generation**: Generate official country-specific documents with proper formatting
- **Online Interviews**: Schedule video, voice, or text-based interviews
- **Admin Dashboard**: Secure admin panel with user management and analytics
- **PostgreSQL Database**: Full data persistence with Vercel Postgres
- **JWT Authentication**: Secure HTTP-only cookie-based sessions
- **Responsive Design**: Mobile-first Tailwind CSS design

## 🚀 Quick Start

### 1. Install Dependencies
```bash
bun install
```

### 2. Set Up Environment Variables
Create `.env.local`:
```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Community@1
JWT_SECRET=your_secure_jwt_secret_here
DATABASE_URL=postgresql://user:pass@host:5432/dsf_db
```

### 3. Set Up Database
```bash
bun run db:setup
```

### 4. Run Development Server
```bash
bun dev
```

## 🔐 Admin Access

- **URL**: `/admin/login`
- **Username**: `admin` (set in env)
- **Password**: `Community@1` (set in env)

> ⚠️ Credentials are stored in environment variables and never exposed in client-side code.

## 📦 Vercel Deployment

### 1. Install Vercel CLI
```bash
npm i -g vercel
```

### 2. Login and Deploy
```bash
vercel login
vercel --prod
```

### 3. Set Environment Variables in Vercel Dashboard
```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Community@1
DATABASE_URL=<your-vercel-postgres-url>
JWT_SECRET=<secure-random-string>
```

### 4. Set Up Vercel Postgres
1. Go to Vercel Dashboard → Storage
2. Create new PostgreSQL database
3. Copy connection string to `DATABASE_URL`
4. Run: `vercel env pull .env.local && bun run db:setup`

## 🗄️ Database Schema

```sql
-- Users (applicants)
users (id, email, password_hash, passport_number, full_name, country, created_at)

-- Appointments
appointments (id, reference_id, user_id, country, center, appointment_date, appointment_time, status)

-- Documents
documents (id, user_id, document_type, country, pdf_data, download_url)

-- Interviews
interviews (id, user_id, interview_id, type, status, scheduled_for, transcript)

-- Admin Logs
admin_logs (id, admin_username, action, target_user, ip_address, created_at)
```

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── uae/page.tsx          # UAE portal
│   ├── canada/page.tsx       # Canada portal
│   ├── singapore/page.tsx    # Singapore portal
│   ├── germany/page.tsx      # Germany portal
│   ├── australia/page.tsx    # Australia portal
│   ├── uk/page.tsx           # UK portal
│   ├── admin/
│   │   ├── page.tsx          # Admin dashboard
│   │   └── login/page.tsx    # Admin login
│   └── api/
│       ├── appointments/create/route.ts
│       ├── pdf/generate/route.ts
│       ├── interview/schedule/route.ts
│       └── admin/
│           ├── login/route.ts
│           ├── logout/route.ts
│           ├── stats/route.ts
│           ├── users/route.ts
│           └── appointments/route.ts
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── appointment/
│   │   └── AppointmentForm.tsx
│   └── interview/
│       └── InterviewSection.tsx
├── lib/
│   ├── database/
│   │   ├── pool.ts
│   │   └── queries.ts
│   └── auth/
│       └── jwt.ts
└── middleware.ts
```

## 🔒 Security Features

- ✅ JWT tokens with HTTP-only cookies
- ✅ Admin credentials stored in environment variables only
- ✅ Route protection via Next.js middleware
- ✅ Parameterized SQL queries (SQL injection prevention)
- ✅ bcrypt password hashing
- ✅ HTTPS enforced in production
- ✅ Security headers (X-Frame-Options, X-Content-Type-Options)
- ✅ All access attempts logged

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x | React framework |
| React | 19.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling |
| PostgreSQL | - | Database |
| PDFKit | 0.14.x | PDF generation |
| jsonwebtoken | 9.x | JWT auth |
| bcryptjs | 2.x | Password hashing |
| Bun | Latest | Package manager |

## [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/dsf-global-portal)
