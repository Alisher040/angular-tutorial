import { Component, inject } from '@angular/core';
import { ProductService } from '../product';

@Component({
  imports: [],
  selector: 'app-product-count',
  styleUrl: './product-count.scss',
  templateUrl: './product-count.html',
  providers: []
})
export class ProductCount {
  productService = inject(ProductService)
}
