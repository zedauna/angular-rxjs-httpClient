import { Component, computed, inject, Signal, signal, WritableSignal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, startWith, switchMap } from 'rxjs';
import { Users } from '../../models/person.model.js';
import { UserServiceSearch } from '../../services/user.service-search.js';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, registerLocaleData } from '@angular/common';

import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr);

@Component({
  selector: 'app-search-users-signal',
  standalone:true,
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './search-users-signal.html',
  styleUrl: './search-users-signal.css'
})
export class SearchUsersSignal {
  private personService = inject(UserServiceSearch);

  searchTextFormControl:WritableSignal<string> = signal<string>('');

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
