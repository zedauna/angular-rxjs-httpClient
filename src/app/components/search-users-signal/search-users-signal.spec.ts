import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchUsersSignal } from './search-users-signal';

describe('SearchUsersSignal', () => {
  let component: SearchUsersSignal;
  let fixture: ComponentFixture<SearchUsersSignal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchUsersSignal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchUsersSignal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
