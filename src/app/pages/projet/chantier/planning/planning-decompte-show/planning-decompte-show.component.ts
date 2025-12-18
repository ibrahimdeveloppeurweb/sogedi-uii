import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Globals } from '@core/helpers/globals';
import { Assurance } from '@core/models/parc-auto/assurance';
import { PlanningDecompteService } from '@core/services/projet/planning-decompte.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PlanningDecompteAddComponent } from '../planning-decompte-add/planning-decompte-add.component';
import { environment } from '@env/environment';

@Component({
  selector: 'app-planning-decompte-show',
  templateUrl: './planning-decompte-show.component.html',
  styleUrl: './planning-decompte-show.component.scss'
})
export class PlanningDecompteShowComponent implements OnInit {
  file: any;
  title = '';
  projet: any
  assurance: Assurance;
  userSession = Globals.user
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private planningDecompteService: PlanningDecompteService
  ) {
    this.projet =  this.planningDecompteService.getPlannningDecompte()    
    console.log('projet',this.projet)
    this.title = "Détails du planning d'avancement " + this.projet.code
  }

  ngOnInit(): void {
  }

  editAssurance(row) {
    this.modalService.dismissAll();
    // this.assuranceService.setAssurance(row);
    // this.assuranceService.edit = true;
    this.modal(PlanningDecompteAddComponent, 'modal-basic-title', 'xl', true, 'static');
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
