import { TestBed } from '@angular/core/testing';
import { PersonClient } from './person.client';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('PersonClient', () => {
  let service: PersonClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PersonClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
