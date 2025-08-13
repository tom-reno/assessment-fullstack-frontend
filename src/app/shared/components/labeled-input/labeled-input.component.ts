import {Component, input, model} from '@angular/core';
import {NgIf} from '@angular/common';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'aff-labeled-input',
  imports: [NgIf, FormsModule, ReactiveFormsModule],
  templateUrl: './labeled-input.component.html',
  styleUrl: './labeled-input.component.scss'
})
export class LabeledInputComponent {

  id = input<string>();
  type = input<string>("text");
  label = input.required<string>();
  placeholder = input<string>();
  required = input<boolean>();
  formCtrl = input.required<FormControl>();
  errorMessages = input<{ [key: string]: string }>();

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
