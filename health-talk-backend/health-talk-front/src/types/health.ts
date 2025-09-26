export interface HealthSection {
  title: string;
  content: string | string[];
  icon?: React.ReactNode;
  type?: 'symptoms' | 'causes' | 'recommendations' | 'general';
}

export interface HealthResult {
  query: string;
  summary: string;
  sections: HealthSection[];
  timestamp?: Date;
  confidence?: number;
}

export interface HealthResultBoxProps {
  result: HealthResult;
  className?: string;
}
