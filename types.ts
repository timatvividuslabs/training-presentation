
export enum VisualType {
  TITLE = 'TITLE',
  BOXES = 'BOXES',
  MOCK_UI = 'MOCK_UI',
  FLOW = 'FLOW',
  EQUATION = 'EQUATION',
  WORKSHOP = 'WORKSHOP',
  LIST = 'LIST',
  TIERS = 'TIERS',
  TIMELINE = 'TIMELINE',
  INTERACTIVE = 'INTERACTIVE',
  COMPARISON = 'COMPARISON',
  THANK_YOU = 'THANK_YOU'
}

export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  visualType: VisualType;
  visualData?: any;
  script: string;
  speakerIntent: string;
}

export interface ThemeColors {
  background: string;
  primary: string;
  highlight1: string; // Red
  highlight2: string; // Gold
  highlight3: string; // Light Blue
}
