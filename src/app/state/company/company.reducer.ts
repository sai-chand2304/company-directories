import { createReducer, on } from '@ngrx/store';
import * as CompanyActions from './company.actions';
import { CompanyState, initialState } from './company.state';

export const companyReducer = createReducer(
  initialState,

  on(CompanyActions.loadCompanies, state => ({ ...state, loading: true })),
  
  on(CompanyActions.loadCompaniesSuccess, (state, { companies }) => {
    const industries = ['All', ...new Set(companies.map(c => c.industry))];
    const locations = ['All', ...new Set(companies.map(c => c.location))];
    return {
      ...state,
      companies,
      filteredCompanies: companies,
      industries,
      locations,
      loading: false
    };
  }),

  on(CompanyActions.loadCompaniesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(CompanyActions.updateSearchText, (state, { searchText }) => ({ ...state, searchText })),
  on(CompanyActions.updateIndustry, (state, { industry }) => ({ ...state, selectedIndustry: industry })),
  on(CompanyActions.updateLocation, (state, { location }) => ({ ...state, selectedLocation: location })),

  on(CompanyActions.applyFilters, (state) => {
    const filtered = state.companies.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(state.searchText.toLowerCase());
      const matchesIndustry = state.selectedIndustry === 'All' || c.industry === state.selectedIndustry;
      const matchesLocation = state.selectedLocation === 'All' || c.location === state.selectedLocation;
      return matchesSearch && matchesIndustry && matchesLocation;
    });
    return { ...state, filteredCompanies: filtered };
  })
);
