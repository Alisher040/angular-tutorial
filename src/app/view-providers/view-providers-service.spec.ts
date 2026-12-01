import { TestBed } from '@angular/core/testing';
import { ViewProvidersService } from './view-providers-service';

describe('ViewProvidersService', () => {
  let service: ViewProvidersService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ViewProvidersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
