import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  ViewChild,
  signal,
  computed,
  inject,
  PLATFORM_ID,
  HostListener
} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { PORTFOLIO_CONFIG } from './config/portfolio.config';
import {
  Project,
  Skill,
  ExperienceItem,
  TimelineItem,
  Certification,
  StatItem,
  ToastMessage,
  TerminalEntry,
  ContactSubmission
} from './models/portfolio.models';
import {
  PROJECTS_DATA,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  TIMELINE_DATA,
  CERTIFICATIONS_DATA,
  STATS_DATA
} from './data/portfolio.data';
import { GitHubService } from './services/github.service';
import { ContactService } from './services/contact.service';
import { ProjectDemoComponent } from './components/project-demo/project-demo.component';
import { ResumeModalComponent } from './components/resume-modal/resume-modal.component';

class CanvasParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.75;
    this.speedY = (Math.random() - 0.5) * 0.75;
  }

  update(width: number, height: number, mouse: { x: number | null; y: number | null; radius: number }): void {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > width || this.x < 0) this.speedX = -this.speedX;
    if (this.y > height || this.y < 0) this.speedY = -this.speedY;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.hypot(dx, dy);

      if (distance < mouse.radius) {
        const angle = Math.atan2(dy, dx);
        const force = (mouse.radius - distance) / mouse.radius;
        this.x -= Math.cos(angle) * force * 2.2;
        this.y -= Math.sin(angle) * force * 2.2;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, color: string): void {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;

  constructor(width: number, height: number, startAtTop = false) {
    this.x = Math.random() * width;
    this.y = startAtTop ? -Math.random() * 40 - 10 : Math.random() * height;
    this.radius = Math.random() * 2.8 + 1.1;
    this.speedY = Math.random() * 1.1 + 0.45;
    this.swayAmp = Math.random() * 0.7 + 0.2;
    this.swayFreq = Math.random() * 0.018 + 0.008;
    this.phase = Math.random() * Math.PI * 2;
    this.opacity = Math.random() * 0.55 + 0.35;
    this.isCrystal = this.radius > 3.1 && Math.random() > 0.55;
  }

  update(width: number, height: number, tick: number): void {
    this.y += this.speedY;
    this.x += Math.sin(tick * this.swayFreq + this.phase) * this.swayAmp;

    if (this.y > height + 12) {
      this.y = -10;
      this.x = Math.random() * width;
    }
    if (this.x > width + 10) this.x = -10;
    if (this.x < -10) this.x = width + 10;
  }

  draw(ctx: CanvasRenderingContext2D, isLight: boolean): void {
    ctx.save();
    ctx.globalAlpha = isLight ? Math.min(this.opacity * 0.72, 0.55) : this.opacity;
    const fill = isLight ? '#0284c7' : '#ffffff';
    ctx.fillStyle = fill;
    ctx.strokeStyle = isLight ? '#0369a1' : '#e0f2fe';

    if (this.isCrystal) {
      ctx.translate(this.x, this.y);
      ctx.lineWidth = 1;
      const r = this.radius * 1.45;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      }
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ProjectDemoComponent, ResumeModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly githubService = inject(GitHubService);
  readonly contactService = inject(ContactService);
  readonly config = PORTFOLIO_CONFIG;
  readonly profile = PORTFOLIO_CONFIG.profile;

  @ViewChild('particleCanvas') particleCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('snowCanvas') snowCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('statsSectionRef') statsSectionRef?: ElementRef<HTMLElement>;
  @ViewChild('heroSectionRef') heroSectionRef?: ElementRef<HTMLElement>;

  // Data Collections
  readonly projects: Project[] = PROJECTS_DATA;
  readonly skills: Skill[] = SKILLS_DATA;
  readonly experiences: ExperienceItem[] = EXPERIENCE_DATA;
  readonly timeline: TimelineItem[] = TIMELINE_DATA;
  readonly certifications: Certification[] = CERTIFICATIONS_DATA;
  readonly stats: StatItem[] = STATS_DATA;

  // Theme, Winter & Styling Signals
  readonly currentTheme = signal<'dark' | 'light'>('dark');
  readonly currentAccent = signal<'cyan' | 'violet' | 'emerald' | 'amber' | 'festive'>('cyan');
  readonly snowfallEnabled = signal(true);

  // Navigation & Scroll Signals
  readonly isScrolled = signal(false);
  readonly isMobileMenuOpen = signal(false);
  readonly activeSection = signal('home');
  readonly scrollProgress = signal(0);
  readonly showBackToTop = signal(false);

  // Spotlight Coordinates
  readonly spotlightPos = signal({ x: -100, y: -100 });

  // Hero Typing Text
  readonly typedText = signal('');
  private typingTimeoutId?: number;
  private currentRoleIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  private readonly roles = [
    'Full-Stack Software Engineer',
    'AI & LLM Integration Builder',
    'React, Next.js & Node.js Architect',
    'FastAPI, PostgreSQL & AWS Developer',
    'Ethara AI LLM Post-Training Intern'
  ];

  // Stats Counters
  readonly animatedStats = signal<number[]>([0, 0, 0, 0]);
  private hasStatsAnimated = false;

  // Skills Filtering & Search
  readonly selectedSkillCategory = signal<string>('all');
  readonly skillSearchQuery = signal<string>('');
  readonly filteredSkills = computed(() => {
    const category = this.selectedSkillCategory();
    const query = this.skillSearchQuery().trim().toLowerCase();

    return this.skills.filter((skill) => {
      const matchesCategory = category === 'all' || skill.category === category;
      const matchesQuery =
        !query ||
        skill.name.toLowerCase().includes(query) ||
        skill.description.toLowerCase().includes(query) ||
        skill.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  // Projects Filtering & Search
  readonly selectedProjectCategory = signal<string>('all');
  readonly projectSearchQuery = signal<string>('');
  readonly filteredProjects = computed(() => {
    const category = this.selectedProjectCategory();
    const query = this.projectSearchQuery().trim().toLowerCase();

    return this.projects.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category;
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  });

  // Project Modal & Resume Modal State
  readonly activeProjectModal = signal<Project | null>(null);
  readonly activeModalTab = signal<'overview' | 'demo'>('overview');
  readonly isResumeModalOpen = signal(false);

  // Interactive Developer CLI Terminal
  readonly terminalEntries = signal<TerminalEntry[]>([
    {
      command: 'whoami',
      output: [
        'Sarvesh Nirhali — Full-Stack & AI/LLM Engineer | Ahmednagar, India',
        'Experience: LLM Post Training Intern @ Ethara AI (Feb–May 2026)',
        'Type "help" to inspect projects, skills, GitHub repos, or open the ATS CV.'
      ]
    }
  ]);
  terminalInput = '';
  private commandHistory: string[] = [];
  private historyIndex = -1;

  // Contact Form State
  readonly inquiryTypes = [
    'Internship / Full-Time Role',
    'Full-Stack / AI MVP Build',
    'Technical Collaboration',
    'General Inquiry'
  ];

  contactFormData: ContactSubmission = {
    name: '',
    email: '',
    inquiryType: 'Internship / Full-Time Role',
    subject: '',
    message: '',
    honeypot: ''
  };
  contactFormErrors = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  readonly isSubmittingForm = signal(false);
  readonly contactSubmitBanner = signal<{
    ok: boolean;
    text: string;
    fallbackMailto?: string;
    fallbackPayload?: ContactSubmission;
  } | null>(null);
  readonly quickHelloSent = signal(false);

  // Toast System
  readonly toasts = signal<ToastMessage[]>([]);
  private toastCounter = 0;

  // Canvas Physics State
  private canvasCtx?: CanvasRenderingContext2D | null;
  private particles: CanvasParticle[] = [];
  private animationFrameId?: number;
  private isCanvasActive = true;
  private mouseCoords = { x: null as number | null, y: null as number | null, radius: 125 };

  // Winter Snowfall State
  private snowCtx?: CanvasRenderingContext2D | null;
  private snowflakes: Snowflake[] = [];
  private snowFrameId?: number;
  private snowTick = 0;

  // Listeners / Observers
  private scrollSpyObserver?: IntersectionObserver;
  private statsObserver?: IntersectionObserver;
  private heroObserver?: IntersectionObserver;
  private scrollListener?: () => void;
  private resizeListener?: () => void;
  private visibilityListener?: () => void;

  ngOnInit(): void {
    if (!this.isBrowser) return;

    this.initThemeFromStorage();
    this.restoreQuickHelloState();
    this.startTypingEffect();
    this.setupScrollListener();
    this.githubService.loadGitHubData(false);
    this.handleUrlDeepLinks();
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.initCanvasConstellation();
    this.initSnowfallCanvas();
    this.initIntersectionObservers();
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;

    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    if (this.snowFrameId) cancelAnimationFrame(this.snowFrameId);
    if (this.typingTimeoutId) clearTimeout(this.typingTimeoutId);
    if (this.scrollListener) window.removeEventListener('scroll', this.scrollListener);
    if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
    if (this.visibilityListener) document.removeEventListener('visibilitychange', this.visibilityListener);

    this.scrollSpyObserver?.disconnect();
    this.statsObserver?.disconnect();
    this.heroObserver?.disconnect();
  }

  // ---------------------------------------------------------------------------
  // Deep Linking (?project=geneguard | ?cv=open)
  // ---------------------------------------------------------------------------
  private handleUrlDeepLinks(): void {
    try {
      const params = new URLSearchParams(window.location.search);
      const projectId = params.get('project');
      const cvParam = params.get('cv');

      if (projectId) {
        const match = this.projects.find((p) => p.id === projectId);
        if (match) {
          this.openProjectModal(match, match.demoType ? 'demo' : 'overview');
        }
      } else if (cvParam === 'open') {
        this.openResumeModal();
      }
    } catch {
      // Ignore malformed query params
    }
  }

  private syncQueryParam(key: string, value: string | null): void {
    if (!this.isBrowser) return;
    try {
      const url = new URL(window.location.href);
      if (value) {
        url.searchParams.set(key, value);
      } else {
        url.searchParams.delete(key);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }

  // ---------------------------------------------------------------------------
  // Theme & Accent Management
  // ---------------------------------------------------------------------------
  private initThemeFromStorage(): void {
    const savedTheme = localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null;
    const systemPrefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
    const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    const savedAccent = localStorage.getItem('portfolio-accent') as
      | 'cyan'
      | 'violet'
      | 'emerald'
      | 'amber'
      | 'festive'
      | null;
    const accent = savedAccent || 'cyan';

    const savedSnow = localStorage.getItem('portfolio-snowfall');
    const snowOn = savedSnow === null ? true : savedSnow === '1';

    this.setTheme(theme);
    this.setAccentColor(accent, false);
    this.snowfallEnabled.set(snowOn);
  }

  toggleTheme(): void {
    const newTheme = this.currentTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
    this.showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'info');
  }

  setTheme(theme: 'dark' | 'light'): void {
    this.currentTheme.set(theme);
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }

  setAccentColor(accent: 'cyan' | 'violet' | 'emerald' | 'amber' | 'festive', showNotice = true): void {
    this.currentAccent.set(accent);
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem('portfolio-accent', accent);
    if (showNotice) {
      this.showToast(`Accent palette set to ${accent.toUpperCase()}`, 'info');
    }
  }

  toggleSnowfall(): void {
    this.setSnowfall(!this.snowfallEnabled());
  }

  setSnowfall(enabled: boolean, showNotice = true): void {
    this.snowfallEnabled.set(enabled);
    if (this.isBrowser) {
      try {
        localStorage.setItem('portfolio-snowfall', enabled ? '1' : '0');
      } catch {
        // Ignore storage restrictions
      }
      const canvas = this.snowCanvasRef?.nativeElement;
      if (enabled && canvas) {
        this.runSnowLoop(canvas);
      } else {
        if (this.snowFrameId) cancelAnimationFrame(this.snowFrameId);
        if (canvas && this.snowCtx) {
          this.snowCtx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    }
    if (showNotice) {
      this.showToast(
        enabled ? 'Winter snowfall & holiday lights enabled!' : 'Winter snowfall paused.',
        'info'
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Canvas Particles Constellation Engine
  // ---------------------------------------------------------------------------
  private initCanvasConstellation(): void {
    const canvasEl = this.particleCanvasRef?.nativeElement;
    if (!canvasEl) return;

    this.canvasCtx = canvasEl.getContext('2d');
    if (!this.canvasCtx) return;

    this.resizeCanvas(canvasEl);
    this.createParticles(canvasEl);
    this.runCanvasLoop(canvasEl);

    this.resizeListener = () => {
      if (canvasEl) {
        this.resizeCanvas(canvasEl);
        this.createParticles(canvasEl);
      }
      const snowEl = this.snowCanvasRef?.nativeElement;
      if (snowEl) {
        this.resizeCanvas(snowEl);
        this.createSnowflakes(snowEl);
      }
    };
    window.addEventListener('resize', this.resizeListener);

    this.visibilityListener = () => {
      if (document.hidden) {
        this.isCanvasActive = false;
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
        if (this.snowFrameId) cancelAnimationFrame(this.snowFrameId);
      } else {
        this.isCanvasActive = true;
        this.runCanvasLoop(canvasEl);
        const snowEl = this.snowCanvasRef?.nativeElement;
        if (snowEl && this.snowfallEnabled()) {
          this.runSnowLoop(snowEl);
        }
      }
    };
    document.addEventListener('visibilitychange', this.visibilityListener);
  }

  private initSnowfallCanvas(): void {
    const snowEl = this.snowCanvasRef?.nativeElement;
    if (!snowEl) return;

    this.snowCtx = snowEl.getContext('2d');
    if (!this.snowCtx) return;

    this.resizeCanvas(snowEl);
    this.createSnowflakes(snowEl);
    if (this.snowfallEnabled()) {
      this.runSnowLoop(snowEl);
    }
  }

  private createSnowflakes(canvas: HTMLCanvasElement): void {
    this.snowflakes = [];
    const count = Math.min(Math.max(Math.floor(canvas.width / 16), 45), 110);
    for (let i = 0; i < count; i++) {
      this.snowflakes.push(new Snowflake(canvas.width, canvas.height, false));
    }
  }

  private runSnowLoop(canvas: HTMLCanvasElement): void {
    const animateSnow = () => {
      if (!this.snowfallEnabled() || !this.snowCtx) return;
      this.snowTick++;
      this.snowCtx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = this.currentTheme() === 'light';

      for (let i = 0; i < this.snowflakes.length; i++) {
        this.snowflakes[i].update(canvas.width, canvas.height, this.snowTick);
        this.snowflakes[i].draw(this.snowCtx, isLight);
      }

      this.snowFrameId = requestAnimationFrame(animateSnow);
    };

    if (this.snowFrameId) cancelAnimationFrame(this.snowFrameId);
    this.snowFrameId = requestAnimationFrame(animateSnow);
  }

  private resizeCanvas(canvas: HTMLCanvasElement): void {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  private createParticles(canvas: HTMLCanvasElement): void {
    this.particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 14500), 70);
    for (let i = 0; i < count; i++) {
      this.particles.push(new CanvasParticle(canvas.width, canvas.height));
    }
  }

  private runCanvasLoop(canvas: HTMLCanvasElement): void {
    const animate = () => {
      if (!this.isCanvasActive || !this.canvasCtx) return;

      this.canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = this.currentTheme() === 'light';
      const particleColor = isLight ? 'rgba(2, 132, 199, 0.45)' : 'rgba(0, 242, 254, 0.55)';

      for (let i = 0; i < this.particles.length; i++) {
        this.particles[i].update(canvas.width, canvas.height, this.mouseCoords);
        this.particles[i].draw(this.canvasCtx, particleColor);
      }

      this.connectParticles(isLight);
      this.animationFrameId = requestAnimationFrame(animate);
    };

    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    this.animationFrameId = requestAnimationFrame(animate);
  }

  private connectParticles(isLight: boolean): void {
    if (!this.canvasCtx) return;
    const maxDist = 120;
    const baseColor = isLight ? '2, 132, 199' : '0, 242, 254';

    for (let a = 0; a < this.particles.length; a++) {
      for (let b = a + 1; b < this.particles.length; b++) {
        const dx = this.particles[a].x - this.particles[b].x;
        const dy = this.particles[a].y - this.particles[b].y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * (isLight ? 0.16 : 0.22);
          this.canvasCtx.strokeStyle = `rgba(${baseColor}, ${opacity})`;
          this.canvasCtx.lineWidth = 1;
          this.canvasCtx.beginPath();
          this.canvasCtx.moveTo(this.particles[a].x, this.particles[a].y);
          this.canvasCtx.lineTo(this.particles[b].x, this.particles[b].y);
          this.canvasCtx.stroke();
        }
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Hero Typing Text Rotator
  // ---------------------------------------------------------------------------
  private startTypingEffect(): void {
    const typeCycle = () => {
      const currentRole = this.roles[this.currentRoleIndex];

      if (this.isDeleting) {
        this.typedText.set(currentRole.substring(0, this.currentCharIndex - 1));
        this.currentCharIndex--;
      } else {
        this.typedText.set(currentRole.substring(0, this.currentCharIndex + 1));
        this.currentCharIndex++;
      }

      let speed = this.isDeleting ? 40 : 85;

      if (!this.isDeleting && this.currentCharIndex === currentRole.length) {
        speed = 2200;
        this.isDeleting = true;
      } else if (this.isDeleting && this.currentCharIndex === 0) {
        this.isDeleting = false;
        this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
        speed = 450;
      }

      this.typingTimeoutId = window.setTimeout(typeCycle, speed);
    };

    this.typingTimeoutId = window.setTimeout(typeCycle, 700);
  }

  // ---------------------------------------------------------------------------
  // Global Event Listeners & Observers
  // ---------------------------------------------------------------------------
  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.mouseCoords.x = e.clientX;
    this.mouseCoords.y = e.clientY;
    this.spotlightPos.set({ x: e.clientX, y: e.clientY });
  }

  @HostListener('window:mouseout')
  onMouseOut(): void {
    this.mouseCoords.x = null;
    this.mouseCoords.y = null;
  }

  @HostListener('window:keydown.escape')
  onEscapeKey(): void {
    if (this.activeProjectModal()) {
      this.closeProjectModal();
    } else if (this.isResumeModalOpen()) {
      this.closeResumeModal();
    } else if (this.isMobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }

  private setupScrollListener(): void {
    this.scrollListener = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      this.scrollProgress.set(Math.min(Math.max(progress, 0), 100));
      this.isScrolled.set(scrollTop > 45);
      this.showBackToTop.set(scrollTop > 380);
    };
    window.addEventListener('scroll', this.scrollListener, { passive: true });
  }

  private initIntersectionObservers(): void {
    if (typeof IntersectionObserver === 'undefined') return;

    const heroEl = this.heroSectionRef?.nativeElement;
    if (heroEl) {
      this.heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            this.isCanvasActive = entry.isIntersecting;
            if (entry.isIntersecting && this.particleCanvasRef?.nativeElement) {
              this.runCanvasLoop(this.particleCanvasRef.nativeElement);
            }
          });
        },
        { threshold: 0.05 }
      );
      this.heroObserver.observe(heroEl);
    }

    const statsEl = this.statsSectionRef?.nativeElement;
    if (statsEl) {
      this.statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.hasStatsAnimated) {
              this.hasStatsAnimated = true;
              this.triggerStatsAnimation();
            }
          });
        },
        { threshold: 0.25 }
      );
      this.statsObserver.observe(statsEl);
    }

    const sectionIds = [
      'home',
      'terminal',
      'experience',
      'projects',
      'github',
      'skills',
      'about',
      'certifications',
      'timeline',
      'contact'
    ];
    this.scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) this.scrollSpyObserver?.observe(el);
    });
  }

  private triggerStatsAnimation(): void {
    const targets = this.stats.map((s) => s.target);
    const duration = 1400;
    const stepInterval = 30;
    const steps = duration / stepInterval;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = Math.min(currentStep / steps, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.animatedStats.set(targets.map((target) => Math.max(1, Math.floor(target * eased))));

      if (currentStep >= steps) {
        this.animatedStats.set(targets);
        clearInterval(timer);
      }
    }, stepInterval);
  }

  // ---------------------------------------------------------------------------
  // Navigation & UI Actions
  // ---------------------------------------------------------------------------
  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) event.preventDefault();
    this.closeMobileMenu();

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------------------------------------------------------------------
  // Project & Resume Modal Actions
  // ---------------------------------------------------------------------------
  openProjectModal(project: Project, initialTab: 'overview' | 'demo' = 'overview'): void {
    this.activeProjectModal.set(project);
    this.activeModalTab.set(initialTab === 'demo' && project.demoType ? 'demo' : 'overview');
    if (this.isBrowser) {
      document.body.style.overflow = 'hidden';
      this.syncQueryParam('project', project.id);
    }
  }

  closeProjectModal(): void {
    this.activeProjectModal.set(null);
    if (this.isBrowser) {
      document.body.style.overflow = '';
      this.syncQueryParam('project', null);
    }
  }

  shareProjectLink(project: Project): void {
    if (!this.isBrowser) return;
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.id);
    navigator.clipboard
      ?.writeText(url.toString())
      .then(() => this.showToast(`Copied shareable link for ${project.title}!`, 'success'))
      .catch(() => this.showToast(`Share URL: ${url.toString()}`, 'info'));
  }

  openResumeModal(): void {
    this.isResumeModalOpen.set(true);
    if (this.isBrowser) {
      document.body.style.overflow = 'hidden';
      this.syncQueryParam('cv', 'open');
    }
  }

  closeResumeModal(): void {
    this.isResumeModalOpen.set(false);
    if (this.isBrowser) {
      document.body.style.overflow = '';
      this.syncQueryParam('cv', null);
    }
  }

  // ---------------------------------------------------------------------------
  // Interactive CLI Terminal Controller
  // ---------------------------------------------------------------------------
  onTerminalKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.commandHistory.length === 0) return;
      this.historyIndex = Math.min(this.historyIndex + 1, this.commandHistory.length - 1);
      this.terminalInput = this.commandHistory[this.historyIndex];
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.historyIndex <= 0) {
        this.historyIndex = -1;
        this.terminalInput = '';
      } else {
        this.historyIndex--;
        this.terminalInput = this.commandHistory[this.historyIndex];
      }
    }
  }

  executeTerminalCommand(): void {
    const rawCmd = this.terminalInput.trim();
    if (!rawCmd) return;

    this.commandHistory.unshift(rawCmd);
    this.historyIndex = -1;

    const [cmd, ...args] = rawCmd.toLowerCase().split(/\s+/);
    this.terminalInput = '';

    let output: string[];
    let isError = false;

    switch (cmd) {
      case 'help':
        output = [
          'Available Terminal Commands:',
          '  whoami           - Developer identity & headline',
          '  experience       - View Ethara AI internship details',
          '  skills           - Full-stack, AI/LLM, cloud & DB stack',
          '  projects         - Flagship projects (GeneGuard, SupplyGuard, EdTech MVP)',
          '  github           - Inspect live synced GitHub repositories',
          '  education        - Sanjivani University B.Tech CSE details',
          '  achievements     - Mastercard Forage, SIH Phase 2, MongoDB, NASSCOM, NPTEL',
          '  contact          - Email, LinkedIn & GitHub',
          '  cv               - Open PDF Resume viewer',
          '  theme <palette>  - cyan | violet | emerald | amber | festive',
          '  mode <theme>     - dark | light',
          '  snow <on|off>    - Toggle Winter snowfall & Christmas lights',
          '  xmas             - Holiday greeting & festive mode',
          '  clear            - Clear terminal output',
          '  sudo hire        - Fast-track hiring simulation'
        ];
        break;

      case 'whoami':
      case 'about':
        output = [
          `${this.profile.fullName} | ${this.profile.roleHeadline}`,
          `Location: ${this.profile.location}`,
          this.profile.summary
        ];
        break;

      case 'experience':
        output = [
          'EXPERIENCE:',
          '  Ethara AI — LLM Post Training Intern (6 Feb 2026 – 12 May 2026)',
          '  • Supported LLM post-training workflows including data preparation & model evaluation.'
        ];
        break;

      case 'skills':
        output = [
          'TECHNICAL SKILLS:',
          '  Frontend:  React.js, Next.js, TypeScript, JS (ES6+), HTML5, CSS3, Tailwind CSS, Angular',
          '  Mobile:    Flutter (Android & iOS), Android Development',
          '  Backend:   Node.js, Express.js, FastAPI, Python, REST APIs, System Design',
          '  AI & LLM:  Gemini AI, LLM APIs, LLMOps, LLM Evaluation, LightGBM + SHAP',
          '  Databases: PostgreSQL, Drizzle ORM, Neon Serverless, DBMS, MongoDB',
          '  Cloud:     AWS (EC2, Lambda, S3), Cloud Security, Deployment Pipelines',
          '  Design:    Figma, Canva, Accessible UI, Git, GitHub, Replit, Google Analytics'
        ];
        break;

      case 'projects':
        output = [
          'FLAGSHIP PROJECTS:',
          '  1. GeneGuard — Production AI Health Platform (LightGBM + SHAP, PDF+QR Passport, Neon PostgreSQL)',
          '  2. SecureSupply AI (SupplyGuard) — Supply Chain Intelligence + Gemini AI Recovery Engine',
          '  3. EdTech MVP Concept — Next.js SSR, AWS S3, Multi-Role RBAC, AI Quiz + LLM Eval',
          '  4. Sarvesh.dev Platform — Angular 22 + Live GitHub API + Real AJAX Email'
        ];
        break;

      case 'github': {
        const repos = this.githubService.repos();
        if (repos.length > 0) {
          output = [
            `GitHub @${this.profile.githubUsername} (${repos.length} recent repos synced):`,
            ...repos.map(
              (r) => `  • ${r.name} [${r.language || 'Code'}] ★${r.stargazers_count} — ${r.html_url}`
            )
          ];
        } else {
          output = [
            `GitHub Profile: ${this.profile.githubUrl}`,
            'Live repository feed is loading or offline — triggering refresh now...'
          ];
          this.githubService.loadGitHubData(true);
        }
        break;
      }

      case 'education':
        output = [
          `EDUCATION: ${this.profile.university}`,
          `  Degree: ${this.profile.degree}`
        ];
        break;

      case 'achievements':
      case 'certifications':
        output = [
          'ACHIEVEMENTS & CERTIFICATIONS:',
          '  • Mastercard Cybersecurity virtual experience program on Forage',
          '  • Shortlisted at the inter-college stage of Smart India Hackathon (SIH) for Phase 2',
          '  • Participated in a national-level conference and a technical workshop',
          '  • MongoDB Certification',
          '  • Digital 101 Journey – FutureSkills Prime (NASSCOM)',
          '  • NPTEL – Introduction to Python Programming'
        ];
        break;

      case 'contact':
        output = [
          'CONTACT DETAILS:',
          `  Email:    ${this.profile.email}`,
          `  LinkedIn: ${this.profile.linkedinUrl}`,
          `  GitHub:   ${this.profile.githubUrl}`,
          `  Location: ${this.profile.location}`
        ];
        break;

      case 'cv':
      case 'resume':
        this.openResumeModal();
        output = ['Opened ATS Resume & Print-to-PDF viewer.'];
        break;

      case 'theme': {
        const palette = args[0] as 'cyan' | 'violet' | 'emerald' | 'amber' | 'festive';
        if (['cyan', 'violet', 'emerald', 'amber', 'festive'].includes(palette)) {
          this.setAccentColor(palette);
          output = [`Accent palette switched to: ${palette.toUpperCase()}`];
        } else {
          output = ['Usage: theme <cyan | violet | emerald | amber | festive>'];
          isError = true;
        }
        break;
      }

      case 'snow': {
        const action = args[0];
        if (action === 'on') {
          this.setSnowfall(true);
          output = ['Winter snowfall & holiday lights enabled!'];
        } else if (action === 'off') {
          this.setSnowfall(false);
          output = ['Winter snowfall paused.'];
        } else {
          this.toggleSnowfall();
          output = [`Winter snowfall toggled ${this.snowfallEnabled() ? 'ON' : 'OFF'}.`];
        }
        break;
      }

      case 'xmas':
      case 'christmas':
        this.setSnowfall(true, false);
        this.setAccentColor('festive', false);
        output = [
          '        ★        ',
          '       /\\       ',
          '      /o \\      ',
          '     / *  \\     Merry Christmas & Happy Holidays from Sarvesh!',
          '    /o  *  \\    Winter Snowfall & Festive Holiday Theme activated.',
          '   /________\\   ',
          '       ||       '
        ];
        this.showToast('Merry Christmas & Happy Holidays!', 'success', 4500);
        break;

      case 'mode': {
        const mode = args[0] as 'dark' | 'light';
        if (['dark', 'light'].includes(mode)) {
          this.setTheme(mode);
          output = [`Color mode updated to: ${mode.toUpperCase()}`];
        } else {
          output = ['Usage: mode <dark | light>'];
          isError = true;
        }
        break;
      }

      case 'clear':
        this.terminalEntries.set([]);
        return;

      case 'sudo':
        if (args.join(' ') === 'hire') {
          output = [
            'OFFER PIPELINE INITIALIZED!',
            `${this.profile.fullName} is ready to ship production full-stack & AI systems with your team.`,
            `Reach out directly at ${this.profile.email}.`
          ];
          this.showToast('Sudo hire accepted! Let’s build together.', 'success', 5000);
        } else {
          output = ['sudo: unrecognized subcommand. Try: "sudo hire"'];
          isError = true;
        }
        break;

      default:
        output = [`Command not recognized: "${rawCmd}". Type "help" for available commands.`];
        isError = true;
        break;
    }

    this.terminalEntries.update((entries) => [...entries, { command: rawCmd, output, isError }]);
  }

  // ---------------------------------------------------------------------------
  // Contact Form & Fast Outreach
  // ---------------------------------------------------------------------------
  copyEmail(): void {
    const email = this.profile.email;
    navigator.clipboard
      ?.writeText(email)
      .then(() => this.showToast(`Copied ${email} to clipboard!`, 'success'))
      .catch(() => this.showToast(`Direct Email: ${email}`, 'info'));
  }

  private restoreQuickHelloState(): void {
    try {
      if (localStorage.getItem('sarvesh_quick_hello_sent') === '1') {
        this.quickHelloSent.set(true);
      }
    } catch {
      // Ignore storage access issues
    }
  }

  sendQuickHello(): void {
    if (this.quickHelloSent()) return;
    this.quickHelloSent.set(true);
    try {
      localStorage.setItem('sarvesh_quick_hello_sent', '1');
    } catch {
      // Ignore storage access issues
    }
    this.showToast('Thanks for saying hello! Feel free to send a direct message too.', 'success', 4500);
  }

  validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  submitContactForm(): void {
    let hasError = false;
    this.contactSubmitBanner.set(null);

    if (!this.contactFormData.name.trim()) {
      this.contactFormErrors.name = 'Please provide your name';
      hasError = true;
    } else {
      this.contactFormErrors.name = '';
    }

    if (!this.contactFormData.email.trim()) {
      this.contactFormErrors.email = 'Please provide your email address';
      hasError = true;
    } else if (!this.validateEmail(this.contactFormData.email.trim())) {
      this.contactFormErrors.email = 'Please enter a valid email address';
      hasError = true;
    } else {
      this.contactFormErrors.email = '';
    }

    if (!this.contactFormData.subject.trim()) {
      this.contactFormErrors.subject = 'Please enter a message subject';
      hasError = true;
    } else {
      this.contactFormErrors.subject = '';
    }

    if (!this.contactFormData.message.trim()) {
      this.contactFormErrors.message = 'Please write your message';
      hasError = true;
    } else if (this.contactFormData.message.trim().length < 10) {
      this.contactFormErrors.message = 'Message should be at least 10 characters';
      hasError = true;
    } else {
      this.contactFormErrors.message = '';
    }

    if (hasError) return;

    const payload: ContactSubmission = {
      name: this.contactFormData.name.trim(),
      email: this.contactFormData.email.trim(),
      inquiryType: this.contactFormData.inquiryType,
      subject: this.contactFormData.subject.trim(),
      message: this.contactFormData.message.trim(),
      honeypot: this.contactFormData.honeypot
    };

    this.isSubmittingForm.set(true);

    this.contactService
      .sendInquiry(payload)
      .pipe(finalize(() => this.isSubmittingForm.set(false)))
      .subscribe({
        next: (result) => {
          if (result.ok) {
            this.contactSubmitBanner.set({
              ok: true,
              text: `${result.message} (${result.provider})`
            });
            this.showToast(`Message sent to ${this.profile.email}!`, 'success', 5000);
            this.contactFormData = {
              name: '',
              email: '',
              inquiryType: this.inquiryTypes[0],
              subject: '',
              message: '',
              honeypot: ''
            };
          } else {
            const mailto = this.contactService.buildMailtoUrl(payload);
            this.contactSubmitBanner.set({
              ok: false,
              text: result.message,
              fallbackMailto: mailto,
              fallbackPayload: result.canDirectFormSubmit ? payload : undefined
            });
            this.showToast(
              'Automated relay could not complete — direct FormSubmit / email options are ready below.',
              'warning',
              5500
            );
          }
        },
        error: () => {
          const mailto = this.contactService.buildMailtoUrl(payload);
          this.contactSubmitBanner.set({
            ok: false,
            text: 'Could not reach the email relay. Use "Send via FormSubmit" or "Open Email Client" below.',
            fallbackMailto: mailto,
            fallbackPayload: payload
          });
          this.showToast('Use direct FormSubmit or Email Client below.', 'warning', 5000);
        }
      });
  }

  sendFallbackFormSubmit(): void {
    const payload = this.contactSubmitBanner()?.fallbackPayload;
    if (!payload) return;
    this.contactService.submitViaStandardFormPost(payload);
    this.contactSubmitBanner.set({
      ok: true,
      text: `Opened FormSubmit relay for ${this.profile.email}. If this is your first submission, check your inbox/spam to confirm activation.`
    });
    this.showToast('Submitted via FormSubmit direct relay!', 'success', 5000);
  }

  downloadResumeTxt(): void {
    const resumeText = `Sarvesh Makarand Nirhali
+91 88306 53287 | saraveshnirhali@gmail.com | linkedin.com/in/sarvesh-nirhali | github.com/Sarvesh1125
sarvesh1125-portfolio.vercel.app | Ahmednagar, India

SUMMARY
Full-stack engineer with hands-on experience building and shipping React + TypeScript + Node.js applications end-to-end. Comfortable owning the entire product lifecycle - from system architecture and API design to AI/LLM integrations and database management. Experienced collaborating with UX/UI designers and driving MVP delivery in fast-paced environments. Backed by real internship experience, national hackathon wins, and production-deployed projects.

TECHNICAL SKILLS
Frontend: React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Design, Mobile-First Development
Mobile: Flutter (Android & iOS), Android Development
Backend: Node.js, Express.js, FastAPI, Python, REST APIs, System Design, Scalable Architecture
AI & LLM: Generative AI Integration (Gemini AI), LLM APIs, LLMOps, LLM Evaluation, AI-powered feature development, Vibe Coding
Databases: PostgreSQL, Drizzle ORM, DBMS, Neon Serverless
Cloud & DevOps: AWS (EC2, Lambda, S3), Cloud Computing, Cloud Security, Deployment Pipelines
UI/UX & Design: Figma, Canva, Accessible UI, Component Libraries
Tools: Git, GitHub, Replit, Google Analytics, Google Search Console

EXPERIENCE
Ethara AI | 6 February 2026 - 12 May 2026
LLM Post Training Intern
• Supported LLM post-training workflows, including data preparation and model evaluation.

PROJECTS
GeneGuard | React, TypeScript, Node.js, Express.js, PostgreSQL, FastAPI, LightGBM, SHAP
- Built full-stack platform for hereditary disease risk assessment with React, Node.js, FastAPI and PostgreSQL.
- Integrated a predictive model using LightGBM with SHAP to explain predictions.
- Built APIs for family medical history, disease-risk assessment and user data management.
- Added PDF/QR code health reports, multi-language and data storage capabilities.

SecureSupply AI (SupplyGuard) | React, TypeScript, Node.js, Express.js, FastAPI, PostgreSQL, Gemini AI
- Built Supply Chain monitoring dashboard for monitoring disruptions and revenue risks.
- Integrated Gemini AI API for suggesting recovery measures for supply chain problems.
- Built back-end APIs and connected front-end with PostgreSQL.
- Generated interactive visuals on effects of supply chain disruptions.

EdTech MVP Concept | Next.js, Node.js, PostgreSQL, AWS S3, Generative AI
- Designed an EdTech platform with login, courses and learning functionalities.
- Utilized AWS S3 storage for media files and incorporated AI-based quiz generation.
- Plan to add database support for students, instructors and admin users, notifications.

EDUCATION
Sanjivani University (Kopargaon)
B.Tech. Computer Science and Engineering (2024 - 2028)

ACHIEVEMENTS AND ACTIVITIES
• Mastercard Cybersecurity virtual experience program on Forage
• Shortlisted at the inter-college stage of Smart India Hackathon for Phase 2.
• Participated in a national-level conference and a workshop.
• MongoDB Certification
• Digital 101 Journey – FutureSkills Prime (NASSCOM)
• NPTEL – Introduction to Python Programming`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sarvesh_Makarand_Nirhali_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.showToast('CV text file downloaded!', 'success');
  }

  // ---------------------------------------------------------------------------
  // Toast Notifications
  // ---------------------------------------------------------------------------
  showToast(text: string, type: 'success' | 'info' | 'warning' | 'error' = 'success', duration = 3800): void {
    const id = ++this.toastCounter;
    this.toasts.update((current) => [...current, { id, text, type }]);

    setTimeout(() => {
      this.toasts.update((current) => current.filter((t) => t.id !== id));
    }, duration);
  }

  dismissToast(id: number): void {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }
}
