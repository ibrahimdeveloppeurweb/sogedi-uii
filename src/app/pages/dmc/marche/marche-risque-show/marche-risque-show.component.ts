import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import {ActivatedRoute} from "@angular/router";
import {TokenStorageService} from "@services/extra/token-storage.service";

@Component({
  selector: 'app-marche-risque-show',
  templateUrl: './marche-risque-show.component.html',
  styleUrls: ['./marche-risque-show.component.scss']
})
export class MarcheRisqueShowComponent implements OnInit {
    @Input() modalRefData: any;

    contrat: any

    title: string = '';
    currentUser: any;

    data: any

    @ViewChild("viewLegend", { static: false }) previewFiles: ElementRef;

    legendeUrl: string = ''

    constructor(
        public modalNg: NgbActiveModal,
        private modaleService: NgbModal,
        private tokenService: TokenStorageService,
        private contratMarcheService: ContratMarcheService,
    ) {
        this.currentUser = this.tokenService.getDataToken();
    }

    ngOnInit() {
        this.contrat = this.modalRefData?.contrat;
        this.getRisques()
    }

    onShowLengende() {
        this.legendeUrl = 'assets/images/dmc/cartographie-risques.png';
        this.openModal(this.previewFiles, "xl", true, "static", false, false, "", {});
    }

    getRisques() {
        this.contratMarcheService.show(this.contrat.uuid).subscribe((res) => {
            console.log(res);
            if(res) {
                this.contrat = res.data;
                this.data = this.groupByCategory(this.contrat.risques)
            }
        })
    }

    groupByCategory(risks) {
        return risks.reduce((acc, risk) => {
            if (!acc[risk.categorie]) {
                acc[risk.categorie] = [];
            }
            acc[risk.categorie].push(risk);
            return acc;
        }, {});
    }

    objectKeys(obj: any) {
        return Object.keys(obj);
    }


    openModal(
        content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string,
        centered:boolean=true,
        backdrop?:boolean | 'static',
        fullscreen?:boolean,
        scrollable?:boolean,
        windowClass?:string,
        datas?: any
    ) {
        const modalRef = this.modaleService?.open(
            content,
            {
                ariaLabelledBy:'modal-basic',
                size:size, centered:centered,
                backdrop: backdrop,
                windowClass:windowClass,
                fullscreen:fullscreen,
                scrollable:scrollable,
                animation: true
            }
        );

        modalRef.componentInstance.modalRefData = datas;
        modalRef.result.then((result: any) => {
            if(result === 'Success') {
                this.modalNg.close('Success');
            }
        }, (reason) => {});
    }

    onClose() {
        this.modalNg.close();
    }
}
