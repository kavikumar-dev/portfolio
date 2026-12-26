import { useState } from 'react';
import { Download, Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-xs font-bold text-cyan-600 transition-colors group-hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-cyan-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm">
            <span className="text-cyan-500">&lt;/</span>
            kavikumar
            <span className="text-cyan-500">&gt;</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={portfolioData.personal.resumeUrl}
            download={portfolioData.personal.resumeFileName}
            className="hidden items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm shadow-cyan-500/20 transition-all hover:bg-cyan-400 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <a
                href={portfolioData.personal.resumeUrl}
                download={portfolioData.personal.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-zinc-950"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
