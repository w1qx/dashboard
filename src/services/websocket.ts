// WebSocket client for `/ws/alerts`.
//
// Auth piggybacks on the better-auth session cookie — the browser sends
// it automatically on the upgrade request (same origin via Vite/nginx
// proxy), so no `?token=` query param is needed.

import { useAlertStore } from '@/store/alertStore';
import type { AlertWSPayload } from '@/types/api';

type WSStatus = 'connecting' | 'connected' | 'disconnected';

class AlertWebSocket {
    private ws: WebSocket | null = null;
    private url = '';
    private retries = 0;
    private maxRetries = 10;
    private timer: ReturnType<typeof setTimeout> | null = null;
    status: WSStatus = 'disconnected';
    onStatusChange?: (s: WSStatus) => void;

    connect(droneId?: string) {
        const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
        const params = new URLSearchParams();
        if (droneId) params.set('drone_id', droneId);
        const qs = params.toString();
        this.url = `${proto}//${location.host}/ws/alerts${qs ? `?${qs}` : ''}`;

        this.setStatus('connecting');
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => { this.retries = 0; this.setStatus('connected'); this.startPing(); };

        this.ws.onmessage = (e) => {
            if (e.data === 'pong') return;
            try {
                const parsed = JSON.parse(e.data);
                // Backend first emits `{ type: 'hello', drone_id }` on upgrade.
                if (parsed?.type === 'hello') return;
                useAlertStore.getState().addLiveAlert(parsed as AlertWSPayload);
            } catch { /* ignore non-JSON */ }
        };

        this.ws.onclose = () => { this.setStatus('disconnected'); this.scheduleReconnect(droneId); };
        this.ws.onerror = () => { this.ws?.close(); };
    }

    disconnect() {
        if (this.timer) clearTimeout(this.timer);
        this.ws?.close();
        this.ws = null;
        this.setStatus('disconnected');
    }

    private setStatus(s: WSStatus) { this.status = s; this.onStatusChange?.(s); }

    private startPing() {
        const ping = () => {
            if (this.ws?.readyState === WebSocket.OPEN) {
                this.ws.send('ping');
                this.timer = setTimeout(ping, 25000);
            }
        };
        this.timer = setTimeout(ping, 25000);
    }

    private scheduleReconnect(droneId?: string) {
        if (this.retries >= this.maxRetries) return;
        const delay = Math.min(1000 * 2 ** this.retries, 30000);
        this.retries++;
        this.timer = setTimeout(() => this.connect(droneId), delay);
    }
}

export const alertWS = new AlertWebSocket();
