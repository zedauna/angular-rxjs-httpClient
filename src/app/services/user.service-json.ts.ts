import { Users } from './../models/person.model';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { computed, Injectable, Signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceJsonTs {
    private apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // doc : https://blog.angular.dev/seamless-data-fetching-with-httpresource-71ba7c4169b9
    // :HppResourceRef<Users[]>
    private dataRessource= httpResource<Users[]>(()=>this.apiUrl,{
      defaultValue:[]
    });

    Users =this.dataRessource.value;
    UsersErrors=this.dataRessource.error as Signal<HttpErrorResponse | undefined>;
    UsersStatut=this.dataRessource.status;
    UsersIsLoading=this.dataRessource.isLoading;

    search(term: string): Observable<Users[]> {
    const delay = Math.round(Math.random() * 400) + 100;
    const filteredData = computed(() => {
      return (
        this.Users()?.filter(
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
