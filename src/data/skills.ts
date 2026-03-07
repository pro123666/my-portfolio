export type Skill = {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
};

export const skills: Skill[] = [
  { name: 'Ants', level: 'advanced' },
  { name: 'photographer', level: 'intermediate' },
];
