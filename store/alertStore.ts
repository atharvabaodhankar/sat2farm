import { create } from 'zustand';

export interface AppAlert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  farmId?: string;
  createdAt: number;
}

interface AlertState {
  alerts: AppAlert[];
  addAlert: (alert: Omit<AppAlert, 'id' | 'createdAt'>) => void;
  removeAlert: (id: string) => void;
  clearAlerts: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [],
  
  addAlert: (alert) => {
    const newAlert: AppAlert = {
      ...alert,
      id: Math.random().toString(36).substring(7),
      createdAt: Date.now(),
    };
    set((state) => ({ alerts: [newAlert, ...state.alerts] }));
  },
  
  removeAlert: (id) => 
    set((state) => ({ alerts: state.alerts.filter((a) => a.id !== id) })),
    
  clearAlerts: () => set({ alerts: [] }),
}));
