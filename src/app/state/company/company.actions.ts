import { createAction, props } from '@ngrx/store';
import { Company } from '../../models/company.model';

// Load companies
export const loadCompanies = createAction('[Company] Load Companies');
export const loadCompaniesSuccess = createAction(
  '[Company] Load Companies Success',
  props<{ companies: Company[] }>()
);
export const loadCompaniesFailure = createAction(
  '[Company] Load Companies Failure',
  props<{ error: string }>()
);

// Update filters
export const updateSearchText = createAction('[Company] Update Search', props<{ searchText: string }>());
export const updateIndustry = createAction('[Company] Update Industry', props<{ industry: string }>());
export const updateLocation = createAction('[Company] Update Location', props<{ location: string }>());
export const applyFilters = createAction('[Company] Apply Filters');
