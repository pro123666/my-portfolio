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
    id: 'inkforge',
    name: 'InkForge 超清漫画站',
    description: '用 AI 超分辨率（Real-ESRGAN x4）修复漫画画质的在线阅读站，收录 13 部作品、6024 章，累计修复 42,434 页。',
    techStack: ['Real-ESRGAN', 'AI 超分', 'Web'],
    link: 'https://inkforgecomics.top'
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
  },
  {
    id: 'portfolio',
    name: '个人作品集网站',
    description: '就是你现在看的这个站，展示我的项目和技能。',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    link: 'https://github.com/pro123666/my-portfolio'
  }
];
