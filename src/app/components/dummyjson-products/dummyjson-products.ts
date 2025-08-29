import { Component, inject, model, computed, effect } from "@angular/core";
import { toSignal, toObservable } from "@angular/core/rxjs-interop";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { startWith, filter, map, distinctUntilChanged, debounceTime, switchMap } from "rxjs";
import { emptyProductsJson, Product } from "../../models/DummyJSON/products.js";
import { DummyJSONService } from "../../services/dummy-json.service.js";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-dummyjson-products',
  standalone: true,
  imports: [
    ReactiveFormsModule,FormsModule,CommonModule
  ],
  templateUrl: './dummyjson-products.html',
  styleUrl: './dummyjson-products.css'
})
export class DummyjsonProducts {
  private DummyJSONService=inject(DummyJSONService);

  searchTextFormControl =model('')
  productsJson=toSignal(this.DummyJSONService.getProducts(),{initialValue:emptyProductsJson});

  products=computed(() => this.productsJson().products);
  total=computed(()=>this.productsJson().total);
  limit=computed(()=>this.productsJson().limit);
  skip=computed(()=>this.productsJson().skip);

  search = computed(()=>({
    searchTextFormControl:this.searchTextFormControl(),
    //usersJson:this.productsJson()
  }));

  results=toSignal<Product[]>(
    toObservable(this.searchTextFormControl).pipe(
      startWith(''),
      filter(search => !search),
      filter(search => length >=2),
      map(search => search.trim()),
      distinctUntilChanged(),
      debounceTime(500),
      switchMap(search =>this.DummyJSONService.searchProducts(search))
    ),
  );

  constructor() {
    effect(() => {
      console.log(this.results())
    });
  }
}
