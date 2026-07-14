import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyKyb } from './verify-kyb';

describe('VerifyKyb', () => {
  let component: VerifyKyb;
  let fixture: ComponentFixture<VerifyKyb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifyKyb],
    }).compileComponents();

    fixture = TestBed.createComponent(VerifyKyb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
