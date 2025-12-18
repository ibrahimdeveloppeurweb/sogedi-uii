import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Marche } from '@core/models/dmc/marche';
import { PlanningMarche } from '@core/models/dmc/planning-marche';
import * as moment from 'moment';
import { DxSchedulerComponent, DxSchedulerModule } from 'devextreme-angular';
import { locale, loadMessages } from "devextreme/localization";
import 'moment/locale/fr';
//@ts-ignore
import fr from "devextreme/localization/messages/fr.json";
import { PlanningMarcheService } from '@core/services/dmc/planning-marche.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-programme-taches',
  templateUrl: './programme-taches.component.html',
  styleUrls: ['./programme-taches.component.scss']
})
export class ProgrammeTachesComponent implements OnInit {
  @Input() plannings: PlanningMarche[] = [];
  @Input() marches: Marche[] = [];
  @Input() action: boolean = true;
  @ViewChild('scheduler_here', {static: true}) schedulerContainer: ElementRef;

  // Instance
  @ViewChild(DxSchedulerComponent, { static: false }) scheduler: DxSchedulerComponent;

  dataCalandar = [];
  dataCalendar = [];
  data = [];
  currentDate = new Date()

  statesData = [
    {
      id: 1,
      text: 'Tâches dans le délai',
      color: '#1bc943',
    },
    {
      id: 2,
      text: 'Tâches hors délai',
      color: '#f4772e',
    }
  ]

  constructor(
    private route: ActivatedRoute,
    private planningMarcheService: PlanningMarcheService
  ) {
    moment.locale('fr');
    loadMessages(fr);
    locale(navigator.language);
  }

  ngOnInit() {
    this.parseDataCalendar()
  }

  onReturnLibelle(colunn, mode) {
    if(mode === 'PLAN DE PASSATION - AOO') {
      if(colunn === 'dateTransmissionProjetDaoDmp') {
        return 'Transmission du projet de DAO élaboré à la DMP'
      } else if(colunn === 'dateAppDaoAnoDmp') {
        return 'Approbation du DAO - ANO/DMP'
      }else if(colunn === 'dateAppDaoAnoBailleur') {
        return 'Approbation du DAO - ANO/Bailleur'
      }else if(colunn === 'dateP') {
        return 'Publication de l\'avis d\'appel d\'offre'
      }else if(colunn === 'dateOT') {
        return 'Ouverture des offres techniques'
      }else if(colunn === 'dateOF') {
        return 'Ouverture des offres financières'
      }else if(colunn === 'dateElabRapport') {
        return 'Elaboration du rapport d\'évaluation'
      }else if(colunn === 'dateJ') {
        return 'Jugement des offres'
      }else if(colunn === 'dateAppDaoAnoDmp') {
        return 'Approbation de l\'attribution Ano/DMP'
      }else if(colunn === 'dateAppDaoAnoBailleur') {
        return 'Approbation de l\'attribution Ano/Bailleur'
      }else if(colunn === 'dateN') {
        return 'Négociation de l\'offre'
      }else if(colunn === 'dateSignatureAttributaire') {
        return 'Signature du marché - attributaire'
      }else if(colunn === 'dateSignatureAutorite') {
        return 'Signature du marché - autorité'
      }else if(colunn === 'dateApprobMarche') {
        return 'Approbation du marché'
      }else if(colunn === 'dateExMD') {
        return 'Début exécution du marché'
      }else if(colunn === 'dateExMF') {
        return 'Fin exécution du marché'
      } else {
        return 'Tâche inconnu';
      }
    } else if(mode === 'PLAN DE PASSATION - AOR') {
      if(colunn === 'dateTransmissionProjetDaoDmp') {
        return 'Transmission du projet de DAO élaboré à la DMP'
      } else if(colunn === 'dateAppAmiAnoDmp') {
        return 'Approbation de l\'AMI et de la DP - ANO/DMP'
      }else if(colunn === 'dateAppAmiAnoBailleur') {
        return 'Approbation de l\'AMI et de la DP - ANO/Bailleur'
      }else if(colunn === 'dateP') {
        return 'Publication de l\'AMI ou de programmation de la DP'
      }else if(colunn === 'dateOT') {
        return 'Ouverture intérêts (1ere étape) offres techniques (2ème étape)'
      }else if(colunn === 'dateOF') {
        return 'Ouverture offres financières(2ème étape uniquement)'
      }else if(colunn === 'dateElabRapport') {
        return 'Elaboration du rapport d\'évaluation (étapes 1 et 2)'
      }else if(colunn === 'dateJ') {
        return 'Jugement des offres (étapes 1 et 2)'
      }else if(colunn === 'dateAppAttributionAnoDMPRestreint') {
        return 'Approbation de la liste restreinte (étape 1 uniquement) - ANO/DMP'
      }else if(colunn === 'dateAppAttributionAnoBailleurRestreint') {
        return 'Approbation de la liste restreinte (étape 1 uniquement) - ANO/Bailleur'
      }else if(colunn === 'dateAppDaoAnoDmp') {
        return 'Approbation de l\'attribution Ano/DMP'
      }else if(colunn === 'dateAppDaoAnoBailleur') {
        return 'Approbation de l\'attribution Ano/Bailleur'
      }else if(colunn === 'dateN') {
        return 'Négociation de l\'offre'
      }else if(colunn === 'dateSignatureAttributaire') {
        return 'Signature du marché - attributaire'
      }else if(colunn === 'dateSignatureAutorite') {
        return 'Signature du marché - autorité'
      }else if(colunn === 'dateApprobMarche') {
        return 'Approbation du marché'
      }else if(colunn === 'dateExMD') {
        return 'Début exécution du marché'
      } else {
        return 'Tâche inconnu';
      }
    } else if(mode === 'PROCEDURES SIMPLIFIES -PSC') {
      if(colunn === 'dateValidationDaoCpmp') {
        return 'Transmission du projet de DAO élaboré à la CPMP'
      } else if(colunn === 'dateValidationDaoCpmp') {
        return 'Validation du DAO par la CPMP'
      }else if(colunn === 'dateSollicitationEntreprise') {
        return 'Date de sollicitation des entretrepises'
      }else if(colunn === 'dateReceptionLettreInt') {
        return 'Réception des lettres d\'intention'
      }else if(colunn === 'dateTransmissionAAODmp') {
        return 'Transmission de l\'AAO à la DMP'
      }else if(colunn === 'dateP') {
        return 'publication de l\'avis d\'appel d\'offres (15 jrs) (PSO uniquement)'
      }else if(colunn === 'dateOT') {
        return 'Ouverture des plis techniques'
      }else if(colunn === 'dateOF') {
        return 'Ouverture des plis financiers'
      }else if(colunn === 'dateAttribution') {
        return 'Attribution'
      }else if(colunn === 'dateNotificationAttibution') {
        return 'Notification de l\'attribution'
      }else if(colunn === 'dateSignatureAttributaire') {
        return 'Signature du marché attributaire'
      }else if(colunn === 'dateSignatureAutorite') {
        return 'Signature du marché autorité'
      }else if(colunn === 'dateExMD') {
        return 'Début exécution du marché'
      }else if(colunn === 'dateExMF') {
        return 'Fin exécution du marché'
      } else {
        return 'Tâche inconnu';
      }
    } else if(mode === 'PROCEDURES SIMPLIFIES -PSL-PSO') {
      if(colunn === 'dateSollicitationFacture') {
        return 'Sollicitation des factures'
      } else if(colunn === 'dateReceptionFacture') {
        return 'Réception des factures'
      }else if(colunn === 'dateO') {
        return 'Ouverture (ouverture, analyse et attribution concomittament)'
      }else if(colunn === 'dateSignatureAttributaire') {
        return 'Signature du formulaire de sélection rapporteur (Si dotation superieur ou égale à 10 millions)'
      }else if(colunn === 'dateSignatureAutorite') {
        return 'Signature du formulaire de sélection autorité contractante'
      }else if(colunn === 'dateExMD') {
        return 'Début exécution du contrat'
      }else if(colunn === 'dateExMF') {
        return 'Fin exécution du contrat'
      } else {
        return 'Tâche inconnu';
      }
    }
  }

