import { registerLocaleData } from '@angular/common';
import localeHr from '@angular/common/locales/hr';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

// hrvatski format brojeva i datuma: {{ 1234.5 | number }} → 1.234,5
registerLocaleData(localeHr);

// HttpClient se u Angularu 22 ne mora posebno uključivati (provideHttpClient nije potreban).
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: LOCALE_ID, useValue: 'hr' },
  ],
};
