/* ── TypeScript interfaces for the Uqab Node backend ── */

// Auth — better-auth Email OTP. The full `User` shape is synthesised from
// better-auth's native fields in authStore; kept here so existing UI code
// that reads e.g. `user.role` keeps compiling unchanged.
export interface User { id: string; username: string; email: string; role: 'admin' | 'operator'; is_active: boolean; created_at: string; }

// Drones
export interface Drone {
    id: string; name: string; serial_number: string;
    facility_id?: string; region?: string; status: 'active' | 'inactive' | 'maintenance';
    model?: string; created_at: string;
}

// Telemetry
export interface GPS { lat: number; lon: number; alt: number; hdop?: number; }
export interface DetectionBbox { x: number; y: number; w: number; h: number; }
export interface TelemetryDetection { type: string; confidence: number; bbox?: DetectionBbox; }
export interface TelemetryPayload {
    drone_id: string; timestamp: string; gps: GPS;
    battery_level: number; velocity?: number; heading?: number;
    detections: TelemetryDetection[];
}

// Alerts
export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'OPERATIONAL';
export interface Alert {
    id: string; drone_id: string; mission_id?: string;
    severity: Severity; rule_type: string; title: string;
    description?: string; evidence?: Record<string, unknown>;
    acknowledged: boolean; acknowledged_by?: string; acknowledged_at?: string;
    created_at: string;
}
export interface AlertWSPayload {
    alert_id: string; severity: Severity; rule_type: string;
    title: string; drone_id: string; timestamp: string;
    report_url?: string; image_url?: string;
}

// Missions
export interface Mission {
    id: string; drone_id: string; operator_id: string;
    status: 'pending' | 'active' | 'completed' | 'aborted';
    name?: string;
    scheduled_start_time?: string | null;
    started_at?: string | null; ended_at?: string | null;
    end_condition?: string | null;
    area_geojson?: string | null; notes?: string | null;
    created_at: string;
}
export interface MissionReport {
    mission_id: string; drone_id: string; operator_id: string;
    status: string;
    started_at?: string | null; ended_at?: string | null;
    scheduled_start_time?: string | null; end_condition?: string | null;
    duration_seconds?: number | null; area_geojson?: unknown;
    total_detections: number; events_by_severity: Record<string, number>;
    battery_start?: number | null; battery_end?: number | null; battery_usage?: number | null;
    telemetry_count: number;
    key_frames?: string[];
}

// Stats
export interface StatsResponse {
    period: string; total_telemetry: number; total_alerts: number;
    alerts_by_severity: Record<string, number>; alerts_by_rule: Record<string, number>;
    active_drones: number; active_missions: number;
    avg_battery?: number; top_detection_types: { type: string; count: number }[];
}

// Paginated
export interface Paginated<T> {
    items: T[]; total: number; page: number; page_size: number; pages: number;
}
