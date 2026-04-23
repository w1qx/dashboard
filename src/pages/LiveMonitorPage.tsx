import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { alertWS } from '@/services/websocket';
import { useAlertStore } from '@/store/alertStore';
import api from '@/services/api';
import { severityColor, timeAgo } from '@/utils/format';
import { Battery, Gauge, Compass, Mountain, MapPin, Radio, Wifi, WifiOff, Video } from 'lucide-react';

const droneIcon = L.divIcon({
    html: `<div style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;">
        <div style="width:12px;height:12px;background:#06D6A0;border-radius:50%;box-shadow:0 0 12px 4px rgba(6,214,160,.4);"></div>
    </div>`,
    iconSize: [32, 32], iconAnchor: [16, 16], className: '',
});

function Widget({ label, value, icon: Icon, accent }: { label: string; value: string; icon: any; accent?: string }) {
    return (
        <div className="card p-3.5 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-white/60 border border-white/80 shadow-sm`}>
                <Icon className={`w-4 h-4 ${accent || 'text-slate-400'}`} strokeWidth={1.5} />
            </div>
            <div>
                <div className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">{label}</div>
                <div className="text-[13px] font-bold text-slate-700 font-mono tracking-tight">{value}</div>
            </div>
        </div>
    );
}

function MapFollower({ position }: { position: [number, number] }) {
    const map = useMap();
    useEffect(() => { map.setView(position, map.getZoom()); }, [position]);
    return null;
}

