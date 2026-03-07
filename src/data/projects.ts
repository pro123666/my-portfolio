export type Project = {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  imageUrls?: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    id: 'portfolio',
    name: '个人作品集网站',
    description: '使用vivo  x300pro打造的个人作品集网站。',
    techStack: ['Ants', 'photographer'],
    imageUrls: ['/14350683_1.jpg', '/4499.jpg_wh860.jpg']
  }
];
