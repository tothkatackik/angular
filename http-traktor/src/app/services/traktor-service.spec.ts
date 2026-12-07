import { TestBed } from '@angular/core/testing';
import { TraktorService } from './traktor-service';

describe('TraktorService', () => {
  let service: TraktorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TraktorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
