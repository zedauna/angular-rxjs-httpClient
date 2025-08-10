import { TestBed } from '@angular/core/testing';

import { UserServiceJsonTs } from './user.service-json.ts';

describe('UserServiceJsonTs', () => {
  let service: UserServiceJsonTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserServiceJsonTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
