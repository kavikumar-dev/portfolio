import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  isDark: boolean;
}

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' as const },
  },
};

export function Hero({ isDark }: HeroProps) {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [personal.roles.length]);

  return (
    <section
      id="top"
      className={`relative overflow-hidden border-b border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80 ${
        isDark ? 'bg-dot-grid-dark' : 'bg-dot-grid-light'
      }`}
    >

      {/* Subtle floating ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-12, 12, -12], x: [-8, 8, -8] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [12, -12, 12], x: [8, -8, 8] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="min-w-0 lg:col-span-7"
        >
          {/* Name & Dynamic Role */}
          <motion.h1
            variants={heroItem}
            className="font-display text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </motion.h1>

          <motion.div
            variants={heroItem}
            className="mt-3 flex flex-wrap items-center gap-2 font-mono text-base text-zinc-600 sm:text-lg dark:text-zinc-300"
          >
            <span className="text-cyan-500">&gt;</span>
            <motion.span
              key={personal.roles[roleIndex]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {personal.roles[roleIndex]}
            </motion.span>
            <span className="inline-block h-5 w-0.5 animate-pulse bg-cyan-500" />
          </motion.div>

          <motion.p
            variants={heroItem}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
          >
            {personal.pitch}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div variants={heroItem} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href="#projects"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-colors hover:bg-cyan-400"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-900 backdrop-blur-sm transition-colors hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-zinc-600"
            >
              <Download className="h-4 w-4 text-cyan-500" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100/80 px-4 py-3 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:text-cyan-400"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-500" />
              <span>{personal.email}</span>
            </motion.a>
          </motion.div>

          {/* Quick Socials & College Meta */}
          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400"
          >
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <span aria-hidden="true">•</span>
            <span className="font-mono">
              {personal.college} • {personal.location}
            </span>
          </motion.div>
        </motion.div>

        {/* Right Column: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="flex min-w-0 justify-center lg:col-span-5"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.03 }}
            className="relative"
          >
            {/* Pulsing ambient glow */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-500/35 via-emerald-400/25 to-indigo-500/35 blur-xl"
            />
            {/* Rotating outer gradient ring */}
            <div className="relative flex items-center justify-center rounded-full p-1 shadow-xl">
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 via-emerald-400 to-indigo-400"
              />
              <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full bg-zinc-100 sm:h-72 sm:w-72 lg:h-80 lg:w-80 dark:bg-zinc-900">
                {!imgError ? (
                  <img
                    src="./profile.jpg"
                    alt={personal.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-zinc-500 dark:text-zinc-400">
                    <User className="h-14 w-14 text-cyan-500/80" />
                    <span className="font-mono text-xs">Add public/profile.jpg</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
