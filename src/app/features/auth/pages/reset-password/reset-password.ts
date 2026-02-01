import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  private forgetPassword = inject(AuthService);
  constructor(private router: Router) {}

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  get email() {
    return this.loginForm.get('email');
  }

  onSubmit() {
    this.forgetPassword.forgetPassword(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.router.navigate(['/forgot-password/kdkdkd']);
        alert(res.message);
      },
      error: (err) => {
        alert('An unexpected error occurred. Please try again.');
      },
    });
  }
}
