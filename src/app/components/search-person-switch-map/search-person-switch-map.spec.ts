import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchPersonSwitchMap } from './search-person-switch-map';

describe('SearchPersonSwitchMap', () => {
  let component: SearchPersonSwitchMap;
  let fixture: ComponentFixture<SearchPersonSwitchMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchPersonSwitchMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchPersonSwitchMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
