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
