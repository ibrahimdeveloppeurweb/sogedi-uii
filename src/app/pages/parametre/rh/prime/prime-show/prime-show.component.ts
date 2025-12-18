import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Globals } from '@core/helpers/globals';
import { Prime } from '@core/models/rh/prime';
import { PrimeService } from '@core/services/rh/prime.service';
import { PrimeAddComponent } from '../prime-add/prime-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-prime-show',
  templateUrl: './prime-show.component.html',
  styleUrl: './prime-show.component.scss'
})

export class PrimeShowComponent {
  title = '';
  prime: Prime;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private primeService: PrimeService,
    private tokenService : TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);  
    
    this.prime = this.primeService.getPrime()
    this.title = "Détails de la prime de mission " + this.prime.niveau
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.primeService.setPrime(row);
    this.primeService.edit = true;
    this.modal(PrimeAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.primeService.printer('SHOW', this.userSession.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {
    });
  }

}
