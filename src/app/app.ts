import { Component, inject } from '@angular/core';
import { Card } from './card';
import { Product } from './services/product/product';
import { Optional } from './injection-flags/optional/optional';
import { Self } from './injection-flags/self/self';
import { SelfSkip } from './injection-flags/self-skip/self-skip';
import { ViewProvidersChild } from './view-providers/view-providers-child/view-providers-child';
import { ViewProviders } from './view-providers/view-providers';
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from '@angular/router';
import { RxjsExample } from './rxjs/rxjs-example/rxjs-example';
import { Http } from './http/http';
import { Forms } from './forms/forms/forms';
import { CustomValidators } from './forms/custom-validators/custom-validators';

@Component({
  imports: [
    RouterOutlet,
    Product,
    Optional,
    Self,
    SelfSkip,
    RouterLink,
    ViewProvidersChild,
    ViewProviders,
    RouterLinkActive,
    RxjsExample,
    Http,
    Forms,
    CustomValidators
],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  providers: [Card]
})
export class App {

   router = inject(Router);


   navigateTo(id: number) {
     this.router.navigate(['/users'], {
      queryParams: {category: 'books', sort: 'price', status: 'active'},
    });
   }
  

}
