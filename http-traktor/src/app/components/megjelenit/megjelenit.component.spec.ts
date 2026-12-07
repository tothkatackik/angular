import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MegjelenitComponent } from './megjelenit.component';

describe('MegjelenitComponent', () => {
  let component: MegjelenitComponent;
  let fixture: ComponentFixture<MegjelenitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MegjelenitComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MegjelenitComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
