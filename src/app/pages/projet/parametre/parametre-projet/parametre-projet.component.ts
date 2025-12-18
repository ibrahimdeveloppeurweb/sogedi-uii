import { filter } from 'rxjs';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-parametre-projet',
  templateUrl: './parametre-projet.component.html',
  styleUrl: './parametre-projet.component.scss'
})
export class ParametreProjetComponent implements OnInit {
  currentRoute!: string;
  breadCrumbItems: Array<{}> = [];
  currentMenu: string = 'MINISTERE';
  
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.initBreadcrumbs()
  }
  
  ngOnInit(): void {
    this.currentRoute = this.router.url;
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event:any) => {
      this.currentRoute = event.urlAfterRedirects;
    });
  }

   /**
   * Vérifier si un menu est actif
   */
  isMenuActive(value: string): boolean {
    return this.currentMenu === value;
  }

  /**
   * Track by function pour les menus
   */
  trackByMenu(index: number, item: any): any {
    return item.id;
  }

  isActive(link: string): boolean {
    return this.currentRoute === link;
  }

  onSelectMenu(menuId) {
    this.currentMenu = menuId;    
  }


  private initBreadcrumbs(): void {
    this.breadCrumbItems = [
      { label: 'Paramètres' },
      { label: 'Projet', active: true }
    ];
  }

  getMenus() {
    return [
       {
        id: 'MINISTERE',
        label: 'Ministères',
        icon: 'ri-tools-line',        
        disabled: false
      },
      {
        id: 'MAITRE',
        label: 'Maîtres d\'oeuvre',        
        icon: 'ri-layout-grid-fill',        
        disabled: false
      } ,
      {
        id: 'BAILLEUR',
        label: 'Bailleur',        
        icon: 'ri-tools-line',              
        disabled: false
      }          
    ]
  }

}
