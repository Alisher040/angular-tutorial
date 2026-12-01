import { Component, inject } from '@angular/core';
import { SelfSkipService } from '../self-skip-service';

@Component({
  imports: [],
  selector: 'app-self-skip-child',
  styleUrl: './self-skip-child.scss',
  templateUrl: './self-skip-child.html',
  providers: [SelfSkipService]
})
export class SelfSkipChild {
  

  selfSkipService = inject(SelfSkipService, {
    skipSelf: true
  })


  ngOnInit() {
    console.log(this.selfSkipService)
  }

}
