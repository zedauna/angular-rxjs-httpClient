import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchUsersInput } from './search-users-input';

describe('SearchUsersInput', () => {
  let component: SearchUsersInput;
  let fixture: ComponentFixture<SearchUsersInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchUsersInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchUsersInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
