import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MatrixBgComponent } from './components/matrix-bg/matrix-bg.component';
import { BottomInfoComponent } from './components/bottom-info/bottom-info.component';
import { SecretTerminalComponent } from './components/secret-terminal/secret-terminal.component';
import { FooterComponent } from './components/footer/footer.component';
import { ThemeService } from './services/theme.service';

import { DataService } from './services/data.service';

/**
 * AppComponent - Root component
 * 
 * Features:
 * - Matrix background animation
 * - Navigation bar
 * - Footer with live security posture widget
 * - Bottom mobile dock
 * - Secret terminal (press ` 3 times to open)
 * - Theme service initialization
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    MatrixBgComponent,
    FooterComponent,
    BottomInfoComponent,
    SecretTerminalComponent,
    CommonModule
  ],
  template: `
    <div *ngIf="dataService.loadError$ | async as errorMessage" style="background-color:#ef4444; color:white; text-align:center; padding:8px 16px; font-size:14px; position: relative; z-index: 1000;">
      {{ errorMessage }}
    </div>
    <app-matrix-bg></app-matrix-bg>
    <app-navbar></app-navbar>
    
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
    
    <app-footer></app-footer>
    <app-bottom-info></app-bottom-info>
    
    <!-- Secret Terminal (Backtick × 3 to trigger) -->
    <app-secret-terminal></app-secret-terminal>
  `,
  styles: [`
    .main-content {
      position: relative;
      z-index: 1;
      flex: 1 0 auto;
    }

    @media (max-width: 768px) {
      .main-content {
        padding-bottom: 70px;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  constructor(private themeService: ThemeService, public dataService: DataService) {}

  ngOnInit(): void {
    this.themeService.initTheme();
  }
}
