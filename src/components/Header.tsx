const Header = () => {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-sm">
        <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-lg font-semibold text-transparent">
          My Portfolio
        </span>
        <div className="flex gap-4 text-xs sm:text-sm">
          <a href="#hero" className="text-white/70 transition hover:text-white">
            首页
          </a>
          <a href="#about" className="text-white/70 transition hover:text-white">
            关于我
          </a>
          <a href="#projects" className="text-white/70 transition hover:text-white">
            项目
          </a>
          <a href="#contact" className="text-white/70 transition hover:text-white">
            联系
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
