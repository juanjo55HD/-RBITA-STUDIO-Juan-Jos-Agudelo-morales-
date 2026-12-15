export type DisciplineId = 'fotografia' | 'video' | 'diseno-grafico' | 'marketing';

export type ReferenceMode = 'fotografia' | 'diseno-grafico' | 'idea';

export type CompositionLayout = 'editorial' | 'split' | 'poster' | 'minimal' | 'campaign';

export interface DisciplineInfo {
  id: DisciplineId;
  number: string;
  name: string;
  shortTagline: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  proofMetric: string;
  proofContext: string;
  image: string;
  imageAlt: string;
}

export interface DesignIdea {
  id: string;
  discipline: DisciplineId;
  index: string;
  title: string;
  format: string;
  summary: string;
  layout: CompositionLayout;
  defaultHeadline: string;
  defaultSubline: string;
  image: string;
}

export interface BackgroundOption {
  id: string;
  label: string;
  bgHex: string;
  surfaceHex: string;
  textHex: string;
  mutedHex: string;
  borderHex: string;
  isDark: boolean;
}

export interface ColorPaletteOption {
  id: string;
  label: string;
  accentHex: string;
  accentTextHex: string;
  secondaryHex: string;
}

export interface FontPairingOption {
  id: string;
  label: string;
  displayLabel: string;
  bodyLabel: string;
  displayFamily: string;
  bodyFamily: string;
}

export interface StudioCustomization {
  discipline: DisciplineId;
  ideaId: string;
  backgroundId: string;
  colorId: string;
  fontId: string;
  referenceMode: ReferenceMode;
  brandTitle: string;
  brandSubtitle: string;
}

export interface SavedDesign extends StudioCustomization {
  savedAt: string;
  uid: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  designSummary: string;
  submittedAt: string;
}
