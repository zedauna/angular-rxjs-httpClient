import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchUsersHttpResource } from './search-users-http-resource';

describe('SearchUsersHttpResource', () => {
  let component: SearchUsersHttpResource;
  let fixture: ComponentFixture<SearchUsersHttpResource>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchUsersHttpResource]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchUsersHttpResource);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
