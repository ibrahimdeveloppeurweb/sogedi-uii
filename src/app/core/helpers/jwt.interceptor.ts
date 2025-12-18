import { Injectable } from '@angular/core';
import {
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  user: any;
  token!: string;

  constructor(
    private tokenService: TokenStorageService
  ) {
    this.user = this.tokenService.getDataToken() ? this.tokenService.getDataToken().role : null;
  }

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const user = this.tokenService.getDataToken() ? this.tokenService.getDataToken().role : null;
    console.log(this.tokenService.getDataToken());
    
    if (user) {
      this.token = this.tokenService.getDataToken().token;
      if (this.token) {
        request = request.clone({
          setHeaders: {
            Authorization: `Bearer ${this.token}`
          }
        });
      }
    }
    return next.handle(request);
  }
}
