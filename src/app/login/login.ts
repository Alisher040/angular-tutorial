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
    this.httpClient.get('http://localhost:3000/rooms?_limit=3')
      .subscribe(console.log)
  }


  login() {
    
  } 

  check() {
    
  }


}
