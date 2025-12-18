import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { Component, EventEmitter, Inject, Output } from '@angular/core';

import { Store } from '@ngrx/store';
import { CookieService } from 'ngx-cookie-service';

import { environment } from '@env/environment';
import { changeMode } from '@core/actions/layout-action';
import { getLayoutMode, RootReducerState } from '@core/reducers';
import { LanguageService } from '@core/services/extra/language.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { User } from '@core/models/security/user';

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})

// Topbar Component
export class TopbarComponent {
  currentUser: any;
  publicUrl = environment.publicUrl;
  
  
  element: any;
  cookieValue: any;
  mode: string | undefined;
  fullscreenicon: any = 'arrows-maximize';
  @Output() mobileMenuButtonClicked = new EventEmitter();

  listLang = [
    { text: 'English', flag: 'assets/images/flags/us.svg', lang: 'en' },
    { text: 'Española', flag: 'assets/images/flags/spain.svg', lang: 'sp' },
    { text: 'Deutsche', flag: 'assets/images/flags/germany.svg', lang: 'gr' },
    { text: 'Italiana', flag: 'assets/images/flags/italy.svg', lang: 'it' },
    { text: 'русский', flag: 'assets/images/flags/russia.svg', lang: 'ru' },
    { text: '中国人', flag: 'assets/images/flags/china.svg', lang: 'ch' },
    { text: 'français', flag: 'assets/images/flags/french.svg', lang: 'fr' },
    { text: 'Arabic', flag: 'assets/images/flags/ae.svg', lang: 'ar' },
  ];

  constructor(
    private router: Router,
    public _cookiesService: CookieService,
    private store: Store<RootReducerState>,
    public languageService: LanguageService,
    @Inject(DOCUMENT) private document: any,
    private tokenService: TokenStorageService,
  ) { }

  ngOnInit(): void {
    this.getCurrentUser();
    this.element = document.documentElement;
    this.cookieValue = this._cookiesService.get('lang');
  }

  getCurrentUser() {
    this.currentUser = this.tokenService.getDataToken();
  }

  getCurrentUserAvatar() {
    const gender: 'M'|'F' = this.currentUser?.sexe;
    const avatarUrl = `${this.publicUrl}/${this.currentUser?.photo?.fullPath}`;
    return this.currentUser?.photo ? avatarUrl : gender === 'M' ? 'assets/images/sogedi/avatar.png' : 'assets/images/sogedi/avatar-femme.png';
  }

  onBackToProfile(currentUser: User) {
  console.log('UUID envoyé :', currentUser?.uuid);
  this.router.navigateByUrl(`admin/security/users/profile/${currentUser.uuid}`);
}
  
  onBackToSettings() {}

  onBackToLogout() {
    this.router.navigateByUrl(`/logout`)
  }

  windowScroll() {
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
      (document.getElementById('back-to-top') as HTMLElement).style.display = "block";
      document.getElementById('page-topbar')?.classList.add('topbar-shadow')
    } else {
      (document.getElementById('back-to-top') as HTMLElement).style.display = "none";
      document.getElementById('page-topbar')?.classList.remove('topbar-shadow')
    }
  }

  /**
   * Fullscreen method
   */
  fullscreen() {
    document.body.classList.toggle('fullscreen-enable');
    if (
      !document.fullscreenElement && !this.element.mozFullScreenElement &&
      !this.element.webkitFullscreenElement) {
      if (this.element.requestFullscreen) {
        this.element.requestFullscreen();
      } else if (this.element.mozRequestFullScreen) {
        /* Firefox */
        this.element.mozRequestFullScreen();
      } else if (this.element.webkitRequestFullscreen) {
        /* Chrome, Safari and Opera */
        this.element.webkitRequestFullscreen();
      } else if (this.element.msRequestFullscreen) {
        /* IE/Edge */
        this.element.msRequestFullscreen();
      }
    } else {
      if (this.document.exitFullscreen) {
        this.document.exitFullscreen();
      } else if (this.document.mozCancelFullScreen) {
        /* Firefox */
        this.document.mozCancelFullScreen();
      } else if (this.document.webkitExitFullscreen) {
        /* Chrome, Safari and Opera */
        this.document.webkitExitFullscreen();
      } else if (this.document.msExitFullscreen) {
        /* IE/Edge */
        this.document.msExitFullscreen();
      }
    }
  }

  /**
 * Toggle the menu bar when having mobile screen
 */
  toggleMobileMenu(event: any) {
    document.querySelector('.hamburger-icon')?.classList.toggle('open')
    document.body.classList.contains("twocolumn-panel") ? document.body.classList.remove("twocolumn-panel") : document.body.classList.add("twocolumn-panel");
    event.preventDefault();
    this.mobileMenuButtonClicked.emit();
  }

  /**
* Topbar Light-Dark Mode Change
*/
  changeMode(mode: string) {
    this.mode = mode;
    this.store.dispatch(changeMode({ mode }));
    this.store.select(getLayoutMode).subscribe((mode) => {
      document.documentElement.setAttribute('data-bs-theme', mode)
      document.documentElement.classList.remove('mode-auto')
    })
    if (mode == 'auto') {
      this.store.select(getLayoutMode).subscribe((mode) => {
        document.documentElement.setAttribute('data-bs-theme', 'light')
        document.documentElement.classList.add('mode-auto')
      })
    }
  }


}
