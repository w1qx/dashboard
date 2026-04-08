import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Shield, LayoutDashboard, Radar, Target, Bell, Radio } from 'lucide-react';

export default function Footer() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    const navLinks = [
        { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
        { to: '/drones', label: t('nav.drones'), icon: Radar },
        { to: '/missions', label: t('nav.missions'), icon: Target },
        { to: '/alerts', label: t('nav.alerts'), icon: Bell },
        { to: '/monitor', label: t('nav.monitor'), icon: Radio },
    ];

    return (
        <footer className="mt-auto px-6 pb-6 pt-2">
            <div className="max-w-[1600px] mx-auto">
                <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[28px] shadow-glass overflow-hidden">
                    {/* Main footer content */}
                    <div className="px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-black/[0.04]">
                        {/* Brand */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                    <Shield className="w-4 h-4 text-emerald-600" strokeWidth={2} />
                                </div>
                                <span className="text-[13px] font-black text-slate-700 uppercase tracking-widest">
                                    DroneGuard AI
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-400 font-medium leading-relaxed max-w-[200px]">
                                {t('footer.tagline', 'Advanced drone security & fleet monitoring platform.')}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                                    {t('footer.secured', 'System Secured')}
                                </span>
                            </div>
                        </div>

                        {/* Quick links */}
                        <div className="flex flex-col gap-3">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                {t('footer.navigation', 'Navigation')}
                            </h4>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                {navLinks.map(({ to, label, icon: Icon }) => (
                                    <NavLink
                                        key={to}
                                        to={to}
                                        className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-emerald-600 transition-colors group"
                                    >
                                        <Icon className="w-3 h-3 shrink-0 group-hover:text-emerald-500 transition-colors" strokeWidth={2} />
                                        {label}
                                    </NavLink>
                                ))}
                            </div>
                        </div>

                        {/* System status */}
                        <div className="flex flex-col gap-3">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                {t('footer.system_status', 'System Status')}
                            </h4>
                            <div className="space-y-2">
                                {[
                                    { label: t('footer.api_status', 'API'), ok: true },
                                    { label: t('footer.ws_status', 'WebSocket'), ok: true },
                                    { label: t('footer.ai_status', 'AI Engine'), ok: true },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center justify-between">
                                        <span className="text-[11px] font-medium text-slate-500">{item.label}</span>
                                        <div className="flex items-center gap-1.5">
                                            <span className={`w-1.5 h-1.5 rounded-full ${item.ok ? 'bg-emerald-400' : 'bg-red-400'}`} />
                                            <span className={`text-[10px] font-bold uppercase tracking-wider ${item.ok ? 'text-emerald-600' : 'text-red-500'}`}>
                                                {item.ok ? t('footer.operational', 'Operational') : t('footer.down', 'Down')}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2">
                        <span className="text-[10px] text-slate-400 font-medium">
                            © {year} DroneGuard AI — {t('footer.rights', 'All rights reserved.')}
                        </span>
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] text-slate-400 font-medium">v1.0.0</span>
                            <div className="h-3 w-px bg-slate-200" />
                            <span className="text-[10px] text-slate-400 font-medium">
                                {t('footer.powered', 'Powered by')} <span className="font-bold text-slate-500">DroneGuard</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
