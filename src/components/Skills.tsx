import React from 'react';
import { Layout, Server, Wrench, Layers, Check } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: { name: string; level: number }[];
}

export const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Frontend Architecture',
      icon: <Layout className="w-6 h-6 text-blue-500" />,
      description: 'Building high-performance, responsive UI interfaces with modern state management.',
      skills: [
        { name: 'React.js / Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS / PostCSS', level: 95 },
        { name: 'HTML5 / CSS3 / SASS', level: 95 },
        { name: 'State Management (Zustand/Redux)', level: 85 },
      ],
    },
    {
      title: 'Backend & System API',
      icon: <Server className="w-6 h-6 text-emerald-500" />,
      description: 'Understanding full-stack lifecycle, REST APIs, microservices & database models.',
      skills: [
        { name: 'Node.js & Express', level: 80 },
        { name: 'RESTful API Design', level: 85 },
        { name: 'Database Fundamentals (SQL / MongoDB)', level: 75 },
        { name: 'Authentication (JWT / OAuth)', level: 80 },
        { name: 'Serverless Functions', level: 75 },
      ],
    },
    {
      title: 'Tools & DevOps Ecosystem',
      icon: <Wrench className="w-6 h-6 text-indigo-500" />,
      description: 'Modern development workflow, automated builds, and cloud deployments.',
      skills: [
        { name: 'Vite / Webpack / Build Tools', level: 90 },
        { name: 'Git & GitHub Workflows', level: 92 },
        { name: 'Vercel / Netlify Deployments', level: 90 },
        { name: 'npm / pnpm / yarn', level: 90 },
        { name: 'Chrome DevTools & Performance', level: 88 },
      ],
    },
    {
      title: 'Engineering Best Practices',
      icon: <Layers className="w-6 h-6 text-purple-500" />,
      description: 'Focusing on clean code, web accessibility (a11y), and optimal UX.',
      skills: [
        { name: 'Responsive & Mobile-First UX', level: 95 },
        { name: 'Cross-Browser Compatibility', level: 90 },
        { name: 'Clean Code & Refactoring', level: 90 },
        { name: 'UI Component Design Systems', level: 88 },
        { name: 'Agile & Collaborative Problem Solving', level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Expertise & Domain Skills
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            A comprehensive overview of tools, frameworks, and engineering domain capabilities.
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

              {/* Skills Progress Bars */}
              <div className="space-y-4 pt-2">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-blue-500" />
                        {skill.name}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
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
