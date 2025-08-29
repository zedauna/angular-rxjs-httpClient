import { Component, inject } from '@angular/core';
import { UserServiceJsonTs } from '../../services/user.service-json.ts.js';
import {debounceTime, distinctUntilChanged, filter, Observable, startWith, switchMap} from 'rxjs';
import { Users } from '../../models/person.model.js';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CommonModule, registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr);

@Component({
  selector: 'app-search-users-http-resource',
  standalone:true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './search-users-http-resource.html',
  styleUrl: './search-users-http-resource.css'
})
export class SearchUsersHttpResource {
  private personService = inject(UserServiceJsonTs);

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
