import { Component, inject, input } from '@angular/core';
import { ProductCount } from '../product-count/product-count';
import { ProductService } from '../product';
import { UserService } from '../user-service';

@Component({
  imports: [ProductCount],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  productService = inject(ProductService);

  userService = inject(UserService, {
    optional: true
  })

  // count = input();

}
