# My App - Next.js with Authentication & RBAC

A modern web application built with Next.js 16, TypeScript, Supabase Auth, Prisma ORM, Zustand state management, and shadcn/ui components.

## Features

- **Authentication System**: Supabase Auth with separate login flows for individuals and admins
- **Role-Based Access Control (RBAC)**: Two user roles - INDIVIDUAL and ADMIN
- **Public & Private Routes**: Route protection with middleware
- **Modern UI**: Built with shadcn/ui and Tailwind CSS
- **Type-Safe**: Full TypeScript support
- **State Management**: Zustand for global state
- **ORM**: Prisma with PostgreSQL

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL (via Supabase)
- **ORM**: Prisma
- **State Management**: Zustand
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4

## Project Structure

```
my-app/
├── app/
│   ├── (public)/              # Public routes (login, signup)
│   │   ├── login/
│   │   ├── signup/
│   │   └── admin/login/
│   ├── (private)/             # Protected routes
│   │   ├── dashboard/
│   │   └── admin/
│   ├── api/                   # API routes
│   │   └── auth/
│   └── layout.tsx
├── components/
│   └── ui/                    # shadcn/ui components
├── lib/
│   ├── supabase/              # Supabase clients
│   ├── prisma.ts              # Prisma client
│   └── utils.ts
├── store/
│   └── use-auth-store.ts      # Zustand auth store
├── types/
│   └── index.ts               # TypeScript types
├── prisma/
│   └── schema.prisma          # Database schema
└── middleware.ts              # Route protection
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Then fill in your values:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/myapp?schema=public"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings > API
3. Update your `.env` file with these values

### 4. Set Up Database

Run Prisma migrations:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Authentication Flow

### Individual Users
- **Sign Up**: `/signup` - Create a new individual account
- **Login**: `/login` - Sign in as an individual user
- **Dashboard**: `/dashboard` - Access user dashboard after login

### Admin Users
- **Login**: `/admin/login` - Dedicated admin login portal
- **Admin Panel**: `/admin` - Access admin panel (requires ADMIN role)

## Routes

### Public Routes (No Authentication Required)
- `/login` - Individual user login
- `/signup` - Individual user registration
- `/admin/login` - Admin login

### Private Routes (Authentication Required)
- `/dashboard` - User dashboard (INDIVIDUAL & ADMIN)
- `/admin` - Admin panel (ADMIN only)

## RBAC Implementation

The application uses a Zustand store with role-based access control:

```typescript
// Check if user has required role
const { hasRole } = useAuthStore();

if (hasRole(['ADMIN'])) {
  // Show admin content
}
```

## Database Schema

```prisma
enum Role {
  INDIVIDUAL
  ADMIN
}

model User {
  id         String   @id @default(uuid())
  email      String   @unique
  name       String?
  role       Role     @default(INDIVIDUAL)
  supabaseId String   @unique
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}
```

## API Routes

- `GET /api/auth/user` - Get current user data
- `POST /api/auth/signup` - Create user in database after Supabase signup
- `POST /api/auth/logout` - Sign out user

## Adding New Protected Routes

1. Create your page inside `app/(private)/your-route/page.tsx`
2. The private layout will automatically protect it
3. For role-specific access, use the `hasRole` function:

```typescript
'use client';

import { useAuthStore } from '@/store/use-auth-store';

export default function AdminOnlyPage() {
  const { hasRole } = useAuthStore();

  if (!hasRole(['ADMIN'])) {
    return <div>Access Denied</div>;
  }

  return <div>Admin Content</div>;
}
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

MIT
