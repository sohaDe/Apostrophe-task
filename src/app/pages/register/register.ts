import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonCol, IonContent, IonIcon, IonInput, IonItem, IonRow, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { eyeOff, eyeOffOutline, globeOutline } from 'ionicons/icons';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';


function passwordMatchValidator(c: AbstractControl) {
  const pass = c.get('password')?.value;
  const confirm = c.get('confirmPassword')?.value;
  return pass === confirm ? null : { mismatch: true };
}
@Component({
  selector: 'app-register',
  imports: [
    IonInput, IonItem, IonButton, CommonModule, IonContent, IonIcon, IonCol, IonRow, IonText,

    FormsModule, ReactiveFormsModule,

    NzDividerModule, NzButtonModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    addIcons({ globeOutline, eyeOff, eyeOffOutline })

  }

  ngOnInit() {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: passwordMatchValidator });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.router.navigate(['/startpage']);
  }

  login() {
    this.router.navigate(['/login']);
  }
}
