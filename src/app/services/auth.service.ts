import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private url: string = '';
  private api: string = "http://localhost:3000"
  constructor(private httpClient: HttpClient) {}
  addUser(userData: any) {
    this.url = `${this.api}/signup`;
    return this.httpClient.post(this.url, userData);
  }

  loginUser(userData: any) {
    this.url =`${this.api}/login`;
    return this.httpClient.post(this.url, userData, { withCredentials: true });
  }
  verify(userData: any) {
    this.url = `${this.api}/verified`;
    return this.httpClient.post(this.url, userData, { withCredentials: true });
  }
  forgetPassword(mailSend: { email: string }) {
    this.url = `${this.api}/forgot-password`;
    return this.httpClient.post(this.url, mailSend, { withCredentials: true });
  }
  resetPassword(token: string, newPassword: string) {
    this.url = `${this.api}/reset-password/${token}`;
    return this.httpClient.post(this.url, { newPassword }, { withCredentials: true });
  }
  logout() {
    this.url = `http://localhost:3000/logout`;

    return this.httpClient.get(this.url);
  }
  sendOtp() {
    this.url = `http://localhost:3000/otp`;
    return this.httpClient.get(this.url);
  }
}
