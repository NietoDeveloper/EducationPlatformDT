export interface Step {
  title: string;
  text: string;
}

  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface TechGroup {
  title: string;
  items: string[];
}

export interface Peer {
  name: string;
  kind: string;
  roadmap: RoadmapPhase[];
  faq: Faq[];
  principles: Step[];
}
