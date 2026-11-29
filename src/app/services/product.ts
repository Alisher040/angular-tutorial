import { computed, inject, Injectable, signal } from '@angular/core';
import { UserService } from './user-service';

interface ProductType {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  public addedProducts = signal<ProductType[]>([]);


  private _products = signal<ProductType[]>([
    {
      id: 1,
      name: 'Phone'
    },
    {
      id: 2,
      name: 'Pencil'
    },
    {
      id: 3,
      name: 'Pen'
    }
  ]);

  
  public products = this._products.asReadonly();
  public count = computed(() => this.addedProducts().length)


  public addProduct(product: ProductType): void {
    this.addedProducts.update((products) => { 
      return [
        ...products, 
        product
      ]
    })
    console.log(this.addedProducts())
  }

  deleteProduct(product: ProductType): void {
    this.addedProducts.update((products) => { 
      return products.filter(p => p.id !== product.id);
    })
  }


}
