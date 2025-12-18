import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { Plainte } from '@core/models/plainte/plainte';
import { FilterService } from '@core/services/other/filter.service';
import { ParService } from '@core/services/indemnisation/par.service';
import { PlainteService } from '@core/services/plainte/plainte.service';
// import { FormField } from '@core/theme/shared/components/search/search.component';
// import { Globals } from '@core/theme/shared/utils/globals';
import { environment } from '@env/environment';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { EmitterService } from '@core/services/extra/emitter.service';
import { MessageAddComponent } from '@pages/plaintes/message/message-add/message-add.component';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { CategoriePlainteService } from '@core/services/plainte/categorie-plainte.service';
import { CaracteristiquePlainteService } from '@core/services/plainte/caracteristique-plainte.service';
import { PlainteAddComponent } from '@pages/plaintes/plainte/plainte-add/plainte-add.component';
import { QualificationAddComponent } from '@pages/plaintes/plainte/qualification-add/qualification-add.component';
import { NoteTraitementAddComponent } from '@pages/plaintes/plainte/note-traitement/note-traitement-add/note-traitement-add.component';


@Component({
  selector: 'app-plainte',
  templateUrl: './plainte.component.html',
  styleUrls: ['./plainte.component.scss']
})
export class PlainteComponent implements OnInit {

  filter: any;
  file: any
  breadCrumbItems!: Array<{}>;
  menus: any[] = [];
  currentRoute!: string;
  // etatRow = [];
  // categorieRow = [];
  // publicUrl = environment.publicUrl;
  // // userSession = Globals.user;
  // dtOptions: any = {};
  // // global = {country: Globals.country, device: Globals.device};
  // view: boolean = false;
  // etatTitle: string = "etat";
  // categorieTitle: string = "categorie";
  // libelleTitle: string = "Département"
  // designationTitle: string = "Projet";
  // nameTitle: string = "Libellé";
  // userTitle: string = "Crée par";
  // type = 'PLAINTE';
  // dash: any

  // titleHeading: string = 'Gestion des plaintes'
  // titleDescription: string = 'Listes des  Plaintes'
  // filterData: any;
  // typeTitle: ''
  // typeRow = [
  //   { label: "TOUTES LES PLAINTES", value: "PLAINTE"},
  // ];
  // parRow: any[] = []
  // carcteristiqueRow: any[] = []

  // countRow = [
  //   { key: "0", value: "Tout" },
  //   { key: "1", value: "1" },
  //   { key: "5", value: "5" },
  //   { key: "10", value: "10" },
  //   { key: "25", value: "25" },
  //   { key: "50", value: "50" },
  //   { key: "100", value: "100" }
  // ];

  // inputs: FormField<string>[] = [
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'categorie',
  //     label: 'Catégorie plainte',
  //     multiple: true,
  //     options: this.categorieRow,
  //     groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET', 'PLAINTE',"HISTORIQUE","QUALIFICATION"],
  //     top: true,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'caracteristique',
  //     label: 'Caractéristiques des plaintes',
  //     multiple: true,
  //     options: this.carcteristiqueRow,
  //     groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET', 'PLAINTE',"HISTORIQUE","QUALIFICATION"],
  //     top: true,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'par',
  //     label: 'PAR',
  //     multiple: true,
  //     options: this.parRow,
  //     groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET', 'PLAINTE',"HISTORIQUE","QUALIFICATION"],
  //     top: true,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'etat',
  //     label: 'Etat',
  //     options: [
  //       { key: "EN COURS", value: "EN COURS" },
  //       { key: "CLOTURÉE", value: "CLOTURER" }
  //     ],
  //     groups: ['PLAINTE',"HISTORIQUE","QUALIFICATION"],
  //     top: false,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'dateCreation',
  //     type: 'date',
  //     label: 'Date de création',
  //     groups: ['ALL'],
  //     top: false,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'user',
  //     type: 'text',
  //     label: 'Créé par',
  //     groups: ['ALL'],
  //     top: false,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'count',
  //     label: 'Nombre',
  //     options: this.countRow,
  //     groups: ['ALL'],
  //     top: false,
  //     column: 3
  //   }),
  // ];

