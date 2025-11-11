import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CompanyService } from '../../services/company.service';
import * as CompanyActions from './company.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class CompanyEffects {
  loadCompanies$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CompanyActions.loadCompanies),
      mergeMap(() =>
        this.companyService.getCompanies().pipe(
          map(companies => CompanyActions.loadCompaniesSuccess({ companies })),
          catchError(error => of(CompanyActions.loadCompaniesFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(private actions$: Actions, private companyService: CompanyService) {}
}
