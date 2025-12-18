import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Router} from "@angular/router";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {NgxPermissionsService} from "ngx-permissions";
import {MarcheRisqueShowComponent} from "@pages/dmc/marche/marche-risque-show/marche-risque-show.component";
import {ContratMarcheService} from "@services/dmc/contrat-marche.service";

@Component({
  selector: 'app-marche-risque-list',
  templateUrl: './marche-risque-list.component.html',
  styleUrls: ['./marche-risque-list.component.scss']
})
export class MarcheRisqueListComponent implements OnInit {
    @Input() parent: string = '';
    @Input() risques: any[] = [];
    @Input() isChild: boolean = false;
    @Input() marche: any;
    @Input() contrats: any[] = [];

    @Output() length = new EventEmitter<any>();

    currentUser: any;
    isLoading: boolean = false;
    breadCrumbItems!: Array<{}>;

    selectedRowKeys: any[] = [];
    selectedRowsData: any[] = [];

    constructor(
        public router: Router,
        private modalService: NgbModal,
        private tokenService: TokenStorageService,
        private permissionsService: NgxPermissionsService,
        private contratService: ContratMarcheService,
    ) {}

    ngOnInit(): void {
        if(!this.isChild) {
            this.getRisques();
            this.getBreadCrumbItems();
            const groupe = this.tokenService.getPermissionToken();
            this.permissionsService.loadPermissions(groupe);
        }
        this.currentUser = this.tokenService.getDataToken();
    }

    /**
     * BreadCrumb
     */
    getBreadCrumbItems() {
        this.breadCrumbItems = [
            { label: 'Marchés & Contrats', active: true },
            { label: 'Risques', active: true }
        ];
    }

    getRisques() {
        this.risques = [];
        this.isLoading = true;
        this.contratService.index(this.marche ? this.marche.uuid : null).subscribe((res) => {
            if(res) {
                this.contrats = res;
                this.contrats.forEach((contrat) => {
                    let risques = contrat.risques
                    if (risques.length > 0) {
                        this.risques.push({
                            uuid: contrat.uuid,
                            contratUuid: contrat.uuid,
                            marche: contrat.numero,
                            score: contrat.score,
                            nbr: risques.length,
                            couleur: contrat.couleur,
                            contrat: contrat
                        })
                    }
                })
                // this.length.emit(res.length);
                this.isLoading = false;
            }
        }, error => { });
    }

    onShow(risque: any) {
        console.log(risque);
        this.openModal(
            MarcheRisqueShowComponent,
            "xl",
            true,
            "static",
            false,
            false,
            "",
            { contrat: risque.contrat }
        );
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
            (result: any) => {},
            (reason) => {}
        );
    }


    handleSelectionChange(event: any) {
        this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
        this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
    }

    deleteMultiple() {
        console.log("selectedRowKeys", this.selectedRowKeys);
        console.log("selectedRowsData", this.selectedRowsData);
    }
}
