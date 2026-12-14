import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, delay } from 'rxjs';


@Component({
  imports: [ReactiveFormsModule, NgTemplateOutlet, NgComponentOutlet],
  selector: 'app-forms',
  styleUrl: './forms.scss',
  templateUrl: './forms.html',
})
export class Forms implements OnInit {

  formBuilder = inject(FormBuilder);


  formGroup = this.formBuilder.nonNullable.group({
    username: [{ value: 'Alex', disabled: true }],
    password: [null, [Validators.maxLength(5), Validators.required]], 
    email: [null, [Validators.maxLength(5), Validators.email]],
  })

  formArrayFormControl = this.formBuilder.array([
    
  ])

  add() {
    this.formArrayFormControl.push(new FormControl('', Validators.required))
  }

  removeAt(index: number) {
    this.formArrayFormControl.removeAt(index)
  }


  public searchFormControl = new FormControl('', [Validators.required, Validators.minLength(8)]);

  ngOnInit(): void {
    this.formGroup.statusChanges.subscribe(console.log)


    // this.formGroup.valueChanges.subscribe(console.log)
    

    // this.searchFormControl.valueChanges
    // .pipe(
    //   debounceTime(500),
    //   delay(1500)
    // ).subscribe(() => {
    //   console.log(this.searchFormControl)
    // })
  }


  addNewUserValue() {
    this.username.setValue('John');
  }

  get username(): FormControl {
    return this.formGroup.get('username') as FormControl;
  }

  get email(): FormControl {
    return this.formGroup.get('email') as FormControl;
  }

  get password(): FormControl {
    return this.formGroup.get('password') as FormControl;
  }

  reset() {
    this.searchFormControl.reset();
  }

  setDefaultFormGroupValues() {
    
  }

  submit() {
    console.log(this.searchFormControl.value)
  }


  onSubmit() {
    console.log(this.formGroup.value)

    console.log(this.formGroup.getRawValue())
  }

}
