import {Component, input, output} from '@angular/core';
import {FaIconComponent, IconDefinition} from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'aff-icon-button',
  imports: [FaIconComponent],
  templateUrl: './icon-button.component.html',
  styleUrl: './icon-button.component.scss'
})
export class IconButtonComponent {

  icon = input.required<IconDefinition>();

  buttonClicked = output();

  onButtonClick() {
    this.buttonClicked.emit()
  }

}
