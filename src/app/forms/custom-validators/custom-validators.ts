import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';



function rangeValidator(control: AbstractControl) {
  if (control?.get('max')?.value < control?.get('min')?.value) {
    return { rangeInvalid: true}
  } 

  return null;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-custom-validators',
  styleUrl: './custom-validators.scss',
  templateUrl: './custom-validators.html',
})
export class CustomValidators {

  formGroup = new FormGroup({
    min: new FormControl(),
    max: new FormControl()
  }, { validators: [rangeValidator]})

}
