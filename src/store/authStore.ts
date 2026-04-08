import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/services/api';
import type { User, UserCreate, TokenResponse } from '@/types/api';

function decodeJwtPayload(token: string): Record<string, unknown> | null {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(atob(base64));
    } catch { return null; }
}

interface AuthState {
    user: User | null;
    token: string | null;
    refreshToken: string | null;
    isLoading: boolean;
    error: string | null;
    login: (username: string, password: string) => Promise<void>;
    register: (data: UserCreate) => Promise<User>;
    logout: () => void;
    setTokens: (access: string, refresh: string) => void;
    fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            refreshToken: null,
            isLoading: false,
            error: null,

            login: async (username, password) => {
                set({ isLoading: true, error: null });
                try {
                    const { data } = await api.post<TokenResponse>('/auth/login', { username, password });
                    set({ token: data.access_token, refreshToken: data.refresh_token, isLoading: false });

                    const payload = decodeJwtPayload(data.access_token);
                    if (payload) {
                        set({
                            user: {
                                id: payload.sub as string,
                                username,
                                role: (payload.role as 'admin' | 'operator') || 'operator',
                                email: '',
                                is_active: true,
                                created_at: new Date().toISOString(),
                            },
                        });
                    }

                    await get().fetchUser();
                } catch (e: any) {
                    set({ isLoading: false, error: e.response?.data?.detail || 'Login failed' });
                    throw e;
                }
            },

            register: async (data) => {
                const { data: user } = await api.post<User>('/auth/register', data);
                return user;
            },

            logout: () => { set({ user: null, token: null, refreshToken: null }); },

            setTokens: (access, refresh) => { set({ token: access, refreshToken: refresh }); },

            fetchUser: async () => {
                try {
                    const { data } = await api.get<User>('/auth/me');
                    set({ user: data });
                } catch { }
            },
        }),
        {
            name: 'aqab-auth',
            partialize: (s) => ({ token: s.token, refreshToken: s.refreshToken, user: s.user }),
        }
    )
);
