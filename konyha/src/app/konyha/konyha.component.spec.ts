import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KonyhaComponent } from './konyha.component';

describe('KonyhaComponent', () => {
  let component: KonyhaComponent;
  let fixture: ComponentFixture<KonyhaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KonyhaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KonyhaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
