import { GitHubUser, GitHubRepo } from '../types/github';

const USERNAME = 'amnoor-ai';
const GITHUB_API_URL = 'https://api.github.com';

export const FALLBACK_USER: GitHubUser = {
  login: 'amnoor-ai',
  id: 243132326,
  avatar_url: 'https://avatars.githubusercontent.com/u/243132326?v=4',
  html_url: 'https://github.com/amnoor-ai',
  name: 'Abdullahi Mohamed Noor',
  company: null,
  blog: null,
  location: 'Global',
  email: null,
  bio: 'Frontend Engineer with Full-Stack Capabilities. Passionate about building modern, intuitive web applications & scalable systems.',
  twitter_username: null,
  public_repos: 12,
  public_gists: 0,
  followers: 4,
  following: 5,
  created_at: '2025-01-01T00:00:00Z',
};

const CUSTOM_DESCRIPTIONS: Record<string, { description: string; topics?: string[] }> = {
  aero: {
    description: 'Modern Project Management System built for team task tracking, sprint planning, and project workflows.',
    topics: ['react', 'typescript', 'project-management', 'tailwind'],
  },
  velvet: {
    description: 'Restaurant Management System with digital ordering, table reservation, and administrative dashboard.',
    topics: ['react', 'typescript', 'restaurant-system', 'dashboard'],
  },
  'daweyn-pharmacy': {
    description: 'Healthcare & Pharmacy Management System streamlining inventory, prescription tracking, and sales operations.',
    topics: ['react', 'typescript', 'healthcare', 'pharmacy-system'],
  },
  hommer: {
    description: 'Interactive E-Commerce Web Platform featuring dynamic product catalog, shopping cart management, and checkout interface.',
    topics: ['react', 'typescript', 'ecommerce', 'web-app'],
  },
};

export const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1306366874,
    name: 'aero',
    full_name: 'amnoor-ai/aero',
    html_url: 'https://github.com/amnoor-ai/aero',
    description: CUSTOM_DESCRIPTIONS.aero.description,
    fork: false,
    url: 'https://api.github.com/repos/amnoor-ai/aero',
    created_at: '2025-07-20T08:04:05Z',
    updated_at: '2025-07-30T10:36:31Z',
    pushed_at: '2025-07-29T14:03:08Z',
    homepage: null,
    size: 813,
    stargazers_count: 5,
    watchers_count: 5,
    language: 'TypeScript',
    forks_count: 1,
    open_issues_count: 1,
    topics: CUSTOM_DESCRIPTIONS.aero.topics,
  },
  {
    id: 1262061404,
    name: 'velvet',
    full_name: 'amnoor-ai/velvet',
    html_url: 'https://github.com/amnoor-ai/velvet',
    description: CUSTOM_DESCRIPTIONS.velvet.description,
    fork: false,
    url: 'https://api.github.com/repos/amnoor-ai/velvet',
    created_at: '2025-06-07T14:20:13Z',
    updated_at: '2025-07-30T10:37:06Z',
    pushed_at: '2025-07-19T18:22:55Z',
    homepage: null,
    size: 3779,
    stargazers_count: 3,
    watchers_count: 3,
    language: 'TypeScript',
    forks_count: 0,
    open_issues_count: 1,
    topics: CUSTOM_DESCRIPTIONS.velvet.topics,
  },
  {
    id: 1272206640,
    name: 'daweyn-pharmacy',
    full_name: 'amnoor-ai/daweyn-pharmacy',
    html_url: 'https://github.com/amnoor-ai/daweyn-pharmacy',
    description: CUSTOM_DESCRIPTIONS['daweyn-pharmacy'].description,
    fork: false,
    url: 'https://api.github.com/repos/amnoor-ai/daweyn-pharmacy',
    created_at: '2025-06-17T11:43:37Z',
    updated_at: '2025-07-14T14:29:56Z',
    pushed_at: '2025-07-22T09:34:41Z',
    homepage: null,
    size: 1817,
    stargazers_count: 4,
    watchers_count: 4,
    language: 'TypeScript',
    forks_count: 0,
    open_issues_count: 1,
    topics: CUSTOM_DESCRIPTIONS['daweyn-pharmacy'].topics,
  },
  {
    id: 1242548246,
    name: 'hommer',
    full_name: 'amnoor-ai/hommer',
    html_url: 'https://github.com/amnoor-ai/hommer',
    description: CUSTOM_DESCRIPTIONS.hommer.description,
    fork: false,
    url: 'https://api.github.com/repos/amnoor-ai/hommer',
    created_at: '2025-05-18T14:23:57Z',
    updated_at: '2025-07-30T10:26:10Z',
    pushed_at: '2025-07-04T14:30:34Z',
    homepage: null,
    size: 2102,
    stargazers_count: 2,
    watchers_count: 2,
    language: 'TypeScript',
    forks_count: 0,
    open_issues_count: 0,
    topics: CUSTOM_DESCRIPTIONS.hommer.topics,
  },
  {
    id: 1214303878,
    name: 'react-movie-list',
    full_name: 'amnoor-ai/react-movie-list',
    html_url: 'https://github.com/amnoor-ai/react-movie-list',
    description: 'Dynamic movie discovery web application with search & watchlist.',
    fork: false,
    url: 'https://api.github.com/repos/amnoor-ai/react-movie-list',
    created_at: '2025-04-18T11:45:02Z',
    updated_at: '2025-04-20T06:25:55Z',
    pushed_at: '2025-04-19T12:50:31Z',
    homepage: 'https://react-movie-list-drab.vercel.app',
    size: 79,
    stargazers_count: 6,
    watchers_count: 6,
    language: 'JavaScript',
    forks_count: 1,
    open_issues_count: 0,
    topics: ['react', 'movies-app', 'vercel'],
  },
  {
    id: 1194064304,
    name: 'dubai-to-durban',
    full_name: 'amnoor-ai/dubai-to-durban',
    html_url: 'https://github.com/amnoor-ai/dubai-to-durban',
    description: 'E-commerce & logistics web application.',
    fork: false,
    url: 'https://api.github.com/repos/amnoor-ai/dubai-to-durban',
    created_at: '2025-03-27T22:04:04Z',
    updated_at: '2025-04-01T12:12:03Z',
    pushed_at: '2025-04-01T12:11:58Z',
    homepage: 'https://dubai-to-durban.vercel.app',
    size: 6284,
    stargazers_count: 4,
    watchers_count: 4,
    language: 'TypeScript',
    forks_count: 0,
    open_issues_count: 0,
    topics: ['ecommerce', 'logistics', 'react'],
  }
];

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes cache

