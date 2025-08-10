import { Component } from '@angular/core';
import { SearchPerson } from '../../components/search-person/search-person.js';
import { SearchPersonSwitchMap } from '../../components/search-person-switch-map/search-person-switch-map.js';
import { SearchUsers } from '../../components/search-users/search-users.js';
import { SearchUsersHttpResource } from '../../components/search-users-http-resource/search-users-http-resource.js';

@Component({
  selector: 'app-home',
  imports: [SearchPerson,SearchPersonSwitchMap,SearchUsers,SearchUsersHttpResource],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
