
export interface RoadmapStep {
  title: string;
  description: string;
  action: string;
}

export interface RoadmapResponse {
  summary: string;
  steps: RoadmapStep[];
}

export enum MembershipTier {
  FREE = 'FREE',
  PRO = 'PRO',
  ELITE = 'ELITE'
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
