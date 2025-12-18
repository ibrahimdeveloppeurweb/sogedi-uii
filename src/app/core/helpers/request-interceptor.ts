import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';


@Injectable()
export class RequestInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (environment.production) {
        // Modify the request URL to use HTTPS
        const secureRequest = request.clone({
          url: request.url.replace('http://', 'https://')
        });
    
        // Pass the modified request to the next interceptor or to the server
        return next.handle(secureRequest);
    } else {
        // Allow the request to proceed as is in development
        return next.handle(request);
    }
  }
}