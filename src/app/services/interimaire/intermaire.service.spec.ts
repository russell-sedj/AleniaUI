import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import { InterimaireService } from './intermaire.service';

describe('InterimaireService', () => {
  let service: InterimaireService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])] });
    service = TestBed.inject(InterimaireService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
