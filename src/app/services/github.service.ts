import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { PORTFOLIO_CONFIG } from '../config/portfolio.config';
import { GitHubProfile, GitHubRepo } from '../models/portfolio.models';

interface CachedGitHubData {
  timestamp: number;
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
}

@Injectable({ providedIn: 'root' })
export class GitHubService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly cacheKey = `gh_portfolio_cache_${PORTFOLIO_CONFIG.github.username}`;

  readonly profile = signal<GitHubProfile | null>(null);
  readonly repos = signal<GitHubRepo[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly lastSyncedAt = signal<string | null>(null);

  loadGitHubData(forceRefresh = false): void {
    if (!this.isBrowser) return;

    if (!forceRefresh) {
      const cached = this.readCache();
      if (cached) {
        this.profile.set(cached.profile);
        this.repos.set(cached.repos);
        this.lastSyncedAt.set(new Date(cached.timestamp).toLocaleTimeString());
        return;
      }
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const { apiBase, username } = PORTFOLIO_CONFIG.github;

    forkJoin({
      profile: this.http
        .get<GitHubProfile>(`${apiBase}/users/${username}`)
        .pipe(catchError(() => of(null))),
      repos: this.http
        .get<GitHubRepo[]>(`${apiBase}/users/${username}/repos?sort=updated&per_page=9`)
        .pipe(catchError(() => of(null)))
    }).subscribe({
      next: ({ profile, repos }) => {
        if (!profile && !repos) {
          const stale = this.readCache(true);
          if (stale) {
            this.profile.set(stale.profile);
            this.repos.set(stale.repos);
            this.errorMessage.set('Live GitHub API rate-limited or offline — showing cached data.');
          } else {
            this.errorMessage.set('Unable to reach GitHub API right now. View profile directly on GitHub.');
          }
          this.isLoading.set(false);
          return;
        }

        const cleanRepos = (repos ?? []).filter((r) => !r.fork).slice(0, 6);
        this.profile.set(profile);
        this.repos.set(cleanRepos);
        const now = Date.now();
        this.lastSyncedAt.set(new Date(now).toLocaleTimeString());
        this.writeCache({ timestamp: now, profile, repos: cleanRepos });
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load live GitHub repositories right now.');
        this.isLoading.set(false);
      }
    });
  }

  private readCache(ignoreTtl = false): CachedGitHubData | null {
    try {
      const raw = localStorage.getItem(this.cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CachedGitHubData;
      const expired = Date.now() - parsed.timestamp > PORTFOLIO_CONFIG.github.cacheTtlMs;
      if (expired && !ignoreTtl) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  private writeCache(data: CachedGitHubData): void {
    try {
      localStorage.setItem(this.cacheKey, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }
}
