import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_CONFIG } from '../../config/portfolio.config';

@Component({
  selector: 'app-resume-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" [class.open]="isOpen" (click)="close.emit()">
      <div
        *ngIf="isOpen"
        class="resume-modal-shell glass-card"
        (click)="$event.stopPropagation()"
        role="dialog"
        aria-modal="true"
        aria-label="Sarvesh Makarand Nirhali Resume"
      >
        <div class="resume-toolbar no-print">
          <div class="resume-toolbar-title">
            <i class="fa-solid fa-file-pdf"></i>
            <span>{{ profile.fullName }} — Curriculum Vitae</span>
          </div>
          <div class="resume-toolbar-actions">
            <button type="button" class="btn btn-primary btn-sm" (click)="printPdf()">
              <i class="fa-solid fa-print"></i> Save as PDF / Print
            </button>
            <button type="button" class="btn btn-glass btn-sm" (click)="downloadTxt.emit()">
              <i class="fa-solid fa-download"></i> Download .txt
            </button>
            <button type="button" class="modal-close-btn inline-close" (click)="close.emit()" aria-label="Close Resume">
              &times;
            </button>
          </div>
        </div>

        <div class="resume-paper" id="printableResume">
          <div class="cv-header">
            <h1>{{ profile.fullName }}</h1>
            <p class="cv-contact-line">
              <a [href]="'mailto:' + profile.email">{{ profile.email }}</a> &nbsp;|&nbsp;
              <a [href]="profile.linkedinUrl" target="_blank" rel="noopener noreferrer">linkedin.com/in/sarvesh-nirhali</a> &nbsp;|&nbsp;
              <a [href]="profile.githubUrl" target="_blank" rel="noopener noreferrer">github.com/Sarvesh1125</a>
              <br />
              {{ profile.location }}
            </p>
          </div>

          <div class="cv-section">
            <h2>Summary</h2>
            <p class="cv-summary-text">
              Full-stack engineer with hands-on experience building and shipping React + TypeScript + Node.js applications end-to-end.
              Comfortable owning the entire product lifecycle — from system architecture and API design to AI/LLM integrations and database
              management. Experienced collaborating with UX/UI designers and driving MVP delivery in fast-paced environments. Backed by
              real internship experience, national hackathon wins, and production-deployed projects.
            </p>
          </div>

          <div class="cv-section">
            <h2>Technical Skills</h2>
            <ul class="cv-skills-list">
              <li><strong>Frontend:</strong> React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Design, Mobile-First Development</li>
              <li><strong>Mobile:</strong> Flutter (Android &amp; iOS), Android Development</li>
              <li><strong>Backend:</strong> Node.js, Express.js, FastAPI, Python, REST APIs, System Design, Scalable Architecture</li>
              <li><strong>AI &amp; LLM:</strong> Generative AI Integration (Gemini AI), LLM APIs, LLMOps, LLM Evaluation, AI-powered feature development, Vibe Coding</li>
              <li><strong>Databases:</strong> PostgreSQL, Drizzle ORM, DBMS, Neon Serverless</li>
              <li><strong>Cloud &amp; DevOps:</strong> AWS (EC2, Lambda, S3), Cloud Computing, Cloud Security, Deployment Pipelines</li>
              <li><strong>UI/UX &amp; Design:</strong> Figma, Canva, Accessible UI, Component Libraries</li>
              <li><strong>Tools:</strong> Git, GitHub, Replit, Google Analytics, Google Search Console</li>
            </ul>
          </div>

          <div class="cv-section">
            <h2>Experience</h2>
            <div class="cv-entry">
              <div class="cv-entry-head">
                <strong>Ethara AI</strong>
                <span class="cv-date-plain">6 February 2026 - 12 May 2026</span>
              </div>
              <div class="cv-entry-sub">LLM Post Training Intern</div>
              <ul class="cv-bullets">
                <li>Supported LLM post-training workflows, including data preparation and model evaluation.</li>
              </ul>
            </div>
          </div>

          <div class="cv-section">
            <h2>Projects</h2>
            <div class="cv-entry">
              <div class="cv-project-line">
                <strong>GeneGuard</strong> | <em>React, TypeScript, Node.js, Express.js, PostgreSQL, FastAPI, LightGBM, SHAP</em>
              </div>
              <ul class="cv-bullets">
                <li>Led full-stack architecture for a production-deployed AI health platform — React + TypeScript frontend, Node.js + FastAPI backend, PostgreSQL (Neon Serverless) with Drizzle ORM.</li>
                <li>Designed and integrated a LightGBM-based AI prediction engine with SHAP explainability — exposing results via clean REST APIs consumed by the frontend.</li>
                <li>Built scalable, secure backend APIs for multi-generational medical tree creation and hereditary disease risk assessment with real user traffic.</li>
                <li>Implemented PDF + QR Digital Health Passport generation, multilingual support, and privacy-focused storage — shipped and hosted for real users.</li>
                <li>Collaborated directly with UX designer on Figma prototypes, translating designs into polished, accessible, mobile-first React components.</li>
              </ul>
            </div>

            <div class="cv-entry">
              <div class="cv-project-line">
                <strong>SecureSupply AI (SupplyGuard)</strong> | <em>React, TypeScript, Node.js, Express.js, FastAPI, PostgreSQL, Gemini AI</em>
              </div>
              <ul class="cv-bullets">
                <li>Architected and built the full stack for a real-time supply chain intelligence platform — React/TypeScript frontend, Node.js + FastAPI backend, PostgreSQL (Neon Serverless).</li>
                <li>Integrated Gemini AI (LLM) for AI-powered recovery strategy recommendations — designed the LLM prompt pipeline, API layer, and frontend rendering end-to-end.</li>
                <li>Built an interactive real-time dashboard with ripple-effect simulation visualisations for disruption monitoring and revenue risk analysis across global supply chains.</li>
                <li>Engineered scalable REST APIs and full-stack data pipelines with performance, security, and code quality as primary constraints.</li>
              </ul>
            </div>

            <div class="cv-entry">
              <div class="cv-project-line">
                <strong>EdTech MVP Concept</strong> | <em>Next.js, Node.js, PostgreSQL, AWS S3, Generative AI</em>
              </div>
              <ul class="cv-bullets">
                <li>Designed and prototyped an EdTech platform MVP in Next.js with server-side rendering, user authentication, and a course delivery pipeline backed by Node.js APIs.</li>
                <li>Integrated AWS S3 for media storage and prototyped an AI-powered quiz generation feature using a Generative AI API with LLM evaluation loops.</li>
                <li>Architected a real-time notification system and scalable DBMS schema supporting multi-role access (student, instructor, admin) with cloud-deployed backend.</li>
              </ul>
            </div>
          </div>

          <div class="cv-section">
            <h2>Education</h2>
            <div class="cv-entry">
              <div class="cv-entry-head">
                <strong>Sanjivani University</strong>
                <span class="cv-date-plain">Kopargaon</span>
              </div>
              <div class="cv-entry-head">
                <em>B.Tech. Computer Science and Engineering</em>
                <em>2024 - 2028</em>
              </div>
            </div>
          </div>

          <div class="cv-section">
            <h2>Achievements and Activities</h2>
            <ul class="cv-bullets">
              <li>Shortlisted at the inter-college stage of Smart India Hackathon for Phase 2.</li>
              <li>Participated in a national-level conference and a workshop.</li>
              <li>MongoDB Certification</li>
              <li>Digital 101 Journey – FutureSkills Prime (NASSCOM)</li>
              <li>NPTEL – Introduction to Python Programming</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .resume-modal-shell {
        width: 100%;
        max-width: 860px;
        height: 90vh;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        background: var(--bg-tertiary);
        border: 1px solid var(--border-accent);
        overflow: hidden;
      }
      .resume-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        padding: 12px 20px;
        background: rgba(0, 0, 0, 0.28);
        border-bottom: 1px solid var(--border-subtle);
        flex-shrink: 0;
      }
      .resume-toolbar-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        color: var(--text-primary);
        font-size: 0.92rem;
      }
      .resume-toolbar-title i {
        color: var(--accent-cyan);
      }
      .resume-toolbar-actions {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .btn-sm {
        padding: 7px 14px;
        font-size: 0.82rem;
      }
      .inline-close {
        position: static;
        margin-left: 6px;
      }
      .resume-paper {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        background: #ffffff;
        color: #111111;
        padding: 36px 46px;
        font-family: 'Times New Roman', Times, Georgia, serif;
        line-height: 1.38;
        text-align: left;
      }
      .cv-header {
        text-align: center;
        margin-bottom: 10px;
      }
      .cv-header h1 {
        font-family: 'Times New Roman', Times, Georgia, serif;
        font-size: 1.95rem;
        font-weight: 700;
        color: #000000;
        margin: 0 0 4px 0;
        letter-spacing: 0.2px;
      }
      .cv-contact-line {
        font-size: 0.84rem;
        color: #111111;
        line-height: 1.45;
        margin: 0;
      }
      .cv-contact-line a {
        color: #111111;
        text-decoration: none;
      }
      .cv-contact-line a:hover {
        text-decoration: underline;
      }
      .cv-section {
        padding: 0;
        margin: 12px 0 0 0;
      }
      .cv-section h2 {
        font-family: 'Times New Roman', Times, Georgia, serif;
        font-variant: small-caps;
        font-size: 0.96rem;
        font-weight: 600;
        letter-spacing: 0.5px;
        color: #000000;
        border-bottom: 1px solid #000000;
        padding-bottom: 2px;
        margin: 0 0 6px 0;
      }
      .cv-summary-text {
        font-size: 0.84rem;
        color: #111111;
        margin: 0;
        text-align: left;
      }
      .cv-skills-list {
        list-style: none;
        padding-left: 10px;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .cv-skills-list li {
        font-size: 0.83rem;
        color: #111111;
      }
      .cv-entry {
        margin-bottom: 8px;
      }
      .cv-entry-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 0.86rem;
        color: #000000;
      }
      .cv-date-plain {
        font-size: 0.84rem;
        font-style: normal;
        color: #111111;
      }
      .cv-entry-sub {
        font-style: italic;
        font-size: 0.84rem;
        color: #111111;
        margin-bottom: 2px;
      }
      .cv-project-line {
        font-size: 0.86rem;
        color: #000000;
        margin-bottom: 2px;
      }
      .cv-project-line em {
        font-style: italic;
        font-weight: 400;
      }
      .cv-bullets {
        padding-left: 20px;
        margin: 2px 0 4px 0;
      }
      .cv-bullets li {
        font-size: 0.83rem;
        color: #111111;
        margin-bottom: 2px;
      }
      @media (max-width: 640px) {
        .resume-paper {
          padding: 20px 18px;
        }
      }
    `
  ]
})
export class ResumeModalComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() downloadTxt = new EventEmitter<void>();

  readonly profile = PORTFOLIO_CONFIG.profile;

  printPdf(): void {
    window.print();
  }
}
