import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import { GlobalComponent } from 'src/app/global-component';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { AuthWithGoogleService } from '@core/services/auth/auth-with-google.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  returnUrl!: string;
  fieldTextType!: boolean;
  loading: boolean = false;
  submitted: boolean = false;
  loginForm!: UntypedFormGroup;
  year: number = new Date().getFullYear();
  validation = GlobalComponent.validation;

  constructor(
    private router: Router,
    // private toastService: ToastService,
    private activatedRoute: ActivatedRoute,
    private formBuilder: UntypedFormBuilder,
    private authService: AuthenticationService,
    @Inject(DOCUMENT) private document: Document,
    private authWithGoogleService: AuthWithGoogleService
  ) {
    
  }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(4)]]
    });
    this.returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'] || '/';
  }
  
  onSubmit() {
    this.submitted = true;
    if (this.loginForm.invalid) { return }

    this.loading = true;
    const data = this.loginForm.getRawValue()
    
    this.authService.login(data).subscribe(res => {
      if(res.code === 200){
        this.document.location.reload();
        this.loading = false;
      }
    }, error => {
      this.loading = false;
      
    })
  }

  /**
   * Connexion avec google
   */
  loginWithGoogle() {
    console.log('Se connecter avec Google')
    // this.authWithGoogleService.login()
  }

  /**
   * Password Hide/Show
   */
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }

  get f() { return this.loginForm.controls; }
}
