import { Routes } from '@angular/router';
import { SearchPerson } from './components/search-person/search-person.js';
import { Home } from './pages/home/home.js';

export const routes: Routes = [
    {
	path: '**',
	component: Home
}
];
