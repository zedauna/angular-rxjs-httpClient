import { Component, effect, inject } from '@angular/core';
import { PersonServiceJsonTs } from '../../services/person.service-json.ts.js';
import { toSignal } from '@angular/core/rxjs-interop';
import { Users } from '../../models/person.model.js';
import {debounceTime, distinctUntilChanged, filter, Observable, startWith, switchMap} from 'rxjs';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CommonModule, registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr);

@Component({
  selector: 'app-search-users',
  standalone:true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './search-users.html',
  styleUrl: './search-users.css',
})
export class SearchUsers {
  private personService = inject(PersonServiceJsonTs);

  // data = toSignal(this.personService.getUsers());
  // constructor() {
  //   effect(()=>console.log(this.data()))
  // }

  searchTextFormControl = new FormControl<string>('');

	results$: Observable<Users[]> = this.searchTextFormControl.valueChanges.pipe(
    startWith(''),
    filter(search => !search),
    filter(search => length >=2),
    distinctUntilChanged(),
    debounceTime(500),
		switchMap((searchText: string | null) => {
			const search = searchText ? searchText : '';
			return this.personService.search(search);
		})
	);
}
