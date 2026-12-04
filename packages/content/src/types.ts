export interface Step {
  title: string;
  text: string;
}
export interface Faq {
  q: string;
  a: string;
}

  kind: string;
}

export interface GradeBand {
  name: 'Bajo' | 'Básico' | 'Alto' | 'Superior';
  from: number;
}

export interface SiteContent {
  plans: Plan[];
  planNotice: string;
  tech: TechGroup[];
  peers: Peer[];
  status: StatusItem[];
  roadmap: RoadmapPhase[];
  faq: Faq[];
  principles: Step[];
}
