import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useTranslation } from 'react-i18next';
import { Shield, Eye, EyeOff, ArrowLeft, ArrowRight, Loader2, CheckCircle2, Mail } from 'lucide-react';

type Tab = 'login' | 'register' | 'forgot';

export default function LoginPage() {
    const [tab, setTab] = useState<Tab>('login');

    // Login state
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);

    // Register state
    const [regUsername, setRegUsername] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');
    const [regConfirm, setRegConfirm] = useState('');
    const [showRegPw, setShowRegPw] = useState(false);
    const [regLoading, setRegLoading] = useState(false);
    const [regError, setRegError] = useState<string | null>(null);
    const [regSuccess, setRegSuccess] = useState(false);

    // Forgot password state
    const [forgotEmail, setForgotEmail] = useState('');
    const [forgotLoading, setForgotLoading] = useState(false);
    const [forgotSuccess, setForgotSuccess] = useState(false);

    const { t, i18n } = useTranslation();
    const { login, register, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const isRtl = i18n.language.startsWith('ar');
    const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try { await login(username, password); navigate('/dashboard'); } catch { }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setRegError(null);
        if (regPassword !== regConfirm) {
            setRegError(t('login.passwords_mismatch'));
            return;
        }
        setRegLoading(true);
        try {
            await register({ username: regUsername, email: regEmail, password: regPassword, role: 'operator' });
            setRegSuccess(true);
        } catch (err: any) {
            setRegError(err.response?.data?.detail || 'Registration failed');
        } finally {
            setRegLoading(false);
        }
    };

    const handleForgot = async (e: React.FormEvent) => {
        e.preventDefault();
        setForgotLoading(true);
        try {
            await fetch('http://localhost:9000/api/v1/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail }),
            });
        } catch { /* show success regardless */ }
        setForgotLoading(false);
        setForgotSuccess(true);
    };

    const switchTab = (next: Tab) => {
        setTab(next);
        setRegError(null);
        setRegSuccess(false);
        setForgotSuccess(false);
    };

    const tabs: { key: Tab; label: string }[] = [
        { key: 'login', label: t('login.tab_login') },
        { key: 'register', label: t('login.tab_register') },
        { key: 'forgot', label: t('login.tab_forgot') },
    ];

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background orbs */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-[440px] relative z-10 animate-slide-up">
                {/* Logo */}
                <div className="text-center mb-8">
                    <img src="/assets/logo.png" alt="DroneGuard Logo" className="h-28 mx-auto -mb-2" />
                </div>

                <div className="card-glass space-y-6">
                    {/* Tab switcher */}
                    <div className="flex gap-1 bg-black/[0.04] rounded-2xl p-1">
                        {tabs.map(({ key, label }) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => switchTab(key)}
                                className={`flex-1 py-2 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${tab === key
                                        ? 'bg-white shadow-sm text-slate-800'
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* ── Login Tab ── */}
                    {tab === 'login' && (
                        <form onSubmit={handleLogin} className="space-y-5 animate-fade-in">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                    {t('login.username')}
                                </label>
                                <input
                                    type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                                    className="input" placeholder={t('login.username_placeholder')} autoFocus required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                    {t('login.password')}
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                                        className="input pe-12" placeholder={t('login.password_placeholder')} required
                                    />
                                    <button type="button" onClick={() => setShowPw(!showPw)}
                                        className="absolute end-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                                        {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-end -mt-2">
                                <button type="button" onClick={() => switchTab('forgot')}
                                    className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                                    {t('login.tab_forgot')}?
                                </button>
                            </div>

                            {error && (
                                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm font-semibold text-red-600 text-center shadow-sm">
                                    {error}
                                </div>
                            )}

                            <button type="submit" disabled={isLoading || !username || !password}
                                className="btn btn-primary w-full h-14 text-sm shadow-xl hover:shadow-emerald-500/40">
                                {isLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>{t('login.sign_in')} <ArrowIcon className="w-3.5 h-3.5" /></>
                                )}
                            </button>
                        </form>
                    )}

                    {/* ── Register Tab ── */}
                    {tab === 'register' && (
                        <div className="animate-fade-in">
                            {regSuccess ? (
                                <div className="flex flex-col items-center gap-4 py-6 text-center">
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                                    </div>
                                    <p className="text-sm font-semibold text-slate-700">{t('login.register_success')}</p>
                                    <button type="button" onClick={() => switchTab('login')}
                                        className="btn btn-primary h-12 px-8">
                                        {t('login.tab_login')} <ArrowIcon className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleRegister} className="space-y-5">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                            {t('login.username')}
                                        </label>
                                        <input
                                            type="text" value={regUsername} onChange={(e) => setRegUsername(e.target.value)}
                                            className="input" placeholder={t('login.username_placeholder')} autoFocus required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                            {t('login.register_email')}
                                        </label>
                                        <input
                                            type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)}
                                            className="input" placeholder={t('login.register_email_placeholder')} required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                            {t('login.password')}
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showRegPw ? 'text' : 'password'} value={regPassword} onChange={(e) => setRegPassword(e.target.value)}
                                                className="input pe-12" placeholder={t('login.password_placeholder')} required
                                            />
                                            <button type="button" onClick={() => setShowRegPw(!showRegPw)}
                                                className="absolute end-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                                                {showRegPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                            {t('login.register_confirm')}
                                        </label>
                                        <input
                                            type="password" value={regConfirm} onChange={(e) => setRegConfirm(e.target.value)}
                                            className="input" placeholder={t('login.register_confirm_placeholder')} required
                                        />
                                    </div>

                                    {regError && (
                                        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm font-semibold text-red-600 text-center shadow-sm">
                                            {regError}
                                        </div>
                                    )}

                                    <button type="submit" disabled={regLoading || !regUsername || !regEmail || !regPassword || !regConfirm}
                                        className="btn btn-primary w-full h-14 text-sm shadow-xl hover:shadow-emerald-500/40">
                                        {regLoading ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <>{t('login.register_btn')} <ArrowIcon className="w-3.5 h-3.5" /></>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    )}

                    {/* ── Forgot Password Tab ── */}
                    {tab === 'forgot' && (
                        <div className="animate-fade-in">
                            {forgotSuccess ? (
                                <div className="flex flex-col items-center gap-4 py-6 text-center">
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                        <Mail className="w-8 h-8 text-emerald-500" />
                                    </div>
                                    <p className="text-sm font-semibold text-slate-700">{t('login.forgot_success')}</p>
                                    <button type="button" onClick={() => switchTab('login')}
                                        className="btn btn-ghost text-emerald-600 hover:text-emerald-700">
                                        <ArrowLeft className="w-3.5 h-3.5" /> {t('login.back_to_login')}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleForgot} className="space-y-5">
                                    <div className="text-center pb-1">
                                        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                                            <Shield className="w-7 h-7 text-emerald-500" />
                                        </div>
                                        <p className="text-[12px] text-slate-500 font-medium leading-relaxed">
                                            {t('login.forgot_desc')}
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                            {t('login.forgot_email')}
                                        </label>
                                        <input
                                            type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)}
                                            className="input" placeholder={t('login.forgot_email_placeholder')} autoFocus required
                                        />
                                    </div>

                                    <button type="submit" disabled={forgotLoading || !forgotEmail}
                                        className="btn btn-primary w-full h-14 text-sm shadow-xl hover:shadow-emerald-500/40">
                                        {forgotLoading ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <>{t('login.forgot_btn')} <ArrowIcon className="w-3.5 h-3.5" /></>
                                        )}
                                    </button>

                                    <button type="button" onClick={() => switchTab('login')}
                                        className="btn btn-ghost w-full text-slate-400 hover:text-slate-600">
                                        <ArrowLeft className="w-3.5 h-3.5" /> {t('login.back_to_login')}
                                    </button>
                                </form>
                            )}
                        </div>
                    )}
                </div>

                <p className="text-center text-xs font-semibold text-slate-400 mt-8">
                    {t('login.secured')}
                </p>
            </div>
        </div>
    );
}
