// Auth types
export interface User {
  id: number;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  email?: string | null;
  rankId?: number | null;
  roleId: number;
  artemisPersonnelId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  role: {
    id: number;
    name: string;
    description?: string | null;
  };
  rank?: {
    id: number;
    name: string;
    code: string;
    abbreviation?: string | null;
  } | null;
  supabaseId?: string; // For linking to Supabase auth
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    middleName?: string,
    roleName?: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  hasRole: (roleNames: string[]) => boolean;
  isAdmin: () => boolean;
}

// Prisma model types
export interface AdminRole {
  id: number;
  name: string;
  description?: string | null;
  permissions?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface Rank {
  id: number;
  name: string;
  code: string;
  abbreviation?: string | null;
}
