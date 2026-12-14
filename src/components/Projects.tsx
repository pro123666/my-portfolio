import { useState, type MouseEvent } from 'react';
import type { Project } from '../data/projects';
import { projects } from '../data/projects';

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  const images =
    project.imageUrls && project.imageUrls.length > 0
      ? project.imageUrls
      : project.imageUrl
      ? [project.imageUrl]
      : [];

  const [currentIndex, setCurrentIndex] = useState(0);

  const hasMultipleImages = images.length > 1;

  const showPrev = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNext = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-sky-400/60 hover:bg-white/[0.08]">
      <div className="space-y-3">
        <div className="relative -mx-0 -mt-0 mb-3 aspect-video overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
          {images.length > 0 ? (
            <img
              src={images[currentIndex]}
              alt={project.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-110"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_20%_0,_rgba(56,189,248,0.35),transparent_55%),radial-gradient(circle_at_80%_80%,_rgba(129,140,248,0.4),transparent_60%)] text-xs text-white/60">
              项目截图占位
            </div>
          )}

          {hasMultipleImages && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-2 text-[11px] text-white/70">
              <button
                type="button"
                onClick={showPrev}
                className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-sm text-white/90 backdrop-blur transition hover:border-sky-400/80 hover:bg-black/60 hover:text-white sm:h-11 sm:w-11"
              >
                ‹
              </button>
              <div className="pointer-events-none flex flex-col items-end gap-1 pr-1 pb-1">
                <span className="pointer-events-auto rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white/70 backdrop-blur">
                  {currentIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-sm text-white/90 backdrop-blur transition hover:border-sky-400/80 hover:bg-black/60 hover:text-white sm:h-11 sm:w-11"
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
        <h3 className="text-base font-medium sm:text-lg">{project.name}</h3>
        <p className="text-xs text-white/70 sm:text-sm">{project.description}</p>
        <ul className="flex flex-wrap gap-2 text-[11px] text-sky-200/80 sm:text-xs">
          {project.techStack.map((tech) => (
            <li key={tech} className="rounded-full bg-sky-500/10 px-2 py-1 text-sky-200/90">
              {tech}
            </li>
          ))}
        </ul>
      </div>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex w-fit items-center gap-1 px-4 pb-4 text-xs text-sky-300 transition group-hover:text-sky-200"
        >
          查看项目
          <span aria-hidden>↗</span>
        </a>
      )}
    </article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-20 space-y-4">
      <h2 className="text-xl font-semibold">项目展示</h2>
      <p className="text-sm text-white/70 sm:text-base">
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