  widget: any[] = []
  parList: any[] = []
  plaintes: Plainte[] = []
  qualifications: Plainte[] = []
  totalPlaintesActives: number = 0;
  totalPlaintesPar: number = 0;
  totalPlaintesCloses: number = 0;
  plainte:any;

  event = {
    uuid: null,
    type: 'PLAINTE',
    categorie: null,
    name: null,
    autre: null,
    label: null,
    etat: null,
    dateD: null,
    dateF: null,
    designation: null,
    libelle: null,
    code: null,
    ordre: "ASC",
    count: null,
    user: null
  }


  cardColors = ['azure', 'beige', 'bisque', 'blanchedalmond', 'burlywood', 'cornsilk', 'gainsboro', 'ghostwhite', 'ivory', 'khaki'];
  pickColor = () => {
    const rand = Math.floor((Math.random() * 10));
    return this.cardColors[rand];
  };
  uuid: any
  scene: any
  columns: any = []
  categories: any = []
  historiques: any = []
  plaintesRow: any = []
  categorie: any

  private timeOut = null;
  private throttle = 500;
  private request = null;
  public url = environment.serverUrl;

  user: any;
  constructor(
    private router: Router,
    private http: HttpClient,
    private auth: AuthenticationService,
    private modalService: NgbModal,
    private parService: ParService,
    private emitter: EmitterService,
    private filterService: FilterService,
    private plainteService: PlainteService,
    private categrorieService: CategoriePlainteService,
    private caracteristiqueService: CaracteristiquePlainteService
  ) {
    this.menus = this.getMenus();
    this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
    // this.categrorieService.getList().subscribe(res => {
    //   this.categories = res
    //   this.categories.forEach(item => {
    //     var value = 'CATEGORIE_'+item.uuid
    //     this.typeRow.push({ label: item.libelle, value: value})
    //   });
    //   let cateRow = res;
    //   for (const key in cateRow) {
    //     this.categorieRow.push({
    //       key: cateRow[key].id,
    //       value: cateRow[key].libelle
    //     });
    //   }
    // }, error => {});
    // this.caracteristiqueService.getList().subscribe(data => {
    //   let cateRow = data;
    //   for (const key in cateRow) {
    //     this.carcteristiqueRow.push({
    //       key: cateRow[key].id,
    //       value: cateRow[key].libelle
    //     });
    //   }
    // });
    // this.parService.getList().subscribe((res: any) => {
    //   let parR = res.data;
    //   for (const key in parR) {
    //     this.parRow.push({
    //       key: parR[key].id,
    //       value: parR[key].libelle
    //     });
    //   }
    // });
    // this.plainteService.getList(null, null, null, null, null, this.user.agent).subscribe(res => {
    //   this.plaintes = res;
    // });
  }

  ngOnInit() {
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'PLAINTE_ADD') {
    //     this.appendToList(data.payload);
    //   }
    //   if (data.action === 'PLAINTE_UPDATED' || data.action === 'PLAINTE_QUALIFACTION') {
    //     this.update(data.payload);
    //   }
    // });
    this.currentRoute = this.router.url;
  }

  onSelectMenu(menuId: number) {
    const selectedMenu = this.menus.find(menu => menu.id === menuId);
    if (selectedMenu) {
      this.router.navigate([selectedMenu.link]);
    }

    this.getBreadCrumbItems(selectedMenu.label);
  }

  getBreadCrumbItems(label:string) {
    this.breadCrumbItems = [
      { label: 'Paramètres' }, { label: label, active: true }
    ];
  }

