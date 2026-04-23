import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useTranslation } from 'react-i18next';
import { Shield, ArrowLeft, ArrowRight, Loader2, CheckCircle2, Mail, KeyRound } from 'lucide-react';

type Step = 'email' | 'otp';

export default function LoginPage() {
    const { t, i18n } = useTranslation();
    const { sendOtp, verifyOtp, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const [step, setStep] = useState<Step>('email');
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [localError, setLocalError] = useState<string | null>(null);

    const isRtl = i18n.language.startsWith('ar');
    const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLocalError(null);
        try {
            await sendOtp(email);
            setStep('otp');
        } catch { /* error surfaced via store */ }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLocalError(null);
        try {
            await verifyOtp(email, otp);
            navigate('/dashboard');
        } catch { /* error surfaced via store */ }
    };

    const handleResend = async () => {
        setLocalError(null);
        setOtp('');
        try { await sendOtp(email); } catch { /* noop */ }
    };

    const displayError = localError || error;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-[440px] relative z-10 animate-slide-up">
                <div className="text-center mb-8">
                    <img src="/assets/logo.png" alt="DroneGuard Logo" className="h-28 mx-auto -mb-2" />
                </div>

                <div className="card-glass space-y-6">
                    {step === 'email' ? (
                        <form onSubmit={handleSendOtp} className="space-y-5 animate-fade-in">
                            <div className="text-center pb-1">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                                    <Shield className="w-7 h-7 text-emerald-500" />
                                </div>
                                <h2 className="text-[15px] font-bold text-slate-800 tracking-tight">
                                    {t('login.sign_in')}
                                </h2>
                                <p className="text-[12px] text-slate-500 font-medium mt-2 leading-relaxed">
                                    {t('login.email_intro', 'Enter your email and we will send a one-time code.')}
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                    {t('login.register_email')}
                                </label>
                                <div className="relative">
                                    <Mail className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                    <input
                                        type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                        className="input ps-11" placeholder={t('login.register_email_placeholder')}
                                        autoFocus required
                                    />
                                </div>
                            </div>

                            {displayError && (
                                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm font-semibold text-red-600 text-center shadow-sm">
                                    {displayError}
                                </div>
                            )}

                            <button type="submit" disabled={isLoading || !email}
                                className="btn btn-primary w-full h-14 text-sm shadow-xl hover:shadow-emerald-500/40">
                                {isLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>{t('login.send_code', 'Send code')} <ArrowIcon className="w-3.5 h-3.5" /></>
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-5 animate-fade-in">
                            <div className="text-center pb-1">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                                    <KeyRound className="w-7 h-7 text-emerald-500" />
                                </div>
                                <h2 className="text-[15px] font-bold text-slate-800 tracking-tight">
                                    {t('login.enter_code', 'Enter your code')}
                                </h2>
                                <p className="text-[12px] text-slate-500 font-medium mt-2 leading-relaxed">
                                    {t('login.code_sent_to', 'We sent a 6-digit code to')}{' '}
                                    <span className="font-bold text-slate-700">{email}</span>
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ms-1">
                                    {t('login.one_time_code', 'One-time code')}
                                </label>
                                <input
                                    type="text" inputMode="numeric" pattern="[0-9]*" maxLength={6}
                                    value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                    className="input text-center tracking-[0.35em] font-mono text-lg"
                                    placeholder="••••••"
                                    autoFocus required
                                />
                            </div>

                            {displayError && (
                                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm font-semibold text-red-600 text-center shadow-sm">
                                    {displayError}
                                </div>
                            )}

                            <button type="submit" disabled={isLoading || otp.length < 4}
                                className="btn btn-primary w-full h-14 text-sm shadow-xl hover:shadow-emerald-500/40">
                                {isLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <><CheckCircle2 className="w-4 h-4" /> {t('login.verify', 'Verify & sign in')}</>
                                )}
                            </button>

                            <div className="flex items-center justify-between text-[11px] font-semibold">
                                <button type="button" onClick={() => { setStep('email'); setOtp(''); }}
                                    className="text-slate-500 hover:text-slate-700 transition-colors inline-flex items-center gap-1">
                                    <ArrowLeft className="w-3 h-3" /> {t('login.change_email', 'Change email')}
                                </button>
                                <button type="button" onClick={handleResend} disabled={isLoading}
                                    className="text-emerald-600 hover:text-emerald-700 transition-colors disabled:opacity-50">
                                    {t('login.resend', 'Resend code')}
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                <p className="text-center text-xs font-semibold text-slate-400 mt-8">
                    {t('login.secured')}
                </p>
            </div>
        </div>
    );
}
