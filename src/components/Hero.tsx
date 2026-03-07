const Hero = () => {
  return (
    <section
      id="hero"
      className="flex flex-col items-center gap-6 pt-10 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"
    >
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">
          Frontend Developer
        </p>
        <h1 className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl md:text-5xl">
          你好，我是陈诺，
          <span className="block text-base font-normal text-white/70 sm:text-lg">
            一名前端开发者，热爱打造简洁、现代的 Web 体验。
          </span>
        </h1>
        <p className="max-w-xl text-sm text-white/70 sm:text-base">
          这是我的个人作品集网站，你可以在这里了解我、查看项目和找到我的联系方式。
        </p>
      </div>
      <div className="mt-6 sm:mt-0">
        <div className="relative h-28 w-28 overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-slate-800 via-slate-900 to-black shadow-lg sm:h-32 sm:w-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0,_rgba(56,189,248,0.35),transparent_50%),radial-gradient(circle_at_80%_80%,_rgba(129,140,248,0.4),transparent_55%)]" />
          <span className="absolute inset-0 flex items-center justify-center text-xs text-white/70">
            Avatar
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
