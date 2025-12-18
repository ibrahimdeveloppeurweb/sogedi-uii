import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Marche } from '@core/models/dmc/marche';
// import { Globals } from '@theme/shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-soumissionnaire-list',
  templateUrl: './soumissionnaire-list.component.html',
  styleUrls: ['./soumissionnaire-list.component.scss']
})
export class SoumissionnaireListComponent implements OnInit {

  @Input() soumissionnaires: Fournisseur[];
  @Input() marche: Marche;
  dtOptions: any = {};

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    public router: Router,
    private fournisseurService: FournisseurService
  ) {
  }

  ngOnInit(): void {
    // this.dtOptions = Globals.dataTable;
  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 28) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }

  onReturnLibelle(value) {
    if (value === 'FOURNISSEUR') {
      return 'Fournisseur'
    } else if (value === 'PRESTATAIRE') {
      return 'Prestataire'
    } else if (value === 'FOURNISSEUR_PRESTATAIRE') {
      return 'Fournisseur & Prestataire'
    } else if (value === 'BUREAU_ETUDE') {
      return 'Bureau d\'études'
    } else if (value === 'MISSION_CONTROLE') {
      return 'Mission de contrôles'
    } else if (value === 'ENTREPRISE_TRAVAUX') {
      return 'Entreprise de travaux'
    } else {
      return 'N/A'
    }
  }

  showTiers(row) {
    this.fournisseurService.setFournisseur(row);
    this.router.navigate(['/admin/fournisseur/show/' + row.uuid]);
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }
}
