import { computed, inject, Injectable, Signal } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Users } from '../models/person.model.js';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { apiUrlUsers } from '../../../env.config.js';

@Injectable({
  providedIn: 'root',
})
export class PersonServiceJsonTs {
  private http: HttpClient = inject(HttpClient);
  private apiUrl = apiUrlUsers;

  getUsers(): Observable<Users[]> {
    return this.http.get<Users[]>(this.apiUrl).pipe(
      map((userJsonArray) => {
        return userJsonArray;
      })
    );
  }

  private DATA: Signal<Users[] | undefined> = toSignal(this.getUsers());

  search(term: string): Observable<Users[]> {
    const delay = Math.round(Math.random() * 400) + 100;
    const filteredData = computed(() => {
      return (
        this.DATA()?.filter(
          (item: Users) =>
            item.name.toLowerCase().includes(term.toLowerCase()) ||
            item.username.toLowerCase().includes(term.toLowerCase())
        ) ?? []
      );
    });

    return new Observable((observer) => {
      setTimeout(() => {
        observer.next(filteredData());
        observer.complete();
      }, delay);
    });
  }
}
