import { Component } from '@angular/core';
import { OptionalChild } from './optional-child/optional-child';

@Component({
  imports: [OptionalChild],
  selector: 'app-optional',
  styleUrl: './optional.scss',
  templateUrl: './optional.html',
})
export class Optional {}
