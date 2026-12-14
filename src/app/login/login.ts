import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {


  httpClient = inject(HttpClient)

  ngOnInit(){

  }


  login() {
    this.httpClient.post<any>('http://localhost:3000/auth/login', { "login": "admin", "password": "admin123" }).subscribe((userInfo) => {
      console.log(userInfo.accessToken)
      sessionStorage.setItem('token', userInfo.accessToken)
    })
  } 

  check() {
    this.httpClient.get('http://localhost:3000/api/admin/bookings').subscribe(() => {

    })
  }


}
