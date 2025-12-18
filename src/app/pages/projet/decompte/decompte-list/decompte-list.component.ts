import { Component, EventEmitter, Input, input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Decompte, OldDecompte } from '@core/models/projet/decompte';
import { GlobalComponent } from 'src/app/global-component';
import { ProjetService } from '@core/services/projet/projet.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DecompteService } from '@core/services/projet/decompte.service';
import { DecompteAddComponent } from '../decompte-add/decompte-add.component';
import { DecompteShowComponent } from '../decompte-show/decompte-show.component';

@Component({
  selector: 'app-decompte-list',
  templateUrl: './decompte-list.component.html',
  styleUrl: './decompte-list.component.scss'
})
export class DecompteListComponent implements OnInit{

  @Input() projet: any;
  @Input() decomptes: Decompte[];
  @Input() isChild: boolean = false;
  @Input() action: boolean = false;
  @Input() showAction: boolean = false;
  oldDecomptes: OldDecompte[] = [];
  @Output() reload = new EventEmitter<void>();
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  theming = GlobalComponent.theming;
  currency = GlobalComponent.currency;
  public publicUrl = environment.publicUrl;

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private decompteService: DecompteService,
    private projetService: ProjetService
  ) {
    this.projet = this.projetService.getProjet();
  }

  ngOnInit() {
    this.getDecompte();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'DECOMPTE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'DECOMPTE_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  getDecompte(){
    this.decomptes = [];
    this.oldDecomptes = [];
    this.decompteService.index(this.route.snapshot.params['id']).subscribe(res => {
      if (this.projet.nouveau == "NON") {
        this.oldDecomptes = res as OldDecompte[];
      } else {
        this.decomptes = res;
      }
      console.log('data oldDecomptes', this.oldDecomptes)
      console.log('data Decomptes',this.decomptes)
    });
  }

  appendToList(row): void {
    this.decomptes.unshift(row);
  }
  update(row): void {
    const index = this.decomptes.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.decomptes[index] = row;
    }
  }
  onAdd() {
    this.modal(DecompteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  justificatif(row) {
    this.modalService.dismissAll();
    this.decompteService.edit = true;
    this.decompteService.setDecompte(row);
    this.modal(DecompteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  show(row, list?) {
    let devisQuantitatifId= row.attachementProjet.devisQuantitatif.id
    this.decompteService.index(null , devisQuantitatifId).subscribe((res: any) => {
      if (res) {
        this.modalService.dismissAll();
        this.decompteService.setDecompte(row);
        this.decompteService.setDetails(res);
        this.modal(DecompteShowComponent, 'modal-basic-title', 'xl', true, 'static');
      }
    });
  }


    delete(row) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
        buttonsStyling: false
      });
      swalWithBootstrapButtons.fire({
        title: "Suppresion",
        text: "Voulez-vous supprimer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true
      }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.decompteService.delete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.decomptes.findIndex(x => x.id === row.id);
            if (index !== -1) { this.decomptes.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  sendToValidate(row) {
    let title = 'Êtes-vous sur d\'envoyer ce decompte en validation ?'
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="ri-send-plane-line"></i> Envoyer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = { uuid: row.uuid };
        this.decompteService.sendToValidate(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'Le decompte a été envoyé en validation avec succès !', 'success');
            this.decompteService.index(this.projet.uuid, null).subscribe(res => { this.decomptes = res }, error => { });
          }
        });
      }
    });
  }

  print(row, type) {
    // this.decompteService.printer('SHOW', this.currentUser.uuid, row.uuid, type);
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData; 
  }

}
