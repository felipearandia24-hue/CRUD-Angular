import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppEstudiantes } from './app-estudiantes';

describe('AppEstudiantes', () => {
  let component: AppEstudiantes;
  let fixture: ComponentFixture<AppEstudiantes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppEstudiantes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppEstudiantes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
