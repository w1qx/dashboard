import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

// On mount we revalidate the session against the backend — the persisted
// `user` in localStorage is only a hint, the cookie is the source of truth.
// While revalidating we keep rendering the cached view so refresh doesn't
// flash the login page.
export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const user = useAuthStore((s) => s.user);
    const fetchSession = useAuthStore((s) => s.fetchSession);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        fetchSession().finally(() => setChecked(true));
    }, [fetchSession]);

    if (!user && checked) return <Navigate to="/login" replace />;
    return <>{children}</>;
}
