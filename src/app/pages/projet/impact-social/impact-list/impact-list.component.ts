import { ImpactAddComponent } from './../impact-add/impact-add.component';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ImpactSocial } from '@core/models/projet/impact-social';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ImpactSocialService } from '@core/services/projet/impact-social.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { ImpactShowComponent } from '../impact-show/impact-show.component';
import { Globals } from '@core/helpers/globals';

@Component({
  selector: 'app-impact-list',
  templateUrl: './impact-list.component.html',
  styleUrl: './impact-list.component.scss'
})
export class ImpactListComponent implements OnInit {


  @Input() projet: any;
  @Input() isChild: boolean = false;
  @Output() reload = new EventEmitter<void>();

  currentUser= Globals.user;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  publicUrl = environment.publicUrl;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];


  nationaux = 0;
  nonNationaux = 0;
  emplois: any[] = [];
  @Input() impactSocials: ImpactSocial[] = []

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private impactService: ImpactSocialService
  ) {
    this.getImpact()
    
  }

  ngOnInit() {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'IMPACT_SOCIAL_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'IMPACT_SOCIAL_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  appendToList(row): void {
    this.impactSocials.unshift(row);
  }
  update(row): void {
    const index = this.impactSocials.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.impactSocials[index] = row;
    }
  }
  getImpact() {
    this.impactService.index().subscribe( res => {
      this.impactSocials = res;
      this.impactSocials.forEach( item => {
        this.emplois = item.emplois
      })
      this.nationaux = this.emplois.filter(item => { return item.typeO === 'NATIONAUX' }).length;
      this.nonNationaux = this.emplois.filter(item => { return item.typeO === 'NON NATIONAUX' }).length;
    }, error => {} );  
  }

  onAdd() {
    this.modal(ImpactAddComponent, 'modal-basic-title', 'xl', true, 'static',);
  }
  show(row) {
    this.impactService.setImpact(row);
    this.modal(ImpactShowComponent, 'modal-basic-title', 'xl', true, 'static',);
  }
  edit(row) {
    this.impactService.edit = true;
    this.impactService.setImpact(row);
    this.modal(ImpactAddComponent, 'modal-basic-title', 'xl', true, 'static', "sm-full-screen");
  }
  print(row: any) {
  this.impactService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.impactService.delete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.impactSocials.findIndex(x => x.id === row.id);
            if (index !== -1) { this.impactSocials.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData; 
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