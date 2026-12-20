import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Flush any pending GitHub API calls fired by ngOnInit if present
    httpTesting.match(() => true).forEach((req) => req.flush([]));
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render Sarvesh Nirhali headline and CV experience', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Sarvesh Nirhali');
    expect(compiled.textContent).toContain('Ethara AI');
    expect(compiled.textContent).toContain('GeneGuard');
  });

  it('should filter projects by category and search query', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.selectedProjectCategory.set('cloud-web');
    expect(app.filteredProjects().map((p) => p.id)).toEqual(['edtech-mvp']);

    app.selectedProjectCategory.set('all');
    app.projectSearchQuery.set('LightGBM');
    expect(app.filteredProjects().map((p) => p.id)).toEqual(['geneguard']);
  });

  it('should filter skills by category and search query', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.selectedSkillCategory.set('ai');
    expect(app.filteredSkills().length).toBeGreaterThan(0);
    expect(app.filteredSkills().every((s) => s.category === 'ai')).toBe(true);

    app.selectedSkillCategory.set('all');
    app.skillSearchQuery.set('Flutter');
    expect(app.filteredSkills().length).toBe(1);
    expect(app.filteredSkills()[0].name).toContain('Flutter');
  });

  it('should execute interactive terminal commands and handle errors', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.terminalInput = 'experience';
    app.executeTerminalCommand();
    const lastEntry = app.terminalEntries()[app.terminalEntries().length - 1];
    expect(lastEntry.isError).toBeFalsy();
    expect(lastEntry.output.join(' ')).toContain('Ethara AI');

    app.terminalInput = 'unknowncmd';
    app.executeTerminalCommand();
    const errEntry = app.terminalEntries()[app.terminalEntries().length - 1];
    expect(errEntry.isError).toBe(true);
  });

  it('should validate contact form and dispatch valid submission via ContactService', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    // Invalid empty submit
    app.submitContactForm();
    expect(app.contactFormErrors.name).toBeTruthy();
    expect(app.contactFormErrors.email).toBeTruthy();

    // Valid submit
    app.contactFormData = {
      name: 'Recruiter Name',
      email: 'recruiter@company.com',
      inquiryType: 'Internship / Full-Time Role',
      subject: 'Full-Stack Role',
      message: 'We reviewed your GeneGuard and Ethara AI work and would like to connect.',
      honeypot: ''
    };
    app.submitContactForm();

    const req = httpTesting.expectOne('https://formsubmit.co/ajax/sarvesh.work18@gmail.com');
    expect(req.request.method).toBe('POST');
    expect(req.request.body instanceof FormData).toBe(true);
    expect((req.request.body as FormData).get('email')).toBe('recruiter@company.com');
    req.flush({ success: 'true', message: 'Sent' });

    expect(app.contactSubmitBanner()?.ok).toBe(true);
    expect(app.isSubmittingForm()).toBe(false);
  });

  it('should reset submitting state cleanly when email relay fails', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.contactFormData = {
      name: 'Recruiter Name',
      email: 'recruiter@company.com',
      inquiryType: 'General Inquiry',
      subject: 'Hello',
      message: 'Testing error recovery so spinner never gets stuck.',
      honeypot: ''
    };
    app.submitContactForm();

    const req = httpTesting.expectOne('https://formsubmit.co/ajax/sarvesh.work18@gmail.com');
    req.flush({ success: 'false', message: 'Form needs activation' });

    expect(app.isSubmittingForm()).toBe(false);
    expect(app.contactSubmitBanner()?.ok).toBe(false);
    expect(app.contactSubmitBanner()?.fallbackPayload).toBeTruthy();
  });

  it('should include Completed Education till 12th in timeline', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app.timeline.some((t) => t.title.includes('Completed Education till 12th'))).toBe(true);
  });

  it('should open and close project modal with simulator tab and resume modal', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const geneGuard = app.projects.find((p) => p.id === 'geneguard')!;

    app.openProjectModal(geneGuard, 'demo');
    expect(app.activeProjectModal()?.id).toBe('geneguard');
    expect(app.activeModalTab()).toBe('demo');

    app.closeProjectModal();
    expect(app.activeProjectModal()).toBeNull();

    app.openResumeModal();
    fixture.detectChanges();
    expect(app.isResumeModalOpen()).toBe(true);
    const host = fixture.nativeElement as HTMLElement;
    const pdfIframe = host.querySelector('iframe.pdf-viewer-frame') as HTMLIFrameElement | null;
    const downloadLink = host.querySelector('a[download="Sarvesh_Makarand_Nirhali_Resume.pdf"]');
    expect(pdfIframe).toBeTruthy();
    expect(downloadLink).toBeTruthy();

    app.closeResumeModal();
    expect(app.isResumeModalOpen()).toBe(false);
  });

  it('should include Mastercard Forage certification and support Winter/Christmas controls', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(
      app.certifications.some((c) => c.title.includes('Mastercard Cybersecurity'))
    ).toBe(true);

    expect(app.snowfallEnabled()).toBe(true);
    app.toggleSnowfall();
    expect(app.snowfallEnabled()).toBe(false);

    app.terminalInput = 'xmas';
    app.executeTerminalCommand();
    expect(app.snowfallEnabled()).toBe(true);
    expect(app.currentAccent()).toBe('festive');
  });
});
