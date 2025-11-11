import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CompanyState } from './company.state';
import { Company } from '../../models/company.model';

// Feature key is 'company' because you provided the reducer as { company: companyReducer }
const selectCompanyFeature = createFeatureSelector<CompanyState>('company');

/* Basic selectors */
export const selectCompanies = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.companies
);

export const selectFilteredCompanies = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.filteredCompanies
);

export const selectIndustries = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.industries
);

export const selectLocations = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.locations
);

export const selectSearchText = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.searchText
);

export const selectSelectedIndustry = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.selectedIndustry
);

export const selectSelectedLocation = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.selectedLocation
);

export const selectLoading = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.loading
);

export const selectError = createSelector(
  selectCompanyFeature,
  (state: CompanyState) => state.error
);

/* Derived selectors (examples) */
export const selectCompaniesCount = createSelector(
  selectCompanies,
  (companies: Company[]) => companies.length
);

export const selectFilteredCount = createSelector(
  selectFilteredCompanies,
  (filtered: Company[]) => filtered.length
);