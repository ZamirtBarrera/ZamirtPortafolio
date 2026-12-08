export interface ExperienceMetric {
  value: string;
  label: string;
}

export interface Experience {
  company: string;
  position: string;
  dates: string;
  description: string;
  techStack: string[];
  metrics?: ExperienceMetric[];
}
