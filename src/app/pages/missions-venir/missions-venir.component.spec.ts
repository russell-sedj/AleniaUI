import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionsVenirComponent } from './missions-venir.component';

describe('MissionsVenirComponent', () => {
  let component: MissionsVenirComponent;
  let fixture: ComponentFixture<MissionsVenirComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionsVenirComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissionsVenirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
