import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, LucideIconData } from 'lucide-angular';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-bottom-navigation-button',
  imports: [LucideAngularModule, RouterModule],
  templateUrl: './bottom-navigation-button.component.html',
  styleUrl: './bottom-navigation-button.component.scss',
})
export class BottomNavigationButtonComponent {
  readonly label = input.required<string>();
  readonly icon = input.required<LucideIconData>();
  readonly route = input.required<string[]>();
}
