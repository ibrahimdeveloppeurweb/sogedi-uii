import { filter } from 'rxjs/operators';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent implements OnInit {
  menus: any[] = [];
  currentRoute!: string;
  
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
  }

  getMenus() {
    return [
      {
        id: 1, 
        label: 'Général',
        icon: 'ri-settings-2-line',
        link: 'admin/settings',
        disabled: false,
      },     
      {
        id: 2, 
        label: 'Groupe',
        icon: 'ri-group-fill',
        link: 'admin/settings/groupe',
        disabled: false,
      },
      {
        id: 3, 
        label: 'Directions',
        icon: ' ri-compass-3-fill',
        link: 'admin/settings/direction',
        disabled: false,
      },
      {
        id: 4, 
        label: 'Départements',
        icon: 'ri-map-pin-2-fill',
        link: 'admin/settings/departement',
        disabled: false,
      },
      {
        id: 5, 
        label: 'Services',
        icon: 'ri-user-settings-fill',
        link: 'admin/settings/service',
        disabled: false,
      }
      
    ]
  }

}
