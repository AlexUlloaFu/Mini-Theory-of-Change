// Core data types
export interface Assumption {
  id: string;
  description: string;
  certainty: "Very certain" | "Moderately certain" | "Uncertain";
}

export interface SubOutcome {
  id: string;
  title: string;
}

export interface Outcome {
  id: string;
  title: string;
  subOutcomes: SubOutcome[];
}

export interface IndirectOutcome {
  id: string;
  title: string;
}

export interface UltimateImpactItem {
  id: string;
  title: string;
}

// Consolidated data structure
export interface TheoryOfChangeData {
  reason: string;
  people: string[];
  assumptions: Assumption[];
  direct: Outcome[];
  indirect: IndirectOutcome[];
  ultimate: UltimateImpactItem[];
}

// Component prop types
export interface BaseComponentProps {
  value?: any;
  onChange?: (value: any) => void;
}

export interface ListItemProps {
  id: string;
  title: string;
  subItems?: any[];
  subOutcomes?: any[];
}

// Constants
export const CERTAINTY_LEVELS = {
  VERY_CERTAIN: "Very certain",
  MODERATELY_CERTAIN: "Moderately certain",
  UNCERTAIN: "Uncertain",
} as const;

export const MAX_REASON_LENGTH = 250;
export const WARNING_LENGTH = 200;

export const ZONE_TYPES = {
  PROGRAMMES: "Programmes",
  DIRECT_OUTCOMES: "Direct Outcomes",
  INDIRECT_OUTCOMES: "Indirect Outcomes",
  ULTIMATE_IMPACT: "Ultimate Impact",
} as const;
