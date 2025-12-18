import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Journee } from '@core/models/tresorerie/journee';
import { EmitterService } from '@core/services/extra/emitter.service';
import { JourneeService } from '@core/services/tresorerie/journee.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { JourneeAddComponent } from '../journee-add/journee-add.component';
import { JourneeShowComponent } from '../journee-show/journee-show.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-journee-list',
  templateUrl: './journee-list.component.html',
  styleUrls: ['./journee-list.component.scss']
})
export class JourneeListComponent implements OnInit {
  @Input() journees: Journee[];
  isLoading: boolean = false;
  currentUser: any;
  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private journeeService: JourneeService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'JOURNEE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'JOURNEE_CLOT') {
        this.update(data.payload);
      }
    });
    this.getJournee();
    console.log("data journee: ", this.getJournee());
  }

  getJournee() {
    this.journees = [];
    this.isLoading = true;
    this.journeeService.index(null, null).subscribe((res) => {
      if (res) {
        this.journees = res;
        console.log(res)
        this.isLoading = false;
      }
    }, error => { });
  }

  appendToList(row): void {
    this.journees.unshift(row);
  }
  update(row): void {
    const index = this.journees.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.journees[index] = row;
    }
  }
  show(row) {
    this.journeeService.setJournee(row);
    this.router.navigate(['/admin/finance/journe/show/' + row.uuid]);
    // this.router.navigate(['/admin/tresorerie/journe/show/' + row.uuid]);
  }
  clot(row) {
    this.journeeService.setJournee(row);
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => { });
  }
  printJournee(row): void {
    this.journeeService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }
}
