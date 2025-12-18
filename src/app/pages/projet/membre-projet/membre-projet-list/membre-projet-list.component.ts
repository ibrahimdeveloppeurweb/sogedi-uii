import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Membre } from '@core/models/projet/membre';
import { MembreService } from '@core/services/projet/membre.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-membre-projet-list',
  templateUrl: './membre-projet-list.component.html',
  styleUrl: './membre-projet-list.component.scss'
})
export class MembreProjetListComponent implements OnInit {
  @Input() membres: Membre[] = [];
  @Output() refreshEvent = new EventEmitter<Membre>()

  theming = GlobalComponent.theming;

  constructor(
    private membreService: MembreService,
  ) {}

  ngOnInit(): void {
      
  }

  onDelete(membre: Membre) {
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
    }).then((result) => {
      if (result.isConfirmed) {
        this.membreService.delete(membre.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            this.refreshEvent.emit()
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

}
