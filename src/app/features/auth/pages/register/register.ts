import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AbstractControl, FormBuilder, ValidationErrors, Validators, FormsModule, ReactiveFormsModule, FormGroup } from "@angular/forms";
import { AuthService } from '../../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  private router = inject(Router)
  private auth = inject(AuthService)
  private fb = inject(FormBuilder)

  signupForm = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(3)]],
    lastName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  },
    { validators: this.passwordMatchValidator.bind(this) }
  )

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get("password")?.value;
    const confirmPassword = control.get("confirmPassword")?.value;
    
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log("Data to send:", this.signupForm.value);

      // إزالة confirmPassword قبل الإرسال
      const formData = { ...this.signupForm.value };
      delete formData.confirmPassword;

      this.auth.addUser(formData).subscribe({
        next: (data: any) => {
          this.router.navigate(['/verify-code']);
        },
        error: (err) => {
          console.error("Error:", err);

          if (err.status === 400) {
            alert("Password and confirmation do not match.");
          } else if (err.status === 409) {
            alert("This email is already registered.");
          } else {
            alert("An unexpected error occurred. Please try again.");
          }
        },
        complete: () => console.log("Completed"),
      });
    } else {
      // تصحيح دالة markFormGroupTouched مع تحديد النوع
      this.markFormGroupTouched(this.signupForm);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach((control: AbstractControl) => {
      control.markAsTouched();
      
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // أو بديل أبسط بدون recursion
  private markAllAsTouched(): void {
    this.signupForm.markAllAsTouched();
  }

  // خاصيات مساعدة
  get firstName() { return this.signupForm.get('firstName'); }
  get lastName() { return this.signupForm.get('lastName'); }
  get email() { return this.signupForm.get('email'); }
  get phone() { return this.signupForm.get('phone'); }
  get password() { return this.signupForm.get('password'); }
  get confirmPassword() { return this.signupForm.get('confirmPassword'); }
}


