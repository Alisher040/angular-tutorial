import { ApplicationConfig, InjectionToken, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { UserService } from './services/user-service';
import { MockUserService } from './services/mock-user-service';

export const API_URL = new InjectionToken('API_URL')
export const TOKEN = new InjectionToken('TOKEN')

export const PAYMENT = new InjectionToken('PAYMENT')

class Payment {
  constructor(public apiUrl: string, public token: string) {

  }
}


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
      provide: API_URL,
      useValue: 'https://test-api.kz'
    },
    {
      provide: PAYMENT,
      useFactory: () => {
        const apiUrl = 'api.com';
        const token = 'token';
        return new Payment(apiUrl, token)
      }
    }
  ]
};
