import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {PageRequest, PageResponse} from '../models/page.model';
import {Person} from '../models/person.model';
import {HttpClientUtil} from '../utils/http/http-client.util';
import {FilterRequest} from '../models/filter.model';
import {Color} from '../models/color.model';

@Injectable({providedIn: 'root'})
export class PersonClient {

  private _httpClient: HttpClient = inject<HttpClient>(HttpClient);
  private _httpClientUtil: HttpClientUtil = inject<HttpClientUtil>(HttpClientUtil);

  fetchAll(filterRequest?: FilterRequest, pageRequest?: PageRequest): Observable<PageResponse> {
    let params: HttpParams = this._httpClientUtil.createKeyValueObjParams(filterRequest);
    params = this._httpClientUtil.appendKeyValueObjParams(pageRequest, params);
    return this._httpClient.get<PageResponse>('/persons', {params});
  }

  fetchByColor(color: Color, filterRequest?: FilterRequest, pageRequest?: PageRequest): Observable<PageResponse> {
    let params: HttpParams = this._httpClientUtil.createKeyValueObjParams(filterRequest);
    params = this._httpClientUtil.appendKeyValueObjParams(pageRequest, params);
    return this._httpClient.get<PageResponse>(`/persons/color/${color}`, {params});
  }

  fetchById(id: number): Observable<Person> {
    return this._httpClient.get<Person>(`/persons/${id}`);
  }

  save(person: Person): Observable<Person> {
    return this._httpClient.post<Person>('/persons', person);
  }

}
