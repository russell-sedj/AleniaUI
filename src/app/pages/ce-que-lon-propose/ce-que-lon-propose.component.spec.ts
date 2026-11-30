import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CeQueLonProposeComponent } from './ce-que-lon-propose.component';

describe('CeQueLonProposeComponent', () => {
  let component: CeQueLonProposeComponent;
  let fixture: ComponentFixture<CeQueLonProposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CeQueLonProposeComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CeQueLonProposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
