import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SecurityPostureService } from '../../core/services/security-posture.service';

@Component({
  selector: 'app-security-posture-widget',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './security-posture-widget.component.html',
  styleUrls: ['./security-posture-widget.component.css']
})
export class SecurityPostureWidgetComponent {
  public postureService = inject(SecurityPostureService);

  public get state() {
    return this.postureService.postureState();
  }

  public refresh(): void {
    this.postureService.refreshChecks();
  }
}
