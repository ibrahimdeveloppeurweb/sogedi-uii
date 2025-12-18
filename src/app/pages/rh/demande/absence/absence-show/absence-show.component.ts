import Swal from 'sweetalert2';
import { Location } from '@angular/common';
import { environment } from '@env/environment';
import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Absence } from '@core/models/rh/absence';
import { NgxPermissionsService } from 'ngx-permissions';
import { AbsenceService } from '@core/services/rh/absence.service';
import { NgbModal, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { AbsenceAddComponent } from '../absence-add/absence-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { DocViewerComponent } from '@shared/components/files/doc-viewer/doc-viewer.component';

@Component({
  selector: 'app-absence-show',
  templateUrl: './absence-show.component.html',
  styleUrl: './absence-show.component.scss'
})
export class AbsenceShowComponent implements OnInit {
  absence: Absence;
  currentUser: any;
  absenceUuid: string;
  isLoading: boolean = false;
  initialItineraries: any[] = [];
  publicUrl = environment.publicUrl;

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private offcanvasService: NgbOffcanvas,
    private absenceService: AbsenceService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
    this.absenceUuid = this.route.snapshot.params['id'];
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getAbsenceData();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
  }

  goBack() {
    this.location.back();
  }

  getAbsenceData() {
    this.isLoading = true;
    this.absenceService.show(this.absenceUuid).subscribe({
      next: (absence) => {
        this.isLoading = false;
        this.absence = absence;

        if(this.absence?.itineraires) {
          this.getInitialItineraries(this.absence?.itineraires);
        }
      },error: (error) => {
        this.isLoading = false;
        console.log("Erreur => ", error)
        Swal.fire("Opération échouée", "Une erreur s'est produite lors de la récuperation de l'abbsence", "error")
      },
    })

  }

  getInitialItineraries(itineraires: any[]) {
    this.initialItineraries = itineraires?.map((item: any) => ({
      uuid: item.uuid,
      id: item.id,
      index: item.index || 0,
      type: item.type,
      departLat: item.departLat,
      departLng: item.departLng,
      arriveLat: item.arriveLat,
      arriveLng: item.arriveLng,
      depart: item.depart,
      arrive: item.arrive,
      distance: item.distance
    })) || [];
  }
  
  editAbsence(absence: Absence) {
    const modalRef = this.modalService.open(AbsenceAddComponent, {
      size: 'xl', centered: true, backdrop: 'static', animation: true
    })
    modalRef.componentInstance.modalRefData = { edit:true, absence: absence }
    modalRef.result.then((result: any) => {})
  }
  
  printerAbsence(absence: Absence) {
    this.absenceService.printer('SHOW', this.currentUser.uuid, absence.uuid);
  }
  
  printerAutorisation(absence: Absence): void {
    this.absenceService.printer('AUTORISATION', this.currentUser.uuid, absence.uuid);
  }

  deleteAbsence(absence: Absence) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.absenceService.delete(absence.uuid).subscribe({
          next:(res) => {
            if (res.status === 'success') {
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
              this.goBack();
            }
          }, error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression de l\'absence !', 'error');
            console.error("Erreur => ", error)
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }

  getFileIcon(file: any): string {
    const extension = this.getFileExtension(file.fullPath);

    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.tif', '.svg'];
    if (imageExtensions.includes(extension)) {
      return `${this.publicUrl}/${file.fullPath}`;
    }
    const iconMap: Record<string, string> = {
      '.txt': 'assets/icons/file-txt.svg',
      '.rtf': 'assets/icons/file-undefind.svg',
      '.xml': 'assets/icons/file-undefind.svg',
      '.pdf': 'assets/icons/file-pdf.svg',
      '.doc': 'assets/icons/file-word.svg',
      '.docx': 'assets/icons/file-word.svg',
      '.xls': 'assets/icons/file-excel.svg',
      '.xlsx': 'assets/icons/file-excel.svg',
      '.svg': 'assets/icons/file-image.svg'
    };
    return iconMap[extension] || 'assets/icons/file-undefind.svg';
  }
    
  getFileExtension(filename: string): string {
    return filename?.substring(filename.lastIndexOf('.')).toLowerCase();
  }

  onViewFile(file:any) {
    const modalRef = this.offcanvasService.open(DocViewerComponent, {animation:true, position: 'end', panelClass: 'wide-offcanvas'});
    modalRef.componentInstance.modalRefData = {data:file};
  }

  getAvatarImage(data:any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }



}
