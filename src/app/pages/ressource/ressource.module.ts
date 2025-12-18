import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { RessourceRoutingModule } from './ressource-routing.module';
import { DashBoardComponent } from './dash-board/dash-board.component';
import { TypeAddComponent } from './type/type-add/type-add.component';
import { HistoriqueComponent } from './historique/historique.component';
import { TypeListComponent } from './type/type-list/type-list.component';
import { TypeShowComponent } from './type/type-show/type-show.component';
import { StockAddComponent } from './stock/stock-add/stock-add.component';
import { StockListComponent } from './stock/stock-list/stock-list.component';
import { StockShowComponent } from './stock/stock-show/stock-show.component';
import { CommandListComponent } from './commande/command-list/command-list.component';
import { CommandShowComponent } from './commande/command-show/command-show.component';
import { RessourceAddComponent } from './ressource/ressource-add/ressource-add.component';
import { PrixAchatAddComponent } from './prixAchat/prix-achat-add/prix-achat-add.component';
import { RessourceShowComponent } from './ressource/ressource-show/ressource-show.component';
import { RessourceListComponent } from './ressource/ressource-list/ressource-list.component';
import { PrixAchatListComponent } from './prixAchat/prix-achat-list/prix-achat-list.component';
import { PrixAchatShowComponent } from './prixAchat/prix-achat-show/prix-achat-show.component';
import { CompositeComponent } from './composite/composite.component';



@NgModule({
  declarations: [
    RessourceListComponent,
    RessourceAddComponent,
    RessourceShowComponent,
    DashBoardComponent,
    PrixAchatAddComponent,
    PrixAchatListComponent,
    PrixAchatShowComponent,

     StockListComponent,
     StockAddComponent,
     StockListComponent,
     StockShowComponent,
     TypeAddComponent,
     TypeListComponent,
     TypeShowComponent,
     CommandListComponent,
     CommandShowComponent,
     HistoriqueComponent,
     CompositeComponent,
    
  ],
  imports: [
    CommonModule,
    RouterModule,
    SharedModule,
    RessourceRoutingModule
  ]
})
export class RessourceModule { }
