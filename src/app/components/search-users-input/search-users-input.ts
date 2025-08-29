import { Component, inject, WritableSignal, signal, computed, Signal } from "@angular/core";
import { toSignal, toObservable } from "@angular/core/rxjs-interop";
import { startWith, filter, map, distinctUntilChanged, debounceTime, switchMap } from "rxjs";
import { Users } from "../../models/person.model.js";
import { UserServiceSearch } from "../../services/user.service-search.js";

@Component({
  selector: 'app-search-users-input',
  standalone:true,
  imports: [],
  templateUrl: './search-users-input.html',
  styleUrl: './search-users-input.css'
})
export class SearchUsersInput {

   private personService = inject(UserServiceSearch);

  searchTextFormControl:WritableSignal<string> = signal<string>('');

  search = computed(()=>({
    searchTextFormControl:this.searchTextFormControl()
  }));

results:Signal<Users[] | undefined>=toSignal<Users[]>(
  toObservable(this.searchTextFormControl).pipe(
    startWith(''),
    filter(search => !search),
    filter(search => length >=2),
    map(search => search.trim()),
    distinctUntilChanged(),
    debounceTime(500),
    switchMap(search =>this.personService.search(search))
  ),
);

}
