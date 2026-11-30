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
  faq: Faq[];
  principles: Step[];
}
