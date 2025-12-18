import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent implements OnInit {
  menus: any[] = [];
  currentRoute!: string;
  breadCrumbItems!: Array<{}>;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.menus = this.getMenus();
  }

  ngOnInit(): void {
    this.currentRoute = this.router.url;
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event:any) => {
      this.currentRoute = event.urlAfterRedirects;
    });
  }

  isActive(link: string): boolean {
    return this.currentRoute === link;
  }

  onSelectMenu(menuId: number) {
    const selectedMenu = this.menus.find(menu => menu.id === menuId);
    if (selectedMenu) {
      this.router.navigate([selectedMenu.link]);
    }

    this.getBreadCrumbItems(selectedMenu.label);
  }

  getBreadCrumbItems(label:string) {
    this.breadCrumbItems = [
      { label: 'Paramètres' }, { label: label, active: true }
    ];
  }

  getMenus() {
    return [
      {
        id: 1, 
        label: 'Catégories',
        icon: 'ri-group-fill',
        link: 'admin/plainte/settings/categorie',
        disabled: false,
      },
      {
        id: 2, 
        label: 'Caractéristiques',
        icon: ' ri-compass-3-fill',
        link: 'admin/plainte/settings/caracteristique',
        disabled: false,
      },
      {
        id: 3, 
        label: 'Étape de Traitement',
        icon: 'ri-map-pin-2-fill',
        link: 'admin/plainte/settings/etape',
        disabled: false,
      },
      {
        id: 4, 
        label: 'Processus de Traitement',
        icon: 'ri-user-settings-fill',
        link: 'admin/plainte/settings/process',
        disabled: false,
      },
    ]
  }

}
