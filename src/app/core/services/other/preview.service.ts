import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PreviewService {
  private urlBase = environment.publicUrl;

  constructor(private http: HttpClient) { }

  download(url: string): Observable<Blob> {
    return this.http.get(this.urlBase + url, {
      responseType: 'blob'
    })
  }
}
