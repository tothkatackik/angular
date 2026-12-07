import { TestBed } from '@angular/core/testing';
import { Bizonyitvany } from './bizonyitvany';

describe('Bizonyitvany', () => {
  let service: Bizonyitvany;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bizonyitvany);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
