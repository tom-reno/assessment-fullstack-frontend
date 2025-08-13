import {Component, input} from '@angular/core';

@Component({
  selector: 'aff-labeled-text',
  imports: [],
  templateUrl: './labeled-text.component.html',
  styleUrl: './labeled-text.component.scss'
})
export class LabeledTextComponent {

  id = input<string>();
  label = input.required<string>();
  text = input.required<string>();
  clazz = input<string>();

}
