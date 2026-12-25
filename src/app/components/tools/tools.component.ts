import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Tool } from '../../services/data.service';
import { AdminService } from '../../services/admin.service';
import { AdminOnlyDirective } from '../../directives/admin-only.directive';

export interface SecurityToolItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'web' | 'network' | 'exploit' | 'password' | 'analysis';
  categoryTitle: string;
  level: number;
  levelLabel: string;
  icon: string;
  description: string;
  tags: string[];
  useCase: string;
  badgeColor?: string;
}

export interface SecurityCategoryGroup {
  id: string;
  title: string;
  icon: string;
  description: string;
  tools: SecurityToolItem[];
}

@Component({
  selector: 'app-tools',
  standalone: true,
  imports: [CommonModule, FormsModule, AdminOnlyDirective],
  templateUrl: './tools.component.html',
  styleUrls: ['./tools.component.css']
})
export class ToolsComponent implements OnInit {
  showAddForm = false;
  selectedCategory = signal<string>('all');
  searchQuery = signal<string>('');

  newTool: Omit<Tool, 'id'> = {
    name: '',
    description: '',
    icon: 'fas fa-tools',
    previewLink: '',
    folderPath: '',
    isSelfMade: false
  };

  tools$ = this.dataService.tools$;

  // Curated list of premier cybersecurity tools styled just like software engineering tech skills
  categories: SecurityCategoryGroup[] = [
    {
      id: 'web',
      title: 'Web Application Penetration Testing',
      icon: 'fas fa-globe-americas',
      description: 'Dynamic web application scanning, HTTP/S proxy interception, automated injection testing, and client/server fuzzing.',
      tools: [
        {
          id: 'burpsuite',
          name: 'Burp Suite (Pro / Community)',
          subtitle: 'Web Security Testing & Intercepting Proxy',
          category: 'web',
          categoryTitle: 'Web Pentest',
          level: 94,
          levelLabel: 'Expert',
          icon: 'fas fa-bug',
          description: 'Industry-standard proxy for intercepting HTTP/S requests, vulnerability scanning, Intruder automated fuzzing, and manual request tampering with Repeater.',
          tags: ['Proxy', 'Intruder', 'Repeater', 'Scanner', 'Vulnerability Assessment'],
          useCase: 'OWASP Top 10 Auditing, Business Logic Flaw Discovery, Token Analysis'
        },
        {
          id: 'owasp-zap',
          name: 'OWASP ZAP (Zed Attack Proxy)',
          subtitle: 'Open-Source DAST & Active Scanner',
          category: 'web',
          categoryTitle: 'Web Pentest',
          level: 88,
          levelLabel: 'Advanced',
          icon: 'fas fa-bolt',
          description: 'Premier open-source web application scanner by OWASP for active/passive vulnerability identification, web spidering, and automated CI/CD security pipelines.',
          tags: ['DAST', 'Spider', 'Automated Scanner', 'API Security', 'OWASP'],
          useCase: 'Automated REST API Auditing, Vulnerability Spidering, Passive Traffic Analysis'
        },
        {
          id: 'sqlmap',
          name: 'SQLmap',
          subtitle: 'Automated SQL Injection & DB Takeover',
          category: 'web',
          categoryTitle: 'Web Pentest',
          level: 92,
          levelLabel: 'Expert',
          icon: 'fas fa-database',
          description: 'Powerful automated penetration testing engine that detects and exploits SQL injection vulnerabilities and provides automated database takeover capabilities.',
          tags: ['SQL Injection', 'Database Exploitation', 'DBMS Fingerprinting', 'OS Shell'],
          useCase: 'Database Schema Enumeration, Blind SQLi Exploitation, Privilege Escalation'
        }
      ]
    },
    {
      id: 'network',
      title: 'Network Reconnaissance & Traffic Forensics',
      icon: 'fas fa-network-wired',
      description: 'Host discovery, port mapping, protocol analysis, deep packet inspection, and network-level security auditing.',
      tools: [
        {
          id: 'nmap',
          name: 'Nmap (Network Mapper)',
          subtitle: 'Network Discovery & Port Scanner',
          category: 'network',
          categoryTitle: 'Network Recon',
          level: 95,
          levelLabel: 'Master',
          icon: 'fas fa-satellite-dish',
          description: 'Definitive tool for network discovery, port auditing, OS fingerprinting, service version detection, and vulnerability automation using the Nmap Scripting Engine (NSE).',
          tags: ['Port Scanning', 'NSE Scripting', 'OS Fingerprint', 'Firewall Evasion', 'Recon'],
          useCase: 'Perimeter Network Auditing, Open Service Enumeration, NSE Vulnerability Checks'
        },
        {
          id: 'wireshark',
          name: 'Wireshark',
          subtitle: 'Deep Packet Inspection & Protocol Analyzer',
          category: 'network',
          categoryTitle: 'Network Recon',
          level: 90,
          levelLabel: 'Advanced',
          icon: 'fas fa-wave-square',
          description: 'World-leading packet analysis software for real-time network traffic capture, deep packet inspection, protocol dissection, and forensic PCAP stream reconstruction.',
          tags: ['Packet Sniffing', 'PCAP Analysis', 'Protocol Decoding', 'Traffic Forensics'],
          useCase: 'Incident Response, Malicious Traffic Triage, Unencrypted Credential Capture'
        }
      ]
    },
    {
      id: 'exploit',
      title: 'Vulnerability Assessment & Exploitation',
      icon: 'fas fa-skull-crossbones',
      description: 'Vulnerability validation, proof-of-concept exploit delivery, payload generation, and infrastructure security auditing.',
      tools: [
        {
          id: 'metasploit',
          name: 'Metasploit Framework',
          subtitle: 'Exploitation & Payload Automation',
          category: 'exploit',
          categoryTitle: 'Exploitation',
          level: 86,
          levelLabel: 'Proficient',
          icon: 'fas fa-terminal',
          description: 'Comprehensive exploitation platform for validating system vulnerabilities, custom shellcode deployment, msfvenom payload generation, and Meterpreter operations.',
          tags: ['Exploit Platform', 'Msfvenom', 'Meterpreter', 'Post-Exploitation'],
          useCase: 'Exploit Validation, Payload Crafting, Post-Exploitation Lateral Movement'
        },
        {
          id: 'nessus',
          name: 'Nessus Vulnerability Scanner',
          subtitle: 'Infrastructure Auditing & Compliance',
          category: 'exploit',
          categoryTitle: 'Exploitation',
          level: 84,
          levelLabel: 'Proficient',
          icon: 'fas fa-shield-alt',
          description: 'Comprehensive vulnerability scanner for auditing servers, network devices, and enterprise assets against known CVEs and security benchmark standards.',
          tags: ['CVE Auditing', 'Compliance Scans', 'Asset Mapping', 'Vulnerability Management'],
          useCase: 'Enterprise Security Audits, Compliance Benchmarking (CIS), Vulnerability Remediation'
        }
      ]
    },
    {
      id: 'password',
      title: 'Password Auditing & Cryptanalysis',
      icon: 'fas fa-key',
      description: 'High-speed offline password recovery, network login brute-force auditing, and cryptographic hash analysis.',
      tools: [
        {
          id: 'hydra',
          name: 'THC Hydra',
          subtitle: 'Fast Network Login Brute-Forcer',
          category: 'password',
          categoryTitle: 'Password Auditing',
          level: 88,
          levelLabel: 'Advanced',
          icon: 'fas fa-unlock-alt',
          description: 'Ultra-fast parallelized network login authentication cracker supporting dozens of protocols including SSH, FTP, HTTP, SMB, RDP, and MySQL.',
          tags: ['Brute-Force', 'Parallel Attack', 'SSH / HTTP', 'Credential Auditing'],
          useCase: 'Weak Credential Auditing, Service Login Resilience Testing, Policy Enforcement'
        },
        {
          id: 'hashcat',
          name: 'Hashcat & John the Ripper',
          subtitle: 'GPU-Accelerated Hash Cracker & Recovery',
          category: 'password',
          categoryTitle: 'Password Auditing',
          level: 86,
          levelLabel: 'Proficient',
          icon: 'fas fa-hashtag',
          description: 'Advanced GPU and CPU cryptographic password auditing engines utilizing rule-based, dictionary, and mask attacks for password strength verification.',
          tags: ['GPU Hash Cracker', 'Rule Mutation', 'Offline Recovery', 'Cryptanalysis'],
          useCase: 'NTLM / SHA Hash Auditing, Password Complexity Validation, Forensic Hash Recovery'
        }
      ]
    },
    {
      id: 'analysis',
      title: 'Threat Detection & Security Monitoring',
      icon: 'fas fa-shield-virus',
      description: 'Security Information and Event Management (SIEM), log aggregation, anomaly correlation, and incident triage.',
      tools: [
        {
          id: 'splunk',
          name: 'Splunk & SIEM Analytics',
          subtitle: 'Log Correlation & Threat Hunting',
          category: 'analysis',
          categoryTitle: 'Detection & Analysis',
          level: 82,
          levelLabel: 'Proficient',
          icon: 'fas fa-search',
          description: 'Security telemetry ingestion, real-time log correlation, automated alerting, and incident investigation dashboarding for SOC operations.',
          tags: ['SIEM', 'Log Analysis', 'Threat Hunting', 'SOC Dashboard'],
          useCase: 'Log Anomaly Detection, Incident Root Cause Analysis, Threat Telemetry'
        }
      ]
    }
  ];

