import { Company } from '../../models/company.model';

export interface CompanyState {
  companies: Company[];
  filteredCompanies: Company[];
  industries: string[];
  locations: string[];
  searchText: string;
  selectedIndustry: string;
  selectedLocation: string;
  loading: boolean;
  error: string | null;
}

export const initialState: CompanyState = {
  companies: [],
  filteredCompanies: [],
  industries: [],
  locations: [],
  searchText: '',
  selectedIndustry: 'All',
  selectedLocation: 'All',
  loading: false,
  error: null
};
