import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Marche } from '@core/models/dmc/marche';
import { PlanningMarche } from '@core/models/dmc/planning-marche';
import { ProgrammeMarche } from '@core/models/dmc/programme-marche';
import { ProgrammeRh } from '@core/models/rh/programme-rh';
import { ConventionService } from '@core/services/dmc/convention.service';
import { FinancementService } from '@core/services/dmc/financement.service';
import { MarcheService } from '@core/services/dmc/marche.service';
import { ProgrammeMarcheService } from '@core/services/dmc/programme-marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { ProgrammeRhService } from '@core/services/rh/programme-rh.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { ThemeOptions } from '@core/theme-options';

@Component({
  selector: 'app-programme-marche-show',
  templateUrl: './programme-marche-show.component.html',
  styleUrls: ['./programme-marche-show.component.scss']
})
export class ProgrammeMarcheShowComponent implements OnInit {
  filter: any;
  etatTitle: string = "";
  visible: boolean = false;
  type: string = "AOO";
  categorieTitle: string = "";
  userTitle: string = "Crée par";
  nameTitle: string = "Nom / Raison sociale";
  etatRow = [];

  planningUuid: any = '';
  typeRow = [
    // { label: "PLAN DE PASSATION - AOO", value: "PLAN DE PASSATION - AOO"},
    // { label: "PLAN DE PASSATION - AOR", value: "PLAN DE PASSATION - AOR"},
    // { label: "PROCEDURES SIMPLIFIES -PSC", value: "PROCEDURES SIMPLIFIES -PSC"},
    // { label: "PROCEDURES SIMPLIFIES -PSL-PSO", value: "PROCEDURES SIMPLIFIES -PSL-PSO"},


    { label: "AOO (Appel d'Offres National Ouvert)", value: "AOO"},
    { label: "AOI (Appel d'Offres International Ouvert)", value: "AOI"},

    { label: "AMI + AOR (Appel d'Offres Restreint précédé d'un Appel à Manifestation d'Intérêt)", value: "AMI + AOR"},
    { label: "AOR (Appel d'Offres Restreint)", value: "AOR"},
    { label: "PQL + AO (Appel d'Offres Ouvert Précédé d'une Préqualification)", value: "PQL + AO"},


    { label: "PSL (Procédure Simplifiée à compétition Limitée)", value: "PSL"},
    { label: "PSO (Procédure Simplifiée à compétition Ouverte)", value: "PSO"},

    { label: "Contrat passé en Procédure Simplifiée avec demande de Cotation (PSC)", value: "PSC"},


    { label: "G/G (marché de Gré à Gré)", value: "G/G"},
    { label: "DSP (convention de Délégation de Service Public, préciser si Parténariat Public Privé)", value: "DSP"},
  ];
  categorieRow = [{
    label: 'PLANNING DE PASSATION DES MARCHES', value: this.planningUuid
  }];

  programme: ProgrammeRh;
  marchesAll: Marche[] = [];
  marches: Marche[] = [];
  plannings: PlanningMarche[] = [];

  title: string = "";
  planning: any

