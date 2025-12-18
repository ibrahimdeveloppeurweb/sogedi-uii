import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PasswordValidator } from '@core/helpers/functions';
import { Globals } from '@core/helpers/globals';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { UtilisateurService } from '@core/services/setting/utilisateur.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-user-edit-password',
  templateUrl: './user-edit-password.component.html',
  styleUrl: './user-edit-password.component.scss'
})
export class UserEditPasswordComponent {

  form: FormGroup;
  title: string = '';
  type: string = '';
  user: any;
  token: any;
  submit: boolean = false;
  required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private authService: AuthenticationService,
    private userService: UtilisateurService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.token = this.authService.getDataToken() ? this.authService.getDataToken() : null;
    this.type = this.userService.type
    this.title = 'Modifier mon mot de passe ';
    this.newForm()
  }

  ngOnInit() {
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      old: [null, [Validators.required]],
      new: [null, [Validators.required, PasswordValidator]],
      confirme: [null, [Validators.required, PasswordValidator]],
      user: [this.token.uuid, [Validators.required]],
    })
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      this.userService.editPasword(form).subscribe(
        res => {
          this.user = res.data
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.type === 'first') {
              this.authService.logout(this.token.uuid).subscribe(data => {
                if (data.code == 422) { return; }
                this.document.location.reload();
              }, error => { });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
}
