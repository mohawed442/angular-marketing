import { Component, inject, OnChanges, SimpleChanges } from '@angular/core';
import { RouterLink, Router, RouterLinkActive } from '@angular/router';

import { CommonModule } from '@angular/common';
import { AuthService } from '../../../../services/auth.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Lodning } from '../../../../shared/components/lodning/lodning';
import { NotificationService } from '../../../../services/notification.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, CommonModule, ReactiveFormsModule, Lodning],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loading: boolean = false;
  messages: string = '';

  private login = inject(AuthService);
  constructor(
    private router: Router,
    private notificationService: NotificationService,
  ) {}

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/),
    ]),
  });

  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }

  onSubmit() {
    this.router.navigate(['/loding']);
    this.login.loginUser(this.loginForm.value).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.data.token);
        this.router.navigate(['/']);
        this.notificationService.show(res.message, 3000);
      },
      error: (err) => {
        if (err.status === 403) {
          this.router.navigate(['/verify-otp']);
        }
        this.router.navigate(['/login']);
        this.notificationService.show(err.message, 3000);
      },
    });
  }
}
