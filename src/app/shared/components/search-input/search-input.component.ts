import {Component, input, output} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'aff-search-input',
  imports: [FormsModule],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.scss'
})
export class SearchInputComponent {

  id = input<string>();
  minLength = input<number>(2);
  placeholder = input<string>();

  searched = output<string>();

  searchInput: string = '';

  changeInput(event: KeyboardEvent) {
    if (this.searchInput.length >= this.minLength() || event.key === 'Backspace' && this.searchInput.length === 0) {
      this.searched.emit(this.searchInput);
    }
  }

}
