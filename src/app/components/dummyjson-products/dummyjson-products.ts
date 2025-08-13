import {Component, computed, effect, inject, model, Signal} from '@angular/core';
import {DummyJSONService} from '../../services/dummy-json.service';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {emptyProductsJson, Product} from '../../models/DummyJSON/products';
import {User} from '../../models/DummyJSON/users';
import {debounceTime, startWith, switchMap} from 'rxjs';


@Component({
  selector: 'app-dummyjson-products',
  standalone: true,
  imports: [
    ReactiveFormsModule,FormsModule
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
