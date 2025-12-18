
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DIRECTION } from '@core/helpers/functions';
import { Globals } from '@core/helpers/globals';
import { Mission } from '@core/models/rh/mission';
import { Journee } from '@core/models/tresorerie/journee';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { MissionService } from '@core/services/rh/mission.service';
import { JourneeService } from '@core/services/tresorerie/journee.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PaiementMissionAddComponent } from '@pages/tresorerie/paiement-mission/paiement-mission-add/paiement-mission-add.component';
// import { ThemeOptions } from 'src/app/theme-options';

@Component({
  selector: 'app-mission-paiement-list',
  templateUrl: './mission-paiement-list.component.html',
  styleUrls: ['./mission-paiement-list.component.scss']
})
export class MissionPaiementListComponent implements OnInit {
  @Input() missions: Mission[];
  @Input() journee: Journee;
  @Input() tresorerie: Tresorerie;

  direction = DIRECTION;
  userSession = Globals.user;
  dtOptions: any = {};
  widget: any;
  nombreMissions: number = 0;
  coutTotalMissions: number = 0;
  nombrePerDiem: number = 0;
  montantPerDiem: number = 0;
  nombreAutresOptions: number = 0;
  montantAutresOptions: number = 0;
  demandes: any;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private journeeService: JourneeService,
    private demandeService: DemandeService,
    private missionService: MissionService,
    private tresorerieService: TresorerieService
  ) { }

  ngOnInit() {
    this.getTotal()
    this.dtOptions = Globals.dataTable;
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PAIEMENT_MISSION_ADD') {
        this.update(data.payload);
      }
    });
  }
  update(row): void {
    const index = this.missions.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.missions.splice(index, 1);
    }
  }

  show(uuid) {
    this.router.navigate(['/admin/rh/missions/show/' + uuid]);
  }
  getTotal() {
    this.nombreMissions = this.missions.length
    let totalCou = 0
    let totalPerdim = 0
    let totalOption = 0
    console.log('missions',this.missions)  

    this.missions.forEach(element => {
        totalCou += element?.list?.cout   
        console.log('element',element)  

        totalPerdim += element?.list?.montantPrime   
    });  
    console.log('djdjd',totalPerdim)  
    this.coutTotalMissions = totalCou     
    this.montantPerDiem = totalPerdim
    this.montantAutresOptions = totalOption
  }
  payment(uuid) {
    console.log('uuid',uuid)
    this.missionService.uuid = uuid;
    this.journeeService.setJournee(this.journee);
    this.tresorerieService.setTresorerie(this.tresorerie);
    this.modal(PaiementMissionAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => { });
  }


  // get nombreMissions(): number {
  //   return Array.isArray(this.missions) ? this.missions.length : 0;
  // }
}
