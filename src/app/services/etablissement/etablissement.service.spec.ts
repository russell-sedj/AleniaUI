import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import { EtablissementService } from './etablissement.service';

describe('EtablissementService', () => {
  let service: EtablissementService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])] });
    service = TestBed.inject(EtablissementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
