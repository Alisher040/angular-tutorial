import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { ProductService } from '../product';
import { API_URL, PAYMENT } from '../../app.config';

interface ProductType {
  id: number;
  name: string;
}

@Component({
  imports: [Header],
  selector: 'app-product',
  styleUrl: './product.scss',
  templateUrl: './product.html',
  providers: [ProductService]
})
export class Product {

  productService = inject(ProductService)
  
  public payment = inject(PAYMENT);

  apiUrl = inject(API_URL)


  ngOnInit() {
    console.log(this.apiUrl)
    console.log(this.payment)
  }


  addProduct(product: ProductType): void {
    this.productService.addProduct(product);
  }

  deleteProduct(product: ProductType): void {
    this.productService.deleteProduct(product);
  }

}
