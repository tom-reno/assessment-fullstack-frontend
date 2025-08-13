import {ComponentFixture, TestBed} from '@angular/core/testing';
import {LabeledSelectComponent} from './labeled-select.component';
import {ComponentRef} from '@angular/core';
import {SelectOptions} from '../select/select.options';
import {FormControl} from '@angular/forms';

describe('LabeledSelectComponent', () => {
  let component: LabeledSelectComponent;
  let componentRef: ComponentRef<LabeledSelectComponent>;
  let fixture: ComponentFixture<LabeledSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabeledSelectComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LabeledSelectComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('label', 'test-label');
    componentRef.setInput('options', {test: {key: 'test'} as SelectOptions});
    componentRef.setInput('formCtrl', new FormControl(''));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
