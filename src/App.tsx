import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import LoginPage from '@/pages/LoginPage';
import HomePage from '@/pages/HomePage';

const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const DronesPage = lazy(() => import('@/pages/DronesPage'));
const DroneDetailPage = lazy(() => import('@/pages/DroneDetailPage'));
const AlertsPage = lazy(() => import('@/pages/AlertsPage'));
const LiveMonitorPage = lazy(() => import('@/pages/LiveMonitorPage'));
const MissionsPage = lazy(() => import('@/pages/MissionsPage'));
const MissionReportPage = lazy(() => import('@/pages/MissionReportPage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));

function Loader() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<Loader />}>
                <Routes>
                    {/* Public */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />

                    {/* Protected — all wrapped in AppLayout (Topbar + Footer) */}
                    <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/drones" element={<DronesPage />} />
                        <Route path="/drones/:id" element={<DroneDetailPage />} />
                        <Route path="/alerts" element={<AlertsPage />} />
                        <Route path="/monitor" element={<LiveMonitorPage />} />
                        <Route path="/missions" element={<MissionsPage />} />
                        <Route path="/missions/:id" element={<MissionReportPage />} />
                        <Route path="/settings" element={<SettingsPage />} />
                    </Route>

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
