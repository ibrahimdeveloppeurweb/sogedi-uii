import { Component, OnInit } from '@angular/core';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { EngagementService } from '@core/services/moyens-generaux/engagement.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { EngagemenAddComponent } from '../engagemen-add/engagemen-add.component';

@Component({
  selector: 'app-engagement-show',
  templateUrl: './engagement-show.component.html',
  styleUrls: ['./engagement-show.component.scss']
})


export class EngagementShowComponent implements OnInit {
  file: any;
  title = '';
  engagement: any;
  ressourceList = [];
  visible: boolean = false;
  loading: boolean = false;
   currentUser: any;
  besoins_detailles: any[] = [];

  publicUrl = environment.publicUrl;

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private engagementService: EngagementService,
    private tokenService: TokenStorageService,
  ) {
    // this.interface = this.besoinService.getInterface();
    this.currentUser = this.tokenService.getDataToken();
    this.getData()
  }

  ngOnInit(): void {
  }

  getData() {
     this.engagement = this.engagementService.getEngagement()  
    this.title = "Détails d' engagement " + this.engagement.code

    
  }

  edit(row) {
     this.modalService.dismissAll();
    this.engagementService.setEngagement(row)
    this.engagementService.edit = true;
    this.modal(EngagemenAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }


  
  onSelect(row: any) {
    if (row.selected) {
      this.ressourceList = this.ressourceList.filter(item => item !== row);
    } else {
      this.ressourceList = [...this.ressourceList, row];
    }
    this.visible = this.ressourceList.length == 0 ? false : true;
  }
  onSubStringLongName(str: string): any {
    if (str !== null) {
      if (str.length > 35) {
        return str.substring(0, 35) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }


  printer(row): void {
     this.engagementService.getPrinter('SHOW', this.currentUser.uuid, row.uuid);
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
getTotalEngagement(): number {
  // Calculer le total général de l'engagement
  return this.engagement?.options?.reduce((total, item) => total + (item.total || 0), 0) || 0;
}

  onClose(event?: any) {
    this.modale.dismiss('Close');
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
