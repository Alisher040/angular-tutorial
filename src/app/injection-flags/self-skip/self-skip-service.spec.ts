import { TestBed } from '@angular/core/testing';
import { SelfSkipService } from './self-skip-service';

describe('SelfSkipService', () => {
  let service: SelfSkipService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelfSkipService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
