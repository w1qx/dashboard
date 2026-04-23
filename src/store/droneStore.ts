import { create } from 'zustand';
import api from '@/services/api';
import type { Drone } from '@/types/api';

interface DroneState {
    drones: Drone[];
    selected: Drone | null;
    isLoading: boolean;
    fetchDrones: () => Promise<void>;
    selectDrone: (id: string) => void;
    fetchDrone: (id: string) => Promise<Drone>;
}

export const useDroneStore = create<DroneState>((set, get) => ({
    drones: [],
    selected: null,
    isLoading: false,

    fetchDrones: async () => {
        set({ isLoading: true });
        try {
            // Backend wraps the list in `{ items, total }`; preserve support for
            // a bare array in case a future endpoint returns one.
            const { data } = await api.get<{ items: Drone[] } | Drone[]>('/drones');
            const drones = Array.isArray(data) ? data : (data.items ?? []);
            set({ drones, isLoading: false });
        } catch { set({ isLoading: false }); }
    },

    selectDrone: (id) => {
        const drone = get().drones.find((d) => d.id === id) || null;
        set({ selected: drone });
    },

    fetchDrone: async (id) => {
        const { data } = await api.get<Drone>(`/drones/${id}`);
        set((s) => ({
            selected: data,
            drones: s.drones.map((d) => (d.id === id ? data : d)),
        }));
        return data;
    },
}));
