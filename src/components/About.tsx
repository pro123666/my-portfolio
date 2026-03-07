import { skills } from '../data/skills';

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 space-y-4">
      <h2 className="text-xl font-semibold">关于我</h2>
      <p className="text-sm text-white/70 sm:text-base">
        一名蚂蚁爱好者。
      </p>
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-white/80">技能</h3>
        <ul className="flex flex-wrap gap-2 text-xs sm:text-sm">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80"
            >
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
