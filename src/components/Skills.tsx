import React from 'react';
import { Layout, Server, Wrench, Layers, CheckCircle2, Sparkles } from 'lucide-react';

interface SkillItem {
  name: string;
  badge: 'Core Stack' | 'Advanced' | 'Production Ready';
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: SkillItem[];
}

export const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Frontend Architecture',
      icon: <Layout className="w-6 h-6 text-blue-500" />,
      description: 'Building high-performance, responsive UI interfaces with modern state management.',
      skills: [
        { name: 'React.js / Next.js', badge: 'Core Stack' },
        { name: 'TypeScript', badge: 'Core Stack' },
        { name: 'Tailwind CSS / PostCSS', badge: 'Core Stack' },
        { name: 'HTML5 / CSS3 / Modern Styling', badge: 'Core Stack' },
        { name: 'State Management (Zustand/Redux)', badge: 'Advanced' },
      ],
    },
    {
      title: 'Backend & System API',
      icon: <Server className="w-6 h-6 text-emerald-500" />,
      description: 'Understanding full-stack lifecycle, REST APIs, microservices & database models.',
      skills: [
        { name: 'Node.js & Express', badge: 'Advanced' },
        { name: 'RESTful API Integration', badge: 'Core Stack' },
        { name: 'Database Models (SQL / MongoDB)', badge: 'Production Ready' },
        { name: 'Auth & Security (JWT / OAuth)', badge: 'Production Ready' },
        { name: 'Serverless Functions', badge: 'Production Ready' },
      ],
    },
    {
      title: 'Tools & DevOps Ecosystem',
      icon: <Wrench className="w-6 h-6 text-indigo-500" />,
      description: 'Modern development workflow, automated builds, and cloud deployments.',
      skills: [
        { name: 'Vite / Webpack / Build Bundlers', badge: 'Core Stack' },
        { name: 'Git & GitHub Workflows', badge: 'Core Stack' },
        { name: 'Vercel / Netlify Deployments', badge: 'Core Stack' },
        { name: 'Package Managers (npm / pnpm)', badge: 'Core Stack' },
        { name: 'Chrome DevTools & CWV Performance', badge: 'Advanced' },
      ],
    },
    {
      title: 'Engineering Best Practices',
      icon: <Layers className="w-6 h-6 text-purple-500" />,
      description: 'Focusing on clean code, web accessibility (a11y), and optimal UX.',
      skills: [
        { name: 'Responsive & Mobile-First UX', badge: 'Core Stack' },
        { name: 'Cross-Browser Compatibility', badge: 'Core Stack' },
        { name: 'Clean Architecture & Refactoring', badge: 'Core Stack' },
        { name: 'UI Component Systems', badge: 'Advanced' },
        { name: 'Agile & Product Problem Solving', badge: 'Advanced' },
      ],
    },
  ];

  const getBadgeStyle = (badge: SkillItem['badge']) => {
    switch (badge) {
      case 'Core Stack':
        return 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/60';
      case 'Advanced':
        return 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/60';
      case 'Production Ready':
        return 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Expertise & Capabilities
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            A comprehensive overview of production-tested frameworks, languages, and engineering practices.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40 transition-all duration-300 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Skills Badge Grid */}
              <div className="space-y-3 pt-2">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/40"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                      {skill.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-md border ${getBadgeStyle(
                        skill.badge
                      )}`}
                    >
                      {skill.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

