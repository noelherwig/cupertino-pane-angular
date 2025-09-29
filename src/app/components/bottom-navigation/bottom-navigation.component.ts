import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CircleUserIcon } from 'lucide-angular';
import { BottomNavigationButtonComponent } from './bottom-navigation-button/bottom-navigation-button.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-bottom-navigation',
  imports: [RouterModule, BottomNavigationButtonComponent],
  templateUrl: './bottom-navigation.component.html',
  styleUrl: './bottom-navigation.component.scss',
})
export class BottomNavigationComponent {
  protected readonly CircleUserIcon = CircleUserIcon;
}
