// countdown.service.ts
import { Injectable } from '@angular/core';
import { Observable, interval } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CountdownService {
  public targetDate: Date;

  constructor() {}

  startCountdown(): Observable<string> {
    return interval(1000).pipe(
      map(() => this.calculateTimeRemaining()),
      takeWhile(timeRemaining => timeRemaining > 0),
      map(timeRemaining => this.formatTime(timeRemaining))
    );
  }

  private calculateTimeRemaining(): number {
    const currentTime = new Date().getTime();
    const timeRemaining = this.targetDate.getTime() - currentTime;

    return timeRemaining > 0 ? timeRemaining : 0;
  }

  private padZero(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }

  private formatTime(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    const formattedHours = this.padZero(hours % 24);
    const formattedMinutes = this.padZero(minutes % 60);
    const formattedSeconds = this.padZero(seconds % 60);

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }
}
