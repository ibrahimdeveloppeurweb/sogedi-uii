import { map} from 'rxjs/operators';
import { Injectable } from '@angular/core';
import {environment} from '@env/environment';
import { HttpClient } from '@angular/common/http';
import { NoInternetHelper } from 'src/app/global-component';
import { TokenStorageService } from '../extra/token-storage.service';
@Injectable({
  providedIn: 'root',
})
export class AuthWithGoogleService {
  private url = 'saml/login';
  private urlBase = environment.publicUrl;

  constructor(
    private http: HttpClient,
    private tokenService: TokenStorageService,
  ) {}

  login() {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return ;
    }
    window.open(`${this.urlBase}/${this.url}`, '_self');
  }

  checkToken(data:any) {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return null ;
    }
    return this.http.post(`${environment.serverUrl}/login-with-google`, data)
    .pipe(
      map((res: any) => {
        this.tokenService.setSignatureToken(res.signature);
        this.tokenService.setProfileToken(res.profil);
        this.tokenService.setPermissionToken(res);
        this.tokenService.setValidateurToken(res);
        this.tokenService.setDataToken(res);
        return res;
      })
    );
  }
}
