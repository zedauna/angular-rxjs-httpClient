import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Users } from '../models/person.model.js';
import { Observable } from 'rxjs';
import { apiUrlUsers } from '../../../env.config.js';

@Injectable({
  providedIn: 'root'
})
export class UserServiceSearch {
  private http: HttpClient = inject(HttpClient);
  private apiUrl = apiUrlUsers;

  search(term: string): Observable<Users[]> {
    let params = new HttpParams();
      params = params.append("name_like", term);
      // params = params.append("username_like", term);
      return this.http.get<Users[]>(this.apiUrl, { params });
    
  }
}
