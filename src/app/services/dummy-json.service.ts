import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {apiUrlsDummyJsonProducts, apiUrlsDummyJsonUsers} from '../../../env.config';
import {map, Observable} from 'rxjs';
import {User, UsersJson} from '../models/DummyJSON/users';
import {Product, ProductsJson} from '../models/DummyJSON/products';

@Injectable({
  providedIn: 'root'
})
export class DummyJSONService {

  private http: HttpClient = inject(HttpClient);
  private readonly apiUrlUsers :string = apiUrlsDummyJsonUsers;
  private readonly apiUrlsProducts:string=apiUrlsDummyJsonProducts;

  getUsers(): Observable<UsersJson> {
    return this.http.get<UsersJson>(this.apiUrlUsers).pipe(
      map((userJsonArray) => {
        return userJsonArray;
      })
    );
  }

  searchUsers(term: string): Observable<User[]> {
    term = term.trim();
    let params = new HttpParams().set('firstName', term);
    return this.http.get<User[]>(this.apiUrlUsers, { params });

  }

  getProducts(): Observable<ProductsJson> {
    return this.http.get<ProductsJson>(this.apiUrlsProducts).pipe(
      map((userJsonArray) => {
        return userJsonArray;
      })
    );
  }

  searchProducts(term: string): Observable<Product[]> {
    let params = new HttpParams();
    params = params.append("title_like", term);
    return this.http.get<Product[]>(this.apiUrlUsers, { params });

  }

}