export async function fetchGitHubUser(): Promise<GitHubUser> {
  const cached = sessionStorage.getItem('github_user_cache');
  const cachedTime = sessionStorage.getItem('github_user_cache_time');

  if (cached && cachedTime && Date.now() - Number(cachedTime) < CACHE_TTL_MS) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      // Ignore cache parse error
    }
  }

  try {
    const res = await fetch(`${GITHUB_API_URL}/users/${USERNAME}`);
    if (!res.ok) {
      console.warn(`GitHub API returned status ${res.status}, using fallback profile data.`);
      return FALLBACK_USER;
    }
    const data = await res.json();
    const user: GitHubUser = {
      ...data,
      name: data.name || 'Abdullahi Mohamed Noor',
      bio: data.bio || 'Frontend Engineer & Web Application Developer',
    };
    sessionStorage.setItem('github_user_cache', JSON.stringify(user));
    sessionStorage.setItem('github_user_cache_time', String(Date.now()));
    return user;
  } catch (error) {
    console.error('Error fetching GitHub user:', error);
    return FALLBACK_USER;
  }
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const cached = sessionStorage.getItem('github_repos_cache');
  const cachedTime = sessionStorage.getItem('github_repos_cache_time');

  if (cached && cachedTime && Date.now() - Number(cachedTime) < CACHE_TTL_MS) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      // Ignore cache parse error
    }
  }

  try {
    const res = await fetch(`${GITHUB_API_URL}/users/${USERNAME}/repos?sort=updated&per_page=100`);
    if (!res.ok) {
      console.warn(`GitHub API returned status ${res.status}, using fallback repositories.`);
      return FALLBACK_REPOS;
    }
    const data: GitHubRepo[] = await res.json();
    
    // Filter out forks and self-referential portfolio repositories
    const filteredRepos = data
      .filter((repo) => !repo.fork && !repo.name.toLowerCase().includes('portfolio'))
      .map((repo) => {
        const custom = CUSTOM_DESCRIPTIONS[repo.name.toLowerCase()];
        return {
          ...repo,
          description: custom?.description || repo.description || 'Modern web application repository crafted with high performance standards.',
          topics: custom?.topics || (repo.topics && repo.topics.length > 0 ? repo.topics : ['react', 'typescript']),
        };
      });

    const result = filteredRepos.length > 0 ? filteredRepos : FALLBACK_REPOS;
    sessionStorage.setItem('github_repos_cache', JSON.stringify(result));
    sessionStorage.setItem('github_repos_cache_time', String(Date.now()));
    return result;
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return FALLBACK_REPOS;
  }
}


