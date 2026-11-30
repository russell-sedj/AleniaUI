import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuiSommesNousComponent } from './qui-sommes-nous.component';

describe('QuiSommesNousComponent', () => {
  let component: QuiSommesNousComponent;
  let fixture: ComponentFixture<QuiSommesNousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuiSommesNousComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuiSommesNousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
