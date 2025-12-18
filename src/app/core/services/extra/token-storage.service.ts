import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const RATE_TOKEN = 'sgd_rate_token';
const DATA_TOKEN = 'sgd_token';
const LOCKED_TOKEN = 'sgd_locked_token';
const PROFILE_TOKEN = 'sgd_profile_token';
const SIGNATURE_TOKEN = 'sgd_signature_token';
const PERMISSION_TOKEN = 'sgd_permission_token';
const VALIDATEUR_TOKEN = 'sgd_validateur_token';
const MENU_VALIDATEUR = 'sgd_menu_validateur';

const STORE_KEY = 'connectionTime';
const CHECK_INTERVAL = 1000;
const MINUTES_UNITL_AUTO_LOGOUT = 60;

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  val: any;
  isOpen: boolean = false

  constructor(
    public router: Router,
    private http: HttpClient,
  ) {}
  
  public setSignatureToken(res:any): void {
    if (res) {
      let data = {src: res}
      localStorage.setItem(SIGNATURE_TOKEN, JSON.stringify(data));
    }
  }
  public getSignatureToken() {
    const signature = window.localStorage.getItem(SIGNATURE_TOKEN);    
    if (signature) {
      return JSON.parse(signature);
    }
    return null;
  }
  public removeSignatureToken(): void {
    window.localStorage.removeItem(SIGNATURE_TOKEN);
  }
  
  public setProfileToken(res:any): void {
    if (res) {
      let data = {src: res}
      localStorage.setItem(PROFILE_TOKEN, JSON.stringify(data));
    }
  }
  public getProfileToken() {
    const profile = window.localStorage.getItem(PROFILE_TOKEN);    
    if (profile) {
      return JSON.parse(profile);
    }
    return null;
  }
  public removeProfileToken(): void {
    window.localStorage.removeItem(PROFILE_TOKEN);
  }
  
  public setDataToken(res:any): void {
    if (res && res.data) {
      localStorage.setItem(DATA_TOKEN, JSON.stringify(res.data));
    }
  }
  public getDataToken() {
    const data = window.localStorage.getItem(DATA_TOKEN);    
    if (data) {
      return JSON.parse(data);
    }
    return null;
  }
  public removeDataToken(): void {
    window.localStorage.removeItem(DATA_TOKEN);
  }
  
  public setRateToken(res:any): void {
    if (res && res.data) {
      localStorage.setItem(RATE_TOKEN, JSON.stringify(res.data));
    }
  }
  public getRateToken() {
    const rate = window.localStorage.getItem(RATE_TOKEN);    
    if (rate) {
      return JSON.parse(rate);
    }
    return null;
  }
  public removeRateToken(): void {
    window.localStorage.removeItem(RATE_TOKEN);
  }
  
  public setPermissionToken(res:any): void {
    if (res && res.data) {
      localStorage.setItem(PERMISSION_TOKEN, JSON.stringify(res.data.permissions));
    }
  }
  public getPermissionToken() {
    const permission = window.localStorage.getItem(PERMISSION_TOKEN);    
    if (permission) {
      return JSON.parse(permission);
    }
    return null;
  }
  public removePermissionToken(): void {
    window.localStorage.removeItem(PERMISSION_TOKEN);
  }
  
  public setValidateurToken(res:any): void {
    if (res && res.data) {
      localStorage.setItem(VALIDATEUR_TOKEN, JSON.stringify(res.data.validateurToken));
    }
  }
  public getValidateurToken() {
    const validateur = window.localStorage.getItem(VALIDATEUR_TOKEN);    
    if (validateur) {
      return JSON.parse(validateur);
    }
    return null;
  }
  
  public removeValidateurToken(): void {
    window.localStorage.removeItem(VALIDATEUR_TOKEN);
  }

  public setMenuValidateur(res: any): void {
  if (res && res.data) {
    localStorage.setItem(MENU_VALIDATEUR, JSON.stringify(res.data.menuValidateur));
  }
 }
  public getMenuValidateur(){
    const valideur = window.localStorage.getItem(MENU_VALIDATEUR); 
    if (valideur) {
      return JSON.parse(valideur);
    }
    return null;

  }

  public setLockedToken(res:any): void {
    if (res) {
      localStorage.setItem(LOCKED_TOKEN, JSON.stringify(res));
    }
  }
  public getLockedToken() {
    const locked = window.localStorage.getItem(LOCKED_TOKEN);    
    if (locked) {
      return JSON.parse(locked);
    }
    return null;
  }
  public removeLockedToken(): void {
    window.localStorage.removeItem(LOCKED_TOKEN);
  }

  public getToken(): string {
    return this.getDataToken().token;
  }
  public getRefreshToken(): string {
    return this.getDataToken().refreshToken;
  }

  public getLastAction() {
    return parseInt(sessionStorage.getItem(STORE_KEY) || '{}');
  }
  public setLastAction(lastAction: number) {
    sessionStorage.setItem(STORE_KEY, lastAction.toString());
  }
  
  public initListener() {
    document.body.addEventListener('click', () => this.reset());
    document.body.addEventListener('mouseover', () => this.reset());
    document.body.addEventListener('mouseout', () => this.reset());
    document.body.addEventListener('keydown', () => this.reset());
    document.body.addEventListener('keyup', () => this.reset());
    document.body.addEventListener('keypress', () => this.reset());
    window.addEventListener('storage', () => this.storageEvt());
  }

  public initInterval() {
    setInterval(() => {
      this.check();
    }, CHECK_INTERVAL);
  }

  public reset() {
    this.setLastAction(Date.now());
  }

  public check() {
    const now = Date.now();
    const timeleft = this.getLastAction() + MINUTES_UNITL_AUTO_LOGOUT * 60 * 1000;
    const diff = timeleft - now;
    const isTimeout = diff < 0;
    if (isTimeout && localStorage.getItem(DATA_TOKEN) != null) {
      this.removeDataToken()
    }
  }

  public storageEvt() {
    this.val = sessionStorage.getItem(STORE_KEY);
  }
  
  public removeAllToken() {
    this.removeSignatureToken();
    this.removeProfileToken();
    this.removeDataToken();
    this.removeRateToken();
    this.removePermissionToken();
    this.removeValidateurToken();
    this.removeLockedToken();
  }

  async refreshToken() {
    const refreshToken = this.getRefreshToken();
    const token = this.getToken();
    const body = {refreshToken};
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    this.http.post(`${environment.serverUrl}/token/refresh`, body, {headers})
      .subscribe((res) => {
      }, (error) => {
    });
  }
}