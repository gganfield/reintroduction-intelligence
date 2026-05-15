export type TabId =
  | "home"
  | "roadmap"
  | "protocol"
  | "log"
  | "history"
  | "insights"
  | "export";

export interface Entry {
  id: number;
  date: string;
  phase1Day: string;
  foods: string;
  category: string;
  prepMethod: string;
  timeEaten: string;
  fat: string;
  sleep: string;
  stress: string;
  hrv: string;
  pending: boolean;
  timeToResponse: string;
  giResponse: string;
  urgency: number;
  stool: string;
  energy: string;
  clarity: string;
  bloating: string;
  otherSymptoms: string;
  verdict: string;
  notes: string;
}

export interface PhaseSection {
  title: string;
  body?: string;
  items?: string[];
}

export interface ProgramPhase {
  id: string;
  title: string;
  days: string;
  color: string;
  body: string;
  sections: PhaseSection[];
}

export interface ProtocolDay {
  id: string;
  label: string;
  food: string;
  note: string;
  defaultDone?: boolean;
  current?: boolean;
}

export interface ProtocolWeek {
  id: string;
  title: string;
  range: string;
  defaultOpen?: boolean;
  days: ProtocolDay[];
}

export interface PatternCard {
  text: string;
  meta: string;
}
