import { Component, computed, inject, model, ModelSignal } from '@angular/core';
import { UserServiceSearch } from '../../services/user.service-search.js';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Users } from '../../models/person.model.js';
import { debounceTime, startWith, switchMap } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-users-model',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './search-users-model.html',
  styleUrl: './search-users-model.css'
})
export class SearchUsersModel {
  private personService = inject(UserServiceSearch);

  searchTextFormControl:ModelSignal<string>= model<string>('');

  search = computed(()=>({
    searchTextFormControl:this.searchTextFormControl()
  }));

results=toSignal<Users[]>(
  toObservable(this.searchTextFormControl).pipe(
    startWith(''),
    debounceTime(500),
    switchMap(search =>this.personService.search(search))
  ),
  );
}
