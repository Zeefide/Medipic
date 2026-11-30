export type WorkspaceSection = 'scanner' | 'timers' | 'library';

export type PreviewMode = 'original' | 'enhanced';

export type StepState = 'pending' | 'active' | 'done' | 'warn';

export interface MedicineDbItem {
  id: string;
  generic: string;
  brands: string;
  category: string;
  strength: string;
  defaultIntervalHours: number;
  defaultTablets: string;
  defaultNote: string;
  description: string;
  howItWorks: string;
  examples: string;
}

export interface ScannedMedication {
  id: string;
  name: string;
  tablets: string;
  note: string;
  description: string;
  intervalHours: number;
}

export interface ActiveMedTimer {
  id: string;
  name: string;
  tablets: string;
  note: string;
  description: string;
  intervalHours: number;
  alarmEnabled: boolean;
  status: 'waiting_to_drink' | 'alarm_ringing' | 'counting_down';
  alarmTriggeredAt: number | null;
  lastTakenAt: number | null;
  nextDueAt: number | null;
}

export interface IntakeLogEntry {
  id: string;
  medId: string;
  medName: string;
  takenAt: number;
  nextDueAt: number;
}

export interface ToastState {
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}
