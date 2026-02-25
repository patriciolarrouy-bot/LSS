export type Phase = 'Definir' | 'Medir' | 'Analizar' | 'Mejorar' | 'Controlar';

export interface Project {
  id: string;
  name: string;
  description: string;
  phase: Phase;
  progress: number;
  health: number;
  lastUpdate: string;
}

export interface SIPOCItem {
  id: string;
  content: string;
  type: 'supplier' | 'input' | 'process' | 'output' | 'customer';
  stepNumber?: number;
  subtext?: string;
}

export interface AMFERow {
  id: string;
  step: string;
  failureMode: string;
  effect: string;
  severity: number;
  occurrence: number;
  detection: number;
  npr: number;
}

export interface KaizenTask {
  id: string;
  title: string;
  category: string;
  status: 'todo' | 'in-progress' | 'verifying' | 'done';
  assignee?: string;
  progress?: number;
  hasAttachment?: boolean;
}
