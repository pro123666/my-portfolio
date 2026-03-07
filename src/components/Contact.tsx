const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-20 space-y-4">
      <h2 className="text-xl font-semibold">联系方式</h2>
      <p className="text-sm text-white/70 sm:text-base">
      </p>
      <ul className="space-y-2 text-sm text-white/80">
        <li>
          邮箱：
          <a
            href="mailto:2646023581@qq.com"
            className="text-sky-300 underline-offset-2 hover:underline"
          >
            2646023581@qq.com
          </a>
        </li>
        <li>
          GitHub：
          <a
            href="https://github.com/pro123666"
            target="_blank"
            rel="noreferrer"
            className="text-sky-300 underline-offset-2 hover:underline"
          >
            github.com/pro123666
          </a>
        </li>
      </ul>
    </section>
  );
};

export default Contact;
