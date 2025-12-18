import {Injectable} from '@angular/core';
import {PreloadingStrategy, Route} from '@angular/router';
import {Observable, of, timer} from 'rxjs';
import {map} from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class PreloadingStrategyService implements PreloadingStrategy {
  preload(route: Route, fn: () => Observable<any>): Observable<any> {
    const loadRoute = (delay) => delay > 0 ? timer(delay*1000).pipe(map(() => fn())) : fn();
    if (route.data && route.data['preload'] === true) {
      const delay = route.data['delai'] ? route.data['delai'] : 0;
      return loadRoute(delay);
    }
    return of(null);
  }
}
