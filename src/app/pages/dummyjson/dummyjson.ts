import { Component } from '@angular/core';
import {DummyjsonUsers} from '../../components/dummyjson-users/dummyjson-users';
import {DummyjsonProducts} from '../../components/dummyjson-products/dummyjson-products';

@Component({
  selector: 'app-dummyjson',
  imports: [DummyjsonUsers,DummyjsonProducts],
  templateUrl: './dummyjson.html',
  styleUrl: './dummyjson.css'
})
export class Dummyjson {

}
