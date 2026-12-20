import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectDemoType } from '../../models/portfolio.models';

interface ShapFactor {
  label: string;
  impact: number;
}

interface EdTechQuestion {
  q: string;
  options: string[];
  answerIndex: number;
}

@Component({
  selector: 'app-project-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="demo-shell">
      <div class="demo-header-bar">
        <span class="demo-live-pill">
          <span class="demo-dot"></span> Interactive Architecture Simulator
        </span>
        <span class="demo-hint">Simulated client-side engine mirroring production workflows</span>
      </div>

      <!-- 1. GENEGUARD SIMULATOR -->
      <div *ngIf="demoType === 'geneguard'" class="demo-body">
        <div class="demo-controls-row">
          <div class="demo-field">
            <label>Family History Factors (Toggle):</label>
            <div class="demo-chip-group">
              <button
                type="button"
                class="demo-chip"
                [class.active]="ggDiabetes()"
                (click)="ggDiabetes.set(!ggDiabetes())"
              >
                Type-2 Diabetes (Parent)
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="ggHypertension()"
                (click)="ggHypertension.set(!ggHypertension())"
              >
                Hypertension (2 Gen)
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="ggCardio()"
                (click)="ggCardio.set(!ggCardio())"
              >
                Early Cardiac Marker
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="ggActiveLifestyle()"
                (click)="ggActiveLifestyle.set(!ggActiveLifestyle())"
              >
                Preventive Lifestyle (-Risk)
              </button>
            </div>
          </div>

          <div class="demo-lang-switch">
            <label>Passport Language:</label>
            <div class="demo-chip-group">
              <button
                type="button"
                class="demo-chip small"
                [class.active]="ggLang() === 'en'"
                (click)="ggLang.set('en')"
              >
                EN
              </button>
              <button
                type="button"
                class="demo-chip small"
                [class.active]="ggLang() === 'hi'"
                (click)="ggLang.set('hi')"
              >
                हिंदी
              </button>
              <button
                type="button"
                class="demo-chip small"
                [class.active]="ggLang() === 'mr'"
                (click)="ggLang.set('mr')"
              >
                मराठी
              </button>
            </div>
          </div>
        </div>

        <div class="demo-split-grid">
          <div class="demo-panel">
            <div class="panel-title-row">
              <span>LightGBM Risk Prediction + SHAP Attribution</span>
              <strong class="risk-score" [class.high]="ggScore() >= 65">{{ ggScore() }}% Risk</strong>
            </div>
            <div class="shap-list">
              <div *ngFor="let f of ggShapFactors()" class="shap-row">
                <span class="shap-label">{{ f.label }}</span>
                <div class="shap-bar-track">
                  <div
                    class="shap-bar-fill"
                    [class.negative]="f.impact < 0"
                    [style.width.%]="Math.min(Math.abs(f.impact) * 3.2, 100)"
                  ></div>
                </div>
                <span class="shap-val">{{ f.impact > 0 ? '+' : '' }}{{ f.impact }}%</span>
              </div>
            </div>
          </div>

          <div class="demo-panel passport-card">
            <div class="passport-top">
              <div>
                <div class="passport-badge">QR DIGITAL HEALTH PASSPORT</div>
                <h5>{{ ggPassportLabels().title }}</h5>
                <p class="passport-meta">{{ ggPassportLabels().status }}: {{ ggScore() }}% ({{ ggRiskBand() }})</p>
              </div>
              <div class="qr-matrix" aria-label="QR Code Preview">
                <span *ngFor="let cell of qrPattern" [class.on]="cell === 1"></span>
              </div>
            </div>
            <div class="passport-footer">
              <span><i class="fa-solid fa-shield-halved"></i> Neon PostgreSQL Encrypted</span>
              <span><i class="fa-solid fa-file-pdf"></i> PDF Ready</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. SECURESUPPLY AI (SUPPLYGUARD) SIMULATOR -->
      <div *ngIf="demoType === 'supplyguard'" class="demo-body">
        <div class="demo-controls-row">
          <div class="demo-field">
            <label>Simulate Disruption Event:</label>
            <div class="demo-chip-group">
              <button
                type="button"
                class="demo-chip"
                [class.active]="sgScenario() === 'normal'"
                (click)="sgScenario.set('normal')"
              >
                Nominal Operations
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="sgScenario() === 'port'"
                (click)="sgScenario.set('port')"
              >
                Port Congestion (+72h)
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="sgScenario() === 'supplier'"
                (click)="sgScenario.set('supplier')"
              >
                Tier-2 Supplier Outage
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="sgScenario() === 'tariff'"
                (click)="sgScenario.set('tariff')"
              >
                Raw Material Spike
              </button>
            </div>
          </div>
        </div>

        <div class="ripple-chain">
          <div *ngFor="let node of sgNodes(); let last = last" class="ripple-node-wrap">
            <div class="ripple-node" [ngClass]="'state-' + node.status">
              <span class="node-tier">{{ node.tier }}</span>
              <strong>{{ node.name }}</strong>
              <span class="node-health">{{ node.health }}% Health</span>
            </div>
            <i *ngIf="!last" class="fa-solid fa-arrow-right ripple-arrow"></i>
          </div>
        </div>

        <div class="demo-panel ai-recovery-box">
          <div class="panel-title-row">
            <span><i class="fa-solid fa-sparkles"></i> Gemini AI Recovery Strategy Pipeline</span>
            <strong class="risk-score" [class.high]="sgScenario() !== 'normal'">
              Revenue at Risk: {{ sgRevenueRisk() }}
            </strong>
          </div>
          <ul class="recovery-list">
            <li *ngFor="let step of sgRecommendations()">
              <i class="fa-solid fa-circle-check"></i> {{ step }}
            </li>
          </ul>
        </div>
      </div>

      <!-- 3. EDTECH MVP SIMULATOR -->
      <div *ngIf="demoType === 'edtech'" class="demo-body">
        <div class="demo-controls-row">
          <div class="demo-field">
            <label>RBAC Role View:</label>
            <div class="demo-chip-group">
              <button
                type="button"
                class="demo-chip"
                [class.active]="edRole() === 'student'"
                (click)="edRole.set('student')"
              >
                Student
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="edRole() === 'instructor'"
                (click)="edRole.set('instructor')"
              >
                Instructor
              </button>
              <button
                type="button"
                class="demo-chip"
                [class.active]="edRole() === 'admin'"
                (click)="edRole.set('admin')"
              >
                Admin
              </button>
            </div>
          </div>

          <div class="demo-field">
            <label>AI Quiz Topic:</label>
            <div class="demo-chip-group">
              <button
                type="button"
                class="demo-chip small"
                [class.active]="edTopic() === 'nextjs'"
                (click)="selectEdTopic('nextjs')"
              >
                Next.js SSR
              </button>
              <button
                type="button"
                class="demo-chip small"
                [class.active]="edTopic() === 'dbms'"
                (click)="selectEdTopic('dbms')"
              >
                PostgreSQL & S3
              </button>
            </div>
          </div>
        </div>

        <div class="demo-split-grid">
          <div class="demo-panel">
            <div class="panel-title-row">
              <span>AI Quiz Generator ({{ edRole() | uppercase }})</span>
              <span class="eval-badge">LLM Eval: 96% Pass</span>
            </div>
            <p class="quiz-question">{{ edCurrentQuiz().q }}</p>
            <div class="quiz-options">
              <button
                type="button"
                *ngFor="let opt of edCurrentQuiz().options; let idx = index"
                class="quiz-opt-btn"
                [class.selected]="edSelectedOption() === idx"
                [class.correct]="edSelectedOption() !== null && idx === edCurrentQuiz().answerIndex"
                [class.wrong]="
                  edSelectedOption() === idx && idx !== edCurrentQuiz().answerIndex
                "
                (click)="edSelectedOption.set(idx)"
              >
                {{ opt }}
              </button>
            </div>
          </div>

          <div class="demo-panel">
            <div class="panel-title-row">
              <span>Pipeline Telemetry</span>
              <span class="eval-badge">AWS S3 + Realtime</span>
            </div>
            <ul class="recovery-list">
              <li><i class="fa-solid fa-user-shield"></i> Role Scope: {{ edRolePermissions() }}</li>
              <li><i class="fa-solid fa-cloud"></i> Media Bucket: s3://edtech-mvp-lectures/hls/</li>
              <li><i class="fa-solid fa-check-double"></i> LLM Eval Loop: Grounding 0.97 • Clarity 0.95</li>
              <li><i class="fa-solid fa-bell"></i> Notification Bus: WebSocket Active</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .demo-shell {
        margin-top: 20px;
        border: 1px solid var(--border-accent);
        border-radius: 14px;
        background: rgba(0, 242, 254, 0.03);
        padding: 16px;
      }
      .demo-header-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 14px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border-subtle);
      }
      .demo-live-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.78rem;
        font-weight: 700;
        color: var(--accent-cyan);
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      .demo-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent-green);
        box-shadow: 0 0 8px var(--accent-green);
      }
      .demo-hint {
        font-size: 0.76rem;
        color: var(--text-muted);
      }
      .demo-controls-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 14px;
      }
      .demo-field label,
      .demo-lang-switch label {
        display: block;
        font-size: 0.78rem;
        color: var(--text-muted);
        margin-bottom: 6px;
        font-weight: 600;
      }
      .demo-chip-group {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .demo-chip {
        padding: 5px 11px;
        font-size: 0.78rem;
        border-radius: 999px;
        border: 1px solid var(--border-subtle);
        background: var(--bg-glass-card);
        color: var(--text-secondary);
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .demo-chip.active {
        background: var(--gradient-primary);
        color: #050811;
        border-color: transparent;
        font-weight: 700;
      }
      .demo-split-grid {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 12px;
      }
      .demo-panel {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        padding: 12px;
      }
      .panel-title-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        font-size: 0.8rem;
        font-weight: 600;
        margin-bottom: 10px;
        color: var(--text-primary);
      }
      .risk-score {
        color: var(--accent-green);
        font-family: var(--font-code);
      }
      .risk-score.high {
        color: #f59e0b;
      }
      .shap-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .shap-row {
        display: grid;
        grid-template-columns: 110px 1fr 44px;
        align-items: center;
        gap: 8px;
        font-size: 0.75rem;
      }
      .shap-label {
        color: var(--text-secondary);
      }
      .shap-bar-track {
        height: 6px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 999px;
        overflow: hidden;
      }
      .shap-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #f59e0b, #ef4444);
        border-radius: 999px;
      }
      .shap-bar-fill.negative {
        background: linear-gradient(90deg, #10b981, #06b6d4);
      }
      .shap-val {
        text-align: right;
        font-family: var(--font-code);
        color: var(--text-primary);
      }
      .passport-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
      }
      .passport-top {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        align-items: center;
      }
      .passport-badge {
        font-size: 0.65rem;
        letter-spacing: 0.8px;
        color: var(--accent-cyan);
        font-weight: 700;
        margin-bottom: 4px;
      }
      .passport-top h5 {
        font-size: 0.92rem;
        margin-bottom: 4px;
      }
      .passport-meta {
        font-size: 0.78rem;
        color: var(--text-secondary);
      }
      .qr-matrix {
        display: grid;
        grid-template-columns: repeat(5, 8px);
        gap: 2px;
        padding: 6px;
        background: #ffffff;
        border-radius: 6px;
        flex-shrink: 0;
      }
      .qr-matrix span {
        width: 8px;
        height: 8px;
        background: #e2e8f0;
      }
      .qr-matrix span.on {
        background: #0f172a;
      }
      .passport-footer {
        display: flex;
        justify-content: space-between;
        font-size: 0.72rem;
        color: var(--text-muted);
        border-top: 1px solid var(--border-subtle);
        padding-top: 8px;
      }
      .ripple-chain {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 12px;
      }
      .ripple-node-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        min-width: 115px;
      }
      .ripple-node {
        flex: 1;
        padding: 10px;
        border-radius: 10px;
        border: 1px solid var(--border-subtle);
        background: rgba(255, 255, 255, 0.03);
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 0.76rem;
      }
      .ripple-node.state-ok {
        border-color: rgba(16, 185, 129, 0.45);
      }
      .ripple-node.state-warn {
        border-color: rgba(245, 158, 11, 0.55);
        background: rgba(245, 158, 11, 0.08);
      }
      .ripple-node.state-crit {
        border-color: rgba(239, 68, 68, 0.6);
        background: rgba(239, 68, 68, 0.1);
      }
      .node-tier {
        font-size: 0.66rem;
        color: var(--text-muted);
        text-transform: uppercase;
      }
      .node-health {
        font-family: var(--font-code);
        color: var(--accent-cyan);
      }
      .ripple-arrow {
        color: var(--text-muted);
        font-size: 0.8rem;
      }
      .recovery-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: 0.8rem;
        color: var(--text-secondary);
      }
      .recovery-list i {
        color: var(--accent-green);
        margin-right: 6px;
      }
      .eval-badge {
        font-size: 0.7rem;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.15);
        color: var(--accent-green);
      }
      .quiz-question {
        font-size: 0.84rem;
        color: var(--text-primary);
        margin-bottom: 10px;
        font-weight: 500;
      }
      .quiz-options {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .quiz-opt-btn {
        text-align: left;
        padding: 7px 10px;
        border-radius: 8px;
        border: 1px solid var(--border-subtle);
        background: rgba(255, 255, 255, 0.03);
        color: var(--text-secondary);
        font-size: 0.78rem;
        cursor: pointer;
      }
      .quiz-opt-btn.correct {
        border-color: #10b981;
        background: rgba(16, 185, 129, 0.15);
        color: var(--text-primary);
      }
      .quiz-opt-btn.wrong {
        border-color: #ef4444;
        background: rgba(239, 68, 68, 0.15);
      }
      :host-context([data-theme="light"]) .demo-shell {
        background: #f8fafc;
        border-color: rgba(15, 23, 42, 0.15);
      }
      :host-context([data-theme="light"]) .demo-panel,
      :host-context([data-theme="light"]) .ripple-node,
      :host-context([data-theme="light"]) .quiz-opt-btn,
      :host-context([data-theme="light"]) .demo-chip {
        background: #ffffff;
        border-color: rgba(15, 23, 42, 0.14);
        color: #1e293b;
      }
      :host-context([data-theme="light"]) .demo-chip.active {
        color: #ffffff;
      }
      :host-context([data-theme="light"]) .shap-bar-track {
        background: #e2e8f0;
      }
      @media (max-width: 720px) {
        .demo-split-grid {
          grid-template-columns: 1fr;
        }
        .ripple-arrow {
          display: none;
        }
      }
    `
  ]
})
export class ProjectDemoComponent {
  @Input({ required: true }) demoType!: ProjectDemoType;

  protected readonly Math = Math;

  // GeneGuard signals
  readonly ggDiabetes = signal(true);
  readonly ggHypertension = signal(false);
  readonly ggCardio = signal(false);
  readonly ggActiveLifestyle = signal(true);
  readonly ggLang = signal<'en' | 'hi' | 'mr'>('en');

  readonly qrPattern = [
    1, 1, 1, 0, 1,
    1, 0, 1, 1, 0,
    1, 1, 0, 1, 1,
    0, 1, 1, 0, 1,
    1, 0, 1, 1, 1
  ];

  readonly ggScore = computed(() => {
    let base = 22;
    if (this.ggDiabetes()) base += 24;
    if (this.ggHypertension()) base += 18;
    if (this.ggCardio()) base += 26;
    if (this.ggActiveLifestyle()) base -= 12;
    return Math.min(Math.max(base, 10), 94);
  });

  readonly ggRiskBand = computed(() => {
    const score = this.ggScore();
    if (score >= 65) return 'Elevated';
    if (score >= 40) return 'Moderate';
    return 'Low';
  });

  readonly ggShapFactors = computed<ShapFactor[]>(() => [
    { label: 'Parent Diabetes', impact: this.ggDiabetes() ? 24 : 0 },
    { label: '2-Gen Hypertension', impact: this.ggHypertension() ? 18 : 0 },
    { label: 'Cardiac Marker', impact: this.ggCardio() ? 26 : 0 },
    { label: 'Preventive Habits', impact: this.ggActiveLifestyle() ? -12 : 4 }
  ]);

  readonly ggPassportLabels = computed(() => {
    switch (this.ggLang()) {
      case 'hi':
        return { title: 'डिजिटल हेल्थ पासपोर्ट', status: 'वंशानुगत जोखिम स्कोर' };
      case 'mr':
        return { title: 'डिजिटल हेल्थ पासपोर्ट', status: 'आनुवंशिक जोखीम स्कोअर' };
      default:
        return { title: 'Digital Health Passport', status: 'Hereditary Risk Index' };
    }
  });

  // SupplyGuard signals
  readonly sgScenario = signal<'normal' | 'port' | 'supplier' | 'tariff'>('port');

  readonly sgNodes = computed(() => {
    switch (this.sgScenario()) {
      case 'port':
        return [
          { tier: 'Tier-2', name: 'Raw Silicon', health: 96, status: 'ok' },
          { tier: 'Tier-1', name: 'Assembly Hub', health: 88, status: 'ok' },
          { tier: 'Transit', name: 'Port West', health: 42, status: 'crit' },
          { tier: 'Retail', name: 'Fulfillment', health: 61, status: 'warn' }
        ];
      case 'supplier':
        return [
          { tier: 'Tier-2', name: 'Raw Silicon', health: 28, status: 'crit' },
          { tier: 'Tier-1', name: 'Assembly Hub', health: 54, status: 'warn' },
          { tier: 'Transit', name: 'Port West', health: 72, status: 'warn' },
          { tier: 'Retail', name: 'Fulfillment', health: 64, status: 'warn' }
        ];
      case 'tariff':
        return [
          { tier: 'Tier-2', name: 'Raw Silicon', health: 68, status: 'warn' },
          { tier: 'Tier-1', name: 'Assembly Hub', health: 74, status: 'warn' },
          { tier: 'Transit', name: 'Port West', health: 91, status: 'ok' },
          { tier: 'Retail', name: 'Fulfillment', health: 79, status: 'warn' }
        ];
      default:
        return [
          { tier: 'Tier-2', name: 'Raw Silicon', health: 98, status: 'ok' },
          { tier: 'Tier-1', name: 'Assembly Hub', health: 96, status: 'ok' },
          { tier: 'Transit', name: 'Port West', health: 95, status: 'ok' },
          { tier: 'Retail', name: 'Fulfillment', health: 99, status: 'ok' }
        ];
    }
  });

  readonly sgRevenueRisk = computed(() => {
    switch (this.sgScenario()) {
      case 'port':
        return '$1.42M / wk';
      case 'supplier':
        return '$2.85M / wk';
      case 'tariff':
        return '$680K / wk';
      default:
        return '$0 (Nominal)';
    }
  });

  readonly sgRecommendations = computed(() => {
    switch (this.sgScenario()) {
      case 'port':
        return [
          'Reroute 40% high-margin SKUs via air-sea hybrid corridor to cut delay by 48h.',
          'Activate regional safety buffer stock at Distribution Hub B.',
          'Notify downstream enterprise SLA accounts with revised ETA telemetry.'
        ];
      case 'supplier':
        return [
          'Shift 65% purchase orders to pre-qualified backup vendor in Tier-2 Pool.',
          'Throttle non-critical SKU assembly to preserve core silicon inventory.',
          'Trigger automated FastAPI + Neon alert webhook to procurement leads.'
        ];
      case 'tariff':
        return [
          'Lock short-term spot contracts with secondary supplier region.',
          'Rebalance BOM allocation across low-duty fulfillment zones.',
          'Run margin sensitivity check on Q3 contract renewals.'
        ];
      default:
        return [
          'All tiers operating within nominal latency thresholds.',
          'Continue passive telemetry polling across PostgreSQL event streams.'
        ];
    }
  });

  // EdTech MVP signals
  readonly edRole = signal<'student' | 'instructor' | 'admin'>('student');
  readonly edTopic = signal<'nextjs' | 'dbms'>('nextjs');
  readonly edSelectedOption = signal<number | null>(null);

  selectEdTopic(topic: 'nextjs' | 'dbms'): void {
    this.edTopic.set(topic);
    this.edSelectedOption.set(null);
  }

  readonly edCurrentQuiz = computed<EdTechQuestion>(() => {
    if (this.edTopic() === 'dbms') {
      return {
        q: 'Which AWS S3 + PostgreSQL pattern best secures multi-role course videos in the EdTech MVP?',
        options: [
          'Store raw MP4 binary blobs inside PostgreSQL rows',
          'Store objects in private AWS S3 and issue short-lived pre-signed URLs after RBAC check',
          'Make the entire S3 bucket public-read with predictable filenames'
        ],
        answerIndex: 1
      };
    }
    return {
      q: 'Why does the EdTech MVP use Next.js Server-Side Rendering (SSR) for course catalogs?',
      options: [
        'Faster initial content paint, dynamic SEO indexing, and session-aware hydration',
        'To disable client-side routing completely',
        'To bypass REST API authentication'
      ],
      answerIndex: 0
    };
  });

  readonly edRolePermissions = computed(() => {
    switch (this.edRole()) {
      case 'instructor':
        return 'Create Courses, Upload to S3, Review AI Quiz Eval';
      case 'admin':
        return 'Full RBAC Audit, User Management, System Telemetry';
      default:
        return 'Enroll Courses, Attempt AI Quizzes, Receive Live Alerts';
    }
  });
}
