import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-responsible-disclosure',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './responsible-disclosure.component.html',
  styleUrls: ['./responsible-disclosure.component.css']
})
export class ResponsibleDisclosureComponent {
  public securityEmail = 'sj0269950@gmail.com';
  public advisoryUrl = 'https://github.com/Sumitjaiswal4839/My-portfolio-/security/advisories/new';
  public securityTxtUrl = '/.well-known/security.txt';
  
  public emailCopied = signal(false);

  public copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.securityEmail).then(() => {
        this.emailCopied.set(true);
        setTimeout(() => this.emailCopied.set(false), 2500);
      });
    }
  }
}
