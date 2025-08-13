import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LabeledInputComponent} from './labeled-input.component';
import {ComponentRef} from '@angular/core';
import {FormControl} from '@angular/forms';

describe('LabeledInputComponent', () => {
  let component: LabeledInputComponent;
  let componentRef: ComponentRef<LabeledInputComponent>;
  let fixture: ComponentFixture<LabeledInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabeledInputComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LabeledInputComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('label', 'test-label');
    componentRef.setInput('formCtrl', new FormControl(''));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
