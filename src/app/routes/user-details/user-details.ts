import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-user-details',
  styleUrl: './user-details.scss',
  templateUrl: './user-details.html',
})
export class UserDetails implements OnInit{
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    console.log(this.route.snapshot.paramMap.get('id'))

    const status = this.route.snapshot.queryParamMap.get('status')
    console.log(status)
  }
}
