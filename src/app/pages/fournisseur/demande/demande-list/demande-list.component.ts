import { Router } from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';
import { DemandePrix } from '@core/models/tiers/demande-prix';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { CountdownService } from '@core/services/other/countdown.service';
import { DemandeAddComponent } from '../demande-add/demande-add.component';
import { DemandeShowComponent } from '../demande-show/demande-show.component';
import { DevisAddComponent } from '../../devis/devis-add/devis-add.component';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { Globals } from '@core/helpers/globals';
import { ETAT } from '@core/helpers/functions';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
// import { ETAT } from '@core/theme/shared/utils/functions';
// import { Globals } from '@core/theme/shared/utils/globals';

@Component({
  selector: 'app-demande-list',
  templateUrl: './demande-list.component.html',
  styleUrls: ['./demande-list.component.scss']
})
export class DemandeListComponent implements OnInit {

  @Input() origin: any = 'LIST';
  @Input() keyExpr: any; // valeur par défaut
  rotate = false;
  demandes: any[];
  ressource: any;
  columns: any[] = [];
  demandesAttente: any[];
  demandesEncours: any[];
  demandesValider: any[];
  demandesTransmises: any[];
  popContent2: any;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  isdeleteView: boolean = false;
  isLoading: boolean =false;
  remaining: any;
  currentUser: any;
  targetDate: Date;
  formattedTime: string;

  type: string = 'TOUT'
  typage: string = 'TOUT'
  tiersUuid: any = null;
  currentDate: any = null;
  etat = ETAT
  dtOptions: any = Globals.dataTable;

//   // userSession = Globals.user;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private demandeService: DemandeCotationService,
    private countdownService: CountdownService,
    private dqressourceService: RessourceDqService,
    private tokenService: TokenStorageService,
    private emitter: EmitterService,
    private devisService: DevisTiersService
  ) {
    this.tiersUuid = (this.demandeService.tiersUuid && this.demandeService.tiersUuid !== undefined)?this.demandeService.tiersUuid:null;
    this.currentDate = new Date();
    this.demandeService.index(this.tiersUuid).subscribe((res: any) => {
      this.demandes = res;
      this.demandes.forEach(elt => {
        elt.isExpired = (new Date(elt.dateEcheance) < this.currentDate)?true:false;
      });
      setInterval(() => {
        this.countDown();
      }, 1000);
    }, error => {});
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    // // this.dtOptions = Globals.dataTable;
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'QUOTATION_ADD') {
    //     this.appendToList(data.payload);
    //   }
    //   if (data.action === 'QUOTATION_UPDATED') {
    //     this.update(data.payload);
    //   }
    // });
    // this.getColumns();
    this.getDemande();
  }
  getDemande() {
    this.demandes = [];
    this.isLoading = true;
    this.demandeService.index(this.tiersUuid).subscribe((res) => {
      if (res) {
        this.demandes = res;
        console.log(res);
        this.isLoading = false;
      }
    })
  }
  

  // getColumns() {
  //   return this.columns = [
  //     { name: 'code', dataField: 'code', caption: "Reférence", datatype: 'string', alignment: "left" },
  //     { name: 'libelle', dataField: 'libelle', caption: "Libelle", datatype: 'string', alignment: "left" },
  //     // { name: 'contact', dataField: 'contact', caption: "Date et délai", datatype: 'string', alignment: "left" },
  //     { 
  //       name: 'date_et_delai', 
  //       dataField: 'date_et_delai', 
  //       caption: "Date et délai", 
  //       datatype: 'template', 
  //       alignment: "left",
  //       cellTemplate: (container, options) => {
  //         const echeance = options.data?.dateEcheance 
  //           ? new Date(options.data.dateEcheance).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) 
  //           : '';
  //         const transmission = options.data?.dateEmission 
  //           ? new Date(options.data.dateEmission).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) 
  //           : '';
  //         const delaiLivraison = options.data?.delaiLivraison !== null && options.data?.delaiLivraison !== undefined
  //           ? options.data.delaiLivraison + ' jours'
  //           : '';
  //         container.innerHTML = `
  //           <div>
  //             <div><b>Echéance :</b> ${echeance}</div>
  //             <div><b>Transmission :</b> ${transmission}</div>
  //             <div><b>Délai de Livraison :</b> ${delaiLivraison}</div>
  //           </div>
  //         `;
  //       }
  //     },
  //     { 
  //       name: 'condition', 
  //       dataField: 'condition', 
  //       caption: "Conditions de paiement", 
  //       datatype: 'template', 
  //       alignment: "left",
  //       cellTemplate: (container, options) => {
  //         const libelle = options.data?.condition?.libelle || '';
  //         if (libelle !== '') {
  //           container.innerHTML = `<span class="badge bg-primary">${libelle}</span>`;
  //         } else {
  //           container.innerHTML = '';
  //         }
  //       }
  //     },
  //     { name: 'nbEntreprises',
  //       dataField: 'nbEntreprises',
  //       caption: "Nombre d'entreprises",
  //       datatype: 'string',
  //       alignment: "left",
  //       cellTemplate: (container, options) => {
  //         const nbEntreprises = options.data?.nbEntreprises 
  //           ? new Date(options.data.nbEntreprises) 
  //           : '';
  //         const nbDevis = options.data?.nbDevis 
  //           ? new Date(options.data.nbDevis): '';
  //         container.innerHTML = `
  //           <div>
  //             <div><b>Concernées :</b> ${nbEntreprises}</div>
  //             <div><b>Ayant répondu :</b> ${nbDevis}</div>
  //           </div>
  //         `;
  //       }
  //     },
  //     { 
  //       name: 'compte_a_rebours', 
  //       dataField: 'compte_a_rebours', 
  //       caption: "Compte à rebours", 
  //       datatype: 'template', 
  //       alignment: "left",
  //       cellTemplate: (container, options) => {
  //         let html = '';
  //         if (options.data?.isExpired) {
  //           html = `<span class="badge bg-danger">Expiré</span>`;
  //         } else if (options.data?.etat === 'TRANSMIS') {
  //           html = `<span class="badge bg-primary">${options.data?.countdown || ''}</span>`;
  //         } else {
  //           html = `<span class="badge bg-warning">Non démarré</span>`;
  //         }
  //         container.innerHTML = html;
  //       }
  //     },
  //     { 
  //       name: 'etat', 
  //       dataField: 'etat', 
  //       caption: "Etat", 
  //       datatype: 'template', 
  //       alignment: "left",
  //       cellTemplate: (container, options) => {
  //         let html = '';
  //         if (options.data?.etat) {
  //           // Détermination de la classe et du libellé d'état
  //           let etatClass = '';
  //           let etatLabel = '';
  //           switch (options.data.etat) {
  //             case 'TRANSMIS':
  //               etatClass = 'primary';
  //               etatLabel = 'Transmis';
  //               break;
  //             case 'EN COURS':
  //               etatClass = 'info';
  //               etatLabel = 'En cours';
  //               break;
  //             case 'VALIDE':
  //               etatClass = 'success';
  //               etatLabel = 'Validé';
  //               break;
  //             case 'REJETER':
  //               etatClass = 'danger';
  //               etatLabel = 'Rejeté';
  //               break;
  //             case 'REVISION':
  //               etatClass = 'warning';
  //               etatLabel = 'Révision';
  //               break;
  //             default:
  //               etatClass = 'secondary';
  //               etatLabel = options.data.etat;
  //           }
  //           html += `<span class="badge bg-${etatClass}">${etatLabel}</span>`;
  //           // Niveau de validation
  //           if (
  //             options.data.etat === 'EN COURS' ||
  //             options.data.etat === 'VALIDE' ||
  //             options.data.etat === 'REJETER' ||
  //             options.data.etat === 'REVISION'
  //           ) {
  //             html += `<div><b>Niveau de validation :</b> ${options.data.etatCourant?.libelle || ''}</div>`;
  //           }
  //           // Motif de rejet
  //           if (
  //             options.data.etat === 'REJETER' &&
  //             options.data.etatCourant?.motif
  //           ) {
  //             html += `<div><b>Motif :</b> <span class="badge badge-danger">${options.data.etatCourant.motif}</span></div>`;
  //           }
  //         }
  //         container.innerHTML = html;
  //       }
  //     },
  //     { name: 'createdAt', dataField: 'createdAt', caption: "Crée le", datatype: 'string', alignment: "left" }
  //   ]
  // }

