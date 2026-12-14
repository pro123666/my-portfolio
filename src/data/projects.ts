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
  },
  {
    id: 'kickoff-riot',
    name: 'Kickoff Riot · 5v5 街机足球',
    description: '一场 90 秒的离线 5v5 足球赛。用 Canvas 绘制球场，AI 队友会跑位、传球，同一随机种子可重现比赛。',
    techStack: ['JavaScript', 'Canvas 2D', 'Web Audio'],
    imageUrl: '/projects/kickoff-riot.png',
    link: 'https://github.com/pro123666/kickoff-riot'
  },
  {
    id: 'fuseword-2',
    name: 'FuseWord 2 · 英语复合词挑战',
    description: '根据提示和前半个词，从字母盘拼出英语复合词。支持限时、闯关和每日挑战，无需联网。',
    techStack: ['JavaScript', 'Web Audio', 'localStorage'],
    imageUrl: '/projects/fuseword-2.png',
    link: 'https://github.com/pro123666/fuseword2'
  }
];
