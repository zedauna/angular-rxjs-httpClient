import { apiUrlUsers } from './../../../env.config';
import { Users } from './../models/person.model';
import { HttpErrorResponse, httpResource, HttpResourceRef } from '@angular/common/http';
import { computed, Injectable, ResourceStatus, Signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceJsonTs {

    private apiUrl =apiUrlUsers;

    private dataRessource:HttpResourceRef<Users[]>= httpResource<Users[]>(()=>this.apiUrl,{
      defaultValue:[]
    });

    Users:WritableSignal<Users[]> =this.dataRessource.value;
    UsersErrors=this.dataRessource.error as Signal<HttpErrorResponse | undefined>;
    UsersStatut:Signal<ResourceStatus>=this.dataRessource.status;
    UsersIsLoading:Signal<boolean>=this.dataRessource.isLoading;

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
