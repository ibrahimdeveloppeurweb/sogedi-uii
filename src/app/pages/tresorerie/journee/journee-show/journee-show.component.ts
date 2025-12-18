import { Location } from '@angular/common';
import { Journee } from '@core/models/tresorerie/journee';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ActivatedRoute, Router } from '@angular/router';
import { JourneeService } from '@core/services/tresorerie/journee.service';
// Removed ThemeOptions import to fix NullInjectorError
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { PaiementMission } from '@core/models/tresorerie/paiement-mission';
import { PaiementMissionService } from '@core/services/tresorerie/paiement-mission.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-journee-show',
  templateUrl: './journee-show.component.html',
  styleUrls: ['./journee-show.component.scss']
})
export class JourneeShowComponent implements OnInit {
  // userSession = Globals.user;
  @Input() isChild: boolean = false;
  filterCollapsed: boolean = false;
  journee: Journee;
  breadCrumbItems!: Array<{}>;
  isLoading: boolean = false;
  paiements: PaiementMission[] = [];
  currentUser: any;
  // Removed ThemeOptions from constructor and class

  constructor(
    public router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private journeeService: JourneeService,
    private tokenService: TokenStorageService,
    private paiementService: PaiementMissionService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    this.journeeService.show(this.route.snapshot.params['id']).subscribe(res => {
      if (res) {
        this.journee = res;
      }
    });
    this.paiementService.index(null, null, this.route.snapshot.params['id'], 'VALIDE').subscribe((res: any) => {
      if (res && res.data) {
        this.paiements = res.data;
      }
    });
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
  }

  goBack() {
    this.location.back();
  }

  printer(row){
    this.journeeService.printer('SHOW', this.currentUser.uuid, row.uuid)
  }

}
