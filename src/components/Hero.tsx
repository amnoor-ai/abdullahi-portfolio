import React from 'react';
import { GitHubUser } from '../types/github';
import { Github, Mail, ArrowRight, Star, FolderGit2, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  user: GitHubUser | null;
  loading: boolean;
  totalStars: number;
}

export const Hero: React.FC<HeroProps> = ({ user, loading, totalStars }) => {
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-500/20 via-indigo-500/20 to-purple-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for New Projects & Opportunities</span>
            </div>

            {/* Title & Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">Abdullahi</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-300">
                Frontend Engineer with Full-Stack Capabilities
              </h2>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {user?.bio ||
                'Frontend Engineer focused on building responsive, highly dynamic user interfaces with React, TypeScript, and Tailwind CSS, backed by solid backend API principles.'}
            </p>

            {/* Key Skill Highlights */}
            <div className="flex flex-wrap gap-3 pt-1">
              {['React & Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js & REST APIs', 'Vite & Web Apps'].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200/80 dark:border-slate-700/50"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                  {tech}
                </span>
              ))}
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 transition-all"
              >
                <Mail className="w-4 h-4 text-blue-500" />
                <span>Get in Touch</span>
              </a>

              <a
                href="https://github.com/amnoor-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="GitHub Profile"
                title="View GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Hero Avatar & Live Stats Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Profile Card Frame */}
              <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6 border border-slate-200/80 dark:border-slate-800">
                
                {/* Avatar Header */}
                <div className="flex items-center gap-5">
                  <div className="relative group">
                    <img
                      src={user?.avatar_url || 'https://avatars.githubusercontent.com/u/243132326?v=4'}
                      alt={user?.name || 'Abdullahi Mohamed Noor'}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-blue-500/20 shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-slate-900 flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {user?.name || 'Abdullahi Mohamed Noor'}
                    </h3>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      @amnoor-ai
                    </p>
                    <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{user?.location || 'Worldwide Remote'}</span>
                    </div>
                  </div>
                </div>

                {/* Live GitHub Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  
                  <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        {loading ? '...' : user?.public_repos || 12}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Repositories
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-slate-800/60 border border-amber-100 dark:border-slate-700/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        {loading ? '...' : totalStars}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Total Stars
                      </div>
                    </div>
                  </div>

                </div>

                {/* Tech Stack Floating Badge */}
                <div className="p-3.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800/90 text-xs font-mono flex items-center justify-between border border-slate-700">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span>Specialty</span>
                  </div>
                  <span className="text-blue-400 font-semibold">React + TypeScript</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