export default function LiveMonitorPage() {
    const { t } = useTranslation();
    const liveAlerts = useAlertStore((s) => s.liveAlerts);
    const [wsStatus, setWsStatus] = useState(alertWS.status);
    const [telemetry, setTelemetry] = useState({
        lat: 25.276987, lon: 55.296249, alt: 120, battery: 85, speed: 12.5, heading: 45,
    });
    const [drones, setDrones] = useState<{ id: string; name: string }[]>([]);
    const [selectedDrone, setSelectedDrone] = useState<string>('');
    const [videoFrame, setVideoFrame] = useState<string | null>(null);

    useEffect(() => {
        api.get<{ items: { id: string; name: string }[] } | { id: string; name: string }[]>('/drones').then(res => {
            const list = Array.isArray(res.data) ? res.data : (res.data.items ?? []);
            setDrones(list);
            if (list.length > 0) setSelectedDrone(list[0].id);
        }).catch(() => { });
    }, []);

    // Video WebSocket — routed through the same origin as the app so the
    // better-auth session cookie is attached on upgrade. No token query
    // param: auth is cookie-only for viewer role.
    useEffect(() => {
        if (!selectedDrone) return;
        setVideoFrame(null);
        const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${proto}//${location.host}/ws/video?role=viewer&drone_id=${selectedDrone}`;
        const ws = new WebSocket(wsUrl);
        ws.onmessage = (e) => {
            // The server sends a `{ type: 'hello' }` JSON on connect — ignore.
            if (e.data === 'pong') return;
            if (typeof e.data === 'string' && e.data.startsWith('{')) return;
            setVideoFrame(e.data);
        };
        const ping = setInterval(() => { if (ws.readyState === WebSocket.OPEN) ws.send('ping'); }, 10000);
        return () => { clearInterval(ping); ws.close(); };
    }, [selectedDrone]);

    useEffect(() => {
        alertWS.onStatusChange = setWsStatus;
        alertWS.connect();
        const timer = setInterval(() => {
            setTelemetry((prev) => ({
                ...prev,
                lat: prev.lat + (Math.random() - 0.5) * 0.0005,
                lon: prev.lon + (Math.random() - 0.5) * 0.0005,
                alt: Math.max(50, prev.alt + (Math.random() - 0.5) * 5),
                battery: Math.max(0, prev.battery - 0.02),
                speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 2),
                heading: (prev.heading + (Math.random() - 0.5) * 10 + 360) % 360,
            }));
        }, 2000);
        return () => { clearInterval(timer); alertWS.disconnect(); };
    }, []);

    const position: [number, number] = [telemetry.lat, telemetry.lon];
    const WsIcon = wsStatus === 'connected' ? Wifi : WifiOff;

    const wsStatusLabel =
        wsStatus === 'connected' ? t('monitor.status_connected') :
            wsStatus === 'connecting' ? t('monitor.status_connecting') :
                t('monitor.status_disconnected');

    const wsColor =
        wsStatus === 'connected' ? 'bg-emerald-400' :
            wsStatus === 'connecting' ? 'bg-amber-400' :
                'bg-red-400';

    return (
        <div className="space-y-4 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 className="text-[18px] font-semibold text-slate-800 tracking-tight">{t('monitor.title')}</h1>
                        <select value={selectedDrone} onChange={(e) => setSelectedDrone(e.target.value)}
                            className="bg-white/60 border border-white/80 shadow-sm backdrop-blur-md text-[11px] font-semibold text-slate-700 rounded-xl px-3 py-1.5 outline-none cursor-pointer hover:bg-white/80 transition-colors">
                            <option value="">{t('monitor.select_drone')}</option>
                            {drones.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                        </select>
                    </div>
                    <p className="text-[12px] text-slate-500 mt-0.5">{t('monitor.subtitle')}</p>
                </div>
                <div className="flex items-center gap-2 bg-white/60 border border-white/80 rounded-xl px-3 py-1.5 shadow-sm">
                    <div className={`w-1.5 h-1.5 rounded-full ${wsColor} ${wsStatus === 'connecting' ? 'animate-pulse' : ''}`} />
                    <WsIcon className="w-3.5 h-3.5 text-slate-500" strokeWidth={1.5} />
                    <span className="text-[11px] text-slate-600 font-medium capitalize">{wsStatusLabel}</span>
                </div>
            </div>

            {/* Split view */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ height: 'calc(100vh - 260px)', minHeight: 360 }}>
                {/* Video panel */}
                <div className="lg:col-span-1 card p-0 flex flex-col overflow-hidden">
                    <div className="px-4 py-3 border-b border-black/5 flex items-center gap-2">
                        <Video className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{t('monitor.video_feed')}</span>
                    </div>
                    <div className="flex-1 bg-slate-50 flex items-center justify-center relative overflow-hidden">
                        {videoFrame ? (
                            <img src={videoFrame} alt="Live feed" className="absolute inset-0 w-full h-full object-contain" />
                        ) : (
                            <div className="text-center p-6">
                                <div className="w-12 h-12 rounded-2xl bg-white/80 border border-white shadow-sm flex items-center justify-center mx-auto mb-3">
                                    <Radio className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                                </div>
                                <p className="text-[12px] text-slate-500 font-semibold">{t('monitor.waiting_stream')}</p>
                                <p className="text-[10px] text-slate-400 mt-1">{t('monitor.select_connect')}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Map panel */}
                <div className="lg:col-span-2 card p-0 flex flex-col overflow-hidden">
                    <div className="px-4 py-3 border-b border-black/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{t('monitor.location')}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{telemetry.lat.toFixed(6)}, {telemetry.lon.toFixed(6)}</span>
                    </div>
                    <div className="flex-1 relative" style={{ minHeight: 300 }}>
                        <MapContainer center={position} zoom={16} className="w-full h-full z-0" zoomControl={false}>
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            <Marker position={position} icon={droneIcon}>
                                <Popup>
                                    <div className="text-[11px] font-semibold">
                                        {t('monitor.active_drone')}<br />
                                        {t('monitor.altitude')}: {telemetry.alt.toFixed(0)}m
                                    </div>
                                </Popup>
                            </Marker>
                            <MapFollower position={position} />
                        </MapContainer>
                    </div>
                </div>
            </div>

            {/* Telemetry widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <Widget icon={Battery} label={t('monitor.battery')} value={`${telemetry.battery.toFixed(0)}%`} accent={telemetry.battery < 25 ? 'text-red-500' : 'text-emerald-500'} />
                <Widget icon={Mountain} label={t('monitor.altitude')} value={`${telemetry.alt.toFixed(0)} m`} accent="text-blue-500" />
                <Widget icon={Gauge} label={t('monitor.speed')} value={`${telemetry.speed.toFixed(1)} m/s`} accent="text-cyan-500" />
                <Widget icon={Compass} label={t('monitor.heading')} value={`${telemetry.heading.toFixed(0)}°`} accent="text-purple-500" />
                <Widget icon={MapPin} label={t('monitor.latitude')} value={telemetry.lat.toFixed(5)} accent="text-slate-500" />
                <Widget icon={MapPin} label={t('monitor.longitude')} value={telemetry.lon.toFixed(5)} accent="text-slate-500" />
            </div>

            {/* Live alert feed */}
            {liveAlerts.length > 0 && (
                <div className="card-glass">
                    <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">{t('monitor.live_feed')}</h3>
                    <div className="space-y-2 max-h-36 overflow-y-auto">
                        {liveAlerts.slice(0, 10).map((a) => (
                            <div key={a.alert_id} className="flex items-center gap-3 text-[12px] animate-fade-in">
                                <span className={severityColor(a.severity)}>{a.severity}</span>
                                <span className="text-slate-600 flex-1 truncate font-medium">{a.title}</span>
                                <span className="text-[10px] text-slate-400 font-mono">{timeAgo(a.timestamp)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
