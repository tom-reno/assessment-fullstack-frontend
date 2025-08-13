import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ActionButtonComponent} from './action-button.component';
import {ComponentRef} from '@angular/core';

describe('ActionButtonComponent', () => {
  let component: ActionButtonComponent;
  let componentRef: ComponentRef<ActionButtonComponent>;
  let fixture: ComponentFixture<ActionButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionButtonComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ActionButtonComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('label', 'test-label');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
