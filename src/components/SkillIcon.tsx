import {
  Braces,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wind,
  Zap,
} from 'lucide-react';

interface SkillIconProps {
  name: string;
}

export function SkillIcon({ name }: SkillIconProps) {
  const iconClass = 'h-4 w-4 shrink-0';

  switch (name) {
    case 'Java':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500">
          <Code2 className={iconClass} />
        </span>
      );
    case 'Python':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500">
          <Terminal className={iconClass} />
        </span>
      );
    case 'JavaScript (ES6+)':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 font-mono text-[11px] font-bold text-amber-500">
          JS
        </span>
      );
    case 'TypeScript':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 font-mono text-[11px] font-bold text-blue-500">
          TS
        </span>
      );
    case 'Kotlin':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 font-mono text-[11px] font-bold text-purple-500">
          Kt
        </span>
      );
    case 'SQL':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-500">
          <Database className={iconClass} />
        </span>
      );
    case 'React.js':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
          <Braces className={iconClass} />
        </span>
      );
    case 'Tailwind CSS':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-500">
          <Wind className={iconClass} />
        </span>
      );
    case 'Android SDK':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
          <Smartphone className={iconClass} />
        </span>
      );
    case 'Jetpack / XML UI':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
          <Layers className={iconClass} />
        </span>
      );
    case 'Node.js':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
          <Server className={iconClass} />
        </span>
      );
    case 'Express.js':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-500/10 font-mono text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
          Ex
        </span>
      );
    case 'MongoDB':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
          <Database className={iconClass} />
        </span>
      );
    case 'RESTful APIs':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
          <Globe className={iconClass} />
        </span>
      );
    case 'Auth (JWT / OAuth)':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">
          <ShieldCheck className={iconClass} />
        </span>
      );
    case 'Git / GitHub':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500">
          <GitBranch className={iconClass} />
        </span>
      );
    case 'Postman':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
          <Send className={iconClass} />
        </span>
      );
    case 'Vite':
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
          <Zap className={iconClass} />
        </span>
      );
    default:
      return (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
          <Code2 className={iconClass} />
        </span>
      );
  }
}
