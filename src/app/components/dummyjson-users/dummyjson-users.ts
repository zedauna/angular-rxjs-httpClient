import {Component, computed, inject, model, Signal} from '@angular/core';
import {DummyJSONService} from '../../services/dummy-json.service';
import {User, UsersJson} from '../../models/DummyJSON/users';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';
import {debounceTime, startWith, switchMap} from 'rxjs';

@Component({
  selector: 'app-dummyjson-users',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './dummyjson-users.html',
  styleUrl: './dummyjson-users.css'
})
export class DummyjsonUsers {

  private DummyJSONService=inject(DummyJSONService);

  usersJson: Signal<UsersJson|undefined> = toSignal(this.DummyJSONService.getUsers());

  users=computed(() => this.usersJson()?.users);
  total=computed(()=>this.usersJson()?.total);

  searchTextFormControl=model('')

  search = computed(()=>({
    searchTextFormControl:this.searchTextFormControl()
  }));

  results=toSignal<User[]>(
    toObservable(this.searchTextFormControl).pipe(
      startWith(''),
      debounceTime(500),
      switchMap(search =>this.DummyJSONService.searchUsers(search))
    ),
  );

}
