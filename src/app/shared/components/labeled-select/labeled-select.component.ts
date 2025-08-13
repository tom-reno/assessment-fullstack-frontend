import {Component, input, output} from '@angular/core';
import {SelectOptions} from '../select/select.options';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'aff-labeled-select',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './labeled-select.component.html',
  styleUrl: './labeled-select.component.scss'
})
export class LabeledSelectComponent {

  id = input<string>();
  label = input.required<string>();
  options = input.required<{ [key: string]: SelectOptions }>();
  placeholder = input<string>();
  required = input<boolean>();
  formCtrl = input.required<FormControl>();
  errorMessages = input<{ [key: string]: string }>();

  optionSelected = output<string>();

  readonly objectKeys = Object.keys;

  onSelect(option: string) {
    this.optionSelected.emit(option);
  }

  hasError() {
    return this.formCtrl().touched && this.formCtrl().invalid;
  }

  retrieveErrorMessage() {
    if (this.hasError() && this.errorMessages()) {
      const errorKey = [...Object.keys(this.formCtrl().errors!).values()][0];
      return this.errorMessages()![errorKey];
    }
    return '';
  }

}
