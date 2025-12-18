import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { PasswordValidator } from '@core/helpers/functions';
import { EmitterService } from '@core/services/extra/emitter.service';
import { UserService } from '@core/services/security/user.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-reset-password',
  templateUrl: './user-reset-password.component.html',
  styleUrl: './user-reset-password.component.scss'
})
export class UserResetPasswordComponent implements OnInit, OnDestroy {
  modalRefData: any;
  submit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  validation = GlobalComponent.validation;
  title: string = 'Réinitialisation de mot de passe';

  constructor(
    private emitter: EmitterService,
    private userService: UserService,
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder
  ) {
    this.initForm();
  }

  ngOnInit(): void {}

  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      user: [null, [Validators.required]],
      password: [null, [Validators.required, PasswordValidator]],
    });
  }

  setUserUuid(uuid){
    if (uuid) {
      this.f['user'].setValue(uuid)
    }else{
      this.f['user'].setValue(null)
    }
  }

  onGeneratePassword(length){
    var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/[!@#$%^&*()_+-=\]{};:"|,.<>?';
    var result = '';
    for ( var i = 0; i < length; i++ ) {
      result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
    }
    this.f['password'].setValue(result)
    return result;
  }

  onClose() {
    this.form.reset()
    this.activeModal.close('ferme');
  }

  onConfirm() {
    this.submitted = true;
    if(this.form.invalid) {
      return
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-primary ms-2", cancelButton: "btn btn-danger" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Enregistrement",
      text: "Voulez-vous effectuer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  
  onSubmit() {
    this.loading = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();

      const submittion = this.userService.reset(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            this.emitter.emit({action: 'RESET_USER_PASSWORD', payload: res.data});
          }
          this.emitter.stopLoading();
        }, error => { 
          this.submitted = false;
          this.loading = false;
        }
      );

      this.unsubscribe.push(submittion);
    } else {
      return;
    }
  }

  close() {
    this.activeModal.close('Close');
  }

  get f() { return this.form.controls; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}