import { Component } from '@angular/core';
import {DummyjsonUsers} from '../../components/dummyjson-users/dummyjson-users';

@Component({
  selector: 'app-dummyjson',
  imports: [DummyjsonUsers],
  templateUrl: './dummyjson.html',
  styleUrl: './dummyjson.css'
})
export class Dummyjson {

}
