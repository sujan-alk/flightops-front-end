'use client';

import { create } from 'zustand';
import { toast } from 'sonner';
import { AuthState, User } from '@/types';
import { createClient } from '@/lib/supabase/client';

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email: string, password: string) => {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error('Login failed', {
        description: error.message || 'Please check your credentials and try again.',
      });
      throw error;
    }

    if (data.user) {
      const response = await fetch('/api/auth/user');
      const userData = await response.json();

      if (response.ok && userData.user) {
        set({
          user: userData.user,
          isAuthenticated: true,
          isLoading: false,
        });
        toast.success('Welcome back!', {
          description: `Logged in as ${userData.user.firstName} ${userData.user.lastName}`,
        });
      } else {
        toast.error('User not found', {
          description: 'Your account is not set up in the system. Please contact an administrator.',
        });
        throw new Error('User not found in database');
      }
    }
  },

  signup: async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    middleName?: string,
    roleName?: string
  ) => {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          firstName,
          middleName,
          lastName,
          roleName,
        },
      },
    });

    if (error) {
      toast.error('Signup failed', {
        description: error.message || 'Please try again.',
      });
      throw error;
    }

    if (data.user) {
      // Check if email confirmation is required
      if (data.user.identities && data.user.identities.length === 0) {
        toast.info('Verification email sent', {
          description: 'Please check your email to verify your account before logging in.',
          duration: 6000,
        });
        return;
      }

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.user.email,
          supabaseId: data.user.id,
          firstName,
          middleName,
          lastName,
          roleName: roleName || 'Crew Member',
        }),
      });

      const userData = await response.json();

      if (response.ok && userData.user) {
        set({
          user: userData.user,
          isAuthenticated: true,
          isLoading: false,
        });
        toast.success('Account created successfully!', {
          description: `Welcome, ${firstName}!`,
        });
      } else {
        toast.error('Failed to create user profile', {
          description: userData.error || 'Please contact support.',
        });
        throw new Error(userData.error || 'Failed to create user');
      }
    }
  },

  logout: async () => {
    const supabase = createClient();
    await supabase.auth.signOut();

    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });

    toast.success('Logged out successfully');
  },

  checkAuth: async () => {
    const supabase = createClient();

    const { data: { user: supabaseUser } } = await supabase.auth.getUser();

    if (supabaseUser) {
      try {
        const response = await fetch('/api/auth/user');
        const userData = await response.json();

        if (response.ok && userData.user) {
          set({
            user: userData.user,
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } catch (error) {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } else {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  hasRole: (roleNames: string[]) => {
    const { user } = get();
    return user ? roleNames.includes(user.role.name) : false;
  },

  isAdmin: () => {
    const { user } = get();
    return user ? user.role.name === 'Admin' : false;
  },
}));
