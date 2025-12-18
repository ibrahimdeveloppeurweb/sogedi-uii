import { Router } from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';
import { BailleurService } from '@core/services/tiers/bailleur.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { Globals } from '@core/helpers/globals';
import { Bailleur } from '@core/models/dmc/bailleur';
import { BailleurAddComponent } from '../bailleur-add/bailleur-add.component';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-bailleur-list',
  templateUrl: './bailleur-list.component.html',
  styleUrls: ['./bailleur-list.component.scss']
})
export class BailleurListComponent implements OnInit {

  @Input() bailleurs: Bailleur[];
  @Input() action: boolean = false;
  @Input() showAction: boolean = false;
  dtOptions: any = Globals.dataTable;
  userSession = Globals.user;
  theming = GlobalComponent.theming;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private bailleurService: BailleurService
  ) {
    this.getBailleurs()
  }

  ngOnInit() {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'BAILLEUR_ADD' || data.action === 'BAILLEUR_UPDATED') {
            this.getBailleurs()
        this.appendToList(data.payload);
      }      
    });
  }

  appendToList(row): void {
    this.bailleurs.unshift(row);
  }
  update(row): void {
    const index = this.bailleurs.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.bailleurs[index] = row;
    }
  }

  onAdd() {
    const modalRef = this.modalService.open(BailleurAddComponent, {
      size: 'xl', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: false };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getBailleurs();
      }
    }, (reason) => {console.warn(reason)});
  }
  
  getBailleurs() {
      this.bailleurs = [];      
      this.bailleurService.index().subscribe({
        next:(res) => {
          this.bailleurs = res; 
        },error:(error) => {          
          Swal.fire('Opération échoué', 'Erreur lors de la récupération des ministères', 'error');
          console.log("Error => ", error)
        },
      });
    }

  // show(row) {
  //   this.bailleurService.setBailleur(row);
  //   this.modal(BailleurShowComponent, 'modal-basic-title', 'lg', true, 'static');
  // }
  show(row) {
    this.bailleurService.setBailleur(row);
    this.router.navigateByUrl(`/admin/projet/bailleurs/show/${row.uuid}`)    
  }
  edit(row) {
    this.bailleurService.edit = true;
    this.bailleurService.setBailleur(row);
    this.modal(BailleurAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  print(bailleur) {
    this.bailleurService.printer('SHOW', this.userSession.uuid, bailleur.uuid);
  }
  delete(bailleur) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enregistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.bailleurService.delete(bailleur.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.bailleurs.findIndex((x) => {
              return x.uuid === bailleur.uuid;
            });
            if (index !== -1) {
              this.bailleurs.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }
}
