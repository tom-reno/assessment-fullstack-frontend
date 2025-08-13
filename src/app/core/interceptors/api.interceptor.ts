import {Injectable} from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../../environments/environment';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let requestUrl: string = req.url;
    if (requestUrl.startsWith('/persons')) {
      requestUrl = environment.personApiUrl + requestUrl;
    }
    req = req.clone({url: requestUrl});
    return next.handle(req);
  }

}
