
import { Component, computed, OnInit } from '@angular/core';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-dash-chef-departement',
  templateUrl: './dash-chef-departement.component.html',
  styleUrl: './dash-chef-departement.component.scss'
})
export class DashChefDepartementComponent implements OnInit {

  isLoading = false;
  title: string = 'Chef departement';
  breadCrumbItems: Array<{ label: string; active: boolean }> = [];

  currentUser: any;
  greetingMessage: string = '';
  showInfoCard: boolean = true;
  tab: string = 'MISSION';
  constructor(
    private tokenService: TokenStorageService,
  ) { }

  ngOnInit(): void {
    this.onChangeTab(this.tab)
    this.getGreeting();
    this.getCurrentUser();
    this.getBreadCrumbItems();
  }

  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: 'Tableau de bord', active: false },
      { label: this.title, active: true },
    ];
  }

  onChangeTab(value) {
    this.tab = value
    console.log('value', value, 'tab', this.tab)
  }

  formattedDate = computed(() => {
    // return this.currentTime().toLocaleDateString('fr-FR', {
    //   weekday: 'long',
    //   year: 'numeric',
    //   month: 'long',
    //   day: 'numeric'
    // });
  });

  getCurrentUser() {
    this.currentUser = this.tokenService.getDataToken();
  }

  getGreeting(): string {
    const currentHour = new Date().getHours();
    if (currentHour >= 6 && currentHour < 12) {
      this.greetingMessage = 'Bonjour';
    } else if (currentHour >= 12 && currentHour < 18) {
      this.greetingMessage = 'Bonne après-midi';
    } else if (currentHour >= 18 && currentHour < 22) {
      this.greetingMessage = 'Bonne soirée';
    } else {
      this.greetingMessage = 'Bonne nuit';
    }

    return this.greetingMessage;
  }

}