  onReturnMarche(uuid) {
    const marcheCourant = this.marches.filter(item => item.uuid === uuid);
    return marcheCourant[0];
  }

  onReturnColor(statut, date?) {

    if(moment().format('YYYY-MM-DD') > date) {
      return 2
    } else {
      return 1
    }
  }

  parseDataCalendar() {
    let data = []
    // this.planningMarcheService.getList(this.route.snapshot.params.id).subscribe((res) => {
    //   console.log(res)
    //   if (res) {
    //     res.forEach((item) => {
    //       console.log(item)
    //       Object.keys(item).forEach(attr => {
    //         if ((attr !== "id" && attr !== "uuid" && attr !== "uuidMarche" &&
    //           attr !== "update" && attr !== "updatedAt" && attr !== "create" && attr !== "createdAt" &&
    //           attr !== "mode" && attr !== "libelleMode" && attr !== "options" && attr !== "code")
    //         ) {
    //           let dataMarche = this.onReturnMarche(item["uuidMarche"])
    //           if (dataMarche) {
    //             // let libelle = this.onReturnLibelle(attr, this.onReturnMarche(item["uuidMarche"]).categoriePassation)
    //             let libelle = this.onReturnLibelle(attr, dataMarche.categoriePassation)
    //             // let numero_marche = this.onReturnMarche(item["uuidMarche"]).numero
    //             let numero_marche = dataMarche.numero
    //             if (attr !== null && libelle !== "Tâche inconnu") {
    //               data.push({
    //                 text: libelle + ' en ' + item["mode"],
    //                 description: 'Marché ' + ' ' + numero_marche + ' : ' +  libelle + ' en ' + item["mode"],
    //                 startDate: item[attr] ? moment(item[attr]).format('YYYY-MM-DD 00:01') : null,
    //                 endDate: item[attr] ? moment(item[attr]).format('YYYY-MM-DD 23:59') : null,
    //                 state: this.onReturnColor('ATTENTE', moment(item[attr]).format('YYYY-MM-DD')),
    //               })
    //             }
    //           }
    //         }
    //       })
    //     })
    //     console.log(data)
    //     this.dataCalendar = data
    //     this.scheduler.instance.repaint()
    //   }
    // })


    this.marches.forEach(marche => {
      marche.options.forEach(option => {
        if (option.dateP) {
          data.push({
            text: option.libelle,
            description: 'Marché ' + ' ' + marche.numero + ' : ' +  marche.titre + ' en ' + marche.categorie,
            startDate: option.dateP ? moment(option.dateP).format('YYYY-MM-DD 00:01') : null,
            endDate: option.dateP ? moment(option.dateP).format('YYYY-MM-DD 23:59') : null,
            state: this.onReturnColor('ATTENTE', moment(option.dateP).format('YYYY-MM-DD')),
          })
        }
      })
    })

    this.dataCalendar = data
    // this.scheduler.instance.repaint()
  }

}
