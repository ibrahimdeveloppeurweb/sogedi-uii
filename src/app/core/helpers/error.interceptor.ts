import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse, HttpResponseBase, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { GlobalComponent } from 'src/app/global-component';
import { Router } from '@angular/router';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    toast = GlobalComponent.Toast;
    
    constructor(
        private router: Router,
        private emitter: EmitterService,
        private tokenService: TokenStorageService,
        private authService: AuthenticationService
    ) {
    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.emitter.loading();
    return next.handle(request).pipe(
        tap((event: HttpEvent<any>) => {
            if (event instanceof HttpResponse) {

                console.log("event", event.body.message );
                
                if (event.status === 200 || event.status === 201) {
                    if (event && event.body && event.body.hasOwnProperty('message') && this.emitter.isAllowToLoad) {
                        if (event.body.message && event.body.message.trim() !== '') {
                            this.toast.fire({icon: 'success', title: "" ,text: event.body.message });
                            // this.toast.fire({icon: 'success', title: "Opération réussie: " ,text: event.body.message });
                        }
                    }
                }
                this.emitter.stopLoading();
            }
        },
        (response: HttpResponseBase) => {
            this.emitter.stopLoading();
            this.emitter.allowLoading();
            if (response instanceof HttpErrorResponse) {
            switch (response.status) {
                case 200: {
                    if (response.message.trim() !== '') {
                        this.toast.fire({icon: 'success', title: "" ,text: response.message });
                        // this.toast.fire({icon: 'success', title: "Opération réussie: " ,text: response.message });
                    }
                    break;
                }
                case 201: {
                    if (response.message.trim() !== '') {
                        this.toast.fire({icon: 'success', title: "" ,text: response.message });
                        // this.toast.fire({icon: 'success', title: "Opération réussie: " ,text: response.message });
                    }
                    break;
                }
                case 401: {
                    this.toast.fire({icon: 'warning', title: "Connexion requise: " ,text: "Vous avez été déconnecté !" });

                    //@ts-ignore
                    this.authService.logout(this.tokenService.getDataToken().uuid).subscribe();
                    this.tokenService.removeDataToken();
                    this.router.navigate(['/auth/login']);
                    break;
                }
                case 402: {
                    const errors = response.error.errors;
                    if (!Array.isArray(errors)) {
                        Object.keys(errors).map(key => {
                            Swal.fire({
                                title: 'ACCES REFUSE !',
                                text: errors.msg,
                                icon: 'warning',
                                showConfirmButton: false,
                                cancelButtonText: 'Annuler',
                                allowOutsideClick: false
                            })
                        });
                    }
                    break;
                }
                case 403: {
                    this.toast.fire({icon: 'warning', title: "Accès Réfusé: " ,text: "Vous n'êtes pas autorisé a accéder a cette ressource !" });
                    break;
                }
                case 404: {
                    let msg = 'Vous n\'êtes pas autorisé a accéder a cette ressource !';
                    if (response.hasOwnProperty('statusText')) {
                        msg = response.statusText;
                    }
                    this.toast.fire({icon: 'warning', title: "Ressource introuvable: " , text: msg });
                    break;
                }
                case 422: {
                    const errors = response.error.errors ? response.error.errors : response.error.message;
                    if (!Array.isArray(errors)) {
                        Object.keys(errors).map(key => {
                            this.toast.fire({icon: 'warning', title: "Contenu requis ou absent: " , text: errors.msg ? errors.msg : errors });
                        });
                    }
                    break;
                }
                case 423: {
                const errors = response.error.errors ? response.error.errors : response.error.message;
                    if (!Array.isArray(errors)) {
                        Object.keys(errors).map(key => {
                            this.toast.fire({icon: 'warning', title: "Alerte securité - Compte bloqué! " , text: errors.msg ? errors.msg : errors });
                        });
                    }
                    break;
                }
                case 500: {
                    const errors = response.error.errors;
                    if (errors && !Array.isArray(errors)) {
                        Object.keys(errors).map(key => {
                            this.toast.fire({icon: 'error', title: "Erreur " , text: errors[key] });
                        });
                    } else {
                        this.toast.fire({icon: 'error', title: "Erreur serveur: " , text: "Erreur survenue au niveau du serveur." });
                    }
                    break;
                }
                default: {
                    this.toast.fire({icon: 'error', title: "Erreur serveur: " , text: "Erreur survenue au niveau du serveur." });
                }
            }
            }
        }, () => {
            this.emitter.stopLoading();
        })
    );
    }
}
    









//     constructor(private authenticationService: AuthenticationService) { }

//     intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//         return next.handle(request).pipe(catchError(err => {
//             if (err.status === 401) {
//                 // auto logout if 401 response returned from api
//                 this.authenticationService.logout();
//                 location.reload();
//             }
//             const error = err.error.message || err.statusText;
//             return throwError(error);
//         }))
//     }
// }
