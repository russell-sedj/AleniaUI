import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profil3Component } from './profil3.component';

describe('Profil3Component', () => {
  let component: Profil3Component;
  let fixture: ComponentFixture<Profil3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profil3Component],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Profil3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
