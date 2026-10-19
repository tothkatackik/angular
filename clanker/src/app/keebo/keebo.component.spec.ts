import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KeeboComponent } from './keebo.component';

describe('KeeboComponent', () => {
  let component: KeeboComponent;
  let fixture: ComponentFixture<KeeboComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeeboComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KeeboComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
