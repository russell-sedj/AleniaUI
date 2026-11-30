import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import { CertificationService } from './certification.service';

describe('CertificationService', () => {
  let service: CertificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])] });
    service = TestBed.inject(CertificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
