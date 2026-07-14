import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondDocumentDialog } from './second-document-dialog';

describe('SecondDocumentDialog', () => {
  let component: SecondDocumentDialog;
  let fixture: ComponentFixture<SecondDocumentDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondDocumentDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(SecondDocumentDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
