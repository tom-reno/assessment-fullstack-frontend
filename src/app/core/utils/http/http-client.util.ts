import {Injectable} from '@angular/core';
import {HttpParams} from '@angular/common/http';

@Injectable({providedIn: 'root'})
export class HttpClientUtil {

  appendKeyValueObjParams(keyValueObj: any = {}, params: HttpParams): HttpParams {
    Object.entries(keyValueObj).forEach(entry => params = this.appendParam(entry[0], entry[1], params));
    return params;
  }

  createKeyValueObjParams(keyValueObj: any = {}): HttpParams {
    return this.appendKeyValueObjParams(keyValueObj, new HttpParams());
  }

  appendParam(key: string, value: any, params: HttpParams): HttpParams {
    if (value !== undefined) {
      if (Array.isArray(value)) {
        [...value].forEach(v => params = params.append(key, v))
      } else {
        params = params.append(key, value);
      }
    }
    return params;
  }

  createParam(key: string, value?: any): HttpParams {
    return this.appendParam(key, value, new HttpParams());
  }

}
