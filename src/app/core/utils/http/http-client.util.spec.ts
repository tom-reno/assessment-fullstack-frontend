import { TestBed } from '@angular/core/testing';

import { HttpClientUtil } from './http-client.util';

describe('HttpClientService', () => {
  let service: HttpClientUtil;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpClientUtil);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
