import {Component, inject, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {TableComponent} from '../../shared/components/table/table.component';
import {Person} from '../../core/models/person.model';
import {PersonService} from '../../core/services/person.service';
import {catchError, map, Observable, of} from 'rxjs';
import {TableHeaderOptions} from '../../shared/components/table/table.options';
import {Sort} from '@angular/material/sort';
import {AsyncPipe} from '@angular/common';
import {PageRequest} from '../../core/models/page.model';
import {SelectOptions} from '../../shared/components/select/select.options';
import {Color, colorEnum, ColorTranslations} from '../../core/models/color.model';
import {FilterRequest} from '../../core/models/filter.model';
import {IconButtonComponent} from '../../shared/components/icon-button/icon-button.component';
import {faAdd} from '@fortawesome/free-solid-svg-icons';
import {SelectComponent} from '../../shared/components/select/select.component';
import {SearchInputComponent} from '../../shared/components/search-input/search-input.component';
import {ViewHeaderComponent} from '../../shared/components/view-header/view-header.component';

@Component({
  selector: 'aff-person-overview',
  imports: [TableComponent, AsyncPipe, IconButtonComponent, SelectComponent, SearchInputComponent, ViewHeaderComponent],
  providers: [PersonService],
  templateUrl: './person-overview.component.html',
  styleUrl: './person-overview.component.scss'
})
export class PersonOverviewComponent implements OnInit {

  private _router: Router = inject<Router>(Router);
  private _personService: PersonService = inject<PersonService>(PersonService);

  tableHeaderOptions = {
    "id": {text: "ID", sortable: true} as TableHeaderOptions,
    "name": {text: "Vorname", sortable: true} as TableHeaderOptions,
    "lastname": {text: "Nachname", sortable: true} as TableHeaderOptions,
    "zipcode": {text: "Postleitzahl", sortable: true} as TableHeaderOptions,
    "city": {text: "Ortschaft", sortable: true} as TableHeaderOptions,
    "color": {text: "Lieblingsfarbe", sortable: true} as TableHeaderOptions
  };

  colorSelectOptions = {
    "none": {label: "Keine Farbauswahl"} as SelectOptions,
    "blue": {label: ColorTranslations[Color.Blue]} as SelectOptions,
    "yellow": {label: ColorTranslations[Color.Yellow]} as SelectOptions,
    "green": {label: ColorTranslations[Color.Green]} as SelectOptions,
    "red": {label: ColorTranslations[Color.Red]} as SelectOptions,
    "turquoise": {label: ColorTranslations[Color.Turquoise]} as SelectOptions,
    "violet": {label: ColorTranslations[Color.Violet]} as SelectOptions,
    "white": {label: ColorTranslations[Color.White]} as SelectOptions
  };

  persons$: Observable<Person[]> | undefined;

  colorSelection: string | null = null;
  readonly faAdd = faAdd;

  private _pageRequest: PageRequest | undefined;
  private _filterRequest: FilterRequest = {};

  ngOnInit(): void {
    this._loadAllPersons()
  }

  onClickTableRow(person: Person): void {
    this._router.navigate(['/person-details', {id: person.id}]);
  }

  onSortTable(sort: Sort | null) {
    this._pageRequest = sort ? {sort: [`${sort.active},${sort.direction}`]} as PageRequest : undefined;
    this._loadAllPersons(this._filterRequest, this._pageRequest);
  }

  onSearch(search: string) {
    this._filterRequest = {...this._filterRequest, search}
    this._loadAllPersons(this._filterRequest, this._pageRequest);
  }

  onColorSelected(color: string) {
    if (color === 'none') {
      this._filterRequest.color = undefined;
      this._loadAllPersons(this._filterRequest, this._pageRequest);
    } else if (this._filterRequest.search) {
      this._filterRequest = {...this._filterRequest, color: colorEnum(color)!};
      this._loadAllPersons(this._filterRequest, this._pageRequest);
    } else {
      this.persons$ = this._personService
        .getPersonsByColor(colorEnum(color)!, this._filterRequest, this._pageRequest).pipe(
          map(pageResponse => pageResponse.content),
          catchError(() => of([]))
        );
    }
  }

  onClickAddButton() {
    this._router.navigate(['/person-edit']);
  }

  private _loadAllPersons(filterRequest?: FilterRequest, pageRequest?: PageRequest): void {
    this.persons$ = this._personService.getAllPersons(filterRequest, pageRequest).pipe(
      map(pageResponse => pageResponse.content),
      catchError(() => of([]))
    );
  }

}
