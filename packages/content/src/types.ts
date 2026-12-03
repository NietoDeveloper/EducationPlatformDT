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
}

  brand: { name: string; tagline: string; owner: string; site: string };
  hero: { title: string; highlight: string; lead: string; cta: string };
  steps: Step[];
  roles: Role[];
  modules: Module[];
  plans: Plan[];
  planNotice: string;
  tech: TechGroup[];
  peers: Peer[];
  status: StatusItem[];
  roadmap: RoadmapPhase[];
  faq: Faq[];
  principles: Step[];
}
