import {
    HttpEvent,
    HttpHandler,
    HttpInterceptor,
    HttpRequest,
    HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import * as CryptoJS from 'crypto-js';
import { switchMap } from 'rxjs/operators';

@Injectable()
export class EncryptionInterceptor implements HttpInterceptor {

    private _password: string = `123456`;
    constructor(
        private router: Router,
    ) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if (req.url.includes('/insecure/projet/projet') || req.url.includes('/insecure/dmc/marche') || req.url.includes('/insecure/filter/dmc') || req.url.includes('/insecure/tiers/bailleur')) {
            return next.handle(req)
                .pipe(
                    switchMap((evt) => this.decrypt(evt))
                );
        }

        return next.handle(req);
    }

    private decrypt(evt: HttpEvent<any>): Observable<HttpEvent<any>> {
        const CryptoJSAesJson = {
            stringify: function (cipherParams) {
                const vbJsonString = {
                    ct: cipherParams.ciphertext.toString(CryptoJS.enc.Base64)
                };
                if (cipherParams.iv) {
                    vbJsonString['iv'] = cipherParams.iv.toString()
                };
                if (cipherParams.salt) {
                    vbJsonString['s'] = cipherParams.salt.toString()
                };
                return JSON.stringify(vbJsonString);
            },
            parse: function (jsonStr) {
                const vbJsonParse = JSON.parse(jsonStr);
                const cipherParams = CryptoJS.lib.CipherParams.create({
                    ciphertext: CryptoJS.enc.Base64.parse(vbJsonParse.ct)
                });
                if (vbJsonParse.iv) {
                    cipherParams['iv'] = CryptoJS.enc.Hex.parse(vbJsonParse.iv)
                }
                if (vbJsonParse['s']) {
                    cipherParams.salt = CryptoJS.enc.Hex.parse(vbJsonParse.s)
                }
                return cipherParams;
            }
        }
        if (evt instanceof HttpResponse) {
            const response = evt as HttpResponse<any>;
            const decryptedFromPHP = JSON.parse(CryptoJS.AES.decrypt(`${JSON.stringify(response.body)}`, this.getPassword(), {format: CryptoJSAesJson}).toString(CryptoJS.enc.Utf8));
            return of(response.clone({ body: decryptedFromPHP }));
        }
        return of(evt);
    }

    getPassword(): string {
        return this._password;
    }
}