  constructor(
    public dataService: DataService,
    public adminService: AdminService
  ) {}

  ngOnInit(): void {}

  // Filter tools based on active category and search query
  filteredCategories = computed(() => {
    const cat = this.selectedCategory();
    const query = this.searchQuery().toLowerCase().trim();

    return this.categories
      .map(group => {
        // If a specific category tab is selected and doesn't match, return null
        if (cat !== 'all' && group.id !== cat) {
          return null;
        }

        // Filter tools inside this category by search query
        const matchingTools = group.tools.filter(tool => {
          if (!query) return true;
          return (
            tool.name.toLowerCase().includes(query) ||
            tool.subtitle.toLowerCase().includes(query) ||
            tool.description.toLowerCase().includes(query) ||
            tool.tags.some(t => t.toLowerCase().includes(query)) ||
            tool.useCase.toLowerCase().includes(query)
          );
        });

        if (matchingTools.length === 0) return null;

        return {
          ...group,
          tools: matchingTools
        };
      })
      .filter((g): g is SecurityCategoryGroup => g !== null);
  });

  // Total count of curated tools
  get totalToolsCount(): number {
    return this.categories.reduce((acc, cat) => acc + cat.tools.length, 0);
  }

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
  }

  addTool() {
    if (this.newTool.name) {
      this.dataService.addTool(this.newTool);
      this.resetForm();
      this.showAddForm = false;
    }
  }

  deleteTool(id: string) {
    if (confirm('Delete this tool?')) {
      this.dataService.deleteTool(id);
    }
  }

  resetForm() {
    this.newTool = {
      name: '',
      description: '',
      icon: 'fas fa-tools',
      previewLink: '',
      folderPath: '',
      isSelfMade: false
    };
  }
}
