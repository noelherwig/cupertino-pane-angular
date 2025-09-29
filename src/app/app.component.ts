import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BottomNavigationComponent } from './components/bottom-navigation/bottom-navigation.component';
import { RouterModule } from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [BottomNavigationComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
