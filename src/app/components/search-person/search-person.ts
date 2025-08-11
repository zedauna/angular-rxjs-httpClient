import { Component, inject, OnDestroy } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PersonServiceTs } from '../../services/person.service.ts.js';
import { Subscription } from 'rxjs';
import { Person } from '../../models/person.model.js';
import { CommonModule} from '@angular/common';

import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr);

@Component({
  selector: 'app-search-person',
  standalone:true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './search-person.html',
  styleUrl: './search-person.css'
})
export class SearchPerson implements OnDestroy{
  searchTextFormControl = new FormControl<string>('');
  private personService = inject(PersonServiceTs);


	subscriptions = new Subscription();
	results: Person[] = [];

	constructor() {
		const searchTextChangeSubscription = this.searchTextFormControl.valueChanges.subscribe((value: string | null) => {
			const searchText = value ? value : '';
			const resultSubscription = this.personService.search(searchText).subscribe((result) => {
				this.results = result;
			});
			this.subscriptions.add(resultSubscription);
		});
		this.subscriptions.add(searchTextChangeSubscription);
	}

	ngOnDestroy() {
		this.subscriptions.unsubscribe();
	}

}
