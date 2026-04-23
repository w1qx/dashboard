// Thin wrapper around better-auth's Email OTP flow.
//
// Session state lives in the browser cookie; this store caches the user
// object for rendering (name, email, role) and exposes action methods
// that call the better-auth client under the hood. We persist only the
// `user` object in localStorage so a refresh doesn't flash the login
// screen while `fetchSession` revalidates.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authClient } from '@/services/authClient';
import type { User } from '@/types/api';

interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    sendOtp: (email: string) => Promise<void>;
    verifyOtp: (email: string, otp: string) => Promise<void>;
    logout: () => Promise<void>;
    fetchSession: () => Promise<void>;
    clear: () => void;
}

// Map better-auth's native user shape onto the User interface the rest of
// the app expects. The FastAPI backend exposed `username`/`role`/etc. —
// better-auth only gives us email/name, so we synthesise sensible defaults.
function mapUser(raw: { id: string; email: string; name?: string | null; image?: string | null } | null): User | null {
    if (!raw) return null;
    return {
        id: raw.id,
        username: raw.name ?? raw.email.split('@')[0],
        email: raw.email,
        role: 'operator',
        is_active: true,
        created_at: new Date().toISOString(),
    };
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLoading: false,
            error: null,

            sendOtp: async (email) => {
                set({ isLoading: true, error: null });
                try {
                    const { error } = await authClient.emailOtp.sendVerificationOtp({
                        email,
                        type: 'sign-in',
                    });
                    if (error) throw new Error(error.message || 'Failed to send code');
                    set({ isLoading: false });
                } catch (e: any) {
                    set({ isLoading: false, error: e.message || 'Failed to send code' });
                    throw e;
                }
            },

            verifyOtp: async (email, otp) => {
                set({ isLoading: true, error: null });
                try {
                    const { data, error } = await authClient.signIn.emailOtp({ email, otp });
                    if (error) throw new Error(error.message || 'Invalid code');
                    set({ user: mapUser(data?.user ?? null), isLoading: false });
                } catch (e: any) {
                    set({ isLoading: false, error: e.message || 'Invalid code' });
                    throw e;
                }
            },

            logout: async () => {
                try { await authClient.signOut(); } catch { /* ignore */ }
                set({ user: null });
            },

            fetchSession: async () => {
                try {
                    const { data } = await authClient.getSession();
                    set({ user: mapUser(data?.user ?? null) });
                } catch {
                    set({ user: null });
                }
            },

            // Synchronous bail-out used by api.ts on 401.
            clear: () => set({ user: null }),
        }),
        {
            name: 'aqab-auth',
            partialize: (s) => ({ user: s.user }),
        },
    ),
);
