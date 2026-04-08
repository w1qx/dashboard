import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDroneStore } from '@/store/droneStore';
import { useTranslation } from 'react-i18next';
import { statusColor, timeAgo } from '@/utils/format';
import { Radar, ChevronLeft, ChevronRight, MapPin, Cpu, Clock } from 'lucide-react';

export default function DronesPage() {
    const { t, i18n } = useTranslation();
    const { drones, isLoading, fetchDrones } = useDroneStore();
    const navigate = useNavigate();

    const isRtl = i18n.language.startsWith('ar');
    const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

    useEffect(() => { fetchDrones(); }, []);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight uppercase">{t('drones.title')}</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium">{t('drones.registered_drones', { count: drones.length })}</p>
                </div>
                <div className="flex items-center gap-2 bg-white/40 border border-white/60 rounded-full px-4 py-2 shadow-sm text-[11px] font-bold text-slate-500 w-fit">
                    <Radar className="w-3.5 h-3.5 text-blue-500" strokeWidth={2} />
                    {drones.length} {t('drones.title')}
                </div>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {drones.map((d) => (
                        <div key={d.id}
                            className="card group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                            onClick={() => navigate(`/drones/${d.id}`)}>
                            {/* Card header */}
                            <div className="flex items-start justify-between mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                        <Radar className="w-5 h-5 text-blue-500" strokeWidth={2} />
                                    </div>
                                    <div>
                                        <h3 className="text-[14px] font-bold text-slate-800 tracking-tight">{d.name}</h3>
                                        <p className="text-[10px] text-slate-400 font-mono tracking-wide mt-0.5">{d.serial_number}</p>
                                    </div>
                                </div>
                                <span className={statusColor(d.status)}>{d.status}</span>
                            </div>

                            {/* Meta info */}
                            <div className="space-y-2.5 text-[12px]">
                                {d.facility_id && (
                                    <div className="flex items-center gap-2.5 text-slate-500">
                                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} />
                                        <span className="truncate">{d.facility_id}</span>
                                    </div>
                                )}
                                {d.model && (
                                    <div className="flex items-center gap-2.5 text-slate-500">
                                        <Cpu className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} />
                                        <span className="truncate">{d.model}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-2.5 text-slate-400">
                                    <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                                    <span>{timeAgo(d.created_at)}</span>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="mt-5 pt-4 border-t border-black/[0.05] flex justify-between items-center">
                                <span className="text-[11px] font-bold text-blue-500 group-hover:text-blue-600 transition-colors uppercase tracking-wide">
                                    {t('drones.view_details')}
                                </span>
                                <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                                    <ChevronIcon className="w-3 h-3 text-blue-400 group-hover:text-white transition-colors" strokeWidth={2.5} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
