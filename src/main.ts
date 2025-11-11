import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { HttpClientModule } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { companyReducer } from './app/state/company/company.reducer';
import { CompanyEffects } from './app/state/company/company.effects';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule),
    ...appConfig.providers,
    provideStore(),
    provideStore({ company: companyReducer }),
    provideEffects([CompanyEffects])
]
}).catch(err => console.error(err));