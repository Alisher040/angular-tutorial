import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.scss',
  templateUrl: './users.html',
})
export class Users {

  route = inject(ActivatedRoute)

  ngOnInit() {
    let param1 = this.route.snapshot.queryParams["status"];
    console.log(param1)
  }

}
