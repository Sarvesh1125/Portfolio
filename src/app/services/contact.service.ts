import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, timeout } from 'rxjs/operators';
import { PORTFOLIO_CONFIG } from '../config/portfolio.config';
import { ContactResponse, ContactSubmission, SentInquiryRecord } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly historyKey = 'sarvesh_portfolio_sent_inquiries';
  private readonly requestTimeoutMs = 8000;

  readonly sentHistory = signal<SentInquiryRecord[]>(this.loadHistory());

  getActiveProviderLabel(): string {
    const { provider, web3formsAccessKey, formspreeEndpoint } = PORTFOLIO_CONFIG.email;
    if (provider === 'web3forms' && web3formsAccessKey) return 'Web3Forms Direct API';
    if (provider === 'formspree' && formspreeEndpoint) return 'Formspree Direct API';
    return 'FormSubmit Live Email Relay';
  }

  sendInquiry(payload: ContactSubmission): Observable<ContactResponse> {
    if (payload.honeypot && payload.honeypot.trim().length > 0) {
      return of({
        ok: true,
        provider: 'honeypot-filter',
        message: 'Submission filtered.'
      });
    }

    const { provider, web3formsAccessKey, formspreeEndpoint, formsubmitEndpoint, recipientEmail } =
      PORTFOLIO_CONFIG.email;

    if (provider === 'web3forms' && web3formsAccessKey.trim()) {
      return this.sendViaWeb3Forms(payload, web3formsAccessKey.trim());
    }

    if (provider === 'formspree' && formspreeEndpoint.trim()) {
      return this.sendViaFormspree(payload, formspreeEndpoint.trim());
    }

    return this.sendViaFormSubmit(payload, formsubmitEndpoint, recipientEmail);
  }

  private sendViaFormSubmit(
    payload: ContactSubmission,
    endpoint: string,
    recipientEmail: string
  ): Observable<ContactResponse> {
    const headers = new HttpHeaders({
      Accept: 'application/json'
    });

    const formData = new FormData();
    formData.append('name', payload.name);
    formData.append('email', payload.email);
    formData.append('inquiry_type', payload.inquiryType);
    formData.append('subject', `[Portfolio - ${payload.inquiryType}] ${payload.subject}`);
    formData.append('message', payload.message);
    formData.append('_subject', `Portfolio Inquiry from ${payload.name}: ${payload.subject}`);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    formData.append('_honey', '');

    return this.http
      .post<{ success?: boolean | string; message?: string }>(endpoint, formData, { headers })
      .pipe(
        timeout(this.requestTimeoutMs),
        map((res) => {
          const success = res?.success === true || res?.success === 'true';
          if (success) {
            this.recordInquiry(payload, 'FormSubmit');
            return {
              ok: true,
              provider: 'FormSubmit',
              message: `Delivered to ${recipientEmail}!`
            };
          }
          const rawMsg = res?.message || '';
          const isWebServerOrActivation =
            rawMsg.toLowerCase().includes('activat') ||
            rawMsg.toLowerCase().includes('web server') ||
            rawMsg.toLowerCase().includes('html files');

          return {
            ok: false,
            provider: 'FormSubmit',
            needsActivationHint: isWebServerOrActivation,
            canDirectFormSubmit: true,
            message: isWebServerOrActivation
              ? `FormSubmit requires one-time activation or blocked this tunnel origin. Click "Send via FormSubmit" below to deliver & activate (${recipientEmail}).`
              : rawMsg || 'Email relay returned an unexpected response.'
          };
        }),
        catchError((err) => {
          const isTimeout = err?.name === 'TimeoutError';
          const rawMsg = (err?.error?.message || err?.message || '').toString();
          return of({
            ok: false,
            provider: 'FormSubmit',
            needsActivationHint: true,
            canDirectFormSubmit: true,
            message: isTimeout
              ? `Email relay timed out after 8s on this connection. Click "Send via FormSubmit" or "Open Email Client" below.`
              : rawMsg.toLowerCase().includes('activat')
                ? `Check ${recipientEmail} (and Spam) to activate FormSubmit, or click "Send via FormSubmit" below.`
                : `AJAX relay was blocked on this host/tunnel. Click "Send via FormSubmit" or "Open Email Client" below.`
          });
        })
      );
  }

  /**
   * Standard HTML POST fallback to https://formsubmit.co/<recipientEmail>.
   * Works even on devtunnels/localhost and triggers FormSubmit's initial activation email.
   */
  submitViaStandardFormPost(payload: ContactSubmission): void {
    if (!this.isBrowser) return;

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = `https://formsubmit.co/${encodeURIComponent(PORTFOLIO_CONFIG.email.recipientEmail)}`;
    form.target = '_blank';
    form.style.display = 'none';

    const fields: Record<string, string> = {
      name: payload.name,
      email: payload.email,
      inquiry_type: payload.inquiryType,
      subject: `[Portfolio - ${payload.inquiryType}] ${payload.subject}`,
      message: payload.message,
      _subject: `Portfolio Inquiry from ${payload.name}: ${payload.subject}`,
      _template: 'table',
      _captcha: 'false'
    };

    Object.entries(fields).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
    this.recordInquiry(payload, 'FormSubmit Direct');
  }

  private sendViaWeb3Forms(payload: ContactSubmission, accessKey: string): Observable<ContactResponse> {
    const body = {
      access_key: accessKey,
      name: payload.name,
      email: payload.email,
      subject: `[Portfolio - ${payload.inquiryType}] ${payload.subject}`,
      message: payload.message,
      from_name: 'Sarvesh Nirhali Portfolio'
    };

    return this.http
      .post<{ success: boolean; message?: string }>('https://api.web3forms.com/submit', body)
      .pipe(
        timeout(this.requestTimeoutMs),
        map((res) => {
          if (res?.success) {
            this.recordInquiry(payload, 'Web3Forms');
            return {
              ok: true,
              provider: 'Web3Forms',
              message: 'Message delivered directly to Sarvesh’s inbox!'
            };
          }
          return {
            ok: false,
            provider: 'Web3Forms',
            message: res?.message || 'Web3Forms rejected the request.'
          };
        }),
        catchError(() =>
          of({
            ok: false,
            provider: 'Web3Forms',
            message: 'Unable to reach Web3Forms right now. Please try direct email.'
          })
        )
      );
  }

  private sendViaFormspree(payload: ContactSubmission, endpoint: string): Observable<ContactResponse> {
    const headers = new HttpHeaders({ Accept: 'application/json' });
    return this.http
      .post<{ ok?: boolean }>(endpoint, payload, { headers })
      .pipe(
        timeout(this.requestTimeoutMs),
        map(() => {
          this.recordInquiry(payload, 'Formspree');
          return {
            ok: true,
            provider: 'Formspree',
            message: 'Message delivered directly to Sarvesh’s inbox!'
          };
        }),
        catchError(() =>
          of({
            ok: false,
            provider: 'Formspree',
            message: 'Unable to reach Formspree right now. Please try direct email.'
          })
        )
      );
  }

  buildMailtoUrl(payload: ContactSubmission): string {
    const subject = encodeURIComponent(`[${payload.inquiryType}] ${payload.subject}`);
    const body = encodeURIComponent(
      `Hi Sarvesh,\n\n${payload.message}\n\nBest regards,\n${payload.name} (${payload.email})`
    );
    return `mailto:${PORTFOLIO_CONFIG.email.recipientEmail}?subject=${subject}&body=${body}`;
  }

  private recordInquiry(payload: ContactSubmission, provider: string): void {
    if (!this.isBrowser) return;
    const entry: SentInquiryRecord = {
      id: `${Date.now()}`,
      name: payload.name,
      subject: payload.subject,
      inquiryType: payload.inquiryType,
      timestamp: new Date().toLocaleString(),
      provider
    };
    const next = [entry, ...this.sentHistory()].slice(0, 5);
    this.sentHistory.set(next);
    try {
      localStorage.setItem(this.historyKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }

  private loadHistory(): SentInquiryRecord[] {
    if (!this.isBrowser) return [];
    try {
      const raw = localStorage.getItem(this.historyKey);
      return raw ? (JSON.parse(raw) as SentInquiryRecord[]) : [];
    } catch {
      return [];
    }
  }
}
