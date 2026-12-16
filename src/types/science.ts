export type MatterStateId = 'padat' | 'cair' | 'gas';

export type PhaseChangeId =
  | 'mencair'
  | 'membeku'
  | 'menguap'
  | 'mengembun'
  | 'menyublim'
  | 'mengkristal';

export type AppView = 'beranda' | 'capaian' | 'materi' | 'lab';

export interface MatterStateInfo {
  id: MatterStateId;
  name: string;
  tagline: string;
  accentHex: string;
  particleBehavior: string;
  shapeRule: string;
  volumeRule: string;
  characteristics: {
    label: string;
    value: string;
  }[];
  everydayObjects: {
    name: string;
    detail: string;
    iconType: 'ice' | 'wood' | 'water' | 'syrup' | 'balloon' | 'steam';
  }[];
}

export interface SimulationHotspot {
  id: string;
  label: string;
  hint: string;
  worldPos: [number, number, number];
}

export interface QuestActionCondition {
  kind: 'slider-target';
  prompt: string;
  instruction: string;
  targetMin: number;
  targetMax: number;
  unit: string;
  successFeedback: string;
  hintFeedback: string;
}

export interface QuestChoiceOption {
  id: string;
  label: string;
  sceneHint: string;
}

export interface QuestChoiceQuestion {
  kind: 'situation-choice';
  prompt: string;
  options: QuestChoiceOption[];
  correctId: string;
  successFeedback: string;
  hintFeedback: string;
}

export type StationQuest = QuestActionCondition | QuestChoiceQuestion;

export interface PhaseChangeStation {
  id: PhaseChangeId;
  title: string;
  fromState: MatterStateId;
  toState: MatterStateId;
  heatFlow: 'menyerap' | 'melepas';
  heatLabel: string;
  shortDefinition: string;
  accentHex: string;
  softBgHex: string;
  minTemp: number;
  maxTemp: number;
  defaultTemp: number;
  triggerTemp: number;
  tempPresets: {
    label: string;
    temp: number;
  }[];
  everydayExamples: {
    title: string;
    explanation: string;
  }[];
  scienceDetail: string;
  particleStory: string;
  keyFacts: string[];
  misconception: {
    myth: string;
    truth: string;
  };
  applications: string[];
  hotspots: SimulationHotspot[];
  badgeTitle: string;
  badgeIcon: 'sun-ice' | 'snowflake' | 'steam' | 'droplet' | 'crystal-air' | 'frost-gem';
  quests: StationQuest[];
  getStageObservation: (temp: number) => {
    phaseLabel: string;
    explanation: string;
    particleSpeedLabel: string;
  };
}

export interface LearningMilestone {
  id: string;
  code: string;
  studentTitle: string;
  studentSummary: string;
  teacherTitle: string;
  teacherSummary: string;
  targetView: AppView;
  actionLabel: string;
}

export interface MaterialQuickCheck {
  id: string;
  prompt: string;
}
