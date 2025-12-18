import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Parc } from '@core/models/parc-auto/parc';
import { ParcAddComponent } from '../parc-add/parc-add.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { environment } from '@env/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { FilterService } from '@core/services/other/filter.service';
import { ParcService } from '@core/services/parc-auto/parc.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { VehiculeAddComponent } from '../../vehicule/vehicule-add/vehicule-add.component';


@Component({
  selector: 'app-parc-show',
  templateUrl: './parc-show.component.html',
  styleUrl: './parc-show.component.scss'
})
export class ParcShowComponent implements OnInit {


 title = '';
  activeId = 1; 

  publicUrl = environment.publicUrl;
  parc: Parc;
  columns: any[] = [];
  vehicules: Vehicule[] = [];
  type: string = 'VEHICULE'
  visible: boolean = false;
  etatTitle: string = ""
  categorieTitle: string = ""
  userTitle: string = "Crée par"
  nameTitle: string = "Immatriculation"
  etatRow = []
  widget: any;
  viewFilter = false;
  categorieRow = [];
  typeRow = [
    { label: 'VEHICULE', value: 'VEHICULE' },
  ];
  filter: any;

  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private filterService: FilterService,
    private modalService: NgbModal,
    private parcService: ParcService,
    private vehiculeService: VehiculeService,
  ) {
  }

  ngOnInit(): void {
    this.getData()

  }
  getData(){
    this.parcService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.parc = res.data;
        let total = 0;
        let disponible = 0;
        let indisponible = 0;
        let mission = 0;
        let occupe = 0;
        let panne = 0;
        let reparation = 0;
        this.vehicules = res.data.vehicules;
        res.data.vehicules.forEach(item => {
          total += 1;
          if (item.etat === 'DISPONIBLE') {
            disponible = disponible + 1;
          } else if (item.etat === 'PANNE') {
            panne += 1;
          } else if (item.etat === 'OCCUPE') {
            occupe += 1;
          } else if (item.etat === 'REPARATION') {
            reparation += 1;
          } else if (item.etat === 'MISSION') {
            mission += 1;
          } else if (item.etat === 'INDISPONIBLE') {
            indisponible += 1;
          }
        });
        this.widget = {
          total: total,
          disponible: disponible,
          indisponible: indisponible,
          occupe: occupe,
          panne: panne,
          mission: mission,
          reparation: reparation
        }
      }
    });
  }
  edit(vehicule: Vehicule) {
      const modalRef = this.modalService.open(VehiculeAddComponent, {
        size: 'xl', centered: true, backdrop: 'static', animation: true
      })
      modalRef.componentInstance.modalRefData = { edit:true, vehicule: vehicule }
      modalRef.result.then((result: any) => {})
    }
    getEtatBadgeColor(etat) {
      let color='';
      if(etat === 'DISPONIBLE'){
        color= 'success'
      }else if(etat === 'REPARATION' || 'EN PANNE'){
        color= 'danger'
      }else if(etat === 'OCCUPE' || 'INDISPONIBLE'|| 'EN MISSION'){
        color= 'warning'
      }else if(etat === 'REPARATION'){
        color='dark'
      }
      return color;
    }
    handleSelectionChange($event: any) {
    }
    onDelete($event: any) {
    }
    onEdit(parc: Parc) {
      const modalRef = this.modalService.open(ParcAddComponent, {
        size: 'lg', centered: true, backdrop: 'static', animation: true 
      }
      )
      modalRef.componentInstance.modalRefData = { edit: true, parc: parc }
      modalRef.result.then((result: any) => {});
    }
    show(row) {
    this.router.navigate(['/admin/parc/flotte/vehicule/show/' + row.uuid]);

    }
    
  goBack() {
      this.location.back();
    }

}
