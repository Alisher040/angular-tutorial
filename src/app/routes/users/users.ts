import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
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
