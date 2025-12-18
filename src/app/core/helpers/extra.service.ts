import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExtraConfigService {
  private compactMenuSubject = new BehaviorSubject<boolean>(false);
  compactMenu$ = this.compactMenuSubject.asObservable();

  toggleCompactMenu() {
    this.compactMenuSubject.next(!this.compactMenuSubject.value);
  }



}