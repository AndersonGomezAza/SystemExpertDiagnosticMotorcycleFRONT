import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotosComponents } from './motos-components';

describe('MotosComponents', () => {
  let component: MotosComponents;
  let fixture: ComponentFixture<MotosComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotosComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MotosComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
