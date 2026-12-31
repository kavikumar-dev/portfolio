import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ExternalLink, FolderGit2, Github, Image as ImageIcon } from 'lucide-react';
import { portfolioData, Project, ProjectCategory } from '../data/portfolioData';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

interface ProjectsSectionProps {
  selectedCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack Web',
  'Mobile / Android',
];

const accentBorderMap = {
  cyan: 'hover:border-cyan-500/50',
  emerald: 'hover:border-emerald-500/50',
  indigo: 'hover:border-indigo-500/50',
};

const accentThumbGradientMap = {
  cyan: 'from-cyan-500/20 via-zinc-900 to-indigo-500/20',
  emerald: 'from-emerald-500/20 via-zinc-900 to-cyan-500/20',
  indigo: 'from-indigo-500/20 via-zinc-900 to-cyan-500/20',
};

function ProjectThumbnail({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative mb-2.5 aspect-video w-full overflow-hidden rounded-lg border border-zinc-800 bg-gradient-to-br ${accentThumbGradientMap[project.accentColor]}`}
    >
      {project.thumbnailUrl && !imgError ? (
        <img
          src={project.thumbnailUrl}
          alt={`${project.title} preview`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-950/70 text-cyan-400">
            <ImageIcon className="h-4 w-4" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            <span className="text-zinc-200">public/projects/{project.id}.png</span>
          </span>
        </div>
      )}
    </div>
  );
}

export function ProjectsSection({
  selectedCategory,
  onSelectCategory,
}: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Engineering Builds</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              Projects &amp; Case Studies
            </h2>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 flex flex-wrap justify-center gap-5">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`group flex w-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white/85 p-3.5 backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] dark:border-zinc-800 dark:bg-zinc-900/90 ${accentBorderMap[project.accentColor]}`}
            >
              <div>
                {/* Project Thumbnail */}
                <ProjectThumbnail project={project} />

                {/* Title & Summary */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base font-bold text-zinc-900 group-hover:text-cyan-600 dark:text-zinc-50 dark:group-hover:text-cyan-400">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-500">{project.tagline}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-zinc-400">{project.year}</span>
                </div>

                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-lg border border-zinc-200/70 bg-zinc-50/70 p-1.5 dark:border-zinc-800 dark:bg-zinc-950/85">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="truncate font-mono text-[9px] text-zinc-500">{m.label}</div>
                      <div className="truncate font-mono text-[10px] font-semibold text-zinc-800 dark:text-zinc-200">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-100/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-2.5 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-cyan-500 hover:text-zinc-950 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-cyan-400"
                >
                  <BookOpen className="h-3 w-3" />
                  Case Study
                  <ArrowUpRight className="h-3 w-3" />
                </button>

                <div className="flex items-center gap-1.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  >
                    <Github className="h-3 w-3" />
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-cyan-400"
                    >
                      Demo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
