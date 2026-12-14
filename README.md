## 个人作品集网站

使用 **React + TypeScript + Vite + Tailwind CSS** 搭建的个人作品集，展示我的项目：

- **InkForge 超清漫画站** — AI 超分辨率修复漫画画质，13 部作品 / 6024 章 / 42,434 页：https://inkforgecomics.top
- **Kickoff Riot** — 90 秒离线 5v5 街机足球，Canvas + AI 队友：https://github.com/pro123666/kickoff-riot
- **FuseWord 2** — 英语复合词拼词游戏，限时 / 闯关 / 每日挑战：https://github.com/pro123666/fuseword2

### 项目结构

- `src/App.tsx`：页面整体布局（首页、关于我、项目展示、联系方式、页脚）
- `src/components/`：页面组件（`Header`、`Hero`、`About`、`Projects`、`Contact`、`Footer`）
- `src/data/`：`projects.ts` 与 `skills.ts` 中存储项目和技能数据

### 本地运行

```bash
npm install
npm run dev
```

然后在浏览器中访问终端输出的本地地址（通常为 `http://localhost:5173`）。
