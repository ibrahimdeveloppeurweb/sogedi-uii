import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { environment } from '@env/environment';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Bailleur } from '@core/models/tiers/bailleur';
import { ETAT_PROJET, NATURE_TRAVAUX, truncated, TYPE_PROJET } from '@core/helpers/functions';
import { ProjetService } from '@core/services/projet/projet.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ConventionService } from '@core/services/dmc/convention.service';
import { FinancementService } from '@core/services/dmc/financement.service';
import { BailleurService } from '@core/services/dmc/bailleur.service';
import { Globals } from '@core/helpers/globals';
import { BailleurAddComponent } from '../bailleur-add/bailleur-add.component';

@Component({
  selector: 'app-bailleur-show',
  templateUrl: './bailleur-show.component.html',
  styleUrls: ['./bailleur-show.component.scss']
})
export class BailleurShowComponent implements OnInit {
  title: string = "";
  bailleur: Bailleur;

  dtOptions: any = {}
  publicUrl: string = environment.publicUrl
  truncated = truncated;

  tabType: string = 'FICHE'

  fichiers: any[] = []
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  financements: any[] = []
  projets: any[] = []
  conventions: any[] = []
  ano: any[] = []
  paiements: any[] = []
  courriers: any[] = []

  // PROJET
  TYPE_PROJET = TYPE_PROJET;
  ETAT_PROJET = ETAT_PROJET;
  NATURE_TRAVAUX = NATURE_TRAVAUX;

  constructor(
    public router: Router,
    private _location: Location,
    private toastr: ToastrService,
    public modale: NgbActiveModal,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private projetService: ProjetService,
    private bailleurService: BailleurService,
    private uploadService: FolderUploadService,
    private conventionService: ConventionService,
    private financementService: FinancementService
  ) {
    this.bailleur = this.bailleurService.getBailleur();
    this.bailleurService.show(this.bailleur ? this.bailleur.uuid : this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.bailleur = res.data

        if (this.bailleur.folder) {
          this.fichiers = this.bailleur.folder.files
          this.filesContent = this.uploadService.onLoadFiles(this.bailleur.folder)
          this.files = this.filesContent.files;
          this.inFiles = this.filesContent.inFiles;
        }
      }
    })

    this.title = "Détails du bailleur " + this.bailleur ? this.bailleur.nom : '';
  }

  ngOnInit(): void {
    this.dtOptions = Globals.dataTable;
  }

  onChangeTab(value) {
    this.tabType = value
    if (value === 'FICHE') {

    } else if (value === 'ACCORD_FINANCEMENT') {
      this.bailleurService.index(this.bailleur.uuid).subscribe((res: any) => {
        if (res) {
          this.bailleur = res.data
          this.financements = this.bailleur.financements
        }

        if (this.financements && this.financements.length === 0) {
          this.toastr.warning('Ce bailleur n\'a aucun accord de financement.', 'Attention', {
            progressBar: true,
            tapToDismiss: true,
            timeOut: 5000,
            easeTime: 2000
          })
        }
      })
    } else if (value === 'PROJET') {
      this.bailleurService.show(this.bailleur.uuid).subscribe((res: any) => {
        if (res) {
          this.bailleur = res.data
          this.projets = this.bailleur.projets
        }

        if (this.projets && this.projets.length === 0) {
          this.toastr.warning('Ce bailleur n\'a aucun projet.', 'Attention', {
            progressBar: true,
            tapToDismiss: true,
            timeOut: 5000,
            easeTime: 2000
          })
        }
      })
    } else if (value === 'CONVENTION_MOD') {
      this.bailleurService.show(this.bailleur.uuid).subscribe((res: any) => {
        if (res) {
          this.bailleur = res.data
          this.conventions = this.bailleur.conventions
        }

        if (this.conventions && this.conventions.length === 0) {
          this.toastr.warning('Ce bailleur n\'a aucune convention.', 'Attention', {
            progressBar: true,
            tapToDismiss: true,
            timeOut: 5000,
            easeTime: 2000
          })
        }
      })
    } else if (value === 'ANO') {

    } else if (value === 'DOSSIER_PAIEMENT') {

    } else if (value === 'COURRIER') {

    }
  }

  // PROJET

  showProjet(row) {
    this.projetService.setProjet(row);
    this.router.navigate(['/admin/projet/lot-execution/show/' + row.uuid]);
  }

  // ACCORD DE FINANCEMENT

  showFinancement(row) {
    this.financementService.setFinancement(row);
    // this.modal(AccordFinancementShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  // CONVENTION MOD

  showConvention(row) {
    this.conventionService.setConvention(row)
    this.router.navigate(['/admin/dmc/convention/show/' + row.uuid]);
  }

  back() {
    this._location.back();
  }

  onEdit(bailleur: Bailleur) {
      const modalRef = this.modalService.open(BailleurAddComponent, {
        size: 'lg', centered: true, backdrop: 'static', animation: true 
      }
      )
      modalRef.componentInstance.modalRefData = { edit: true, bailleur: bailleur }
      modalRef.result.then((result: any) => {});
    }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }
}
