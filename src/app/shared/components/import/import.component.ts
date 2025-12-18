import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { LotService } from '@core/services/dmc/lot.service';
import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';
import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ImportationService } from '@core/services/other/importation.service';
import { CarburantService } from '@core/services/parc-auto/carburant.service';
import { CategorieReparationService } from '@core/services/parc-auto/categorie-reparation.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { MarqueService } from '@core/services/parc-auto/marque.service';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { ParcService } from '@core/services/parc-auto/parc.service';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { ZoneService } from '@core/services/parc-auto/zone.service';
import { CategorieService } from '@core/services/ressource/categorie.service';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { AgentService } from '@core/services/rh/agent.service';
import { CategorieRhService } from '@core/services/rh/categorie.service';
import { ContratService } from '@core/services/rh/contrat.service';
import { FonctionService } from '@core/services/rh/fonction.service';
import { GradeService } from '@core/services/rh/grade.service';
import { UserService } from '@core/services/security/user.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { GroupeService } from '@core/services/setting/groupe.service';
import { ServiceService } from '@core/services/setting/service.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { ZoneIndustrielleService } from '@core/services/zone-industrielle/zone-industrielle.service';

@Component({
  selector: 'app-import',
  templateUrl: './import.component.html',
  styleUrls: ['./import.component.scss']
})
export class ImportComponent implements OnInit {
  type!: string;
  title!: string;
  selectFile!: File;
  modalRefData: any;
  form!: UntypedFormGroup;
  showButton: boolean =  false;
  toast = GlobalComponent.Toast
  fileName = 'Joindre un fichier excel (.xls)';

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private lotService: LotService,
    private emitter: EmitterService,
    private userService: UserService,
    private zoneService: ZoneService,
    private parcService: ParcService,
    private agentService: AgentService,
    private gradeService: GradeService,
    private serieService: SerieService,
    private anneeService: AnneeService,
    private modeleService: ModeleService,
    private groupeService: GroupeService,
    private marqueService: MarqueService,
    private contratService: ContratService,
    private serviceService: ServiceService,
    private formBuilder: UntypedFormBuilder,
    private vehiculeService: VehiculeService,
    private fonctionService: FonctionService,
    private dqService: DevisQuantitatifService,
    private directionService: DirectionService,
    private carburantService: CarburantService,
    private chauffeurService: ChauffeurService,
    private importationService: ImportationService,
    private categorieParcService: CategorieService,
    private departementService: DepartementService,
    private ressourceDqService: RessourceDqService,
    private categorieRhService: CategorieRhService,
    private motifAbsenceService: AbsenceMotifService,
    private planningProjetService: PlanningProjetService,
    private categorieReparationService: CategorieReparationService,
    private zoneIndustrielleService: ZoneIndustrielleService,
    // private dqService: DqService,
  ) {
    this.type = this.importationService.getType();
    this.title = "Importation de fichier excel"
  }

  ngOnInit(): void {
    this.showButton = true;
    this.type = this.modalRefData.type;
  }

  onFileChangeOne(event) { 
    let file = event.target.files;
    if (file && file[0]) {
      this.fileName = file[0].name;
      let filename = file[0].name;

      if (filename.lastIndexOf(".xls") <= 0) {
        this.fileName = null;
        this.toast.fire({
          icon: 'info',
          title: 'Importation: ',
          text: 'Veuillez sélectionner un fichier Excel au format (.xls)'
        });
        return;
      }

      if (file[0].size > 1048576) { // 1 Mo = 1048576 octets
        this.fileName = null;
        this.toast.fire({
          icon: 'info',
          title: 'Importation: ',
          text: 'Veuillez sélectionner un fichier dont la taille est inférieure à 2 Mo'
        });
        return;
      }

      this.showButton = false;
      this.selectFile = <File>file[0];
    }
  }

  onSubmit(){
    const formData = new FormData();
    formData.append('file', this.selectFile, this.selectFile.name);
    if(this.type === 'VEHICULE'){
      this.vehiculeService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.dismiss();
          this.modal.close('ferme');
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'PARC') {
      this.parcService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.dismiss();
          this.modal.close('ferme');
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'CHAUFFEUR') {
      this.chauffeurService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.dismiss();
          this.modal.close('ferme');
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'AGENT') {
      this.agentService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('AGENT');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'CATEGORIE_RH') {
      this.categorieRhService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('CATEGORIE_RH');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'FONCTION') {
      this.fonctionService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('FONCTION');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'GRADE') {
      this.gradeService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('GRADE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'MOTIF') {
      this.motifAbsenceService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('MOTIF');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'ANNEE') {
      this.anneeService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('ANNEE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'MODELE') {
      this.modeleService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('MODELE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'SERIE') {
      this.serieService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('SERIE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'MARQUE') {
      this.marqueService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('MARQUE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'CARBURANT') {
      this.carburantService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('CARBURANT');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'CATEGORIE') {
      this.categorieParcService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('CATEGORIE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'ZONE') {
      this.zoneService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('ZONE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'CATEGORIE_REPARATION') {
      this.categorieReparationService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('CATEGORIE_REPARATION');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'CONTRAT') {
      this.contratService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('CONTRAT');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'GROUPE') {
      this.groupeService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('GROUPE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'DIRECTION') {
      this.directionService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('DIRECTION');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'DEPARTEMENT') {
      this.departementService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('DEPARTEMENT');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    } else if(this.type === 'SERVICE') {
      this.serviceService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('SERVICE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    }else if(this.type === 'USER') {
      this.userService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('USER');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    }else if(this.type === 'DQE') {
      let lot = this.lotService.getLot()
      let dq = this.dqService.getDq()
      formData.append('lotUuid', lot.uuid);
      formData.append('dqUuid', dq.uuid);
      this.dqService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('DQE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    }else if(this.type === 'PLANNING_PROJET') {
      let lot = this.lotService.getLot()
      let planning = this.planningProjetService.getPlanning()
      formData.append('lotUuid', lot.uuid);
      formData.append('planningUuid', planning.uuid);
      this.planningProjetService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('PLANNING_PROJET');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    }else if(this.type === 'RESSOURCE_DQ') {
      this.ressourceDqService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('RESSOURCE_DQ');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    }else if(this.type === 'ZONE_INDUSTRIELLE') {
      this.zoneIndustrielleService.import(formData).subscribe(res => {
        if (res.status === 'success') {
          this.modal.close('ZONE_INDUSTRIELLE');
          this.modal.dismiss();
        }
        this.emitter.stopLoading();
      },
      error => { });
    }
  }

  modale(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, 
    (reason) => {});
  }

  onClose(){
    this.modal.close('ferme');
  }
}
