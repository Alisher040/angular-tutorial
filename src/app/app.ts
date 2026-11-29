import { Component } from '@angular/core';
import { Card } from './card';
import { Product } from './services/product/product';

@Component({
  imports: [Product],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  providers: [Card]
})
export class App {
  

}
