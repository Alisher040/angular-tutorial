import { Component } from '@angular/core';
import { Card } from './card';
import { Product } from './services/product/product';
import { Optional } from './injection-flags/optional/optional';

@Component({
  imports: [Product, Optional],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  providers: [Card]
})
export class App {
  

}
