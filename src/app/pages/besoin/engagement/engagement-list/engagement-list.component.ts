
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { EngagemenAddComponent } from '../../engagement/engagemen-add/engagemen-add.component';
import { EngagementShowComponent } from '../engagement-show/engagement-show.component';
import Swal from 'sweetalert2';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';
import { EngagementService } from '@core/services/moyens-generaux/engagement.service';
import { Engagement } from '@core/models/sap-mod/engagement';


@Component({
  selector: 'app-engagement-list',
  templateUrl: './engagement-list.component.html',
  styleUrls: ['./engagement-list.component.scss']
})
export class EngagementListComponent  implements OnInit {
  @Input() engagements: Engagement[];
  dtOptions: any = {};
  typeList: string = "liste";
  besoins_detailles: any[] = [];
  ressourceList: any[] = [];
  filter: any;
  userSession = Globals.user
  type: string = 'BESOIN'
  visible: boolean = false;
  total: number = 0
  etatTitle: string = ""
  categorieTitle: string = "Type d'intervention"
  userTitle: string = "Crée par"
  showNameTitle: boolean = true;
  nameTitle: string = "Immatriculation véhicule"
  etatRow=[]
  categorieRow = [
    {label: 'BESOIN', value: 'BESOIN'},
    {label: 'MAINTENANCE', value: 'MAINTENANCE'}
  ];
  typeRow = [
    { label: 'INTERVENTION', value: 'INTERVENTION' }
  ];

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private engagementService: EngagementService,
    private permissionsService: NgxPermissionsService,
    ) {
   
      const permission = JSON.parse(localStorage.getItem('permission-agr')) ? JSON.parse(localStorage.getItem('permission-agr')) : [];
      this.permissionsService.loadPermissions(permission);
    }


    ngOnInit() {
      console.log("this.engagements",this.engagements);      
      this.emitter.event.subscribe((data) => {
        switch (data.action) {
          case 'ENGAGGEMENT_ADD':
          case 'REPARATION_UPDATED':
            this.engagementService.index().subscribe(res => {return this.engagements = res; }, error => { });
            break;
          default:
            break;
        }
      });
    }

  onPrinter(row,type? ) {
    this.engagementService.getPrinter('LISTE', this.userSession.uuid, this.filter);
  }
  printerEngagement(row): void {
     this.engagementService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  }
  onExport() {
   this.engagementService.getExport(this.userSession.uuid, this.filter);
  }
  onImport() {
    this.modalService.dismissAll();
   // const modalRef = this.modalService.open(ImportationComponent);
   // modalRef.componentInstance.type = this.type;
  }
  onChangeLoad($event) {
    this.type = $event
    if ($event === 'INTERVENTION') {
      this.nameTitle = 'Immatriculation Véhicule';
      this.showNameTitle = true
      this.visible = true;
    }
  }
   
  show(row) {
    this.engagementService.setEngagement(row);
    this.modal(EngagementShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  sortie(row) {
    
  }
  onSelect(row: any) {
    if (row.selected) {
      this.ressourceList = this.ressourceList.filter(item => item !== row);
    } else {      
      this.ressourceList = [...this.ressourceList, row];
    }    
    console.log('this.ressourceList.length',this.ressourceList.length)
    this.visible = this.ressourceList.length == 0 ? false : true;
    console.log('this.visible',this.visible)

  }

  rowValidateBudget(row ) {

  }
  notifier(row) { 

  }
  edit(row) {
    this.modalService.dismissAll();
    this.engagementService.setEngagement(row)
    this.engagementService.edit = true;
    this.modal(EngagemenAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

   delete(item) {
          const swalWithBootstrapButtons = Swal.mixin({
                customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
                buttonsStyling: false
              });
              swalWithBootstrapButtons.fire({
                title: "Spprimer",
                text: "Voulez-vous supprimer cet enregistrement ?",
                icon: "question",
                showCancelButton: true,
                confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
                cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
                reverseButtons: true
              }).then((result) => {
                if (result.isConfirmed) {
                  const deletion =  this.engagementService.getDelete(item.uuid).subscribe((res: any) => {
                    if (res.status === "success") {
                    this.engagementService.index(null, null, null,).subscribe(res => { return this.engagements = res; }, error => {});

                      Swal.fire(
                        "",
                        "La suppression a été éffectuée avec succès !",
                        "success"
                      );
                    }
                  });
                 
                } else if (result.dismiss === Swal.DismissReason.cancel) {}
              });
          
      }
 
 
  printerBudget(row) {

  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => { });
  }

}



