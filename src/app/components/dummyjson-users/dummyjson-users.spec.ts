import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DummyjsonUsers } from './dummyjson-users';

describe('DummyjsonUsers', () => {
  let component: DummyjsonUsers;
  let fixture: ComponentFixture<DummyjsonUsers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DummyjsonUsers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DummyjsonUsers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
