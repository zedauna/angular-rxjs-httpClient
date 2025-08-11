import { Component, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Person } from '../../models/person.model.js';
import { debounceTime, map, Observable, startWith, switchMap } from 'rxjs';
import { PersonServiceTs } from '../../services/person.service.ts.js';

import { CommonModule, registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr);

@Component({
  selector: 'app-search-person-switch-map',
  standalone:true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './search-person-switch-map.html',
  styleUrl: './search-person-switch-map.css'
})
export class SearchPersonSwitchMap {

  	private personService = inject(PersonServiceTs);

	searchTextFormControl = new FormControl<string>('');

	results$: Observable<Person[]> = this.searchTextFormControl.valueChanges.pipe(
    startWith(''),
    debounceTime(500),
		switchMap((searchText: string | null) => {
			const search = searchText ? searchText : '';
			return this.personService.search(search);
		})
	);

  numberOfResults$ = this.results$.pipe(
		map(results => results.length),

	)
}
