import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notificationSubject = new Subject<{ message: string, duration?: number }>();
  public notifications$ = this.notificationSubject.asObservable();

  show(message: string, duration: number = 3000) {
    this.notificationSubject.next({ message, duration });
  }
}
