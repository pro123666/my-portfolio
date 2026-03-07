## 个人作品集网站

使用 **React + TypeScript + Vite + Tailwind CSS** 搭建的个人作品集网站脚手架，满足 `PRD.md`、`TECH_DESIGN.md` 和 `AGENTS.md` 中的基础结构要求。

### 项目结构（关键部分）

- `src/App.tsx`：页面整体布局（首页、关于我、项目展示、联系方式、页脚）
- `src/components/`：页面组件（`Header`、`Hero`、`About`、`Projects`、`Contact`、`Footer`）
- `src/data/`：`projects.ts` 与 `skills.ts` 中存储项目和技能数据
- `tailwind.config.js` & `postcss.config.js`：Tailwind 与 PostCSS 配置

### 本地运行步骤

1. 安装 Node.js（包含 npm）
2. 进入项目目录：
   ```bash
   cd portfolio
   ```
3. 安装依赖：
   ```bash
   npm install
   ```
4. 启动开发服务器：
   ```bash
   npm run dev
   ```

然后在浏览器中访问终端输出的本地地址（通常为 `http://localhost:5173`）。
