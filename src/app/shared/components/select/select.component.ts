import {Component, effect, input, model, output} from '@angular/core';
import {NgIf} from '@angular/common';
import {SelectOptions} from './select.options';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'aff-select',
  imports: [NgIf, FormsModule, ReactiveFormsModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss'
})
export class SelectComponent {

  id = input<string>();
  options = input.required<{ [key: string]: SelectOptions }>();
  value = model<string | null>(null);
  placeholder = input<string>();

  optionSelected = output<string>();

  readonly objectKeys = Object.keys;

  constructor() {
    effect(() => {
      if (this.value()) {
        this.optionSelected.emit(this.value()!);
      }
    });
  }

}
