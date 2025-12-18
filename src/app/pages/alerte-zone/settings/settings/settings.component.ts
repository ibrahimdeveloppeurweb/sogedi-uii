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
        id: 6, 
        label: 'Zones industrielles',
        icon: 'ri-map-pin-3-fill',
        link: 'admin/alerte-zone/settings',
        disabled: false,
      },
      
    ]
  }

}
