import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { Router } from '@angular/router';
import { NoInternetHelper } from 'src/app/global-component';
import { TokenStorageService } from '../extra/token-storage.service';
import { DataToken, LockedToken, PermissionToken, ProfilToken, RateToken, SignatureToken, ValidateurToken } from '@core/models/auth/auth';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {

    constructor(
        public router: Router,
        private http: HttpClient,
        private tokenService: TokenStorageService
    ) {}
    
    login(data:any) {
        data = {...data, type: 'AGENCY'};
        return this.http.post(`${environment.serverUrl}/login`, data).pipe(
            map((res: any) => {
                this.tokenService.setSignatureToken(res.signature);
                this.tokenService.setProfileToken(res.profil);
                this.tokenService.setPermissionToken(res);
                this.tokenService.setValidateurToken(res);
                this.tokenService.setDataToken(res);
                this.tokenService.setMenuValidateur(res);
                
                return res;
            })
        );
    }

    logout(user:any){
      if (!navigator.onLine) {
        NoInternetHelper.internet()
        return null ;
      }
  
      const refreshToken = this.tokenService.getRefreshToken();
      const token = this.tokenService.getToken();
      const body = {refreshToken, user};

      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
  
      return this.http.post(`${environment.serverUrl}/logout`, body).pipe(
        map((res: any) => {
          this.tokenService.removeAllToken();
          return res;
        })
      );
    }
    
  getSignatureToken(): SignatureToken {
    return JSON.parse(localStorage.getItem('sgd_signature_token-data'));
  }
  getProfilToken(): ProfilToken {
    return JSON.parse(localStorage.getItem('profil-agr-data'));
  }
  getDataToken(): DataToken {
    return JSON.parse(localStorage.getItem('sgd_token'));
  }
  getRateToken(): RateToken {
    return JSON.parse(localStorage.getItem('sgd_rate_token'));
  }
  getPermissionToken(): PermissionToken {
    return JSON.parse(localStorage.getItem('sgd_permission_token'));
  }
  getValidateurToken(): ValidateurToken {
    return JSON.parse(localStorage.getItem('sgd_validateur_token'));
  }
  getLockedToken(): LockedToken {
    return JSON.parse(localStorage.getItem('sgd_locked_token'));
  }
  getToken(): string {
    return this.getDataToken().token;
  }
  getRefreshToken(): string {
    return this.getDataToken().refreshToken;
  }
}