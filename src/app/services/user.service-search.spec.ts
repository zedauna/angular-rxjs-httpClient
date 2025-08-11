import { TestBed } from '@angular/core/testing';

import { UserServiceSearch } from './user.service-search';

describe('UserServiceSearch', () => {
  let service: UserServiceSearch;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserServiceSearch);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
