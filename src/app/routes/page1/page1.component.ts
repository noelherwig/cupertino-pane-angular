import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BottomPaneComponent } from '../../components/bottom-pane/bottom-pane.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-page1',
  imports: [BottomPaneComponent],
  templateUrl: './page1.component.html',
  styleUrl: './page1.component.scss',
})
export class Page1Component {}
