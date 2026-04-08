import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    Shield, Eye, Zap, Lock, ChevronRight, Play,
    CheckCircle2, Globe, Radar, Target, Bell, Activity,
    Map, BarChart3, Video, Cpu, ArrowRight, Star,
    Users, Database, Wifi, AlertTriangle, Clock, TrendingUp
} from 'lucide-react';

// ── Animated radar ring component ──────────────────────────────────
function RadarVisual() {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            {/* Rings */}
            {[1, 2, 3, 4].map((i) => (
                <div
                    key={i}
                    className="absolute rounded-full border border-emerald-500/20"
                    style={{ width: `${i * 22}%`, height: `${i * 22}%` }}
                />
            ))}
            {/* Sweep */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div
                    className="absolute w-1/2 h-px origin-left"
                    style={{
                        background: 'linear-gradient(to right, transparent, rgba(6,214,160,0.6))',
                        animation: 'spin 3s linear infinite',
                        transformOrigin: '0 50%',
                        left: '50%',
                        top: '50%',
                        transform: 'translateY(-50%)',
                    }}
                />
            </div>
            {/* Center dot */}
            <div className="relative z-10 w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_20px_rgba(6,214,160,0.7)] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
            </div>
            {/* Blip dots */}
            {[
                { top: '28%', left: '62%', delay: '0.5s', size: 'w-2 h-2' },
                { top: '58%', left: '30%', delay: '1.2s', size: 'w-1.5 h-1.5' },
                { top: '42%', left: '71%', delay: '2s', size: 'w-2 h-2' },
                { top: '70%', left: '55%', delay: '0.8s', size: 'w-1.5 h-1.5' },
            ].map((b, i) => (
                <div
                    key={i}
                    className={`absolute ${b.size} rounded-full bg-emerald-400`}
                    style={{
                        top: b.top, left: b.left,
                        animation: `pulse 2s ease-in-out ${b.delay} infinite`,
                        boxShadow: '0 0 8px rgba(6,214,160,0.8)',
                    }}
                />
            ))}
            {/* Cross lines */}
            <div className="absolute w-full h-px bg-emerald-500/10" />
            <div className="absolute w-px h-full bg-emerald-500/10" />
        </div>
    );
}

// ── Stat counter card ──────────────────────────────────────────────
function StatBadge({ value, label, icon: Icon }: { value: string; label: string; icon: any }) {
    return (
        <div className="flex flex-col items-center gap-1 px-8 py-4 border-r border-white/20 last:border-r-0">
            <div className="flex items-center gap-1.5">
                <Icon className="w-4 h-4 text-emerald-400" strokeWidth={2} />
                <span className="text-3xl font-black text-white tracking-tight">{value}</span>
            </div>
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-[0.15em]">{label}</span>
        </div>
    );
}

// ── How-it-works step ──────────────────────────────────────────────
function Step({ num, title, desc, icon: Icon }: { num: string; title: string; desc: string; icon: any }) {
    return (
        <div className="flex gap-6 items-start group">
            <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <div className="pt-1">
                <div className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-1">Step {num}</div>
                <h3 className="text-lg font-black text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed text-sm">{desc}</p>
            </div>
        </div>
    );
}

