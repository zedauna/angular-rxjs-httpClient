import { Routes } from '@angular/router';
import { Home } from './pages/home/home.js';
import {Dummyjson} from './pages/dummyjson/dummyjson';

export const routes: Routes = [
  {
	path: 'home',
	component: Home
},{
  path: '**',
    component : Dummyjson
  }
];