  getMenus() {
    return [
      {
        id: 1, 
        label: 'Catégories',
        icon: 'ri-group-fill',
        link: '/plainte/categorie',
        disabled: false,
      },
      {
        id: 2, 
        label: 'Caractéristiques',
        icon: ' ri-compass-3-fill',
        link: '/plainte/caracteristique',
        disabled: false,
      },
      {
        id: 3, 
        label: 'Étape de Traitement',
        icon: 'ri-map-pin-2-fill',
        link: '/plainte/etape',
        disabled: false,
      },
      {
        id: 4, 
        label: 'Processus de Traitement',
        icon: 'ri-user-settings-fill',
        link: '/plainte/process',
        disabled: false,
      },
    ]
  }

  isActive(link: string): boolean {
    return this.currentRoute === link;
  }

  // onReload($event) {
  //  this.type = $event;
  // }
  // appendToList(row): void {
  //   this.plaintes.unshift(row);
  // }
  // update(row): void {
  //   const index = this.plaintes.findIndex(x => x.uuid === row.uuid);
  //   if (index !== -1) {
  //     this.plaintes[index] = row;
  //   }
  // }

  onFilter($event) {
    // this.filterService.type = this.type;
    // this.filter = null;
    this.plaintes = []
    this.historiques = []
    // this.filterService.search($event, "plainte/plainte", this.user.agent).subscribe(
    //   res => {
    //     // this.filter = this.filterService.filter;
    //     if(this.type === 'PLAINTE'){
    //       this.plaintes = res.data;
    //       return this.plaintes;
    //     } else if(this.type === 'CATEGORIE'){
    //       this.plaintes = res.data;
    //       return this.plaintes;
    //     }
    //   },
    //   err => {}
    // );
  }

