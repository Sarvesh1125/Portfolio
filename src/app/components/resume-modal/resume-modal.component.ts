import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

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
            <span>Sarvesh Makarand Nirhali — Resume (1-Page Print Ready)</span>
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
            <h1>Sarvesh Makarand Nirhali</h1>
            <p class="cv-contact-line">
              +91 88306 53287 &nbsp;|&nbsp;
              <a href="mailto:saraveshnirhali@gmail.com">saraveshnirhali@gmail.com</a> &nbsp;|&nbsp;
              <a href="https://linkedin.com/in/sarvesh-nirhali" target="_blank" rel="noopener noreferrer">linkedin.com/in/sarvesh-nirhali</a> &nbsp;|&nbsp;
              <a href="https://github.com/Sarvesh1125" target="_blank" rel="noopener noreferrer">github.com/Sarvesh1125</a>
              <br />
              <a class="cv-portfolio-link" href="https://portfolio-virid-eight-12.vercel.app/" target="_blank" rel="noopener noreferrer">https://portfolio-virid-eight-12.vercel.app/</a>
              &nbsp;|&nbsp; Ahmednagar, India
            </p>
          </div>

          <div class="cv-section">
            <h2>Summary</h2>
            <p class="cv-summary-text">
              Full-stack engineer with hands-on experience building and shipping React + TypeScript + Node.js applications end-to-end.
              Comfortable owning the entire product lifecycle - from system architecture and API design to AI/LLM integrations and database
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
                GeneGuard | React, TypeScript, Node.js, Express.js, PostgreSQL, FastAPI, LightGBM, SHAP
              </div>
              <ul class="cv-dash-list">
                <li>Built full-stack platform for hereditary disease risk assessment with React, Node.js, FastAPI and PostgreSQL.</li>
                <li>Integrated a predictive model using LightGBM with SHAP to explain predictions.</li>
                <li>Built APIs for family medical history, disease-risk assessment and user data management.</li>
                <li>Added PDF/QR code health reports, multi-language and data storage capabilities.</li>
              </ul>
            </div>

            <div class="cv-entry">
              <div class="cv-project-line">
                SecureSupply AI (SupplyGuard) | React, TypeScript, Node.js, Express.js, FastAPI, PostgreSQL, Gemini AI
              </div>
              <ul class="cv-dash-list">
                <li>Built Supply Chain monitoring dashboard for monitoring disruptions and revenue risks.</li>
                <li>Integrated Gemini AI API for suggesting recovery measures for supply chain problems.</li>
                <li>Built back-end APIs and connected front-end with PostgreSQL.</li>
                <li>Generated interactive visuals on effects of supply chain disruptions.</li>
              </ul>
            </div>

            <div class="cv-entry">
              <div class="cv-project-line">
                EdTech MVP Concept | Next.js, Node.js, PostgreSQL, AWS S3, Generative AI
              </div>
              <ul class="cv-dash-list">
                <li>Designed an EdTech platform with login, courses and learning functionalities.</li>
                <li>Utilized AWS S3 storage for media files and incorporated AI-based quiz generation.</li>
                <li>Plan to add database support for students, instructors and admin users, notifications.</li>
              </ul>
            </div>
          </div>

          <div class="cv-section">
            <h2>Education</h2>
            <div class="cv-entry">
              <div class="cv-entry-head">
                <strong>Sanjivani University</strong>
                <em>Kopargaon</em>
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
        max-width: 850px;
        height: 92vh;
        max-height: 92vh;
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
        padding: 30px 42px;
        font-family: 'Times New Roman', Times, Georgia, serif;
        line-height: 1.3;
        text-align: left;
      }
      .cv-header {
        text-align: center;
        margin-bottom: 8px;
      }
      .cv-header h1 {
        font-family: 'Times New Roman', Times, Georgia, serif;
        font-size: 23px;
        font-weight: 700;
        color: #000000;
        margin: 0 0 4px 0;
        letter-spacing: 0.2px;
      }
      .cv-contact-line {
        font-size: 11.5px;
        color: #111111;
        line-height: 1.45;
        margin: 0;
      }
      .cv-contact-line a {
        color: #111111;
        text-decoration: none;
      }
      .cv-contact-line a.cv-portfolio-link {
        color: #1d4ed8;
        text-decoration: underline;
      }
      .cv-contact-line a:hover {
        text-decoration: underline;
      }
      .cv-section {
        padding: 0;
        margin: 8px 0 0 0;
      }
      .cv-section h2 {
        font-family: 'Times New Roman', Times, Georgia, serif;
        font-variant: small-caps;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.5px;
        color: #000000;
        border-bottom: 1px solid #000000;
        padding-bottom: 1px;
        margin: 0 0 4px 0;
      }
      .cv-summary-text {
        font-size: 11.5px;
        color: #111111;
        margin: 0;
        line-height: 1.32;
        text-align: left;
      }
      .cv-skills-list {
        list-style: none;
        padding-left: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 1.5px;
      }
      .cv-skills-list li {
        font-size: 11.2px;
        color: #111111;
        line-height: 1.3;
      }
      .cv-entry {
        margin-bottom: 6px;
      }
      .cv-entry:last-child {
        margin-bottom: 0;
      }
      .cv-entry-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 11.8px;
        color: #000000;
      }
      .cv-date-plain {
        font-size: 11.5px;
        font-style: normal;
        color: #111111;
      }
      .cv-entry-sub {
        font-style: italic;
        font-size: 11.5px;
        color: #111111;
        margin-bottom: 2px;
      }
      .cv-project-line {
        font-size: 11.6px;
        color: #000000;
        margin-bottom: 1px;
      }
      .cv-bullets {
        list-style-type: disc;
        padding-left: 22px;
        margin: 1px 0 2px 0;
      }
      .cv-bullets li {
        font-size: 11.2px;
        color: #111111;
        margin-bottom: 1px;
        line-height: 1.3;
      }
      .cv-dash-list {
        list-style: none;
        padding-left: 4px;
        margin: 1px 0 2px 0;
      }
      .cv-dash-list li {
        font-size: 11.2px;
        color: #111111;
        margin-bottom: 1px;
        line-height: 1.3;
      }
      .cv-dash-list li::before {
        content: '- ';
      }

      @media print {
        .modal-overlay {
          position: static !important;
          display: block !important;
          width: 100% !important;
          height: auto !important;
          padding: 0 !important;
          background: #ffffff !important;
          backdrop-filter: none !important;
          overflow: visible !important;
          opacity: 1 !important;
          visibility: visible !important;
        }
        .resume-modal-shell {
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
          max-height: none !important;
          border: none !important;
          box-shadow: none !important;
          background: #ffffff !important;
          overflow: visible !important;
          display: block !important;
        }
        .resume-toolbar {
          display: none !important;
        }
        .resume-paper {
          overflow: visible !important;
          padding: 0 !important;
          height: auto !important;
          font-size: 10pt !important;
          line-height: 1.24 !important;
        }
        .cv-header h1 {
          font-size: 20pt !important;
        }
        .cv-contact-line {
          font-size: 9pt !important;
        }
        .cv-section {
          margin-top: 6pt !important;
          break-inside: avoid;
        }
        .cv-section h2 {
          font-size: 10pt !important;
        }
        .cv-summary-text,
        .cv-skills-list li,
        .cv-entry-head,
        .cv-date-plain,
        .cv-entry-sub,
        .cv-project-line,
        .cv-bullets li,
        .cv-dash-list li {
          font-size: 9pt !important;
          line-height: 1.23 !important;
        }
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

  printPdf(): void {
    window.print();
  }
}
