

import Swal from "sweetalert2";
import moment from "moment";
import { interval, Subscription } from "rxjs";
import { Router } from "@angular/router";
import { FormBuilder } from "@angular/forms";
import { environment } from "@env/environment";
import { Contrat } from "@core/models/rh/contrat";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { Component, Input, OnInit } from "@angular/core";
import { ContratService } from "@core/services/rh/contrat.service";
import { FilterService } from "@core/services/other/filter.service";
import { EmitterService } from "@core/services/extra/emitter.service";
import { ResiliationService } from "@core/services/rh/resiliation.service";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { GlobalComponent } from "src/app/global-component";
import { types } from "@pages/rh/agent/agent/agent-list/agent-list.component";
import { ContratAddComponent } from "@pages/rh/agent/contrat/contrat-add/contrat-add.component";
import { ContratShowComponent } from "@pages/rh/agent/contrat/contrat-show/contrat-show.component";
import { ContratResilieComponent } from "@pages/rh/agent/contrat/contrat-resilie/contrat-resilie.component";

@Component({
  selector: 'app-contrat',
  templateUrl: './contrat.component.html',
  styleUrls: ['./contrat.component.scss']
})
export class ContratComponent implements OnInit {
  @Input() contrats: Contrat[];
  @Input() action: boolean = true;
  user: any;
  agent: any;
  currentUser: any;
  directionSelected: any;
  serviceSelected: any;
  departementSelected: any;

  filter: any;
  type = "CONTRAT";
  publicUrl = environment.publicUrl;

  columns: any[] = [];
  unsubscribe: Subscription[] = [];
  counts = GlobalComponent.counts;
  breadCrumbItems!: Array<{}>;

  isLoading: boolean = false;
  filterCollapsed: boolean = false;

  hoursInADay = 24;
  minutesInAnHour = 60;
  SecondsInAMinute = 60;
  milliSecondsInASecond = 1000;
  private subscription: Subscription;
  dateNow = moment().format("YYYY-MM-DD HH:mm:ss");

  public timeDifference;
  public secondsToDday;
  public minutesToDday;
  public hoursToDday;
  public daysToDday;
  total = 0;
  filterForm: any;
  userSession: any;
  widget = {
    actif: 0,
    inactif: 0,
    rejete: 0,
    resilie: 0,
  };

  private getTimeDifference(contrats) {
    const timeDifferenceSSS = moment.duration(
      moment(contrats.dateF).diff(moment())
    );
    this.timeDifference = timeDifferenceSSS.asMilliseconds().toFixed();
    this.allocateTimeUnits(this.timeDifference, contrats);
  }

  private allocateTimeUnits(timeDifference, contrats) {
    contrats.secondsToDday = Math.floor(
      (timeDifference / this.milliSecondsInASecond) % this.SecondsInAMinute
    );
    contrats.minutesToDday = Math.floor(
      (timeDifference / (this.milliSecondsInASecond * this.minutesInAnHour)) %
        this.SecondsInAMinute
    );
    contrats.hoursToDday = Math.floor(
      (timeDifference /
        (this.milliSecondsInASecond *
          this.minutesInAnHour *
          this.SecondsInAMinute)) %
        this.hoursInADay
    );
    contrats.daysToDday = Math.floor(
      timeDifference /
        (this.milliSecondsInASecond *
          this.minutesInAnHour *
          this.SecondsInAMinute *
          this.hoursInADay)
    );
  }
  typesRow = [{ label: "CONTRAT", value: types.CONTRAT }];
  etatsRow = [
    { label: "Actif", value: "ACTIF" },
    { label: "Inactif", value: "INACTIF" },
    { label: "Résilié", value: "RESILIE" },
    { label: "Rejeté", value: "REJETE" },
  ];
  categoriesRow = [
    { label: "CDD", value: "CDD" },
    { label: "CDI", value: "CDI" },
    { label: "STAGE ECOLE", value: "STAGEP_ECO" },
    { label: "STAGE PROFESSIONNEL", value: "STAGEP_PRO" },
    { label: "PRE-EMPLOI", value: "PRE_EMPLOI" },
    { label: "CONSULTANT", value: "CONSULTANT" },
    { label: "PERSONNEL D'APPUI", value: "PERSONNEL D'APPUI" },
  ];
  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private tokenService: TokenStorageService,

