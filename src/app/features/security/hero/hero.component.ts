import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../services/data.service';
import { AdminService } from '../../../services/admin.service';
import { openSafeExternalLink } from '../../../core/utils/safe-url';
import { openFileSafely } from '../../../utils/safe-open';
import { AnalyticsService } from '../../../core/services/analytics.service';
import { SecurityPostureWidgetComponent } from '../../../components/security-posture-widget/security-posture-widget.component';

interface SecurityCard {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

@Component({
  selector: 'app-security-hero',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SecurityPostureWidgetComponent],
  template: `
    <div class="sec-hero-container">
      <div class="hero-grid">
        <div class="hero-content">
          <div class="badge-cyber">
            <i class="fas fa-shield-alt"></i> CYBERSECURITY STUDENT | INTERESTED IN SECURITY RESEARCH &amp; ANALYSIS
          </div>
          <h1 class="hero-title">
            Protecting Applications &amp; Infrastructure Through Continuous Learning, Securing Digital Assets, and Ethical Hacking. <br>
            Keeping <span class="highlight-cyan">{{ currentTypedText() }}</span><span class="typing-cursor" aria-hidden="true">|</span> Safe, One Bug at a Time
          </h1>
          <div class="hero-bio">
            <p class="hero-description">
              Hi, I'm <strong class="text-white">Sumit Jaiswal</strong>, a Cybersecurity Student and Security Enthusiast with hands-on experience in Security Operations (SOC), Vulnerability Assessment, and Security Research. As a Cyber Security Intern at <strong class="text-white">Redynox</strong> and <strong class="text-white">Skill Set Go Edutech</strong>, I focus on identifying vulnerabilities, analyzing threats, strengthening system defenses, and exploring secure backend and database practices.
            </p>
            <p class="hero-description hero-sub-desc">
              Passionate about both Offensive and Defensive Security, I continuously build practical expertise across Web Application Security, System Hardening, and Threat Analysis through dedicated security labs, penetration testing environments, and real-world cybersecurity projects. My goal is to grow as a cybersecurity professional while helping engineer safer and more resilient digital systems.
            </p>
            <div class="focus-section">
              <span class="focus-title"><i class="fas fa-crosshairs"></i> What I Enjoy Working On:</span>
              <div class="focus-tags">
                <span class="focus-tag"><i class="fas fa-shield-virus"></i> Vulnerability Assessment &amp; Penetration Testing (VAPT)</span>
                <span class="focus-tag"><i class="fas fa-globe"></i> Web Application Security Testing</span>
                <span class="focus-tag"><i class="fas fa-satellite-dish"></i> Security Monitoring &amp; Incident Analysis (SOC)</span>
                <span class="focus-tag"><i class="fas fa-database"></i> Secure Database &amp; Backend Security</span>
                <span class="focus-tag"><i class="fas fa-bug"></i> OWASP Top 10 Research</span>
                <span class="focus-tag"><i class="fas fa-tools"></i> Security Automation &amp; Custom Tool Development</span>
              </div>
            </div>
          </div>
          <div class="hero-actions">
            <a routerLink="/security/certifications" class="btn btn-cyber-primary">
              <i class="fas fa-bug"></i> Security Projects &amp; Writeups
            </a>
            <a routerLink="/security/projects" class="btn btn-cyber-secondary">
              <i class="fas fa-certificate"></i> View Certifications
            </a>
            <a routerLink="/security/tools" class="btn btn-cyber-outline">
              <i class="fas fa-tools"></i> Security Tools
            </a>

            <!-- Resume Split Button / Dropdown -->
            <div class="resume-wrapper">
              <div class="btn btn-cyber-outline btn-split">
                <div class="btn-split-main" (click)="downloadResume()" title="Download Resume">
                  <i class="fas fa-file-download"></i> Resume
                </div>
                <div class="btn-split-divider" *ngIf="adminService.isAdmin$ | async"></div>
                <div class="btn-split-icon" (click)="toggleDropdown()" title="Admin Resume Options" *ngIf="adminService.isAdmin$ | async">
                  <i class="fas fa-ellipsis-v"></i>
                </div>
              </div>

              <!-- Dropdown Menu (Admin Only) -->
              <div class="resume-dropdown" *ngIf="dropdownOpen && (adminService.isAdmin$ | async)">
                <button (click)="triggerUpload()">
                  <i class="fas fa-upload"></i> Upload PDF
                </button>
                <button (click)="previewResume()" [disabled]="!resumeUrl" [class.disabled]="!resumeUrl">
                  <i class="fas fa-eye"></i> Preview
                </button>
                <button (click)="deleteResume()" [disabled]="!resumeUrl" [class.disabled]="!resumeUrl" class="delete-btn">
                  <i class="fas fa-trash"></i> Delete
                </button>
              </div>
              
              <!-- Hidden File Input -->
              <input type="file" #fileInput (change)="onFileSelected($event)" accept="application/pdf" style="display: none;">
            </div>

            <!-- Preview button for visitors when resume exists -->
            <button class="btn btn-cyber-secondary" *ngIf="resumeUrl" (click)="previewResume()" title="Preview Resume in New Tab">
              <i class="fas fa-eye"></i> Preview
            </button>
          </div>

          <div class="status-box">
            <div class="status-item">
              <span class="status-dot"></span>
              <span class="status-text">Active CTF Player &amp; Security Researcher</span>
            </div>

          </div>
        </div>

      </div>

      <!-- Security Specializations -->
      <div class="specializations-section">
        <h2 class="section-heading"><i class="fas fa-user-shield"></i> Security Domains</h2>
        <div class="spec-grid">
          <div class="spec-card" *ngFor="let item of specializations">
            <div class="spec-icon"><i [class]="item.icon"></i></div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <div class="spec-tags">
              <span *ngFor="let t of item.tags" class="tag">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Live Client & Edge Security Posture Verification -->
      <div class="posture-section-wrapper">
        <app-security-posture-widget></app-security-posture-widget>
      </div>
    </div>
  `,
  styles: [`
    .posture-section-wrapper {
      margin-top: 3.5rem;
      animation: fadeInUp 0.8s ease-out;
    }
    .sec-hero-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1.5rem 1rem 4rem;
      color: #00ff66;
      font-family: 'Courier New', Courier, monospace;
      background: radial-gradient(ellipse at top, rgba(0, 255, 102, 0.05) 0%, transparent 50%);
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1fr;
      max-width: 900px;
      margin: 0 auto 3.5rem;
      gap: 2.5rem;
      align-items: center;
      text-align: left;
      animation: fadeInUp 0.8s ease-out;
    }
    @media (max-width: 900px) {
      .hero-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
    .badge-cyber {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(0, 255, 102, 0.1);
      border: 1px solid rgba(0, 255, 102, 0.4);
      color: #00ff66;
      padding: 0.35rem 0.8rem;
      border-radius: 4px;
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      margin-bottom: 1rem;
      animation: cyberGlow 2s ease-in-out infinite;
    }
    .hero-title {
      font-size: clamp(1.6rem, 5vw, 2.6rem);
      font-weight: 700;
      line-height: 1.25;
      color: #ffffff;
      margin-bottom: 1rem;
      font-family: system-ui, sans-serif;
      word-break: break-word;
      text-shadow: 0 0 30px rgba(0, 240, 255, 0.3);
    }
    .highlight-cyan {
      color: #00f0ff;
      text-shadow: 0 0 20px rgba(0, 240, 255, 0.6), 0 0 40px rgba(0, 240, 255, 0.3);
      animation: cyanGlow 3s ease-in-out infinite;
    }
    .typing-cursor {
      display: inline-block;
      color: #00f0ff;
      font-weight: 300;
      margin-left: 2px;
      margin-right: 3px;
      animation: cursorBlink 0.9s infinite;
      vertical-align: baseline;
      text-shadow: 0 0 10px rgba(0, 240, 255, 0.8);
    }
    @keyframes cursorBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    .hero-bio {
      margin-bottom: 1.6rem;
    }
    .hero-description {
      font-size: 0.98rem;
      line-height: 1.65;
      color: #94a3b8;
      margin-bottom: 0.85rem;
      font-family: system-ui, sans-serif;
    }
    .hero-sub-desc {
      color: #cbd5e1;
    }
    .focus-section {
      margin-top: 1.1rem;
      padding: 1rem 1.1rem;
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(0, 255, 102, 0.25);
      border-radius: 8px;
      backdrop-filter: blur(6px);
    }
    .focus-title {
      font-size: 0.82rem;
      font-weight: 700;
      color: #00ff66;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: system-ui, sans-serif;
    }
    .focus-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
    }
    .focus-tag {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.35rem 0.75rem;
      background: rgba(0, 240, 255, 0.07);
      border: 1px solid rgba(0, 240, 255, 0.25);
      border-radius: 20px;
      font-size: 0.82rem;
      color: #e2e8f0;
      font-family: system-ui, sans-serif;
      transition: all 0.25s ease;
    }
    .focus-tag i {
      color: #00f0ff;
      font-size: 0.78rem;
    }
    .focus-tag:hover {
      background: rgba(0, 240, 255, 0.16);
      border-color: #00f0ff;
      color: #ffffff;
      transform: translateY(-1px);
      box-shadow: 0 2px 10px rgba(0, 240, 255, 0.25);
    }
    .text-white { color: #ffffff; }
    .hero-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
      margin-bottom: 1.8rem;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.65rem 1.1rem;
      border-radius: 6px;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      font-family: system-ui, sans-serif;
      position: relative;
      overflow: hidden;
    }
    .btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
      transition: left 0.5s;
    }
    .btn:hover::before {
      left: 100%;
    }
    .btn-cyber-primary {
      background: linear-gradient(135deg, #00ff66 0%, #00cc52 100%);
      color: #050505;
      box-shadow: 0 0 15px rgba(0, 255, 102, 0.4), 0 0 30px rgba(0, 255, 102, 0.2);
    }
    .btn-cyber-primary:hover {
      background: linear-gradient(135deg, #00cc52 0%, #00a842 100%);
      transform: translateY(-2px);
      box-shadow: 0 0 25px rgba(0, 255, 102, 0.6), 0 0 40px rgba(0, 255, 102, 0.3);
    }
    .btn-cyber-secondary {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: #00f0ff;
      border: 1px solid rgba(0, 240, 255, 0.4);
    }
    .btn-cyber-secondary:hover {
      background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
      transform: translateY(-2px);
      box-shadow: 0 0 20px rgba(0, 240, 255, 0.3);
    }
    .btn-cyber-outline {
      background: transparent;
      color: #00ff66;
      border: 1px solid rgba(0, 255, 102, 0.3);
    }
    .btn-cyber-outline:hover {
      background: rgba(0, 255, 102, 0.15);
      border-color: rgba(0, 255, 102, 0.5);
      box-shadow: 0 0 15px rgba(0, 255, 102, 0.3);
    }

    /* Resume Split Button & Dropdown */
    .resume-wrapper {
      position: relative;
      display: inline-block;
    }
    .btn-split {
      display: inline-flex;
      align-items: center;
      padding: 0;
      overflow: hidden;
    }
    .btn-split-main {
      padding: 0.75rem 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .btn-split-divider {
      width: 1px;
      height: 22px;
      background: rgba(0, 255, 102, 0.3);
    }
    .btn-split-icon {
      padding: 0.75rem 0.75rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .btn-split-icon:hover {
      background: rgba(0, 255, 102, 0.2);
    }
    .resume-dropdown {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      background: rgba(3, 7, 18, 0.95);
      backdrop-filter: blur(10px);
      border: 1px solid #1e293b;
      border-radius: 6px;
      box-shadow: 0 10px 25px rgba(0, 255, 102, 0.15), 0 0 20px rgba(0, 255, 102, 0.1);
      z-index: 100;
      min-width: 150px;
      overflow: hidden;
      animation: slideDown 0.2s ease-out;
    }
    .resume-dropdown button {
      width: 100%;
      padding: 0.7rem 1rem;
      background: transparent;
      border: none;
      color: #cbd5e1;
      font-size: 0.85rem;
      font-family: system-ui, sans-serif;
      text-align: left;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      transition: all 0.2s;
    }
    .resume-dropdown button:hover {
      background: rgba(0, 255, 102, 0.1);
      color: #00ff66;
      padding-left: 1.2rem;
    }
    .resume-dropdown button.delete-btn:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
    }
    .resume-dropdown button.disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .status-box {
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid #1e293b;
      padding: 1rem;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .status-item {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.88rem;
      color: #cbd5e1;
      font-family: system-ui, sans-serif;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      background: #00ff66;
      border-radius: 50%;
      box-shadow: 0 0 8px #00ff66;
    }
    .cyber-icon {
      color: #f59e0b;
    }
    .terminal-card {
      background: #030712;
      border: 1px solid #1f2937;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0, 255, 102, 0.1);
      overflow: hidden;
    }
    .terminal-top {
      background: #111827;
      padding: 0.6rem 1rem;
      display: flex;
      align-items: center;
      border-bottom: 1px solid #1f2937;
    }
    .term-dots {
      display: flex;
      gap: 6px;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
    .d-red { background: #ef4444; }
    .d-yellow { background: #f59e0b; }
    .d-green { background: #10b981; }
    .term-title {
      margin-left: 1rem;
      font-size: 0.78rem;
      color: #6b7280;
    }
    .terminal-content {
      padding: 1.25rem;
      min-height: 240px;
      max-height: 320px;
      overflow-y: auto;
      font-size: 0.88rem;
      line-height: 1.5;
    }
    .term-line {
      margin-bottom: 0.4rem;
      color: #d1d5db;
    }
    .term-input-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .prompt-symbol {
      color: #00ff66;
      font-weight: bold;
    }
    .term-input {
      background: transparent;
      border: none;
      outline: none;
      color: #00ff66;
      font-family: inherit;
      font-size: inherit;
      flex: 1;
    }
    .specializations-section {
      margin-top: 3rem;
      border-top: 1px solid #1f2937;
      padding-top: 3rem;
      animation: fadeInUp 0.8s ease-out 0.2s backwards;
    }
    .section-heading {
      font-size: 1.5rem;
      color: #f3f4f6;
      font-family: system-ui, sans-serif;
      margin-bottom: 1.8rem;
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .spec-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .spec-card {
      background: linear-gradient(135deg, rgba(11, 17, 32, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%);
      border: 1px solid #1e293b;
      padding: 1.75rem;
      border-radius: 8px;
      font-family: system-ui, sans-serif;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
    }
    .spec-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, #00ff66, transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }
    .spec-card:hover {
      border-color: #00ff66;
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(0, 255, 102, 0.2), 0 0 30px rgba(0, 255, 102, 0.1);
    }
    .spec-card:hover::before {
      opacity: 1;
    }
    .spec-icon {
      font-size: 1.75rem;
      color: #00ff66;
      margin-bottom: 1rem;
      text-shadow: 0 0 20px rgba(0, 255, 102, 0.5);
    }
    .spec-card h3 {
      font-size: 1.15rem;
      color: #f3f4f6;
      margin-bottom: 0.5rem;
    }
    .spec-card p {
      color: #94a3b8;
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 1rem;
    }
    .spec-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .tag {
      background: rgba(0, 255, 102, 0.1);
      color: #00ff66;
      font-size: 0.72rem;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      border: 1px solid rgba(0, 255, 102, 0.2);
      transition: all 0.2s;
    }
    .tag:hover {
      background: rgba(0, 255, 102, 0.2);
      border-color: rgba(0, 255, 102, 0.4);
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes cyberGlow {
      0%, 100% {
        box-shadow: 0 0 5px rgba(0, 255, 102, 0.3);
      }
      50% {
        box-shadow: 0 0 15px rgba(0, 255, 102, 0.5);
      }
    }

    @keyframes cyanGlow {
      0%, 100% {
        text-shadow: 0 0 20px rgba(0, 240, 255, 0.6), 0 0 40px rgba(0, 240, 255, 0.3);
      }
      50% {
        text-shadow: 0 0 30px rgba(0, 240, 255, 0.8), 0 0 50px rgba(0, 240, 255, 0.4);
      }
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class SecurityHeroComponent implements OnInit, AfterViewChecked, OnDestroy {
  @ViewChild('terminalBody') terminalBody!: ElementRef;
  @ViewChild('terminalInput') terminalInput!: ElementRef;
  @ViewChild('fileInput') fileInput!: ElementRef;

  resumeUrl: string | null = null;
  dropdownOpen = false;

  // Typewriter effect phrases
  words: string[] = [
    'Websites & Data',
    'Web Applications',
    'Cloud & Networks',
    'APIs & Databases',
    'Digital Assets',
    'Critical Systems'
  ];
  currentWordIndex = 0;
  currentTypedText = signal('Websites & Data');
  isDeleting = false;
  private typingTimeout: any;

  currentInput = '';
  terminalHistory: string[] = [
    '<span style="color:#00ff66">[INIT]</span> Security Terminal v2.1 initialized',
    '<span style="color:#00f0ff">[INFO]</span> Target: Sumit Jaiswal Cybersecurity Profile',
    'Type <span style="color:#f59e0b">help</span> to list commands'
  ];

  specializations: SecurityCard[] = [
    {
      icon: 'fas fa-shield-virus',
      title: 'Vulnerability Assessment & Pentest',
      description: 'Web application and network penetration testing, OWASP Top 10 auditing, and remediation advisory.',
      tags: ['Burp Suite', 'Nmap', 'Metasploit', 'OWASP']
    },
    {
      icon: 'fas fa-search-location',
      title: 'Malware Analysis & Forensics',
      description: 'Static/dynamic binary analysis, network artifact extraction, memory dump inspection, and incident triage.',
      tags: ['Wireshark', 'Ghidra', 'Volatility', 'SIEM']
    },
    {
      icon: 'fas fa-terminal',
      title: 'Security Tool Development',
      description: 'Building custom recon scanners, log parsers, fuzzers, and automated security verification scripts.',
      tags: ['Python', 'Bash', 'Scapy', 'Regex']
    }
  ];

  constructor(
    private dataService: DataService,
    public adminService: AdminService,
    private analyticsService: AnalyticsService
  ) {}

  ngOnInit(): void {
    this.analyticsService.trackModeView('security');
    this.dataService.resume$.subscribe(url => {
      this.resumeUrl = url;
    });
    this.startTypewriter();
  }

  ngOnDestroy(): void {
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
    }
  }

  private startTypewriter(): void {
    const currentWord = this.words[this.currentWordIndex];
    const text = this.currentTypedText();

    let typingSpeed = this.isDeleting ? 40 : 85;

    if (!this.isDeleting && text === currentWord) {
      typingSpeed = 1800; // Pause after word completes
      this.isDeleting = true;
    } else if (this.isDeleting && text === '') {
      this.isDeleting = false;
      this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
      typingSpeed = 350; // Pause before starting next word
    } else {
      const nextText = this.isDeleting
        ? currentWord.substring(0, text.length - 1)
        : currentWord.substring(0, text.length + 1);
      this.currentTypedText.set(nextText);
    }

    this.typingTimeout = setTimeout(() => this.startTypewriter(), typingSpeed);
  }

  ngAfterViewChecked(): void {
    if (this.terminalBody) {
      this.terminalBody.nativeElement.scrollTop = this.terminalBody.nativeElement.scrollHeight;
    }
  }

  focusInput(): void {
    if (this.terminalInput) {
      this.terminalInput.nativeElement.focus();
    }
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  triggerUpload(): void {
    if (this.fileInput) {
      this.fileInput.nativeElement.click();
    }
    this.dropdownOpen = false;
  }

  async onFileSelected(event: any): Promise<void> {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Only PDF documents are allowed.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }

      try {
        await this.dataService.uploadResume(file);
        alert('🚀 Resume uploaded successfully to Storage! Live across all pages.');
      } catch (err) {
        console.error('Resume upload failed', err);
        alert('❌ Upload failed. Please verify admin authentication.');
      }
    }
  }

  downloadResume(): void {
    if (this.resumeUrl) {
      this.analyticsService.trackResumeDownload('security');
      if (this.resumeUrl.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = this.resumeUrl;
        a.download = 'Sumit_Jaiswal_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        openSafeExternalLink(this.resumeUrl);
      }
    } else {
      alert('Resume file is being updated. Please check back soon or contact me directly.');
    }
  }

  previewResume(): void {
    if (!this.resumeUrl) return;
    this.dropdownOpen = false;
    this.analyticsService.trackResumePreview('security');
    if (!openFileSafely(this.resumeUrl)) {
      openSafeExternalLink(this.resumeUrl);
    }
  }

  async deleteResume(): Promise<void> {
    if (confirm("Are you sure you want to delete the active resume?")) {
      await this.dataService.updateResume(null);
      this.dropdownOpen = false;
      alert("Resume deleted successfully.");
    }
  }

  handleInput(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.currentInput.trim()) {
      const cmd = this.currentInput.trim().toLowerCase();
      this.terminalHistory.push(`<span style="color:#00ff66">root&#64;portfolio:~#</span> ${this.currentInput}`);
      this.processCommand(cmd);
      this.currentInput = '';
    }
  }

  private processCommand(cmd: string): void {
    switch (cmd) {
      case 'help':
        this.terminalHistory.push('<span style="color:#38bdf8">Commands:</span> certs, tools, ctf, writeups, resume, clear');
        break;
      case 'certs':
        this.terminalHistory.push('Certifications: CompTIA Security+, CEH (in prep), TryHackMe Rank: Top 5%');
        break;
      case 'tools':
        this.terminalHistory.push('Tools: Custom Recon Scanner, Packet Sniffer, Hash Identifier, Subdomain Finder');
        break;
      case 'ctf':
        this.terminalHistory.push('CTF Platforms: TryHackMe, HackTheBox, OverTheWire, PicoCTF');
        break;
      case 'writeups':
        this.terminalHistory.push('Check the Security Projects & Writeups section for published walkthroughs.');
        break;
      case 'resume':
        this.downloadResume();
        break;
      case 'clear':
        this.terminalHistory = [];
        break;
      default:
        this.terminalHistory.push(`<span style="color:#ef4444">Command not found:</span> ${cmd}. Type "help"`);
    }
  }
}
