import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { fetchGitHubUser, fetchGitHubRepos } from './services/githubApi';
import { GitHubUser, GitHubRepo } from './types/github';

export const App: React.FC = () => {
  // Dark mode state with system preference fallback
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync dark class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Fetch GitHub User & Repos
  useEffect(() => {
    async function loadGitHubData() {
      setLoading(true);
      try {
        const [userData, reposData] = await Promise.all([
          fetchGitHubUser(),
          fetchGitHubRepos(),
        ]);
        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        console.error('Error initializing GitHub data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadGitHubData();
  }, []);

  // Compute total stargazers across public repositories
  const totalStars = useMemo(() => {
    return repos.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
  }, [repos]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main>
        <Hero user={user} loading={loading} totalStars={totalStars} />
        <Projects repos={repos} loading={loading} />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
