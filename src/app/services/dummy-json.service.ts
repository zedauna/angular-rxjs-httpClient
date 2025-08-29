import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {apiUrlsDummyJsonComments, apiUrlsDummyJsonProducts, apiUrlsDummyJsonUsers} from '../../../env.config';
import {catchError, Observable, of, tap} from 'rxjs';
import {emptyUsersJson, User, UsersJson} from '../models/DummyJSON/users';
import {emptyProductsJson, Product, ProductsJson} from '../models/DummyJSON/products';
import { CommentJson } from '../models/DummyJSON/comments.js';

type ApiResponseComment<T>=()=>{data :T, error?:string|null};
type ApiResponseCommentId<T,P>=(params :P)=>{data :T, error?:string|null};

@Injectable({
  providedIn: 'root'
})
export class DummyJSONService {

  private http: HttpClient = inject(HttpClient);
  private readonly apiUrlUsers: string = apiUrlsDummyJsonUsers;
  private readonly apiUrlsProducts: string = apiUrlsDummyJsonProducts;
  private readonly apiUrlsComments: string = apiUrlsDummyJsonComments;

  getUsers(): Observable<UsersJson> {
    return this.http.get<UsersJson>(this.apiUrlUsers).pipe(
      //tap((response: UsersJson) => console.log('Réponse:', response)),
      catchError((error) => {
        console.error('Erreur:', error);
        return of(emptyUsersJson);
      })
    );
  }

  getProducts(): Observable<ProductsJson> {
    return this.http.get<ProductsJson>(this.apiUrlsProducts).pipe(
      //tap((response: ProductsJson) => console.log('Réponse:', response)),
      catchError((error) => {
        console.error('Erreur:', error);
        return of(emptyProductsJson);
      })
    );
  }

  searchUsers(term: string): Observable<User[]> {
    let params = new HttpParams();
    params = params.append("firstName_like", term);
    return this.http.get<User[]>(this.apiUrlUsers, { params });

  }

  searchProducts(term: string): Observable<Product[]> {
    let params = new HttpParams();
    params = params.append("title_like", term);
    return this.http.get<Product[]>(this.apiUrlsProducts, { params });

  }

}

