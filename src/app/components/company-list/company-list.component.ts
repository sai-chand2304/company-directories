import { Component, OnInit } from '@angular/core';
import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectFilteredCompanies, selectIndustries, selectLocations, selectSearchText, selectSelectedIndustry, selectSelectedLocation } from '../../state/company/company.selector';
import * as CompanyActions from '../../state/company/company.actions';


@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './company-list.component.html',
  styleUrl: './company-list.component.css'
})
export class CompanyListComponent implements OnInit {
  // companies: Company[] = [];
  // filteredCompanies: Company[] = [];
  // searchText = '';
  // selectedIndustry = 'All';
  // selectedLocation = 'All';

  // industries: string[] = [];
  // locations: string[] = [];

  // constructor(private companyService: CompanyService) {}

  // ngOnInit(): void {
  //   this.companyService.getCompanies().subscribe(data => {
  //     this.companies = data;
  //     this.filteredCompanies = data;
  //     this.industries = ['All', ...new Set(data.map(c => c.industry))];
  //     this.locations = ['All', ...new Set(data.map(c => c.location))];
  //   });
  // }

  // applyFilters() {
  //   this.filteredCompanies = this.companies.filter(c => {
  //     const matchesSearch = c.name.toLowerCase().includes(this.searchText.toLowerCase());
  //     const matchesIndustry = this.selectedIndustry === 'All' || c.industry === this.selectedIndustry;
  //     const matchesLocation = this.selectedLocation === 'All' || c.location === this.selectedLocation;
  //     return matchesSearch && matchesIndustry && matchesLocation;
  //   });
  // }


  companies$!: Observable<Company[]>;
  industries$!: Observable<string[]>;
  locations$!: Observable<string[]>;
  searchText$!: Observable<string>;
  selectedIndustry$!: Observable<string>;
selectedLocation$!: Observable<string>;


  constructor(private store: Store) {}



ngOnInit(): void {
  this.store.dispatch(CompanyActions.loadCompanies());
  this.companies$ = this.store.select(selectFilteredCompanies);
  this.industries$ = this.store.select(selectIndustries);
  this.locations$ = this.store.select(selectLocations);
  this.searchText$ = this.store.select(selectSearchText);
  this.selectedIndustry$ = this.store.select(selectSelectedIndustry);
  this.selectedLocation$ = this.store.select(selectSelectedLocation);
}


  onSearchChange(value: string) {
    this.store.dispatch(CompanyActions.updateSearchText({ searchText: value }));
    this.store.dispatch(CompanyActions.applyFilters());
  }

  onIndustryChange(value: string) {
    this.store.dispatch(CompanyActions.updateIndustry({ industry: value }));
    this.store.dispatch(CompanyActions.applyFilters());
  }

  onLocationChange(value: string) {
    this.store.dispatch(CompanyActions.updateLocation({ location: value }));
    this.store.dispatch(CompanyActions.applyFilters());
  }
}

