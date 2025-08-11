import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchUsersModel } from './search-users-model';

describe('SearchUsersModel', () => {
  let component: SearchUsersModel;
  let fixture: ComponentFixture<SearchUsersModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchUsersModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchUsersModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
