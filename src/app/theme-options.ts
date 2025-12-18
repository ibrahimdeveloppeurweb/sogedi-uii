import { Injectable } from '@angular/core';

@Injectable()
export class ThemeOptions {
  // Propriétés communes utilisées dans les composants
  sidebarHover = false;
  toggleSidebar = false;
  toggleSidebarMobile = false;
  closedSmallerSidebar = false;
  toggleFixedFooter = false;
  
  // Autres propriétés qui pourraient être utilisées dans les composants
  // qui injectent ThemeOptions
  config = {
    // Configuration par défaut
  };
}
