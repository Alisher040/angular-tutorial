import { Component, inject } from '@angular/core';
import { OptionalService } from '../optional-service';

@Component({
  imports: [],
  selector: 'app-optional-child',
  styleUrl: './optional-child.scss',
  templateUrl: './optional-child.html'
})
export class OptionalChild {

  optionalService = inject(OptionalService, {
    optional: true,
    self: true
  })

  ngOnInit() {
    console.log(this.optionalService)
  }

}
