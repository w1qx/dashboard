import { useAuthStore } from '@/store/authStore';
import { useTranslation } from 'react-i18next';
import { User, Shield, MapPinned, Sliders, Plug, AlertTriangle, Mail, Phone, Link2, Cloud, Lock } from 'lucide-react';

export default function SettingsPage() {
    const { t } = useTranslation();
    const user = useAuthStore((s) => s.user);
    const isAdmin = user?.role === 'admin';

    return (
        <div className="space-y-5 animate-fade-in max-w-3xl">
            <div>
                <h1 className="text-[18px] font-semibold text-slate-800 tracking-tight">{t('settings.title')}</h1>
                <p className="text-[12px] text-slate-500 mt-0.5">{t('settings.subtitle')}</p>
            </div>

            {/* Profile */}
            <div className="card-glass">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-emerald-600" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{t('settings.profile')}</h2>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { label: t('settings.lbl_username'), value: user?.username },
                        { label: t('settings.lbl_email'), value: user?.email },
                        { label: t('settings.lbl_role'), value: user?.role },
                        { label: t('settings.lbl_status'), value: t('settings.status_active'), accent: 'text-emerald-600' },
                    ].map((f) => (
                        <div key={f.label} className="bg-white/50 rounded-2xl p-3.5 border border-white/60">
                            <div className="text-[9px] text-slate-400 uppercase tracking-widest font-bold mb-1">{f.label}</div>
                            <div className={`text-[13px] font-semibold capitalize ${f.accent || 'text-slate-700'}`}>{f.value || '—'}</div>
                        </div>
                    ))}
                </div>
            </div>

            {isAdmin ? (
                <>
                    {/* User Management */}
                    <div className="card-glass">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                <Shield className="w-4 h-4 text-blue-600" strokeWidth={1.5} />
                            </div>
                            <h2 className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{t('settings.user_management')}</h2>
                        </div>
                        <p className="text-[12px] text-slate-500 mb-4 leading-relaxed">{t('settings.user_desc')}</p>
                        <div className="flex gap-2">
                            <button className="btn btn-primary">{t('settings.add_user')}</button>
                            <button className="btn btn-outline">{t('settings.view_all')}</button>
                        </div>
                    </div>

                    {/* Geofences */}
                    <div className="card-glass">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                <MapPinned className="w-4 h-4 text-purple-600" strokeWidth={1.5} />
                            </div>
                            <h2 className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{t('settings.geofences')}</h2>
                        </div>
                        <p className="text-[12px] text-slate-500 mb-4 leading-relaxed">{t('settings.geofences_desc')}</p>
                        <button className="btn btn-outline">{t('settings.configure')}</button>
                    </div>

                    {/* Alert Rules */}
                    <div className="card-glass">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center">
                                <Sliders className="w-4 h-4 text-amber-600" strokeWidth={1.5} />
                            </div>
                            <h2 className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{t('settings.alert_rules')}</h2>
                        </div>
                        <div className="space-y-2">
                            {[
                                { icon: AlertTriangle, rule: t('settings.rule_battery'), threshold: t('settings.rule_battery_desc'), color: 'text-amber-500' },
                                { icon: User, rule: t('settings.rule_crowd'), threshold: t('settings.rule_crowd_desc'), color: 'text-blue-500' },
                                { icon: AlertTriangle, rule: t('settings.rule_fire'), threshold: t('settings.rule_fire_desc'), color: 'text-red-500' },
                                { icon: Shield, rule: t('settings.rule_weapons'), threshold: t('settings.rule_weapons_desc'), color: 'text-slate-500' },
                            ].map((r) => (
                                <div key={r.rule} className="flex items-center justify-between bg-white/50 border border-white/60 rounded-2xl px-4 py-3">
                                    <div className="flex items-center gap-2.5">
                                        <r.icon className={`w-3.5 h-3.5 ${r.color}`} strokeWidth={1.5} />
                                        <span className="text-[12px] font-semibold text-slate-700">{r.rule}</span>
                                    </div>
                                    <span className="text-[10px] text-slate-400 font-mono font-bold">{r.threshold}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Integrations */}
                    <div className="card-glass">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 rounded-xl bg-teal-500/10 flex items-center justify-center">
                                <Plug className="w-4 h-4 text-teal-600" strokeWidth={1.5} />
                            </div>
                            <h2 className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{t('settings.integrations')}</h2>
                        </div>
                        <div className="space-y-2">
                            {[
                                { icon: Cloud, name: t('settings.int_s3'), status: t('settings.status_connected'), ok: true },
                                { icon: Mail, name: t('settings.int_email'), status: t('settings.status_configured'), ok: true },
                                { icon: Phone, name: t('settings.int_sms'), status: t('settings.status_unconfigured'), ok: false },
                                { icon: Link2, name: t('settings.int_webhook'), status: t('settings.status_unconfigured'), ok: false },
                            ].map((item) => (
                                <div key={item.name} className="flex items-center justify-between bg-white/50 border border-white/60 rounded-2xl px-4 py-3">
                                    <div className="flex items-center gap-2.5">
                                        <item.icon className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                                        <span className="text-[12px] font-semibold text-slate-700">{item.name}</span>
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-wider ${item.ok ? 'text-emerald-600' : 'text-slate-400'}`}>
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="card flex items-center gap-3 bg-amber-50 border-amber-100">
                    <Lock className="w-4 h-4 text-amber-500 shrink-0" strokeWidth={1.5} />
                    <p className="text-[12px] text-amber-700 font-medium">{t('settings.admin_required')}</p>
                </div>
            )}
        </div>
    );
}
