import { Component } from '@angular/core';
import { ViewProvidersChild } from './view-providers-child/view-providers-child';
import { ViewProvidersService } from './view-providers-service';

@Component({
  imports: [ViewProvidersChild],
  selector: 'app-view-providers',
  styleUrl: './view-providers.scss',
  templateUrl: './view-providers.html',
  viewProviders: [ViewProvidersService]
})
export class ViewProviders {}