  onChangeLoad($event) {
    // this.type = $event
    // this.plainteService.getList().subscribe(res => {
    //   this.plaintes = res;
    // });
    // this.inputs = [
    //   new FormField<string>({
    //     controlType: "dropdown",
    //     key: 'categorie',
    //     label: 'Catégorie plainte',
    //     multiple: true,
    //     options: this.categorieRow,
    //     groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET',"HISTORIQUE", "QUALIFICATION", 'PLAINTE', this.type],
    //     top: true,
    //     column: 3
    //   }),
    //   new FormField<string>({
    //     controlType: "dropdown",
    //     key: 'caracteristique',
    //     label: 'Caractéristiques des plaintes',
    //     multiple: true,
    //     options: this.carcteristiqueRow,
    //     groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET',"HISTORIQUE", "QUALIFICATION", 'PLAINTE', this.type],
    //     top: true,
    //     column: 3
    //   }),
    //   new FormField<string>({
    //     controlType: "dropdown",
    //     key: 'par',
    //     label: 'PAR',
    //     multiple: true,
    //     options: this.parRow,
    //     groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET',"HISTORIQUE", "QUALIFICATION", 'PLAINTE', this.type],
    //     top: true,
    //     column: 3
    //   }),
    //   new FormField<string>({
    //     controlType: "dropdown",
    //     key: 'etat',
    //     label: 'Etat',
    //     options: [
    //       { key: "EN COURS", value: "EN COURS" },
    //       { key: "CLOTURÉE", value: "CLOTURER" }
    //     ],
    //     groups: ['PLAINTE',"HISTORIQUE", "QUALIFICATION", this.type],
    //     top: false,
    //     column: 3
    //   }),
    //   new FormField<string>({
    //     controlType: "textbox",
    //     key: 'dateCreation',
    //     type: 'date',
    //     label: 'Date de création',
    //     groups: ['ALL'],
    //     top: false,
    //     column: 3
    //   }),
    //   new FormField<string>({
    //     controlType: "textbox",
    //     key: 'user',
    //     type: 'text',
    //     label: 'Créé par',
    //     groups: ['ALL'],
    //     top: false,
    //     column: 3
    //   }),
    //   new FormField<string>({
    //     controlType: "dropdown",
    //     key: 'count',
    //     label: 'Nombre',
    //     options: this.countRow,
    //     groups: ['ALL'],
    //     top: false,
    //     column: 3
    //   }),
    // ];

    if ($event === "PLAINTE") {
      // this.plainteService.getList(null, null, null, null, null, this.user.agent).subscribe(res => { this.plaintes = res; });
    }else{
      this.loadKabandata()
    }
  }
  loadKabandata(){
    // const explode = this.type.split("_")
    // this.uuid = explode[1]
    // this.categrorieService.getSingle(this.uuid).subscribe(res => {
    //   this.categorie = res.data
    //   this.typeTitle = this.categorie.libelle
    //   this.loadPlainte(res.data)
    // });
  }
  loadPlainte(categorie){
    // this.plainteService.getList(null, categorie.uuid, null, 'NON', 'OUI',this.user.agent).subscribe(res => {
    //   this.plaintesRow = res
    //   this.setCard(categorie, this.plaintesRow)
    // });
  }
  setCard(categorie, plaintes) {
    // Vérifie si l'option des processus de traitement existe
    const processOptions = categorie.processTraitement.optionProcesses;
    if (!processOptions) {
      return;
    }

    // Initialiser la liste des colonnes
    this.columns = [];

    // Boucle sur chaque option de processus
    processOptions.forEach(option => {
      // Initialiser un tableau pour stocker les cartes
      let cards = [];

      // Boucle sur chaque plainte
      plaintes.forEach(plainte => {
        // Vérifie si l'étape de l'option correspond à l'étape de la plainte
        if (option.etape.libelle === plainte.etape.etape.title) {
          // Ajoute la plainte au tableau des cartes
          cards.push(this.createCard(plainte));
        }
      });

      // Ajoute une colonne avec les cartes correspondantes
      this.columns.push(this.createColumn(option, cards));
    });

    // Crée la scène avec les colonnes
    this.scene = this.createScene(this.columns);
  }
  // Fonction pour créer une carte
  createCard(plainte) {
    return {
      type: 'draggable',
      id: plainte.uuid,
      props: {
        className: 'card',
        style: { backgroundColor: this.onPickColor() }
      },
      data: plainte
    };
  }
  // Fonction pour créer une colonne
  createColumn(option, cards) {
    return {
      id: option.id,
      uuid: option.uuid,
      type: 'container',
      name: option.etape.libelle,
      props: {
        orientation: 'vertical',
        className: 'card-container'
      },
      children: cards
    };
  }
  // Fonction pour créer la scène
  createScene(columns) {
    return {
      type: 'container',
      props: {
        orientation: 'horizontal'
      },
      children: columns
    };
  }
  // Fonction pour sélectionner une couleur (à définir)
  onPickColor() {
    // Implémentez la logique pour choisir une couleur
    return '#ccc';
  }

