import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.html',
  styleUrls: ['./notification.css'],
  imports: [],
})
export class notification implements OnInit {
  message: string = '';
  visible: boolean = false;
  duration: number = 3000;

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.notificationService.notifications$.subscribe((data) => {
      this.message = data.message || 'hello';
      this.duration = data.duration || 3000;
      this.visible = true;

      setTimeout(() => {
        this.visible = false;
      }, this.duration);
    });
  }
}