  columns = []

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private programmeMarcheService: ProgrammeRhService,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private marcheService: MarcheService,
    private conventionService: ConventionService,
    private financementService: FinancementService) {
    // this.programme = this.programmeMarcheService.getProgrammeMarche();
    // this.planningUuid = this.route.snapshot.params.id;
    this.categorieRow = [{
      label: 'PLANNING DE PASSATION DES MARCHES', value: this.planningUuid
    }]
    // this.programmeMarcheService.getSingle(this.route.snapshot.params.id).subscribe(res => {
    //   if(res) {
    //     console.log(res)
    //     this.planning = res
    //     this.title = res.libelle
    //     this.planningUuid = this.route.snapshot.params.id;
    //     this.categorieRow = [{
    //       label: 'PLANNING DE PASSATION DES MARCHES', value: this.planningUuid
    //     }]
    //     this.marchesAll = res.marches;
    //     // this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
    //     this.marches = this.marchesAll.filter(item => item.mode === this.type);
    //     console.log(this.marches)
    //     this.marches.forEach((item) => {
    //       this.plannings = item.planningMarches;
    //       let options = item.options
    //       if (options && options.length > 0) {
    //         return this.columns = options
    //       }
    //     })
    //   }
    // });
  }

  ngOnInit() {
    // this.planningUuid = this.route.snapshot.params.id;
    this.categorieRow = [{
      label: 'PLANNING DE PASSATION DES MARCHES', value: this.planningUuid
    }]
  }

  onReturnMarche(uuid) {
    const marcheCourant = this.marches.filter(item => item.uuid === uuid);
    return marcheCourant[0];

  }
  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null
    this.plannings = [];
    this.filterService.search($event, 'dmc/marche', null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.marches = res.data;
        this.marchesAll = this.marches
        console.log(res)
        this.marches = this.marchesAll.filter(item => item.mode === this.type);
        this.marches.forEach((item) => {
          this.plannings = item.planningMarches;
          let options = item.options
          if (options && options.length > 0) {
            return this.columns = options
          }
          console.log('here')
          console.log(this.marches.length)
        })
        // if(this.type === 'PLAN DE PASSATION - AOO'){
        //    this.marches = res.data;
        //   //  this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
        //   this.marches.forEach((item) => {
        //     this.plannings = item.planningMarches;
        //   })
        // } else if(this.type === 'PLAN DE PASSATION - AOR'){
        //   this.marches = res.data;
        //   //  this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
        //   this.marches.forEach((item) => {
        //     this.plannings = item.planningMarches;
        //   })
        // } else if(this.type === 'PROCEDURES SIMPLIFIES -PSC'){
        //   this.marches = res.data;
        //   //  this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
        //   this.marches.forEach((item) => {
        //     this.plannings = item.planningMarches;
        //   })
        // } else if(this.type === 'PROCEDURES SIMPLIFIES -PSL-PSO'){
        //   this.marches = res.data;
        //   // this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
        //   this.marches.forEach((item) => {
        //     this.plannings = item.planningMarches;
        //   })
        // }
    }, err => { })
  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 28) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }
  onChangeLoad($event) {
    this.type = $event;
    this.plannings = [];
    this.nameTitle = 'Agent';
    this.visible = false;
    this.marches = this.marchesAll.filter(item => item.mode === this.type);
    this.marches.forEach((item) => {
      this.plannings = item.planningMarches;
      let options = item.options
      if (options && options.length > 0) {
        return this.columns = options
      }
    })
    // if($event === 'PLAN DE PASSATION - AOO'){
    //   this.nameTitle = 'Agent';
    //   this.visible = false;
    //   this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
    //     this.marches.forEach((item) => {
    //       this.plannings = item.planningMarches;
    //     })
    // }  else if($event === 'PLAN DE PASSATION - AOR'){
    //   this.nameTitle = 'Agent';
    //   this.visible = false;
    //   this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
    //     this.marches.forEach((item) => {
    //       this.plannings = item.planningMarches;
    //     })
    // }  else if($event === 'PROCEDURES SIMPLIFIES -PSC'){
    //   this.nameTitle = 'Agent';
    //   this.visible = false;
    //   this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
    //     this.marches.forEach((item) => {
    //       this.plannings = item.planningMarches;
    //     })
    // }  else if($event === 'PROCEDURES SIMPLIFIES -PSL-PSO'){
    //   this.nameTitle = 'Agent';
    //   this.visible = false;
    //   this.marches = this.marchesAll.filter(item => item.categoriePassation === this.type);
    //     this.marches.forEach((item) => {
    //       this.plannings = item.planningMarches;
    //     })
    // }
  }

  back(){ this.router.navigate(['/admin/dmc/marche']) }

}