export default function HomePage() {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language.startsWith('ar');

    const features = [
        { icon: Eye, title: t('home.feature_1_title'), desc: t('home.feature_1_desc'), color: 'bg-violet-500', shadow: 'shadow-violet-500/30' },
        { icon: Shield, title: t('home.feature_2_title'), desc: t('home.feature_2_desc'), color: 'bg-emerald-500', shadow: 'shadow-emerald-500/30' },
        { icon: Lock, title: t('home.feature_3_title'), desc: t('home.feature_3_desc'), color: 'bg-blue-500', shadow: 'shadow-blue-500/30' },
        { icon: Map, title: t('home.feature_4_title'), desc: t('home.feature_4_desc'), color: 'bg-amber-500', shadow: 'shadow-amber-500/30' },
        { icon: Bell, title: t('home.feature_5_title'), desc: t('home.feature_5_desc'), color: 'bg-rose-500', shadow: 'shadow-rose-500/30' },
        { icon: BarChart3, title: t('home.feature_6_title'), desc: t('home.feature_6_desc'), color: 'bg-cyan-500', shadow: 'shadow-cyan-500/30' },
    ];

    const capabilities = [
        { icon: Video, label: t('home.cap_live_video') },
        { icon: Cpu, label: t('home.cap_ai_engine') },
        { icon: Radar, label: t('home.cap_radar') },
        { icon: Target, label: t('home.cap_geofence') },
        { icon: Wifi, label: t('home.cap_realtime') },
        { icon: Database, label: t('home.cap_storage') },
        { icon: Globe, label: t('home.cap_global') },
        { icon: TrendingUp, label: t('home.cap_analytics') },
    ];

    const useCases = [
        { icon: Shield, title: t('home.usecase_1_title'), desc: t('home.usecase_1_desc'), tag: t('home.usecase_1_tag') },
        { icon: Users, title: t('home.usecase_2_title'), desc: t('home.usecase_2_desc'), tag: t('home.usecase_2_tag') },
        { icon: AlertTriangle, title: t('home.usecase_3_title'), desc: t('home.usecase_3_desc'), tag: t('home.usecase_3_tag') },
    ];

    return (
        <div className="min-h-screen overflow-x-hidden" style={{ background: 'linear-gradient(135deg, #FFF3F0 0%, #F5F0F6 40%, #E6E9FC 100%)' }}>

            {/* ── NAVBAR ───────────────────────────────────────────────────── */}
            <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-white/60 border-b border-white/60 shadow-sm">
                <div className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto">
                    <div className="flex items-center gap-2">
                        <img src="/assets/logo.png" alt="Logo" className="h-12 mix-blend-multiply" />
                    </div>
                    <div className="hidden md:flex items-center gap-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                        <a href="#features" className="hover:text-emerald-600 transition-colors">{t('home.nav_features')}</a>
                        <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">{t('home.nav_how')}</a>
                        <a href="#usecases" className="hover:text-emerald-600 transition-colors">{t('home.nav_usecases')}</a>
                        <button
                            onClick={() => i18n.changeLanguage(isRtl ? 'en' : 'ar')}
                            className="text-[10px] font-bold px-3 py-1.5 border border-slate-200 rounded-full text-slate-500 hover:text-slate-700 hover:bg-white/80 transition-all uppercase tracking-widest"
                        >
                            {t('topbar.language')}
                        </button>
                        <button onClick={() => navigate('/login')} className="btn btn-primary px-6 py-2.5 shadow-lg shadow-emerald-500/20 text-[11px]">
                            {t('home.nav_launch')} <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                    {/* Mobile */}
                    <button onClick={() => navigate('/login')} className="md:hidden btn btn-primary px-5 py-2 text-[11px]">
                        {t('home.nav_launch')}
                    </button>
                </div>
            </nav>

            {/* ── HERO ─────────────────────────────────────────────────────── */}
            <section className="relative pt-24 pb-20 px-6 overflow-hidden">
                {/* Background blobs */}
                <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-400/10 rounded-full blur-[140px] -z-10 pointer-events-none" />
                <div className="absolute top-20 right-1/4 w-[400px] h-[400px] bg-violet-400/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
                <div className="absolute bottom-0 left-1/2 w-[500px] h-[300px] bg-blue-400/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Text */}
                        <div className="animate-fade-in">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm">
                                <Zap className="w-3 h-3 fill-emerald-500" strokeWidth={0} />
                                {t('home.badge')}
                            </div>

                            <h1 className="text-5xl md:text-[64px] font-black text-slate-900 tracking-tight leading-[1.05] mb-7">
                                {t('home.hero_title_1')}<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500">
                                    {t('home.hero_title_2')}
                                </span>
                            </h1>

                            <p className="text-[17px] text-slate-500 font-medium mb-10 leading-relaxed max-w-lg">
                                {t('home.hero_desc')}
                            </p>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
                                <button
                                    onClick={() => navigate('/login')}
                                    className="btn btn-primary h-14 px-8 text-[13px] shadow-2xl shadow-emerald-500/40 group"
                                >
                                    {t('home.cta_start')}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="btn bg-white/80 border border-white/80 text-slate-700 h-14 px-8 text-[13px] hover:bg-white shadow-sm backdrop-blur-md">
                                    <Play className="w-4 h-4 fill-slate-600 text-slate-600" strokeWidth={0} />
                                    {t('home.cta_demo')}
                                </button>
                            </div>

                            {/* Trust row */}
                            <div className="flex items-center gap-6 flex-wrap">
                                {[t('home.hero_trust_1'), t('home.hero_trust_2'), t('home.hero_trust_3')].map((item) => (
                                    <div key={item} className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={2.5} />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Radar visual */}
                        <div className="relative lg:h-[480px] flex items-center justify-center animate-fade-in">
                            {/* Outer card */}
                            <div className="relative w-full max-w-[440px] aspect-square rounded-[40px] bg-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden">
                                {/* Grid lines */}
                                <div className="absolute inset-0 opacity-5"
                                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                                {/* Radar */}
                                <div className="absolute inset-0 p-8">
                                    <RadarVisual />
                                </div>

                                {/* HUD labels */}
                                <div className="absolute top-5 left-5 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">LIVE</span>
                                </div>
                                <div className="absolute top-5 right-5 text-[10px] font-mono text-slate-500">
                                    DG-AI v1.0
                                </div>

                                {/* Bottom status bar */}
                                <div className="absolute bottom-0 inset-x-0 bg-black/30 backdrop-blur-sm border-t border-white/5 px-5 py-3 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((b) => (
                                                <div key={b} className={`w-1 rounded-full ${b <= 4 ? 'bg-emerald-400' : 'bg-white/20'}`} style={{ height: `${8 + b * 3}px` }} />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400">SIGNAL 4/5</span>
                                    </div>
                                    <div className="text-[10px] font-mono text-slate-500">
                                        {new Date().toLocaleTimeString()}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                        <span className="text-[10px] font-bold text-emerald-400">3 ONLINE</span>
                                    </div>
                                </div>

                                {/* Floating alert card */}
                                <div className="absolute top-16 right-4 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                                        <span className="text-[9px] font-black text-red-400 uppercase tracking-wider">ALERT</span>
                                    </div>
                                    <p className="text-[10px] font-bold text-white">Unauthorized entry</p>
                                    <p className="text-[9px] text-slate-400 mt-0.5">Zone B • 2s ago</p>
                                </div>

                                {/* Floating drone status */}
                                <div className="absolute bottom-16 left-4 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Radar className="w-3 h-3 text-blue-400" strokeWidth={2} />
                                        <span className="text-[9px] font-black text-blue-400 uppercase tracking-wider">DRN-04</span>
                                    </div>
                                    <p className="text-[10px] font-bold text-white">Alt: 85m • 24 km/h</p>
                                    <div className="flex items-center gap-1 mt-1">
                                        <div className="h-1 rounded-full bg-emerald-400/30 flex-1 overflow-hidden">
                                            <div className="h-full w-3/4 bg-emerald-400 rounded-full" />
                                        </div>
                                        <span className="text-[9px] text-emerald-400 font-mono">74%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── STATS BAR ────────────────────────────────────────────────── */}
            <section className="py-2 px-6">
                <div className="max-w-5xl mx-auto bg-slate-900 rounded-[28px] overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/10">
                        <StatBadge value="99.8%" label={t('home.stat_accuracy')} icon={Star} />
                        <StatBadge value="<200ms" label={t('home.stat_latency')} icon={Clock} />
                        <StatBadge value="24/7" label={t('home.stat_uptime')} icon={Activity} />
                        <StatBadge value="50+" label={t('home.stat_drones')} icon={Radar} />
                    </div>
                </div>
            </section>

            {/* ── FEATURES ─────────────────────────────────────────────────── */}
            <section id="features" className="py-28 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                            <Zap className="w-3 h-3" strokeWidth={2} />
                            {t('home.features_badge')}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-5">
                            {t('home.features_title')}
                        </h2>
                        <p className="text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
                            {t('home.features_subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <div key={i}
                                className="group relative bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-7 hover:bg-white hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all duration-400 overflow-hidden">
                                {/* Background decoration */}
                                <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 transition-opacity ${f.color}`} />

                                <div className={`w-12 h-12 rounded-2xl ${f.color} text-white flex items-center justify-center mb-5 shadow-lg ${f.shadow}`}>
                                    <f.icon className="w-6 h-6" strokeWidth={2} />
                                </div>
                                <h3 className="text-[16px] font-black text-slate-900 mb-3">{f.title}</h3>
                                <p className="text-[13px] text-slate-500 font-medium leading-relaxed">{f.desc}</p>

                                <div className="mt-5 flex items-center gap-1.5 text-[11px] font-bold text-slate-400 group-hover:text-emerald-600 transition-colors">
                                    {t('home.learn_more')} <ArrowRight className="w-3 h-3" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
            <section id="how-it-works" className="py-24 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl border-y border-white/60" />
                <div className="relative max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Steps */}
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                <Target className="w-3 h-3" strokeWidth={2} />
                                {t('home.how_badge')}
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
                                {t('home.how_title')}
                            </h2>
                            <p className="text-slate-500 font-medium mb-12 leading-relaxed">
                                {t('home.how_subtitle')}
                            </p>

                            <div className="space-y-10">
                                <Step num="01" icon={Radar} title={t('home.how_step1_title')} desc={t('home.how_step1_desc')} />
                                <Step num="02" icon={Cpu} title={t('home.how_step2_title')} desc={t('home.how_step2_desc')} />
                                <Step num="03" icon={Bell} title={t('home.how_step3_title')} desc={t('home.how_step3_desc')} />
                            </div>
                        </div>

                        {/* Right: capabilities pills */}
                        <div className="relative">
                            <div className="bg-slate-900 rounded-[40px] p-8 relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
                                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px]" />

                                <div className="relative z-10">
                                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">
                                        {t('home.cap_title')}
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        {capabilities.map(({ icon: Icon, label }, i) => (
                                            <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 hover:bg-white/10 hover:border-emerald-500/30 transition-all group">
                                                <Icon className="w-3.5 h-3.5 text-emerald-400 group-hover:text-emerald-300" strokeWidth={2} />
                                                <span className="text-[12px] font-bold text-slate-300 group-hover:text-white transition-colors">{label}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px bg-white/5 my-8" />

                                    {/* Mini dashboard preview */}
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { label: t('home.mini_active'), val: '12', color: 'text-emerald-400' },
                                            { label: t('home.mini_alerts'), val: '3', color: 'text-rose-400' },
                                            { label: t('home.mini_coverage'), val: '98%', color: 'text-blue-400' },
                                        ].map((m) => (
                                            <div key={m.label} className="bg-white/5 border border-white/5 rounded-2xl p-3 text-center">
                                                <div className={`text-2xl font-black ${m.color}`}>{m.val}</div>
                                                <div className="text-[9px] text-slate-500 uppercase tracking-wider mt-1 font-bold">{m.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── USE CASES ────────────────────────────────────────────────── */}
            <section id="usecases" className="py-28 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                            <Globe className="w-3 h-3" strokeWidth={2} />
                            {t('home.usecases_badge')}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-5">
                            {t('home.usecases_title')}
                        </h2>
                        <p className="text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
                            {t('home.usecases_subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {useCases.map((u, i) => (
                            <div key={i} className="relative bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
                                {/* Tag */}
                                <div className="absolute top-6 right-6">
                                    <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                                        {u.tag}
                                    </span>
                                </div>
                                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-lg">
                                    <u.icon className="w-6 h-6 text-emerald-400" strokeWidth={2} />
                                </div>
                                <h3 className="text-[17px] font-black text-slate-900 mb-3">{u.title}</h3>
                                <p className="text-[13px] text-slate-500 font-medium leading-relaxed">{u.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TRUST / CTA ──────────────────────────────────────────────── */}
            <section className="py-10 px-6 pb-20">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-slate-900 rounded-[48px] p-12 md:p-20 relative overflow-hidden shadow-2xl">
                        {/* BG effects */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[120px]" />
                        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[100px]" />
                        <div className="absolute inset-0 opacity-[0.03]"
                            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

                        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                            {/* Left */}
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                    <Shield className="w-3 h-3" strokeWidth={2} />
                                    {t('home.cta_badge')}
                                </div>
                                <h2 className="text-3xl md:text-[44px] font-black text-white mb-6 leading-tight tracking-tight">
                                    {t('home.trust_title_1')} <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                                        {t('home.trust_title_2')}
                                    </span>
                                </h2>
                                <div className="space-y-4 mb-10">
                                    {[t('home.trust_item_1'), t('home.trust_item_2'), t('home.trust_item_3')].map((item) => (
                                        <div key={item} className="flex items-center gap-3 text-slate-300 font-bold text-[13px]">
                                            <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2.5} />
                                            </div>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button onClick={() => navigate('/login')} className="btn btn-primary h-14 px-10 text-[13px] shadow-2xl shadow-emerald-500/30 group">
                                        {t('home.trust_cta')}
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button className="btn bg-white/10 border border-white/10 text-white h-14 px-8 text-[13px] hover:bg-white/20 transition-all">
                                        {t('home.cta_contact')}
                                    </button>
                                </div>
                            </div>

                            {/* Right: mini stats */}
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: t('home.cta_stat_1_label'), value: t('home.cta_stat_1_val'), icon: Shield, color: 'emerald' },
                                    { label: t('home.cta_stat_2_label'), value: t('home.cta_stat_2_val'), icon: Activity, color: 'blue' },
                                    { label: t('home.cta_stat_3_label'), value: t('home.cta_stat_3_val'), icon: Globe, color: 'violet' },
                                    { label: t('home.cta_stat_4_label'), value: t('home.cta_stat_4_val'), icon: Clock, color: 'amber' },
                                ].map((s, i) => (
                                    <div key={i} className="bg-white/5 border border-white/10 rounded-[24px] p-6 text-center hover:bg-white/10 transition-colors group">
                                        <s.icon className="w-5 h-5 text-emerald-400 mx-auto mb-3 group-hover:scale-110 transition-transform" strokeWidth={2} />
                                        <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FOOTER ───────────────────────────────────────────────────── */}
            <footer className="border-t border-white/60 bg-white/30 backdrop-blur-xl py-8 px-6">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                            <Shield className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2} />
                        </div>
                        <span className="text-[12px] font-black text-slate-700 uppercase tracking-widest">DroneGuard AI</span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">
                        © {new Date().getFullYear()} DroneGuard AI — {t('footer.rights')}
                    </span>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{t('footer.secured')}</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
