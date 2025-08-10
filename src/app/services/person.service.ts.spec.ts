import { TestBed } from '@angular/core/testing';

import { PersonServiceTs } from './person.service.ts';

describe('PersonServiceTs', () => {
  let service: PersonServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PersonServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
