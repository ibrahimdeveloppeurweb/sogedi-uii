import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

import { MenuItem } from './menu.model';
import { MENU } from './menu';
import { TranslateService } from '@ngx-translate/core';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @ViewChild('sideMenu') sideMenu!: ElementRef;
  @Output() mobileMenuButtonClicked = new EventEmitter();

  menu: any;
  toggle: any = true;
  permissions: string[] = [];
  menuItems: MenuItem[] = [];

  constructor(
    private router: Router, 
    public translate: TranslateService,
    public tokenService: TokenStorageService,
  ) {
    translate.setDefaultLang('en');
    this.permissions = this.tokenService.getPermissionToken();        
  }

  ngOnInit(): void {
    // Menu Items avec filtrage des permissions
    this.menuItems = this.filterMenuByPermissions(MENU);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.initActiveMenu();
      }
    });
  }

  /**
   * Filtre le menu en fonction des permissions de l'utilisateur
   * @param menuItems - Liste des éléments de menu
   * @returns MenuItem[] - Menu filtré
   */
  filterMenuByPermissions(menuItems: MenuItem[]): MenuItem[] {
    const filteredItems: MenuItem[] = [];
    
    for (let i = 0; i < menuItems.length; i++) {
      const item = menuItems[i];
      
      // Si c'est un titre
      if (item.isTitle) {
        // Vérifier s'il a une permission
        if (item.permission && !this.hasPermission(item.permission)) {
          continue; // Ignorer ce titre si pas de permission
        }
        
        // Vérifier s'il y a des éléments visibles après ce titre
        const hasVisibleItemsAfter = this.hasVisibleItemsAfterTitle(menuItems, i);
        
        if (hasVisibleItemsAfter) {
          filteredItems.push({ ...item });
        }
        continue;
      }

      // Si l'élément n'a pas de permission définie, on le garde
      if (!item.permission) {
        const processedItem = this.processMenuItem(item);
        if (processedItem) {
          filteredItems.push(processedItem);
        }
        continue;
      }

      // Vérifier si l'utilisateur a la permission pour cet élément
      if (this.hasPermission(item.permission)) {
        const processedItem = this.processMenuItem(item);
        if (processedItem) {
          filteredItems.push(processedItem);
        }
      }
    }

    return filteredItems;
  }

  /**
   * Vérifie s'il y a des éléments visibles après un titre donné
   * @param menuItems - Liste complète des éléments de menu
   * @param titleIndex - Index du titre à vérifier
   * @returns boolean - True s'il y a des éléments visibles après ce titre
   */
  private hasVisibleItemsAfterTitle(menuItems: MenuItem[], titleIndex: number): boolean {
    for (let i = titleIndex + 1; i < menuItems.length; i++) {
      const item = menuItems[i];
      
      // Si on rencontre un autre titre, arrêter la recherche
      if (item.isTitle) {
        break;
      }
      
      // Vérifier si cet élément serait visible
      if (this.isItemVisible(item)) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Vérifie si un élément de menu serait visible (a les permissions nécessaires)
   * @param item - Élément de menu à vérifier
   * @returns boolean - True si l'élément serait visible
   */
  private isItemVisible(item: MenuItem): boolean {
    // Si pas de permission requise, c'est visible
    if (!item.permission) {
      // Si a des sous-éléments, vérifier s'il y en a au moins un de visible
      if (item.subItems && item.subItems.length > 0) {
        return this.hasVisibleSubItems(item.subItems);
      }
      return true;
    }
    
    // Si a la permission
    if (this.hasPermission(item.permission)) {
      // Si a des sous-éléments, vérifier s'il y en a au moins un de visible
      if (item.subItems && item.subItems.length > 0) {
        return this.hasVisibleSubItems(item.subItems);
      }
      return true;
    }
    
    return false;
  }

  /**
   * Vérifie s'il y a des sous-éléments visibles
   * @param subItems - Liste des sous-éléments
   * @returns boolean - True s'il y a au moins un sous-élément visible
   */
  private hasVisibleSubItems(subItems: MenuItem[]): boolean {
    return subItems.some(subItem => {
      if (!subItem.permission) {
        if (subItem.subItems && subItem.subItems.length > 0) {
          return this.hasVisibleSubItems(subItem.subItems);
        }
        return true;
      }
      
      if (this.hasPermission(subItem.permission)) {
        if (subItem.subItems && subItem.subItems.length > 0) {
          return this.hasVisibleSubItems(subItem.subItems);
        }
        return true;
      }
      
      return false;
    });
  }

  /**
   * Traite un élément de menu (filtre ses sous-éléments)
   * @param item - Élément de menu à traiter
   * @returns MenuItem | null - Élément traité ou null s'il ne doit pas être affiché
   */
  private processMenuItem(item: MenuItem): MenuItem | null {
    const processedItem = { ...item };
    
    // Si l'élément a des sous-éléments, les filtrer
    if (processedItem.subItems && processedItem.subItems.length > 0) {
      processedItem.subItems = this.filterSubItems(processedItem.subItems);
      // Garder l'élément parent seulement s'il a des sous-éléments visibles
      return processedItem.subItems.length > 0 ? processedItem : null;
    }
    
    return processedItem;
  }

  /**
   * Filtre les sous-éléments de manière récursive
   * @param subItems - Liste des sous-éléments
   * @returns MenuItem[] - Sous-éléments filtrés
   */
  filterSubItems(subItems: MenuItem[]): MenuItem[] {
    return subItems.filter(subItem => {
      // Si le sous-élément n'a pas de permission, on le garde
      if (!subItem.permission) {
        // Si le sous-élément a des sous-sous-éléments, on les filtre aussi
        if (subItem.subItems && subItem.subItems.length > 0) {
          subItem.subItems = this.filterSubItems(subItem.subItems);
          return subItem.subItems.length > 0;
        }
        return true;
      }

      // Vérifier la permission du sous-élément
      const hasPermission = this.hasPermission(subItem.permission);
      
      if (hasPermission && subItem.subItems && subItem.subItems.length > 0) {
        // Filtrer récursivement les sous-sous-éléments
        subItem.subItems = this.filterSubItems(subItem.subItems);
        return subItem.subItems.length > 0;
      }

      return hasPermission;
    }).map(subItem => ({ ...subItem })); // Cloner pour éviter les mutations
  }

  /**
   * Vérifie si l'utilisateur a une permission spécifique
   * @param permission - Permission à vérifier
   * @returns boolean - True si l'utilisateur a la permission
   */
  hasPermission(permission: string): boolean {
    return this.permissions.includes(permission);
  }

  /**
   * Vérifie si l'utilisateur a au moins une des permissions dans une liste
   * @param permissions - Liste des permissions à vérifier
   * @returns boolean - True si l'utilisateur a au moins une permission
   */
  hasAnyPermission(permissions: string[]): boolean {
    return permissions.some(permission => this.permissions.includes(permission));
  }

  /**
   * Vérifie si l'utilisateur a toutes les permissions dans une liste
   * @param permissions - Liste des permissions à vérifier
   * @returns boolean - True si l'utilisateur a toutes les permissions
   */
  hasAllPermissions(permissions: string[]): boolean {
    return permissions.every(permission => this.permissions.includes(permission));
  }

  /***
   * Activate droup down set
   */
  ngAfterViewInit() {
    this.initActiveMenu();
  }

  removeActivation(items: any) {
    items.forEach((item: any) => {
      if (item.classList.contains("menu-link")) {
        if (!item.classList.contains("active")) {
          item.setAttribute("aria-expanded", false);
        }
        (item.nextElementSibling) ? item.nextElementSibling.classList.remove("show") : null;
      }
      if (item.classList.contains("nav-link")) {
        if (item.nextElementSibling) {
          item.nextElementSibling.classList.remove("show");
        }
        item.setAttribute("aria-expanded", false);
      }
      item.classList.remove("active");
    });
  }

  toggleItem(event: any) {
    let isCurrentMenuId = event.target.closest('a.nav-link');
    let isMenu = isCurrentMenuId.nextElementSibling as any;
    if (isMenu.classList.contains("show")) {
      isMenu.classList.remove("show");
      isCurrentMenuId.setAttribute("aria-expanded", "false");
    } else {
      let dropDowns = Array.from(document.querySelectorAll('#navbar-nav .show'));
      dropDowns.forEach((node: any) => {
        node.classList.remove('show');
      });
      (isMenu) ? isMenu.classList.add('show') : null;
      const ul = document.getElementById("navbar-nav");
      if (ul) {
        const iconItems = Array.from(ul.getElementsByTagName("a"));
        let activeIconItems = iconItems.filter((x: any) => x.classList.contains("active"));
        activeIconItems.forEach((item: any) => {
          item.setAttribute('aria-expanded', "false")
          item.classList.remove("active");
        });
      }
      isCurrentMenuId.setAttribute("aria-expanded", "true");
      if (isCurrentMenuId) {
        this.activateParentDropdown(isCurrentMenuId);
      }
    }
  }

  toggleSubItem(event: any) {
    let isCurrentMenuId = event.target.closest('a.nav-link');
    let isMenu = isCurrentMenuId.nextElementSibling as any;

    if (isMenu.classList.contains("show")) {
      isMenu.classList.remove("show");
      isCurrentMenuId.setAttribute("aria-expanded", "false");
    } else {
      let dropDowns = Array.from(document.querySelectorAll('.sub-menu'));
      dropDowns.forEach((node: any) => {
        node.classList.remove('show');
      });
      let subDropDowns = Array.from(document.querySelectorAll('.menu-dropdown .nav-link'));
      subDropDowns.forEach((submenu: any) => {
        submenu.setAttribute('aria-expanded', "false");
      });

      if (event.target && event.target.nextElementSibling) {
        isCurrentMenuId.setAttribute("aria-expanded", "true");
        event.target.nextElementSibling.classList.toggle("show");
      }
    }
  };

  toggleExtraSubItem(event: any) {
    let isCurrentMenuId = event.target.closest('a.nav-link');
    let isMenu = isCurrentMenuId.nextElementSibling as any;
    if (isMenu.classList.contains("show")) {
      isMenu.classList.remove("show");
      isCurrentMenuId.setAttribute("aria-expanded", "false");
    } else {
      let dropDowns = Array.from(document.querySelectorAll('.extra-sub-menu'));
      dropDowns.forEach((node: any) => {
        node.classList.remove('show');
      });

      let subDropDowns = Array.from(document.querySelectorAll('.menu-dropdown .nav-link'));
      subDropDowns.forEach((submenu: any) => {
        submenu.setAttribute('aria-expanded', "false");
      });

      if (event.target && event.target.nextElementSibling) {
        isCurrentMenuId.setAttribute("aria-expanded", "true");
        event.target.nextElementSibling.classList.toggle("show");
      }
    }
  };

  // Click wise Parent active class add
  toggleParentItem(event: any) {
    let isCurrentMenuId = event.target.closest('a.nav-link');
    let dropDowns = Array.from(document.querySelectorAll('#navbar-nav .show'));
    dropDowns.forEach((node: any) => {
      node.classList.remove('show');
    });
    const ul = document.getElementById("navbar-nav");
    if (ul) {
      const iconItems = Array.from(ul.getElementsByTagName("a"));
      let activeIconItems = iconItems.filter((x: any) => x.classList.contains("active"));
      activeIconItems.forEach((item: any) => {
        item.setAttribute('aria-expanded', "false")
        item.classList.remove("active");
      });
    }
    isCurrentMenuId.setAttribute("aria-expanded", "true");
    if (isCurrentMenuId) {
      this.activateParentDropdown(isCurrentMenuId);
    }
  }

  activateParentDropdown(item: any) {
    item.classList.add("active");
    let parentCollapseDiv = item.closest(".collapse.menu-dropdown");

    if (parentCollapseDiv) {
      // to set aria expand true remaining
      parentCollapseDiv.classList.add("show");
      parentCollapseDiv.parentElement.children[0].classList.add("active");
      parentCollapseDiv.parentElement.children[0].setAttribute("aria-expanded", "true");
      if (parentCollapseDiv.parentElement.closest(".collapse.menu-dropdown")) {
        parentCollapseDiv.parentElement.closest(".collapse").classList.add("show");
        if (parentCollapseDiv.parentElement.closest(".collapse").previousElementSibling)
          parentCollapseDiv.parentElement.closest(".collapse").previousElementSibling.classList.add("active");
        if (parentCollapseDiv.parentElement.closest(".collapse").previousElementSibling.closest(".collapse")) {
          parentCollapseDiv.parentElement.closest(".collapse").previousElementSibling.closest(".collapse").classList.add("show");
          parentCollapseDiv.parentElement.closest(".collapse").previousElementSibling.closest(".collapse").previousElementSibling.classList.add("active");
        }
      }
      return false;
    }
    return false;
  }

  updateActive(event: any) {
    const ul = document.getElementById("navbar-nav");
    if (ul) {
      const items = Array.from(ul.querySelectorAll("a.nav-link"));
      this.removeActivation(items);
    }
    this.activateParentDropdown(event.target);
  }

  initActiveMenu() {
    const pathName = window.location.pathname;
    const ul = document.getElementById("navbar-nav");
    if (ul) {
      const items = Array.from(ul.querySelectorAll("a.nav-link"));
      let activeItems = items.filter((x: any) => x.classList.contains("active"));
      this.removeActivation(activeItems);

      let matchingMenuItem = items.find((x: any) => {
        return x.pathname === pathName;
      });
      if (matchingMenuItem) {
        this.activateParentDropdown(matchingMenuItem);
      }
    }
  }

  /**
   * Returns true or false if given menu item has child or not
   * @param item menuItem
   */
  hasItems(item: MenuItem) {
    return item.subItems !== undefined ? item.subItems.length > 0 : false;
  }

  /**
   * Toggle the menu bar when having mobile screen
   */
  toggleMobileMenu(event: any) {
    var sidebarsize = document.documentElement.getAttribute("data-sidebar-size");
    if (sidebarsize == 'sm-hover-active') {
      document.documentElement.setAttribute("data-sidebar-size", 'sm-hover')
    } else {
      document.documentElement.setAttribute("data-sidebar-size", 'sm-hover-active')
    }
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 0);
  }

  /**
   * SidebarHide modal
   * @param content modal content
   */
  SidebarHide() {
    document.body.classList.remove('vertical-sidebar-enable');
  }
}