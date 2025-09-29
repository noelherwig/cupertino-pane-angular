import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BottomNavigationButtonComponent } from './bottom-navigation-button.component';

describe('BottomNavigationButtonComponent', () => {
  let component: BottomNavigationButtonComponent;
  let fixture: ComponentFixture<BottomNavigationButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomNavigationButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BottomNavigationButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
