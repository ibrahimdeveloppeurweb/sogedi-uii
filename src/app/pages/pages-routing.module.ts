import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SettingsComponent } from "./settings/settings/settings.component";
import { PlainteComponent } from "./plaintes/plainte/plainte.component";

const routes: Routes = [  
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: "dashboard",
    loadChildren: () =>
      import("./dashboards/dashboards.module").then((m) => m.DashboardsModule),
  },
  {
    path: "rh",
    loadChildren: () => import("./rh/rh.module").then((m) => m.RhModule),
  }, 
  {
    path: "ressources",
    loadChildren: () =>
    import("./ressource/ressource.module").then((m) => m.RessourceModule),
  },
  {
    path: "besoins",
    loadChildren: () =>
    import("./besoin/besoin.module").then((m) => m.BesoinModule),
  },
  {
    path: "projet",
    loadChildren: () => import("./projet/projet.module").then((m) => m.ProjetModule),
  },
  {
    path: "security",
    loadChildren: () => import("./security/security.module").then((m) => m.SecurityModule),
  },
  {
    path: "settings",
    component: SettingsComponent,
    loadChildren: () => import("./settings/settings.module").then((m) => m.SettingsModule),
  },
  {
    path: "qualite",
    loadChildren: () =>
      import("./qualite/qualite.module").then((m) => m.QualiteModule),
  },
  {
    path: "parc",
    loadChildren: () => import("./parc/parc.module").then((m) => m.ParcModule),
  },
  {
    path: "courrier",
    loadChildren: () =>
      import("./courrier/courrier.module").then((m) => m.CourrierModule),
  },
  {
    path: "plainte",
    loadChildren: () =>
      import("./plaintes/plaintes.module").then((m) => m.PlaintesModule),
  },
  {
    path: "gestion",
    loadChildren: () =>import("./gestion/gestion.module").then((m) => m.GestionModule),
  },  
  { 
    path: 'validation', 
    loadChildren: () => import('./validation/validation.module').then(m => m.ValidationModule), 
  },
  {
    path: "finance",
    loadChildren: () => import("./tresorerie/finance.module").then((m) => m.FinanceModule),
  },
  {
    path: "gestion-fichier",
    loadChildren: () => import("./gestion-fichier/gestion-fichier.module").then((m) => m.GestionFichierModule),
  },
  {
    path: "dmc",
    loadChildren: () => import("./dmc/dmc.module").then((m) => m.DmcModule),
  },  
  {
    path: "alerte-zone",
    loadChildren: () => import("./alerte-zone/alerte-zone.module").then((m) => m.AlerteZoneModule),
  },
  {
    path: "fournisseur",
    loadChildren: () => import("./fournisseur/fournisseur.module").then((m) => m.FournisseurModule),
  },
  {
    path: "budget",
    loadChildren: () => import("./budget/budget.module").then((m) => m.BudgetModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
