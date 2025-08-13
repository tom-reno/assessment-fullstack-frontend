import {Component, input} from '@angular/core';

@Component({
  selector: 'aff-view-header',
  imports: [],
  templateUrl: './view-header.component.html',
  styleUrl: './view-header.component.scss'
})
export class ViewHeaderComponent {

  titleText = input.required<string>();

}
