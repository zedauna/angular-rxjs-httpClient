import {Component, computed, effect, inject, model, Signal} from '@angular/core';
import {DummyJSONService} from '../../services/dummy-json.service';
import {emptyUsersJson, User, UsersJson} from '../../models/DummyJSON/users';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';
import {debounceTime, startWith, switchMap} from 'rxjs';
import {HttpClient} from '@angular/common/http';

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

  searchTextFormControl=model('')
  usersJson: Signal<UsersJson> = toSignal(this.DummyJSONService.getUsers(), { initialValue: emptyUsersJson});

  users=computed(() => this.usersJson().users);
  total=computed(()=>this.usersJson().total);
  limit=computed(()=>this.usersJson().limit);
  skip=computed(()=>this.usersJson().skip);


  search = computed(()=>({
    searchTextFormControl:this.searchTextFormControl(),
    //usersJson:this.usersJson()
  }));

  results=toSignal<User[]>(
    toObservable(this.searchTextFormControl).pipe(
      startWith(''),
      debounceTime(500),
      switchMap(search =>this.DummyJSONService.searchUsers(search))
    ),
  );

  constructor() {
    effect(() => {
      console.log(this.results())
    });
  }

}
