import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GradeAddComponent } from '../grade-add/grade-add.component';
import { NgxPermissionsService } from 'ngx-permissions';
import { Globals } from '@core/helpers/globals';
import { Grade } from '@core/models/rh/grade';
import { GradeService } from '@core/services/rh/grade.service';

@Component({
  selector: 'app-grade-show',
  templateUrl: './grade-show.component.html',
  styleUrls: ['./grade-show.component.scss']
})
export class GradeShowComponent implements OnInit {
  title = '';
  grade: Grade;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private gradeService: GradeService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);

    this.grade = this.gradeService.getGrade()
    this.title = "Détails du grade " + this.grade.libelle
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.gradeService.setGrade(row);
    this.gradeService.edit = true;
    this.modal(GradeAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.gradeService.printer('SHOW', this.userSession.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {
    });
  }

}
