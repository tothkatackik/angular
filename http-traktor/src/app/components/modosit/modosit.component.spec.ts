import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModositComponent } from './modosit.component';

describe('ModositComponent', () => {
  let component: ModositComponent;
  let fixture: ComponentFixture<ModositComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModositComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModositComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