    private filterService: FilterService,
    private contratService: ContratService,
    private resiliationService: ResiliationService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
  }
  ngOnInit(): void {
    this.getContrat();
    this.initFilterForm();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.emitter.event.subscribe((data) => {
      if (data.action === "RESILIATION_ADD") {
        this.resiliate(data.payload);
      }
    });

    this.total = 0;
    this.contrats.forEach((item) => {
      if (item.salaire) {
        this.total = this.total + item.salaire.remuneration;
      }
      item.secondsToDday = 0;
      item.minutesToDday = 0;
      item.hoursToDday = 0;
      item.daysToDday = 0;
      this.subscription = interval(1000).subscribe((x) => {
        this.getTimeDifference(item);
      });
    });
  }
  setDirectionUuid(uuid) {
    if (uuid) {
      this.f["label"].setValue(uuid);
    } else {
      this.f["label"].setValue(null);
    }
  }
  setServiceUuid(uuid) {
    if (uuid) {
      this.f["designation"].setValue(uuid);
    } else {
      this.f["designation"].setValue(null);
    }
  }

  setDepartementUuid(uuid) {
    if (uuid) {
      this.f["autre"].setValue(uuid);
    } else {
      this.f["autre"].setValue(null);
    }
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ["CONTRAT"],
      code: [null],
      name: [null],
      categorie: [null],
      label: [null],
      autre: [null],
      designation: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      user: [null],
      count: [10],
    });
  }
  onFilter() {
    const $event = this.filterForm.getRawValue();
    this.type = this.f["type"].value;
    this.filterService.type = this.type;
    this.filter = null;
    this.contrats = [];
    console.log("filterForm", $event);

    this.filterService.search($event, "rh/agent", null).subscribe(
      (res) => {
        this.filter = this.filterService.filter;
        this.contrats = res.data;
        this.widget = res ? res.widget : null;
      },
      (err) => {}
    );
  }
  getContrat() {
    this.contrats = [];
    this.contratService.index(this.user.agent).subscribe(
      (res) => {
        if (res) {
          this.contrats = res;
          this.isLoading = false;
          this.updateWidgetStats();
        }
      },
      (error) => {}
    );
  }

  updateWidgetStats() {
    this.widget;
    this.contrats?.forEach((contrat) => {
      switch (contrat.etat) {
        case "ACTIF":
          this.widget.actif++;
          break;
        case "INACTIF":
          this.widget.inactif++;
          break;
        case "REJETE":
          this.widget.rejete++;
          break;
        case "RESILIE":
          this.widget.resilie++;
          break;
      }
    });
  }

  getAvatarImage(data: any) {
    return data?.fullPath
      ? `${this.publicUrl}/${data?.fullPath}`
      : "assets/images/avatars/avatar.png";
  }
  getEtatBadgeColor(etat: string) {
    let badgeColor = "";
    if (etat === "RESILIE") {
      badgeColor = "danger";
    } else if (etat === "ACTIF") {
      badgeColor = "success";
    } else if (etat === "INACTIF") {
      badgeColor = "warning";
    }
    return badgeColor;
  }
  getNiveauBadgeColor(niveau: string) {
    let badge = "";
    if (niveau === "REJETE") {
      badge = "danger";
    } else if (niveau === "VALIDE") {
      badge = "success";
    } else if (niveau === "ATTENTE") {
      badge = "warning";
    } else {
      badge = "secondary";
    }
    return badge;
  }

  onCreate() {
    this.openModal(
      ContratAddComponent,
      "xl",
      true,
      "static",
      false,
      false,
      "",
      { edit: false }
    );
  }
  onEdit(contrat: Contrat) {
    this.openModal(
      ContratAddComponent,
      "xl",
      true,
      "static",
      false,
      false,
      "",
      { edit: true, contrat: contrat }
    );
  }

  onShow(contrat: Contrat) {
    this.openModal(
      ContratShowComponent,
      "xl",
      true,
      "static",
      false,
      false,
      "",
      { contrat: contrat }
    );
  }

  printerContrat(contrat: Contrat) {
    // this.contratService.printer("SHOW", this.currentUser.uuid, contrat?.uuid);
  }

  onPrinter() {
    // this.contratService.printer('LISTE',  this.currentUser.uuid, this.filter);
  }
  ngOnDestroy() {
    // Vérifier si subscription existe avant de la désabonner
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    // Désabonner toutes les autres subscriptions
    this.unsubscribe.forEach((subscription) => {
      if (subscription) {
        subscription.unsubscribe();
      }
    });
  }
  appendToList(row): void {
    this.contrats.unshift(row);
  }
  update(row): void {
    const index = this.contrats.findIndex((x) => x.uuid === row.uuid);
    if (index !== -1) {
      this.contrats[index] = row;
    }
  }
  resiliate(row): void {
    const index = this.contrats.findIndex((x) => x.uuid === row.contrat.uuid);
    if (index !== -1) {
      this.contrats[index].resiliation = row;
    }
  }
  resilie(item) {
    this.contratService.setContrat(item);
    this.contratService.edit = true;
    this.openModal(
      ContratResilieComponent,
      "xl",
      true,
      "static",
      false,
      false,
      "",
      { contrat: item }
    );
  }
  validation(item) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success ml-1",
        cancelButton: "btn btn-warning  ml-1",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
      .fire({
        title: "",
        text: "Voulez-vous valider ou rejeter ce contract ?",
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: '<i class="fas fa-window-close"></i> Rejeter',
        confirmButtonText: '<i class="fas fa-check"></i> Valider',
        confirmButtonColor: "#1bc943",
      })
      .then((result: any) => {
        if (result.isConfirmed) {
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          this.rejet(item);
        } else if (result.dismiss == "backdrop") {
        } else if (result.value == true) {
          const data = {
            uuid: item.uuid,
            jour: null,
          };
          this.contratService.validate(data).subscribe((res: any) => {
            if (res.status === "success") {
              this.update(res.data);
              this.contrats.forEach((item) => {
                if (item.salaire) {
                  this.total = this.total + item.salaire.remuneration;
                }
                item.secondsToDday = 0;
                item.minutesToDday = 0;
                item.hoursToDday = 0;
                item.daysToDday = 0;
                this.subscription = interval(1000).subscribe((x) => {
                  this.getTimeDifference(item);
                });
              });
              Swal.fire(
                "",
                "La validation a été éffectuée avec succès !",
                "success"
              );
            }
          });
        }
      });
  }
  rejet(item) {
    Swal.fire({
      title: "Motif de rejet",
      input: "textarea",
      inputAttributes: {
        autocapitalize: "off",
        placeholder:
          "Veuillez être plus précis afin de faciliter la revision du problème a votre collègue",
      },
      showCancelButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: '<i class="fas fa-window-close"></i> Rejeter',
      confirmButtonColor: "green",
      preConfirm: (motif) => {},
      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result: any) => {
      if (result.value) {
        const data = {
          motif: result.value,
          uuid: item.uuid,
        };
        this.contratService.rejete(data).subscribe((res: any) => {
          if (res.status === "success") {
            this.update(res.data);
            Swal.fire("", "Le refus a été éffectuée avec succès !", "success");
          }
        });
      }
    });
  }

  onDelete(contrat: Contrat) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light",
      },
      buttonsStyling: false,
    });
    swalWithBootstrapButtons
      .fire({
        title: "Spprimer",
        text: "Voulez-vous supprimer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          const deletion = this.contratService
            .delete(contrat.uuid)
            .subscribe((res) => {
              if (res.status === "success") {
                this.getContrat();
              }
            });
          this.unsubscribe.push(deletion);
        } else if (result.dismiss === Swal.DismissReason.cancel) {
        }
      });
  }

  openModal(
    content: any,
    size?: "sm" | "md" | "lg" | "xl" | string,
    centered: boolean = true,
    backdrop?: boolean | "static",
    fullscreen?: boolean,
    scrollable?: boolean,
    windowClass?: string,
    datas?: any
  ) {
    const modalRef = this.modalService?.open(content, {
      ariaLabelledBy: "modal-basic",
      size: size,
      centered: centered,
      backdrop: backdrop,
      windowClass: windowClass,
      fullscreen: fullscreen,
      scrollable: scrollable,
      animation: true,
    });

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then(
      (result: any) => {
        if (result === "new") {
          this.getContrat();
        }
      },
      (reason) => {}
    );
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(25);
    this.filterForm.get("type")?.setValue("USER");
  }
  get f() {
    return this.filterForm.controls;
  }
}

