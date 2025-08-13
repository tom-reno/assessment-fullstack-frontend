import {Component, inject} from '@angular/core';
import {Person} from '../../core/models/person.model';
import {ActivatedRoute, Router} from '@angular/router';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {LabeledInputComponent} from '../../shared/components/labeled-input/labeled-input.component';
import {LabeledSelectComponent} from '../../shared/components/labeled-select/labeled-select.component';
import {Color, colorEnum, ColorTranslations} from '../../core/models/color.model';
import {SelectOptions} from '../../shared/components/select/select.options';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActionButtonComponent} from '../../shared/components/action-button/action-button.component';
import {PersonService} from '../../core/services/person.service';

@Component({
  selector: 'aff-person-edit',
  imports: [AsyncPipe, LabeledInputComponent, LabeledSelectComponent, ReactiveFormsModule, ActionButtonComponent],
  templateUrl: './person-edit.component.html',
  styleUrl: './person-edit.component.scss'
})
export class PersonEditComponent {

  private _router: Router = inject(Router)
  private readonly _route = inject(ActivatedRoute);
  private _personService: PersonService = inject(PersonService);

  person$: Observable<Person> | undefined;

  colorSelectOptions = {
    "blue": {label: ColorTranslations[Color.Blue]} as SelectOptions,
    "yellow": {label: ColorTranslations[Color.Yellow]} as SelectOptions,
    "green": {label: ColorTranslations[Color.Green]} as SelectOptions,
    "red": {label: ColorTranslations[Color.Red]} as SelectOptions,
    "turquoise": {label: ColorTranslations[Color.Turquoise]} as SelectOptions,
    "violet": {label: ColorTranslations[Color.Violet]} as SelectOptions,
    "white": {label: ColorTranslations[Color.White]} as SelectOptions
  }

  isEdit: boolean = false;

  formGroup: FormGroup = inject(FormBuilder).group({
    name: new FormControl(null, [Validators.required, Validators.pattern('[A-Za-zÄÖÜäöüß\\s]{2,100}')]),
    lastname: new FormControl(null, [Validators.required, Validators.pattern('[A-Za-zÄÖÜäöüß\\s]{2,100}')]),
    zipcode: new FormControl(null, [Validators.required, Validators.pattern('[1-9]{5}')]),
    city: new FormControl(null, [Validators.required, Validators.pattern('[A-Za-zÄÖÜäöüß\\s]{1,30}')]),
    color: new FormControl(null, [Validators.required])
  } as { [key in keyof Person]: FormControl });

  ngOnInit() {
    this._route.paramMap.subscribe(params => {
      this.isEdit = !!params.get('id');
    });
  }

  formControl(path: string): FormControl {
    return this.formGroup!.get(path) as FormControl;
  }

  onFormSubmit() {
    const person = {
      name: this.formGroup.get('name')!.value,
      lastname: this.formGroup.get('lastname')!.value,
      zipcode: this.formGroup.get('zipcode')!.value,
      city: this.formGroup.get('city')!.value,
      color: colorEnum(this.formGroup.get('color')!.value)
    } as Person;
    this._personService.savePerson(person).subscribe(() => {
      this.formGroup.reset();
      this._router.navigate(['/']);
    });
  }

  cancelEdit() {
    this.formGroup.reset();
    this._router.navigate(['/']);
  }

  isSubmitButtonDisabled() {
    return this.formGroup.untouched || this.formGroup.invalid;
  }

}
