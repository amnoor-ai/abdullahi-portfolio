import React, { useState, useMemo } from 'react';
import { GitHubRepo } from '../types/github';
import { Star, GitFork, ExternalLink, Github, Search, Filter, Code2, AlertCircle, ArrowUpDown, Tag, ChevronDown, ChevronUp } from 'lucide-react';

interface ProjectsProps {
  repos: GitHubRepo[];
  loading: boolean;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: 'bg-blue-500 text-white',
  JavaScript: 'bg-amber-400 text-slate-950',
  HTML: 'bg-orange-500 text-white',
  CSS: 'bg-sky-500 text-white',
  Python: 'bg-emerald-600 text-white',
};

type SortOption = 'updated' | 'stars' | 'name';

const FEATURED_LIMIT = 4;

export const Projects: React.FC<ProjectsProps> = ({ repos, loading }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [showAll, setShowAll] = useState(false);

  // Extract unique languages for filter tabs
  const languages = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    return ['All', ...Array.from(langs)];
  }, [repos]);

  // Filtered & sorted repositories based on search, language, topics, and sort choice
  const filteredRepos = useMemo(() => {
    const filtered = repos.filter((repo) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        repo.name.toLowerCase().includes(q) ||
        (repo.description && repo.description.toLowerCase().includes(q)) ||
        (repo.topics && repo.topics.some((t) => t.toLowerCase().includes(q)));
      
      const matchesLang =
        selectedLanguage === 'All' || repo.language === selectedLanguage;
      
      return matchesSearch && matchesLang;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'stars') {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      // Default: updated date descending
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
  }, [repos, searchQuery, selectedLanguage, sortBy]);

  // Limit displayed repos unless search/filter is active or user clicked Show All
  const displayedRepos = useMemo(() => {
    const isSearchingOrFiltering = searchQuery !== '' || selectedLanguage !== 'All';
    if (showAll || isSearchingOrFiltering) {
      return filteredRepos;
    }
    return filteredRepos.slice(0, FEATURED_LIMIT);
  }, [filteredRepos, showAll, searchQuery, selectedLanguage]);

  return (
    <section id="projects" className="py-20 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-base max-w-xl">
              Highlighting key web applications, design systems, and software tools built with modern frontend tools.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all"
              />
            </div>

            {/* Sort Select */}
            <div className="relative flex items-center">
              <ArrowUpDown className="absolute left-3 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort projects"
                className="pl-9 pr-8 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all appearance-none cursor-pointer"
              >
                <option value="updated">Recently Updated</option>
                <option value="stars">Most Starred</option>
                <option value="name">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dynamic Language Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-2">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                selectedLanguage === lang
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800/60 animate-pulse border border-slate-300 dark:border-slate-700"
              />
            ))}
          </div>
        ) : filteredRepos.length === 0 ? (
          <div className="py-16 text-center glass-card rounded-2xl max-w-md mx-auto">
            <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No projects found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Try adjusting your search query or filter selection.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLanguage('All');
                setSortBy('updated');
              }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayedRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-lg"
                >
                  <div>
                    {/* Card Header: Language badge & Stars */}
                    <div className="flex items-center justify-between mb-4">
                      {repo.language ? (
                        <span
                          className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md shadow-sm ${
                            LANGUAGE_COLORS[repo.language] || 'bg-slate-700 text-white'
                          }`}
                        >
                          {repo.language}
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          Code
                        </span>
                      )}

                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span className="flex items-center gap-1" title={`${repo.stargazers_count} Stars`}>
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1" title={`${repo.forks_count} Forks`}>
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors capitalize">
                      {repo.name.replace(/-/g, ' ')}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {repo.description || 'Modern web application repository crafted with high performance standards.'}
                    </p>

                    {/* Topics Pills */}
                    {repo.topics && repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-4">
                        {repo.topics.slice(0, 4).map((topic) => (
                          <span
                            key={topic}
                            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60 font-mono"
                          >
                            <Tag className="w-3 h-3 text-blue-500" />
                            {topic}
                          </span>
                        ))}
                        {repo.topics.length > 4 && (
                          <span className="text-[11px] text-slate-400 font-mono self-center">
                            +{repo.topics.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Action Links */}
                  <div className="pt-5 mt-5 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Code</span>
                    </a>

                    {repo.homepage ? (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-mono">
                        {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Show All / Show Featured Expander Toggle */}
            {filteredRepos.length > FEATURED_LIMIT && searchQuery === '' && selectedLanguage === 'All' && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm transition-all"
                >
                  {showAll ? (
                    <>
                      <span>Show Featured Projects Only</span>
                      <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Show All Repositories ({filteredRepos.length})</span>
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
};


