import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss']
})
export class LogoutComponent implements OnInit {
  // set the currenr year
  year: number = new Date().getFullYear();

  constructor(
    private router: Router,
    private tokenService: TokenStorageService,
    private authService: AuthenticationService
  ) { }

  ngOnInit(): void {
    if(!this.tokenService.getDataToken()) {
      return
    } else {
      //@ts-ignore
      this.authService.logout(this.tokenService.getDataToken().uuid).subscribe(data => {
        if (data.code == 422) { return; }
      }, error => { });
    }
  }
  
  backToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
