import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  PLATFORM_ID,
  viewChild,
} from '@angular/core';
import { CupertinoPane, CupertinoSettings } from 'cupertino-pane';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-bottom-pane',
  imports: [],
  templateUrl: './bottom-pane.component.html',
  styleUrl: './bottom-pane.component.scss',
})
export class BottomPaneComponent implements OnDestroy, AfterViewChecked {
  private readonly platformId = inject(PLATFORM_ID);
  private paneInstance: CupertinoPane | undefined;
  private readonly paneContent = viewChild.required<ElementRef<HTMLDivElement>>('paneContent');

  ngAfterViewChecked(): void {
    if (isPlatformBrowser(this.platformId) && !this.paneInstance) {
      const paneSettings: CupertinoSettings = {
        parentElement: 'body',
        breaks: {
          top: { enabled: true, height: window.screen.height - 200, bounce: true },
          middle: { enabled: true, height: 440, bounce: true },
          bottom: { enabled: true, height: 200, bounce: true },
        },
        buttonDestroy: false,
        initialBreak: 'middle',
        showDraggable: false,
      };
      this.paneInstance = new CupertinoPane(this.paneContent().nativeElement, paneSettings);
      this.paneInstance.present();
    }
  }

  ngOnDestroy(): void {
    if (this.paneInstance && this.paneInstance.isPanePresented()) {
      this.paneInstance.destroy({ animate: true });
    }
  }
}
