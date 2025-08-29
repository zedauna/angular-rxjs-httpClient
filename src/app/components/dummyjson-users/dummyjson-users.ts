import { Component, inject, model, Signal, computed, effect } from "@angular/core";
import { toSignal, toObservable } from "@angular/core/rxjs-interop";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { startWith, filter, map, distinctUntilChanged, debounceTime, switchMap } from "rxjs";
import { UsersJson, emptyUsersJson, User } from "../../models/DummyJSON/users.js";
import { DummyJSONService } from "../../services/dummy-json.service.js";
import { CommonModule } from "@angular/common";


@Component({
  selector: 'app-dummyjson-users',
  standalone: true,
  imports: [FormsModule,CommonModule,ReactiveFormsModule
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
      filter(search => !search),
      filter(search => length >=2),
      map(search => search.trim()),
      distinctUntilChanged(),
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
