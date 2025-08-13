import {Component, input, output} from '@angular/core';

@Component({
  selector: 'aff-action-button',
  imports: [],
  templateUrl: './action-button.component.html',
  styleUrl: './action-button.component.scss'
})
export class ActionButtonComponent {

  id = input<string>();
  type = input<string>("button");
  label = input.required<string>();
  disabled = input<boolean>(false);

  buttonClicked = output();

  onClick() {
    this.buttonClicked.emit();
  }

}
