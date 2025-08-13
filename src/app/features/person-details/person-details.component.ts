import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Person} from '../../core/models/person.model';
import {Observable} from 'rxjs';
import {PersonService} from '../../core/services/person.service';
import {AsyncPipe, NgIf} from '@angular/common';
import {LabeledTextComponent} from '../../shared/components/labeled-text/labeled-text.component';
import {IconButtonComponent} from '../../shared/components/icon-button/icon-button.component';
import {faArrowLeft, faBackward} from '@fortawesome/free-solid-svg-icons';
import {ViewHeaderComponent} from '../../shared/components/view-header/view-header.component';

@Component({
  selector: 'aff-person-details',
  imports: [NgIf, AsyncPipe, LabeledTextComponent, IconButtonComponent, ViewHeaderComponent],
  templateUrl: './person-details.component.html',
  styleUrl: './person-details.component.scss'
})
export class PersonDetailsComponent {

  private readonly _route: ActivatedRoute = inject(ActivatedRoute);
  private _personService: PersonService = inject(PersonService);

  protected readonly faArrowLeft = faArrowLeft;

  person$: Observable<Person> | undefined;

  ngOnInit() {
    this._route.paramMap.subscribe(params => {
      this.person$ = this._personService.getPersonById(Number(params.get('id')))
    });
  }

  onBackButtonClick() {
    history.back();
  }

}
