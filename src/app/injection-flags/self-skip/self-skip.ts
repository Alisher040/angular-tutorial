import { Component } from '@angular/core';
import { SelfSkipChild } from './self-skip-child/self-skip-child';
import { SelfSkipService } from './self-skip-service';

@Component({
  imports: [SelfSkipChild],
  selector: 'app-self-skip',
  styleUrl: './self-skip.scss',
  templateUrl: './self-skip.html',
  providers: [SelfSkipService]
})
export class SelfSkip {}
