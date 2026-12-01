import { useEffect, useState } from 'react';
import { fallbackRepos } from '../data/projects';
import { profile } from '../data/profile';
import type { Repo } from '../types';

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/** Public repositories from the GitHub API, with a built-in list when the request fails. */
export function useGithubRepos() {
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? (res.json() as Promise<ApiRepo[]>) : Promise.reject(new Error(String(res.status)))))
      .then((data) => {
        const own = data.filter((r) => !r.fork);
        if (own.length === 0) return;
        setRepos(
          own.map((r) => ({
            name: r.name,
            url: r.html_url,
            summary: r.description ?? fallbackRepos.find((f) => f.name.toLowerCase() === r.name.toLowerCase())?.summary ?? '',
            language: r.language ?? undefined,
            updated: dateFormat.format(new Date(r.pushed_at)),
          })),
        );
        setLive(true);
      })
      .catch(() => {
        /* Offline or rate limited: the built-in list stays on screen. */
      });
    return () => controller.abort();
  }, []);

  return { repos, live };
}
