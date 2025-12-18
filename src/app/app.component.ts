
import { Subscription } from 'rxjs';
import { frLocale } from 'ngx-bootstrap/locale';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { defineLocale } from 'ngx-bootstrap/chronos';
// import { ProjetPhotos } from './model/projet/projet';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from './theme/shared/utils/globals';
// import { AuthService } from '@service/auth/auth.service';
// import { GaleryService } from './service/galery.service';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Globals } from '@core/helpers/globals';
import { UtilisateurService } from '@core/services/setting/utilisateur.service';
import { GaleryService } from '@core/services/other/galery.service';
import { UserEditPasswordComponent } from '@pages/security/user/user-edit-password/user-edit-password.component';
import { AuthenticationService } from '@core/services/auth/auth.service';
// import { UtilisateurService } from '@service/setting/utilisateur.service';
// import { EditPasswordComponent } from './pages/utilisateur/edit-password/edit-password.component';
import { locale, loadMessages } from 'devextreme/localization';
import frMessages from 'devextreme/localization/messages/fr.json';


loadMessages(frMessages);
locale('fr');

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {

  // album!: ProjetPhotos;
  subscriptions: Subscription[] = [];

  token: any
  profil: any
  signature: any
  autorisation: any = Globals.autorisation;
  locale = 'fr';
  boxIsDisplay = false;
  isActive = false;

  constructor(
    private auth: AuthenticationService,
    private modalService: NgbModal,
    private userService: UtilisateurService,
    private localeService: BsLocaleService,
    private _galeryService: GaleryService
  ) {
    defineLocale('fr', frLocale);
    this.localeService.use('fr');
    this.token = this.auth.getDataToken() ? this.auth.getDataToken() : null;
    this.signature = this.auth.getSignatureToken() ? this.auth.getSignatureToken() : null;
    this.profil = this.auth.getProfilToken() ? this.auth.getProfilToken() : null;
  }

  ngOnInit() {
    console.log('token', this.token)
    if (this.token && (this.token.lastLogout === "null" || this.token.lastLogout === null)) {
        Swal.fire({
          title: 'Bienvenue!',
          text: 'Merci de nous avoir rejoint !',
          imageUrl: './../assets/images/welcome.png',
          imageWidth: 200,
          imageHeight: 200,
          allowOutsideClick: false,
          showCloseButton: false,
          focusConfirm: false,
          confirmButtonText: 'Ok <i class="fa fa-thumbs-up"></i>',
        }).then((result: any) => {
          this.userService.type = 'first'
          this.modal(UserEditPasswordComponent, 'modal-basic-title', 'lg', true, 'static')
        });
    }
    //window.addEventListener('beforeunload', this.avantFermeture);
    this._getGaleryPhotos();
  }

  /* @HostListener('window:beforeunload', ['$event'])
  avantFermeture(event: any): void {
    // Empêcher la fermeture immédiate de la fenêtre ou de l'onglet
    event.preventDefault();

    // Afficher une boîte de dialogue de confirmation
    const confirmation = window.confirm("Êtes-vous sûr de vouloir fermer la page?");

    // Si l'utilisateur confirme, supprimer l'écouteur d'événements et permettre la fermeture
    if (confirmation) {
      window.removeEventListener('beforeunload', this.avantFermeture);
      // Vous pouvez également effectuer d'autres actions avant la fermeture si nécessaire
    }
  } */

  ngOnDestroy(): void {
    for (const sub of this.subscriptions) {
      sub.unsubscribe();
    }
  }

  uploadDoc(){
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }

  private _getGaleryPhotos() {
    // const sub = this._galeryService.getGalery().subscribe((album: ProjetPhotos) => {
    //   this.album = album;
    // });

    // this.subscriptions.push(sub);
  }

  toggleBox(){
    this.boxIsDisplay = !this.boxIsDisplay;
  }
}
