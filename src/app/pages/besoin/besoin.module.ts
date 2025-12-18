import { CommonModule } from '@angular/common';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { BesoinRoutingModule } from './besoin-routing.module';
import { BesoinComponent } from './besoin.component';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPermissionsModule } from 'ngx-permissions';
import { HttpClientModule } from '@angular/common/http';
import { BesoinAddComponent } from './besoin/besoin-add/besoin-add.component';
import { BesoinListComponent } from './besoin/besoin-list/besoin-list.component';
import { BesoinShowComponent } from './besoin/besoin-show/besoin-show.component';
import { StockListComponent } from './stock/stock-list/stock-list.component';
import { StockAddComponent } from './stock/stock-add/stock-add.component';
import { StockShowComponent } from './stock/stock-show/stock-show.component';
import { SortieAddComponent } from './sortie/sortie-add/sortie-add.component';
import { EngagementListComponent } from './engagement/engagement-list/engagement-list.component';
import { EngagemenAddComponent } from './engagement/engagemen-add/engagemen-add.component';
import { EngagementShowComponent } from './engagement/engagement-show/engagement-show.component';
import { SortieAutorisationComponent } from './sortie/sortie-autorisation/sortie-autorisation.component';
import { SharedModule } from '@shared/shared.module';
import { EntrepotListComponent } from './entrepot/entrepot-list/entrepot-list.component';
import { EntrepotShowComponent } from './entrepot/entrepot-show/entrepot-show.component';
import { EntrepotAddComponent } from './entrepot/entrepot-add/entrepot-add.component';
import { In } from '@lordicon/element';
import { InventaireListComponent } from './inventaire/inventaire-list/inventaire-list.component';
import { InventaireAddComponent } from './inventaire/inventaire-add/inventaire-add.component';
import { SortieValidateComponent } from './sortie/sortie-validate/sortie-validate.component';
import { SortieComponent } from './sortie/sortie/sortie.component';

@NgModule({
  declarations: [
    BesoinComponent,
    BesoinAddComponent,
    BesoinListComponent,
    BesoinShowComponent,
    StockListComponent,
    StockAddComponent,
    StockShowComponent,
    SortieAddComponent,
    EngagementListComponent,
    EngagemenAddComponent,
    EngagementShowComponent,
    SortieAutorisationComponent,
    EntrepotAddComponent,
    EntrepotListComponent,
    EntrepotShowComponent,
    InventaireAddComponent,
    SortieValidateComponent,
    SortieComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    BesoinRoutingModule,
    SharedModule,
    NgbModalModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgxPermissionsModule.forRoot(),
  ],
  exports: [
    BesoinListComponent
 ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class BesoinModule { }
