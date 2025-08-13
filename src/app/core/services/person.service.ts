import {inject, Injectable} from '@angular/core';
import {PersonClient} from '../clients/person.client';
import {Person} from '../models/person.model';
import {Observable} from 'rxjs';
import {PageRequest, PageResponse} from '../models/page.model';
import {FilterRequest} from '../models/filter.model';
import {Color} from '../models/color.model';

@Injectable({providedIn: 'root'})
export class PersonService {

  private _personClient: PersonClient = inject<PersonClient>(PersonClient);

  getAllPersons(filterRequest?: FilterRequest, pageRequest?: PageRequest): Observable<PageResponse> {
    return this._personClient.fetchAll(filterRequest, pageRequest);
  }

  getPersonsByColor(color: Color, filterRequest?: FilterRequest, pageRequest?: PageRequest): Observable<PageResponse> {
    return this._personClient.fetchByColor(color, filterRequest, pageRequest);
  }

  getPersonById(id: number): Observable<Person> {
    return this._personClient.fetchById(id);
  }

  savePerson(person: Person) {
    return this._personClient.save(person);
  }

}
