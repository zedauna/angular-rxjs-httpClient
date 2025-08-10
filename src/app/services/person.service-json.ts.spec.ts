import { TestBed } from '@angular/core/testing';

import { PersonServiceJsonTs } from './person.service-json.ts';

describe('PersonServiceJsonTs', () => {
  let service: PersonServiceJsonTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PersonServiceJsonTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
