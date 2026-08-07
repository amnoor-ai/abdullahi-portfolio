import React from 'react';
import { GitHubUser } from '../types/github';
import { Github, Mail, ArrowRight, MapPin, Code2 } from 'lucide-react';

interface HeroProps {
  user: GitHubUser | null;
  loading: boolean;
  totalStars: number;
}

export const Hero: React.FC<HeroProps> = ({ user }) => {
  return (
    <section id="about" className="relative pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Title & Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Hi, I'm <span className="text-blue-600 dark:text-blue-400">Abdullahi</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-300">
                Frontend Engineer & Web Application Developer
              </h2>
            </div>

            {/* Authentic Human Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              I build fast, responsive web applications with React, TypeScript, and Tailwind CSS.
              From modern healthcare management platforms to component design systems, I enjoy turning complex ideas into clean, practical user experiences.
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Node.js', 'Vite'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/20 transition-all text-sm"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all text-sm"
              >
                <Mail className="w-4 h-4 text-blue-500" />
                <span>Contact Me</span>
              </a>

              <a
                href="https://github.com/amnoor-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
                aria-label="GitHub Profile"
                title="View GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm">
              <div className="glass-card rounded-3xl p-6 sm:p-7 shadow-xl space-y-5 border border-slate-200/80 dark:border-slate-800">
                
                {/* Profile Header */}
                <div className="flex items-center gap-4">
                  <img
                    src={user?.avatar_url || 'https://avatars.githubusercontent.com/u/243132326?v=4'}
                    alt={user?.name || 'Abdullahi Mohamed Noor'}
                    className="w-20 h-20 rounded-2xl object-cover ring-2 ring-blue-500/30 shadow-md"
                  />

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {user?.name || 'Abdullahi Mohamed Noor'}
                    </h3>
                    <a
                      href="https://github.com/amnoor-ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      @amnoor-ai
                    </a>
                    <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{user?.location || 'Remote / Worldwide'}</span>
                    </div>
                  </div>
                </div>

                {/* Profile Brief */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-2 text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <Code2 className="w-4 h-4 text-blue-500" />
                    <span>Focus Areas</span>
                  </div>
                  <p className="leading-relaxed">
                    Interactive web apps, modular React design systems, clean API integration, and responsive UI performance.
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

