import { Component } from '@angular/core';
import { SelfService } from './self-service';
import { SelfChild } from './self-child/self-child';

@Component({
  imports: [SelfChild],
  selector: 'app-self',
  styleUrl: './self.scss',
  templateUrl: './self.html',
  providers: [SelfService]
})
export class Self {}
