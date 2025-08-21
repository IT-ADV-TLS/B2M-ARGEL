import { TestBed } from '@angular/core/testing';

import { GenerixService } from './generix.service';

describe('GenerixService', () => {
  let service: GenerixService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GenerixService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
