import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SecurityPostureWidgetComponent } from '../security-posture-widget/security-posture-widget.component';

interface ThreatItem {
  vector: string;
  category: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  impact: string;
  mitigation: string;
  status: string;
}

@Component({
  selector: 'app-security-audit',
  standalone: true,
  imports: [CommonModule, RouterModule, SecurityPostureWidgetComponent],
  templateUrl: './security-audit.component.html',
  styleUrls: ['./security-audit.component.css']
})
export class SecurityAuditComponent {
  public selectedFilter: string = 'ALL';

  public threatModels: ThreatItem[] = [
    {
      vector: 'Cross-Site Scripting (Stored / Reflected XSS)',
      category: 'AppSec',
      severity: 'HIGH',
      impact: 'Session hijacking, DOM injection, credential theft',
      mitigation: 'Angular context-aware sanitization, SafeUrlPipe URL validation, strict CSP script-src, and zero innerHTML / document.write sinks.',
      status: 'VERIFIED'
    },
    {
      vector: 'Unauthorized Data Modification / IDOR',
      category: 'CloudSec',
      severity: 'CRITICAL',
      impact: 'Arbitrary database modification, resume tampering, data wiping',
      mitigation: 'Granular Firestore & Storage Security Rules validating Firebase Auth JWT tokens, email verification, and admin custom claims.',
      status: 'VERIFIED'
    },
    {
      vector: 'Privilege Escalation via Client Storage Tampering',
      category: 'AppSec',
      severity: 'HIGH',
      impact: 'Bypassing client-side route guards, accessing admin controls',
      mitigation: 'Eliminated vulnerable localStorage / sessionStorage flags; privileges tied cryptographically to server-side auth token claims.',
      status: 'VERIFIED'
    },
    {
      vector: 'Malicious File Upload & MIME Spoofing',
      category: 'CloudSec',
      severity: 'MEDIUM',
      impact: 'Web shell execution, server-side payload injection',
      mitigation: 'Storage security rules strictly enforcing PDF contentType and size limit (< 5MB), locked strictly behind verified admin claim.',
      status: 'VERIFIED'
    },
    {
      vector: 'Contact Form Bot Spam & DoS Flooding',
      category: 'AppSec',
      severity: 'MEDIUM',
      impact: 'Database quota exhaustion, false lead flooding',
      mitigation: 'Google reCAPTCHA v3 score evaluation, invisible honeypot trap field, and minimum submission duration velocity thresholding.',
      status: 'VERIFIED'
    },
    {
      vector: 'Supply Chain & Dependency Vulnerabilities',
      category: 'DevSecOps',
      severity: 'MEDIUM',
      impact: 'Downstream exploit execution via outdated NPM packages',
      mitigation: 'Weekly automated Dependabot vulnerability PRs, GitHub Actions CodeQL AST semantic scanning, and CI npm audit enforcement.',
      status: 'VERIFIED'
    },
    {
      vector: 'Man-in-the-Middle (MitM) & Protocol Downgrade',
      category: 'Network',
      severity: 'HIGH',
      impact: 'Network eavesdropping, credential sniffing, session hijacking',
      mitigation: 'HTTP-to-HTTPS forced 301 redirects, HSTS preload header (max-age=31536000), COOP and CORP isolation headers.',
      status: 'VERIFIED'
    }
  ];

  public get filteredThreats(): ThreatItem[] {
    if (this.selectedFilter === 'ALL') {
      return this.threatModels;
    }
    return this.threatModels.filter(t => t.severity === this.selectedFilter);
  }

  public setFilter(filter: string): void {
    this.selectedFilter = filter;
  }
}
