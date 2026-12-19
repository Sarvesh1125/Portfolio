import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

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
        aria-label="Sarvesh Makarand Nirhali Resume PDF"
      >
        <div class="resume-toolbar no-print">
          <div class="resume-toolbar-title">
            <i class="fa-solid fa-file-pdf"></i>
            <span>Sarvesh_Makarand_Nirhali_Resume.pdf</span>
          </div>
          <div class="resume-toolbar-actions">
            <a
              [href]="pdfPath"
              download="Sarvesh_Makarand_Nirhali_Resume.pdf"
              class="btn btn-primary btn-sm"
            >
              <i class="fa-solid fa-download"></i> Download PDF
            </a>
            <button type="button" class="btn btn-glass btn-sm" (click)="printPdf()">
              <i class="fa-solid fa-print"></i> Print PDF
            </button>
            <a
              [href]="pdfPath"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline btn-sm"
            >
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Tab
            </a>
            <button
              type="button"
              class="modal-close-btn inline-close"
              (click)="close.emit()"
              aria-label="Close Resume"
            >
              &times;
            </button>
          </div>
        </div>

        <div class="pdf-viewer-container">
          <iframe
            #pdfFrame
            [src]="pdfSafeUrl"
            title="Sarvesh Makarand Nirhali Resume PDF"
            class="pdf-viewer-frame"
          ></iframe>
          <div class="pdf-mobile-bar">
            <span>Having trouble viewing inline on mobile?</span>
            <a [href]="pdfPath" target="_blank" rel="noopener noreferrer">Open Full PDF &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .resume-modal-shell {
        width: 100%;
        max-width: 920px;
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
        flex-wrap: wrap;
        gap: 8px;
      }
      .btn-sm {
        padding: 7px 14px;
        font-size: 0.82rem;
        text-decoration: none;
      }
      .inline-close {
        position: static;
        margin-left: 6px;
      }
      .pdf-viewer-container {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        background: #1e293b;
      }
      .pdf-viewer-frame {
        flex: 1;
        width: 100%;
        height: 100%;
        border: none;
        background: #ffffff;
      }
      .pdf-mobile-bar {
        display: none;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 10px 16px;
        background: rgba(0, 0, 0, 0.35);
        border-top: 1px solid var(--border-subtle);
        font-size: 0.8rem;
        color: var(--text-secondary);
      }
      .pdf-mobile-bar a {
        color: var(--accent-cyan);
        font-weight: 600;
        text-decoration: none;
      }
      @media (max-width: 768px) {
        .pdf-mobile-bar {
          display: flex;
        }
      }
    `
  ]
})
export class ResumeModalComponent {
  private readonly sanitizer = inject(DomSanitizer);

  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() downloadTxt = new EventEmitter<void>();

  @ViewChild('pdfFrame') pdfFrameRef?: ElementRef<HTMLIFrameElement>;

  readonly pdfPath = 'Sarvesh_Makarand_Nirhali_Resume.pdf';
  readonly pdfSafeUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `${this.pdfPath}#view=FitH`
  );

  printPdf(): void {
    const iframe = this.pdfFrameRef?.nativeElement;
    try {
      if (iframe?.contentWindow) {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        return;
      }
    } catch {
      // Fallback below if browser PDF plugin restricts programmatic iframe printing
    }
    window.open(this.pdfPath, '_blank', 'noopener,noreferrer');
  }
}
