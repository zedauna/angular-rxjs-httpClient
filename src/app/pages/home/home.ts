import { Component } from '@angular/core';
import { SearchPerson } from '../../components/search-person/search-person.js';
import { SearchPersonSwitchMap } from '../../components/search-person-switch-map/search-person-switch-map.js';
import { SearchUsers } from '../../components/search-users/search-users.js';
import { SearchUsersHttpResource } from '../../components/search-users-http-resource/search-users-http-resource.js';
import { SearchUsersSignal } from '../../components/search-users-signal/search-users-signal.js';
import { SearchUsersModel} from '../../components/search-users-model/search-users-model.js';
import { SearchUsersInput } from '../../components/search-users-input/search-users-input.js';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [SearchPerson,SearchPersonSwitchMap,SearchUsers,SearchUsersHttpResource,SearchUsersSignal,SearchUsersModel,SearchUsersInput],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
