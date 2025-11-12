
export interface TranscriptEntry {
  speaker: string;
  text: string;
  timestamp: number;
}

export interface SentimentDataPoint {
  time: number;
  engagement: number;
}

export interface CoachingCardData {
  didWell: string[];
  missedOpportunities: string[];
}

export interface AnalysisResult {
  transcript: TranscriptEntry[];
  sentimentTimeline: SentimentDataPoint[];
  coachingCard: CoachingCardData;
}
