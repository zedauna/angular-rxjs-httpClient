import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DummyjsonProducts } from './dummyjson-products';

describe('DummyjsonProducts', () => {
  let component: DummyjsonProducts;
  let fixture: ComponentFixture<DummyjsonProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DummyjsonProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DummyjsonProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
