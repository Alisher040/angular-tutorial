import { Component, inject } from '@angular/core';
import { ViewProvidersService } from '../view-providers-service';

@Component({
  imports: [],
  selector: 'app-view-providers-child',
  styleUrl: './view-providers-child.scss',
  templateUrl: './view-providers-child.html',
})
export class ViewProvidersChild {

  viewProvidersService = inject(ViewProvidersService);

  ngOnInit() {
    console.log(this.viewProvidersService)
  }

}
