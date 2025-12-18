import { Component, OnInit } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

type ActionType = 'Creation' | 'Deletion' | 'Validation' | 'Reject' | 'Other';
type IconColor  = 'primary' | 'secondary' | 'warning' | 'success' | 'light' | 'info' | 'danger';
type Title      = 'Suppression' | 'Validation' | 'Enregistrement';
type InputType  = 'field' | 'textarea';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.scss']
})
export class ConfirmDialogComponent implements OnInit {
  data: any;
  action!: ActionType;

  title!: Title;
  question: string = '';
  icon: string = 'bi bi-trash3';
  confirmBtnText: string = 'Oui';
  displayWarning: boolean = true;
  iconColor: IconColor = 'success';
  
  inputValue: any;
  displayInput: boolean = false;
  inputType: InputType = 'field'
  inputPlaceholder: string = '';
  
  otherAction: boolean = false;
  otherActionTitle: string = 'Autre';
  otherActionIcon: string = 'bi bi-circle';
  otherActionColor: IconColor = 'secondary';

  constructor(public bsModalRef: BsModalRef) { }

  ngOnInit(): void {
    if(this.action === 'Deletion') {
      this.title = 'Suppression';
      this.icon = 'bi bi-trash3';
      this.iconColor = 'danger';
      this.confirmBtnText = 'Supprimer';
      this.question = 'Êtes-vous sûr de vouloir supprimer cet enregistrement ? '
    } else if(this.action === 'Creation') {
      this.title = 'Enregistrement';
      this.icon = 'ri-save-3-line';
      this.iconColor = 'primary';
      this.confirmBtnText = 'Enregistrer';
      this.question = 'Êtes-vous sûr de vouloir effectuer cet enregistrement ? '
    }
  }

  confirm(): void {
    this.bsModalRef.hide();
    this.bsModalRef.content = { result: 'Confirmed' };
  }

  cancel(): void {
    this.bsModalRef.hide();
    this.bsModalRef.content = { result: 'Cancelled' };
  }

  other(): void {
    const result = { type: 'Other', data: this.inputValue }
    this.bsModalRef.hide();
    this.bsModalRef.content = { result: 'Other' };
  }
}