import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { useAlertStore } from '@/store/alertStore';
import {
    LayoutDashboard,
    Radar,
    Target,
    Bell,
    Radio,
    Settings,
    LogOut,
    Search,
    Menu,
    X
} from 'lucide-react';

export default function Topbar() {
    const { t, i18n } = useTranslation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
        { to: '/drones', label: t('nav.drones'), icon: Radar },
        { to: '/missions', label: t('nav.missions'), icon: Target },
        { to: '/alerts', label: t('nav.alerts'), icon: Bell },
        { to: '/monitor', label: t('nav.monitor'), icon: Radio },
    ];
    const user = useAuthStore((s) => s.user);
    const logout = useAuthStore((s) => s.logout);
    const unread = useAlertStore((s) => s.unreadCount);
    const location = useLocation();

    const isActive = (path: string) =>
        location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

    return (
        <>
            <header className="card-glass h-[68px] flex items-center justify-between px-5 xl:px-7 shadow-sm">
                {/* Left: Brand */}
                <div className="flex items-center gap-4 min-w-0">
                    <NavLink to="/dashboard" className="flex items-center shrink-0">
                        <img
                            src="/assets/logo.png"
                            alt="DroneGuard Logo"
                            className="h-[60px] w-auto object-contain transform scale-110 origin-left mix-blend-multiply"
                        />
                    </NavLink>

                    <div className="hidden xl:flex items-center gap-2 bg-white/50 border border-white/60 rounded-full px-4 py-2 w-[220px] shadow-sm">
                        <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={2} />
                        <input
                            type="text"
                            placeholder={t('topbar.search_placeholder')}
                            className="bg-transparent text-[12px] text-slate-700 placeholder-slate-400 w-full outline-none font-medium"
                        />
                    </div>
                </div>

                {/* Center: Navigation with labels */}
                <nav className="hidden md:flex items-center gap-1 bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl px-2 py-1.5 shadow-sm absolute left-1/2 -translate-x-1/2">
                    {navItems.map(({ to, label, icon: Icon }) => {
                        const active = isActive(to);
                        return (
                            <NavLink
                                key={to}
                                to={to}
                                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-[12px] font-bold tracking-wide transition-all duration-200 ${active
                                        ? 'bg-white shadow-sm text-slate-800'
                                        : 'text-slate-500 hover:text-slate-700 hover:bg-white/60'
                                    }`}
                            >
                                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={active ? 2.5 : 2} />
                                <span className="hidden lg:inline">{label}</span>
                                {/* Alert badge */}
                                {to === '/alerts' && unread > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center px-1 ring-2 ring-white">
                                        {unread > 99 ? '99+' : unread}
                                    </span>
                                )}
                            </NavLink>
                        );
                    })}

                    {user?.role === 'admin' && (
                        <>
                            <div className="w-px h-5 bg-slate-200/80 mx-1" />
                            <NavLink
                                to="/settings"
                                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[12px] font-bold tracking-wide transition-all duration-200 ${isActive('/settings')
                                        ? 'bg-white shadow-sm text-slate-800'
                                        : 'text-slate-500 hover:text-slate-700 hover:bg-white/60'
                                    }`}
                            >
                                <Settings className="w-3.5 h-3.5 shrink-0" strokeWidth={isActive('/settings') ? 2.5 : 2} />
                                <span className="hidden lg:inline">{t('nav.settings')}</span>
                            </NavLink>
                        </>
                    )}
                </nav>

                {/* Right: User + Actions */}
                <div className="flex items-center gap-2 shrink-0">
                    {/* Language switcher */}
                    <button
                        onClick={() => i18n.changeLanguage(i18n.language.startsWith('ar') ? 'en' : 'ar')}
                        className="hidden sm:flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 border border-slate-200/80 rounded-full text-slate-500 hover:text-slate-700 hover:bg-white/60 transition-all uppercase tracking-widest"
                    >
                        {t('topbar.language')}
                    </button>

                    {/* User avatar + name */}
                    <div className="flex items-center gap-2 bg-white/50 border border-white/70 rounded-full px-3 py-1.5 shadow-sm">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-[10px] font-black text-white shadow-sm">
                            {user?.username?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <span className="hidden sm:inline text-[11px] font-bold text-slate-600 max-w-[80px] truncate">
                            {user?.username || t('topbar.operator')}
                        </span>
                    </div>

                    {/* Logout */}
                    <button
                        onClick={() => { void logout(); }}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50/60 transition-all"
                        title={t('topbar.logout')}
                    >
                        <LogOut className="w-4 h-4" strokeWidth={2} />
                    </button>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="md:hidden p-2 rounded-xl text-slate-500 hover:bg-white/60 transition-all"
                    >
                        <Menu className="w-4 h-4" strokeWidth={2} />
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[200] md:hidden">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                    />
                    {/* Drawer */}
                    <div className="absolute top-0 end-0 h-full w-72 bg-white/90 backdrop-blur-3xl border-s border-white/60 shadow-2xl flex flex-col animate-slide-up">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-black/5">
                            <span className="text-[13px] font-black text-slate-700 uppercase tracking-widest">Menu</span>
                            <button
                                onClick={() => setMobileOpen(false)}
                                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-black/5 transition-all"
                            >
                                <X className="w-4 h-4" strokeWidth={2} />
                            </button>
                        </div>

                        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                            {navItems.map(({ to, label, icon: Icon }) => {
                                const active = isActive(to);
                                return (
                                    <NavLink
                                        key={to}
                                        to={to}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-bold transition-all ${active
                                                ? 'bg-emerald-500/10 text-emerald-700'
                                                : 'text-slate-600 hover:bg-black/5'
                                            }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" strokeWidth={active ? 2.5 : 2} />
                                        {label}
                                        {to === '/alerts' && unread > 0 && (
                                            <span className="ms-auto min-w-[20px] h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center px-1">
                                                {unread}
                                            </span>
                                        )}
                                    </NavLink>
                                );
                            })}

                            {user?.role === 'admin' && (
                                <>
                                    <div className="h-px bg-black/5 my-2" />
                                    <NavLink
                                        to="/settings"
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-bold transition-all ${isActive('/settings')
                                                ? 'bg-emerald-500/10 text-emerald-700'
                                                : 'text-slate-600 hover:bg-black/5'
                                            }`}
                                    >
                                        <Settings className="w-4 h-4 shrink-0" strokeWidth={2} />
                                        {t('nav.settings')}
                                    </NavLink>
                                </>
                            )}
                        </nav>

                        <div className="px-4 py-4 border-t border-black/5 space-y-2">
                            <button
                                onClick={() => i18n.changeLanguage(i18n.language.startsWith('ar') ? 'en' : 'ar')}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-bold text-slate-600 hover:bg-black/5 transition-all"
                            >
                                <span className="text-base">🌐</span>
                                {t('topbar.language')}
                            </button>
                            <button
                                onClick={() => { void logout(); setMobileOpen(false); }}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-bold text-red-500 hover:bg-red-50 transition-all"
                            >
                                <LogOut className="w-4 h-4 shrink-0" strokeWidth={2} />
                                {t('topbar.logout')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
