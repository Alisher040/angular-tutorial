import { Component, inject } from '@angular/core';
import { ProductService } from '../product';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.scss',
  templateUrl: './card.html',
})
export class Card {
  productService = inject(ProductService);
}
