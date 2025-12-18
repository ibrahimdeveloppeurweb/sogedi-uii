import { Component, OnInit } from '@angular/core';
import { ModeleDQ } from '@core/models/dmc/modele-dq';
import { RessourceDQ } from '@core/models/dmc/ressource-dq';
import { ModeleDqService } from '@core/services/dmc/modele-dq.service';
import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
import { ImportationService } from '@core/services/other/importation.service';
// import { ImportationComponent } from '@core/theme/shared/components/importation/importation.component';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModeleDqAddComponent } from './modele-dq/modele-dq-add/modele-dq-add.component';
import { RessourceDqAddComponent } from './ressource-dq/ressource-dq-add/ressource-dq-add.component';

@Component({
  selector: 'app-parametre-dq',
  templateUrl: './parametre-dq.component.html',
  styleUrls: ['./parametre-dq.component.scss']
})
export class ParametreDqComponent implements OnInit {

  ressources: RessourceDQ[] = []
  modeles: ModeleDQ[] = []

  tab: string = 'RESSOURCES'
  dtOptions: any = {};

  // userSession = Globals.user;

  constructor(
    private modalService: NgbModal,
    private ressourceDqService: RessourceDqService,
    private modeleDqService: ModeleDqService,
    private importationService: ImportationService
  ) {
    this.onChangeTab(this.tab)
  }

  ngOnInit(): void {
    // this.dtOptions = Globals.dataTable;
  }


  onChangeTab(value) {
    this.tab = value
    if (value === 'RESSOURCES') {
      // this.ressourceDqService.getList().subscribe((res: any) => {
      //   if (res) {
      //     this.ressources = res
      //   }
      // })
    } else if (value === 'MODELES') {
      // this.modeleDqService.getList().subscribe((res: any) => {
      //   if (res) {
      //     this.modeles = res
      //   }
      // })
    }
  }

  addRessource() {
    this.modal(RessourceDqAddComponent, 'modal-basic-title', 'md', true, 'static')
  }

  addModele() {
    this.modal(ModeleDqAddComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  generate() {
    this.ressourceDqService.generateModel();
  }

  import() {
    this.modalService.dismissAll();
    this.importationService.setType('RESSOURCE_DQ');
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }
}
