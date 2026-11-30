export interface Step {
  title: string;
  text: string;
}

export interface Role {
  id: 'rector' | 'teacher' | 'student' | 'guardian' | 'person';
  icon: string;
  title: string;
  text: string;
}

  name: string;string; lead: string
  plans: Plan[];
  planNotice: string;
  tech: TechGroup[];
  peers: Peer[];
  status: StatusItem[];
  roadmap: RoadmapPhase[];
  faq: Faq[];
  principles: Step[];
}