//   checkSoumission(row){
//     return
//   }

//   appendToList(row): void {
//     this.demandes.unshift(row);
//   }

//   update(row): void {
//     const index = this.demandes.findIndex(x => x.uuid === row.uuid);
//     if (index !== -1) {
//       this.demandes[index] = row;
//     }
//   }

  print(row) {
    this.demandeService.getPrinterShow(this.currentUser.uuid, row.uuid);
  }



  listing(type: string){
    this.type = type
    const etat = (type !== 'TOUT')?type:null;
    this.demandeService.index(this.tiersUuid, etat).subscribe((res: any) => {
      if(res){
        this.demandes = res;
        this.demandes.forEach(elt => {
          elt.isExpired = (new Date(elt.dateEcheance) < this.currentDate)?true:false;
        });
      }
    }, error => {});
  }

  soumettre(item){
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment soumettre la demande de cotation à la validation interne? ',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-share"></i> Soumettre',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.demandeService.soumettre(item).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'La demande de cotation a été envoyée à la validation'
              });
              this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
            }
            this.emitter.stopLoading();
          },
          error => {
            Swal.fire({
              icon: 'error',
              title: 'Oops',
              text: 'Une erreur est survenue'
            });
          });
      }
    });
  }

  demandePrix(item){
    console.log('item', item)
    this.demandeService.setDemandePrix(item);
    // this.router.navigate(['/admin/gantt/ressource/' + item.uuid + '/DEMANDE/LIST']);
    this.router.navigate(['/admin/fournisseur/demande/gantt/'+ item.uuid + '/DEMANDE/LIST']);
    
    // this.router.navigate(['/fournisseur/show/FONCTIONNEMENT/demande/prix', item.uuid]);
    // this.router.navigateByUrl("");
    // this.router.navigateByUrl(`/admin/fournisseur/show/FONCTIONNEMENT/demande/prix/${item.uuid}`);
    // this.router.navigateByUrl(`/admin/fournisseur/gantt/demande/prix/${item.uuid}/DEMANDE/LIST`);
    // this.router.navigateByUrl(`/admin/dmc/dq/show/${item.uuid}`)
    // Générer la route pour aller au dq (détail quantitatif) de la demande
    // this.router.navigate(['/admin/dmc/marche/lot/dq'], { queryParams: { demandeUuid: item.uuid } });
    // this.router.navigateByUrl(`/admin/fournisseur/demande/gantt/${item.uuid}/DEMANDE/SAISIE`)
    // this.router.navigateByUrl(`/admin/fournisseur/demande/gantt/${item.uuid}/DEMANDE/SAISIE`)
  }

  editDemandePrix(row) {
    this.demandeService.edit = true;
    this.demandeService.setDemandePrix(row);
    this.modal(DemandeAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  delete(row) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d9534f',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.demandeService.delete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.demandes.findIndex((x) => {
              return x.uuid === row.uuid;
            });
            if (index !== -1) {
              this.demandes.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  emettre(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment envoyer la demande de cotation chez le tiers? Les tiers pourront soumettre leurs devis depuis leur interface https://sig-espace.ageroute.net', // Rajouter le lien ESPACE
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.demandeService.transmission(item, this.tiersUuid).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'La demande de cotation a été emise chez le(s) tiers'
              });
              this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
            }
            this.emitter.stopLoading();
          },
          error => {
            Swal.fire({
              icon: 'error',
              title: 'Oops',
              text: 'Une erreur est survenue'
            });
          });
      }
    });
  }

  countDown(){
    this.demandes.forEach(elt => {
      elt.countdown = this.updateCountdown(elt);
    });
  }

  devis(item){
    this.modalService.dismissAll();
    this.devisService.edit = false;
    this.devisService.quotationUuid = item.uuid;
    this.modal(DevisAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
  }

//   updateCountdown(elt) {
//     if(elt.dateEcheance !== null && elt.dateEcheance !== 'Invalid date'){
//       const currentTime = new Date().getTime();
//       const dateEcheance = new Date(elt.dateEcheance);

//       const timeRemaining = dateEcheance.getTime() - currentTime;
//       return (timeRemaining > 0)?this.formatTime(timeRemaining):'Terminé!';
//     }
//   }

    updateCountdown(elt) {
        if (elt.dateEcheance && elt.dateEcheance !== 'Invalid date') {
            const currentTime = new Date().getTime();
            const dateEcheance = new Date(elt.dateEcheance);

            if (isNaN(dateEcheance.getTime())) {
                return 'Date invalide';
            }

            const timeRemaining = dateEcheance.getTime() - currentTime;
            return (timeRemaining > 0) ? this.formatTime(timeRemaining) : 'Terminé!';
        }
        return 'Date non définie';
    }

  formatTime(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const formattedDays = this.padZero(days);
    const formattedHours = this.padZero(hours % 24);
    const formattedMinutes = this.padZero(minutes % 60);
    const formattedSeconds = this.padZero(seconds % 60);

    return ` ${formattedDays} jour(s) ${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }

  padZero(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.demandeService.getList(null).subscribe((res: any) => {
        //   this.demandes = res;
        // }, error => {});
      }
    }, (reason) => {});
  }

  async prolongement(item) {
    const { value: delai } = await Swal.fire({
      title: "Prolongement de la date d'échéance de la demande de cotation",
      html: `
        <label>Nouvelle date d'échéance</label>
        <input id="echeance" class="swal2-input" type="date" />
      `,
      focusConfirm: false,
      preConfirm: () => {
        return {
          echeance: (document.getElementById('echeance') as HTMLSelectElement).value,
        };
      },
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Prolonger',
      confirmButtonColor: '#1bc943',
    });

//     if (delai && delai.echeance) {
//       const data = {
//         uuid: item.uuid,
//         dateEcheance: delai.echeance
//       }
//       console.log('data', data);
//       this.demandeService.prolongement(data).subscribe(
//         res => {
//           if (res.status === 'success') {
//             Swal.fire({
//               icon: 'success',
//               title: 'Succès',
//               text: 'La demande de cotation a été prolongée avec succès'
//             });
//             this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
//           }
//           this.emitter.stopLoading();
//         },
//         error => {
//           Swal.fire({
//             icon: 'error',
//             title: 'Oops',
//             text: 'Une erreur est survenue'
//           });
//         });
//     }

  }

  handleSelectionChange(event: any) {
  
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
    if (this.selectedRowsData.length > 0) {
      this.isdeleteView = true;
    }else {
      this.isdeleteView = false;
    }
  }

  show(row: any) {
    // this.demandeService.setDemandePrix(row);
    // this.modal(DemandeShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
}