  onSubStringLongName(str: string): any {
    if (str !== null) {
      if (str.length > 35) {
        return str.substring(0, 35) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }
  onExport() {

  }
  add() {
    this.plainteService.edit = false;
    this.modal(PlainteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  edit(item) {
    this.plainteService.edit = true;
    this.plainteService.setPlainte(item);
    this.modal(PlainteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  show(item) {
    this.plainteService.setPlainte(item)

    this.router.navigate(['/admin/plaintes/show/' + item.uuid])
  }
  addNote(item) {
    this.plainteService.edit = false;
    this.modal(NoteTraitementAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  cloturer(item) {
    Swal.fire({
      title: "Motif de clôture ",
      input: "textarea",
      inputAttributes: {
        autocapitalize: "off",
        placeholder: "Veuillez être préciser le motif de votre refus"
      },
      showCancelButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: '<i class="fas fa-close"></i> Cloturer',
      confirmButtonColor: "green",
      preConfirm: motif => {},
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result: any) => {
      if (result.value) {
        const data = {
          motif: result.value,
          uuid: item.uuid
        };
        this.plainteService.cloturer(data).subscribe((res: any) => {
          if(res){
            var data = res.data
            // this.dropItem(data.uuid)
          }
        });
      }
    });
  }

  qualifier(item) {
    this.modalService.dismissAll();
    this.plainteService.setPlainte(item);
    this.modal(QualificationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printer(row): void {
    // this.plainteService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  }

  delete(item) {
    Swal.fire({
      title: "",
      text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: "#d33"
    }).then(willDelete => {
      if (willDelete.dismiss) {
      } else {
        // this.plainteService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === "success") {
        //     const index = this.plaintes.findIndex(x => {
        //       return x.uuid === item.uuid;
        //     });
        //     if (index !== -1) {
        //       this.plaintes.splice(index, 1);
        //     }
        //     Swal.fire(
        //       "",
        //       "La suppression a été éffectuée avec succès !",
        //       "success"
        //     );
        //   }
        // });
      }
    });
  }

  close() {
    this.plainteService.type = 'CLOTURER';
    this.modal(MessageAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

	onCardDrop(columnId, dropResult) {
		if (dropResult.removedIndex !== null || dropResult.addedIndex !== null) {
			const scene = Object.assign({}, this.scene);
			const column = scene.children.filter(p => p.id === columnId)[0];
			const columnIndex = scene.children.indexOf(column);

			const newColumn = Object.assign({}, column);
			// newColumn.children = this.applyDrag(newColumn.children, dropResult);
      if (dropResult.addedIndex !== null) {
        // this.changeStepApi(newColumn.name, dropResult.payload.id)
      }
			scene.children.splice(columnIndex, 1, newColumn);
			this.scene = scene;
		}
	}

	getCardPayload(columnId, id) {
    return (index) => {
      const column = this.scene.children.find((column) => column.id === columnId);
      const plainte = column.children[index];
      return {
        type: 'draggable',
        columnId: columnId,
        id: plainte.id,
        uuid: plainte.id,
        props: {
          className: 'card',
          style: { backgroundColor: this.onPickColor() }
        },
        data: plainte.data
      };
    };
	}
	// changeStepApi(columnId, step) {
  //   // const token = this.auth.getDataToken().token;
  //   // if (token) {
  //   //   const headers = new HttpHeaders({
  //   //     Authorization: `Bearer ${token}`
  //   //   });

  //     const url = this.url + '/secure/plainte/change/step';
  //     const body = {etape: columnId, plainte: step};


  //     if (this.timeOut) {
  //       if (this.request) {
  //         this.request.unsubscribe();
  //       }
  //       clearTimeout(this.timeOut);
  //     }
  //     this.timeOut = setTimeout((value) => {
  //       this.emitter.disallowLoading();
  //       this.http.post(url, body, { headers }).subscribe((res: any) => {
  //           if (res.status === 'success') {
  //             this.updateCard(res.data)
  //           }
  //         },
  //         (error: any) => { }
  //       );
  //     }, this.throttle);
  //   } else {
  //     // Handle the case when the token is not available
  //   }
	// }
  // applyDrag(arr, dragResult) {
  //   const { removedIndex, addedIndex, payload } = dragResult;
  //   if (removedIndex === null && addedIndex === null) return arr;

  //   const result = [...arr];
  //   let itemToAdd = payload;

  //   if (removedIndex !== null) {
  //     itemToAdd = result.splice(removedIndex, 1)[0];
  //   }

  //   if (addedIndex !== null) {
  //     result.splice(addedIndex, 0, itemToAdd);
  //   }

  //   return result;
  // }
  // updateCard(data) {
  //   this.scene.children.forEach(first => {
  //     first.children.forEach(item => {
  //       if (item.id === data.uuid) {
  //         // item.data = data;
  //       }
  //     });

  //   });
  // }
  // dropItem(uuid) {
  //   this.scene.children.forEach(first => {
  //     first.children.forEach((item, i) => {
  //       if (item.id === uuid) {
  //         first.children.splice(i, 1);  // Supprimer l'élément du tableau
  //       }
  //     });

  //   });
  // }

}
