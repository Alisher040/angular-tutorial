import { Component, inject } from '@angular/core';
import { SelfService } from '../self-service';

@Component({
  imports: [],
  selector: 'app-self-child',
  styleUrl: './self-child.scss',
  templateUrl: './self-child.html',
  providers: [SelfService]
})
export class SelfChild {

  selftService = inject(SelfService, {
    self: true
  });

}
