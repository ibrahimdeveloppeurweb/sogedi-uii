import { NgModule } from '@angular/core';
// import { BudgetComponent } from './budget.component';
import { Routes, RouterModule } from '@angular/router';
import { BudgetShowComponent } from './budget/budget-show/budget-show.component';
// import { OutilDataGridComponent } from '@appRoot/outils/outil-data-grid/outil-data-grid.component';
import { LigneBudgetaireListComponent } from './ligne-budgetaire/ligne-budgetaire-list/ligne-budgetaire-list.component';
import { LigneBudgetaireShowComponent } from './ligne-budgetaire/ligne-budgetaire-show/ligne-budgetaire-show.component';
import { BudgetComponent } from '@pages/parametre/budget/budget.component';
import { BudgetListComponent } from '@pages/budget/budget/budget-list/budget-list.component';
import { ExerciceListComponent } from './exercice-budgetaire/exercice-list/exercice-list.component';
import { BudgetDashComponent } from './budget-dash/dash-budget.component';

const routes: Routes = [
  { path: "parametre", component: BudgetComponent },
  { path: "dashboard", component: BudgetDashComponent },
  { path: "elaboration", component: BudgetListComponent },
  { path: "exercice", component: ExerciceListComponent },
  { path: "ligne", component: LigneBudgetaireListComponent },
  { path: "show/:id/:type", component: BudgetShowComponent },  
  { path: "show/:id", component: BudgetShowComponent },       
  { path: "ligne/show/:id", component: LigneBudgetaireShowComponent }  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BudgetRoutingModule { }
