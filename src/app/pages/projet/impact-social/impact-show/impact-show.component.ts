import { Component, Input, OnInit } from '@angular/core';
import { ImpactAddComponent } from '../impact-add/impact-add.component';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ImpactSocialService } from '@core/services/projet/impact-social.service';
import { Globals } from '@core/helpers/globals';
import { ImpactSocial } from '@core/models/projet/impact-social';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-impact-show',
  templateUrl: './impact-show.component.html',
  styleUrl: './impact-show.component.scss'
})
export class ImpactShowComponent implements OnInit {

  title: string = "";
  impactSocial: ImpactSocial;
  @Input() impactSocials: ImpactSocial[] = []
  
  currentUser = Globals.user;
  theming = GlobalComponent.theming;
  
  totalJeuneE = 0;
  totalVieuxE = 0;
  totalEmplois = 0;
  totalJeuneI = 0;
  totalJeuneNI = 0;
  totalVieuxI = 0;
  totalVieuxNI = 0;
  totalEmploisI = 0;
  totalEmploisNI = 0;
  totalEmploisFemininI = 0;
  totalEmploisMasculinI = 0;
  totalEmploisFemininNI = 0;
  totalEmploisMasculinNI = 0;
  nbrJeuneIvoirienEmployeH = 0;
  nbrVieuxIvoirienEmployeH = 0;
  nbrJeuneIvoirienEmployeF = 0;
  nbrVieuxIvoirienEmployeF = 0;
  nbrJeuneNonIvoirienEmployeF = 0;
  nbrVieuxNonIvoirienEmployeF = 0;
  nbrJeuneNonIvoirienEmployeH = 0;
  nbrVieuxNonIvoirienEmployeH = 0;
  arrayNationauxFeminin = [];
  arrayNationauxMasculin = [];
  arrayNonNationauxFeminin = [];
  arrayNonNationauxMasculin = [];

  arrayCadre = [];
  arrayCadreNationauxM = [];
  arrayCadreNationauxF = [];
  arrayCadreNonNationauxM = [];
  arrayCadreNonNationauxF = [];
  arrayAgentMaitrise = [];
  arrayAgentMaNationauxM = [];
  arrayAgentMaNationauxF = [];
  arrayAgentMaNonNationauxM = [];
  arrayAgentMaNonNationauxF = [];
  arrayAgent = [];
  arrayAgentNationauxM = [];
  arrayAgentNationauxF = [];
  arrayAgentNonNationauxM = [];
  arrayAgentNonNationauxF = [];
  arrayOuvrier = [];
  arrayOuvrierNationauxM = [];
  arrayOuvrierNationauxF = [];
  arrayOuvrierNonNationauxM = [];
  arrayOuvrierNonNationauxF = [];
  arrayAutre = [];
  arrayAutreNationauxM = [];
  arrayAutreNationauxF = [];
  arrayAutreNonNationauxM = [];
  arrayAutreNonNationauxF = [];
  categories = []
  cadreNationauxGenreM = 0;
  cadreNationauxGenreF = 0;
  cadreNationauxMoyenneM = 0;
  cadreNationauxMoyenneF = 0;
  cadreNonNationauxGenreM = 0;
  cadreNonNationauxGenreF = 0;
  cadreNonNationauxMoyenneM = 0;
  cadreNonNationauxMoyenneF = 0;
  agentMaNationauxGenreM = 0;
  agentMaNationauxGenreF = 0;
  agentMaNationauxMoyenneM = 0;
  agentMaNationauxMoyenneF = 0;
  agentMaNonNationauxGenreM = 0;
  agentMaNonNationauxGenreF = 0;
  agentMaNonNationauxMoyenneM = 0;
  agentMaNonNationauxMoyenneF = 0;
  agentNationauxGenreM = 0;
  agentNationauxGenreF = 0;
  agentNationauxMoyenneM = 0;
  agentNationauxMoyenneF = 0;
  agentNonNationauxGenreM = 0;
  agentNonNationauxGenreF = 0;
  agentNonNationauxMoyenneM = 0;
  agentNonNationauxMoyenneF = 0;
  ouvrierNationauxGenreM = 0;
  ouvrierNationauxGenreF = 0;
  ouvrierNationauxMoyenneM = 0;
  ouvrierNationauxMoyenneF = 0;
  ouvrierNonNationauxGenreM = 0;
  ouvrierNonNationauxGenreF = 0;
  ouvrierNonNationauxMoyenneM = 0;
  ouvrierNonNationauxMoyenneF = 0;
  autreNationauxGenreM = 0;
  autreNationauxGenreF = 0;
  autreNationauxMoyenneM = 0;
  autreNationauxMoyenneF = 0;
  autreNonNationauxGenreM = 0;
  autreNonNationauxGenreF = 0;
  autreNonNationauxMoyenneM = 0;
  autreNonNationauxMoyenneF = 0;

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private impactService: ImpactSocialService
    ,
  ) {
    this.impactSocial = this.impactService.getImpact();
    this.title = `Impact social ${this.impactSocial.libelle}`;
    
    // ****************** DEBUT INFORMSTIONS STATISTIQUES EMPLOIS JEUNES ******************
    this.impactSocial.emplois.filter( item => {})
    this.arrayNationauxMasculin = this.impactSocial.emplois.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "M" })
    this.arrayNationauxMasculin.forEach( item => {
      this.nbrJeuneIvoirienEmployeH += item.nombreJeune;
      this.nbrVieuxIvoirienEmployeH += item.nombreVieux;
    })
    this.arrayNationauxFeminin = this.impactSocial.emplois.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "F" })
    this.arrayNationauxFeminin.forEach( item => {
      this.nbrJeuneIvoirienEmployeF += item.nombreJeune;
      this.nbrVieuxIvoirienEmployeF += item.nombreVieux;
    })
    this.arrayNonNationauxMasculin = this.impactSocial.emplois.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" })
    this.arrayNonNationauxMasculin.forEach( item => {
      this.nbrJeuneNonIvoirienEmployeH += item.nombreJeune;
      this.nbrVieuxNonIvoirienEmployeH += item.nombreVieux;
    })
    this.arrayNonNationauxFeminin = this.impactSocial.emplois.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" })
    this.arrayNonNationauxFeminin.forEach( item => {
      this.nbrJeuneNonIvoirienEmployeF += item.nombreJeune;
      this.nbrVieuxNonIvoirienEmployeF += item.nombreVieux;
    })
    this.totalEmploisFemininI = this.nbrJeuneIvoirienEmployeF + this.nbrVieuxIvoirienEmployeF
    this.totalEmploisFemininNI = this.nbrJeuneNonIvoirienEmployeF + this.nbrJeuneNonIvoirienEmployeF
    this.totalEmploisMasculinI = this.nbrJeuneIvoirienEmployeH + this.nbrVieuxIvoirienEmployeH
    this.totalEmploisMasculinNI = this.nbrJeuneNonIvoirienEmployeH + this.nbrVieuxNonIvoirienEmployeH
    this.totalJeuneI = this.nbrJeuneIvoirienEmployeH + this.nbrJeuneIvoirienEmployeF;
    this.totalJeuneNI = this.nbrJeuneNonIvoirienEmployeH + this.nbrJeuneNonIvoirienEmployeF;
    this.totalVieuxI = this.nbrVieuxIvoirienEmployeH + this.nbrVieuxIvoirienEmployeF;
    this.totalVieuxNI = this.nbrVieuxNonIvoirienEmployeH + this.nbrJeuneNonIvoirienEmployeF;
    this.totalEmploisI = this.totalEmploisMasculinI + this.totalEmploisFemininI;
    this.totalEmploisNI = this.totalEmploisMasculinNI + this.totalEmploisFemininNI;
    this.totalJeuneE = this.totalJeuneI + this.totalJeuneNI;
    this.totalVieuxE = this.totalVieuxI + this.totalVieuxNI;
    this.totalEmplois = this.totalEmploisI + this.totalEmploisNI;
    // ****************** FIN INFORMSTIONS STATISTIQUES EMPLOIS JEUNES ******************
    
    // ****************** DEBUT CATEGORIE SOCIALE ******************
    let _cadreNationauxJeuneM = 0;
    let _cadreNationauxVieuxM = 0;
    let _cadreNationauxJeuneF = 0;
    let _cadreNationauxVieuxF = 0;
    let _cadreNonNationauxJeuneM = 0;
    let _cadreNonNationauxVieuxM = 0;
    let _cadreNonNationauxJeuneF = 0;
    let _cadreNonNationauxVieuxF = 0;
    let _agentMaNationauxJeuneM = 0;
    let _agentMaNationauxVieuxM = 0;
    let _agentMaNationauxJeuneF = 0;
    let _agentMaNationauxVieuxF = 0;
    let _agentMaNonNationauxJeuneM = 0;
    let _agentMaNonNationauxVieuxM = 0;
    let _agentMaNonNationauxJeuneF = 0;
    let _agentMaNonNationauxVieuxF = 0;
    let _agentNationauxJeuneM = 0;
    let _agentNationauxVieuxM = 0;
    let _agentNationauxJeuneF = 0;
    let _agentNationauxVieuxF = 0;
    let _agentNonNationauxJeuneM = 0;
    let _agentNonNationauxVieuxM = 0;
    let _agentNonNationauxJeuneF = 0;
    let _agentNonNationauxVieuxF = 0;
    let _ouvrierNationauxJeuneM = 0;
    let _ouvrierNationauxVieuxM = 0;
    let _ouvrierNationauxJeuneF = 0;
    let _ouvrierNationauxVieuxF = 0;
    let _ouvrierNonNationauxJeuneM = 0;
    let _ouvrierNonNationauxVieuxM = 0;
    let _ouvrierNonNationauxJeuneF = 0;
    let _ouvrierNonNationauxVieuxF = 0;
    let _autreNationauxJeuneM = 0;
    let _autreNationauxVieuxM = 0;
    let _autreNationauxJeuneF = 0;
    let _autreNationauxVieuxF = 0;
    let _autreNonNationauxJeuneM = 0;
    let _autreNonNationauxVieuxM = 0;
    let _autreNonNationauxJeuneF = 0;
    let _autreNonNationauxVieuxF = 0;

    // ------- BEGIN GADRE -------
    this.arrayCadre = this.impactSocial.emplois.filter( item => { return item.fonction === "CADRE" });
    this.arrayCadreNationauxM = this.arrayCadre.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "M" });
    this.arrayCadreNationauxF = this.arrayCadre.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "F" });
    this.arrayCadreNationauxM.forEach( item => {
      _cadreNationauxJeuneM += item.nombreJeune;
      _cadreNationauxVieuxM += item.nombreVieux;
    })
    this.arrayCadreNationauxF.forEach( item => {
      _cadreNationauxJeuneF += item.nombreJeune;
      _cadreNationauxVieuxF += item.nombreVieux;
    })
    this.arrayCadreNonNationauxM = this.arrayCadre.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" });
    this.arrayCadreNonNationauxF = this.arrayCadre.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" });
    this.arrayCadreNonNationauxM.forEach( item => {
      _cadreNonNationauxJeuneM += item.nombreJeune;
      _cadreNonNationauxVieuxM += item.nombreVieux;
    })
    this.arrayCadreNonNationauxF.forEach( item => {
      _cadreNonNationauxJeuneF += item.nombreJeune;
      _cadreNonNationauxVieuxF += item.nombreVieux;
    })
    // ------- END GADRE -------

    // ------- BEGIN AGENT MAITRISE -------
    this.arrayAgentMaitrise = this.impactSocial.emplois.filter( item => { return item.fonction === "AGENT MAITRISE" });
    this.arrayAgentMaNationauxM = this.arrayAgentMaitrise.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "M" });
    this.arrayAgentMaNationauxF = this.arrayAgentMaitrise.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "F" });
    this.arrayAgentMaNationauxM.forEach( item => {
      _agentMaNationauxJeuneM += item.nombreJeune;
      _agentMaNationauxVieuxM += item.nombreVieux;
    })
    this.arrayAgentMaNationauxF.forEach( item => {
      _agentMaNationauxJeuneF += item.nombreJeune;
      _agentMaNationauxVieuxF += item.nombreVieux;
    })
    this.arrayAgentMaNonNationauxM = this.arrayAgentMaitrise.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" });
    this.arrayAgentMaNonNationauxF = this.arrayAgentMaitrise.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" });
    this.arrayAgentMaNonNationauxM.forEach( item => {
      _agentMaNonNationauxJeuneM += item.nombreJeune;
      _agentMaNonNationauxVieuxM += item.nombreVieux;
    })
    this.arrayAgentMaNonNationauxF.forEach( item => {
      _agentMaNonNationauxJeuneF += item.nombreJeune;
      _agentMaNonNationauxVieuxF += item.nombreVieux;
    })
    // ------- BEGIN AGENT MAITRISE -------

    // ------- BEGIN AGENT -------
    this.arrayAgent = this.impactSocial.emplois.filter( item => { return item.fonction === "AGENT" });
    this.arrayAgentNationauxM = this.arrayAgent.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "M" });
    this.arrayAgentNationauxF = this.arrayAgent.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "F" });
    this.arrayAgentNationauxM.forEach( item => {
      _agentNationauxJeuneM += item.nombreJeune;
      _agentNationauxVieuxM += item.nombreVieux;
    })
    this.arrayAgentNationauxF.forEach( item => {
      _agentNationauxJeuneF += item.nombreJeune;
      _agentNationauxVieuxF += item.nombreVieux;
    })
    this.arrayAgentNonNationauxM = this.arrayAgent.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" });
    this.arrayAgentNonNationauxF = this.arrayAgent.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" });
    this.arrayAgentNonNationauxM.forEach( item => {
      _agentNonNationauxJeuneM += item.nombreJeune;
      _agentNonNationauxVieuxM += item.nombreVieux;
    })
    this.arrayAgentNonNationauxF.forEach( item => {
      _agentNonNationauxJeuneF += item.nombreJeune;
      _agentNonNationauxVieuxF += item.nombreVieux;
    })
    // ------- BEGIN AGENT -------

    // ------- BEGIN OUVRIER -------
    this.arrayOuvrier = this.impactSocial.emplois.filter( item => { return item.fonction === "OUVRIER" });
    this.arrayOuvrierNationauxM = this.arrayOuvrier.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "M" });
    this.arrayOuvrierNationauxF = this.arrayOuvrier.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "F" });
    this.arrayOuvrierNationauxM.forEach( item => {
      _ouvrierNationauxJeuneM += item.nombreJeune;
      _ouvrierNationauxVieuxM += item.nombreVieux;
    })
    this.arrayOuvrierNationauxF.forEach( item => {
      _ouvrierNationauxJeuneF += item.nombreJeune;
      _ouvrierNationauxVieuxF += item.nombreVieux;
    })
    this.arrayOuvrierNonNationauxM = this.arrayOuvrier.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" });
    this.arrayOuvrierNonNationauxF = this.arrayOuvrier.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" });
    this.arrayOuvrierNonNationauxM.forEach( item => {
      _ouvrierNonNationauxJeuneM += item.nombreJeune;
      _ouvrierNonNationauxVieuxM += item.nombreVieux;
    })
    this.arrayOuvrierNonNationauxF.forEach( item => {
      _ouvrierNonNationauxJeuneF += item.nombreJeune;
      _ouvrierNonNationauxVieuxF += item.nombreVieux;
    })
    // ------- END OUVRIER -------

    // ------- BEGIN AUTRE -------
    this.arrayAutre = this.impactSocial.emplois.filter( item => { return item.fonction === "AUTRE" });
    this.arrayAutreNationauxM = this.arrayAutre.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "M" });
    this.arrayAutreNationauxF = this.arrayAutre.filter( item => { return item.typeO === "NATIONAUX" && item.genre === "F" });
    this.arrayAutreNationauxM.forEach( item => {
      _autreNationauxJeuneM += item.nombreJeune;
      _autreNationauxVieuxM += item.nombreVieux;
    })
    this.arrayAutreNationauxF.forEach( item => {
      _autreNationauxJeuneF += item.nombreJeune;
      _autreNationauxVieuxF += item.nombreVieux;
    })
    this.arrayAutreNonNationauxM = this.arrayAutre.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" });
    this.arrayAutreNonNationauxF = this.arrayAutre.filter( item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" });
    this.arrayAutreNonNationauxM.forEach( item => {
      _autreNonNationauxJeuneM += item.nombreJeune;
      _autreNonNationauxVieuxM += item.nombreVieux;
    })
    this.arrayAutreNonNationauxF.forEach( item => {
      _autreNonNationauxJeuneF += item.nombreJeune;
      _autreNonNationauxVieuxF += item.nombreVieux;
    })
    // ------- END AUTRE -------

    this.cadreNationauxGenreM = _cadreNationauxJeuneM + _cadreNationauxVieuxM;
    this.cadreNationauxGenreF = _cadreNationauxJeuneF + _cadreNationauxVieuxF;
    this.cadreNationauxMoyenneM = ((this.cadreNationauxGenreM * 100) / (this.cadreNationauxGenreM + this.cadreNationauxGenreF))
    this.cadreNationauxMoyenneF = ((this.cadreNationauxGenreF * 100) / (this.cadreNationauxGenreM + this.cadreNationauxGenreF))
    this.cadreNonNationauxGenreM = _cadreNonNationauxJeuneM + _cadreNonNationauxVieuxM;
    this.cadreNonNationauxGenreF = _cadreNonNationauxJeuneF + _cadreNonNationauxVieuxF;
    this.cadreNonNationauxMoyenneM = ((this.cadreNonNationauxGenreM * 100) / (this.cadreNonNationauxGenreM + this.cadreNonNationauxGenreF))
    this.cadreNonNationauxMoyenneF = ((this.cadreNonNationauxGenreF * 100) / (this.cadreNonNationauxGenreM + this.cadreNonNationauxGenreF))
    this.agentMaNationauxGenreM = _agentMaNationauxJeuneM + _agentMaNationauxVieuxM;
    this.agentMaNationauxGenreF = _agentMaNationauxJeuneF + _agentMaNationauxVieuxF;
    this.agentMaNationauxMoyenneM = ((this.agentMaNationauxGenreM * 100) / (this.agentMaNationauxGenreM + this.agentMaNationauxGenreF))
    this.agentMaNationauxMoyenneF = ((this.agentMaNationauxGenreF * 100) / (this.agentMaNationauxGenreM + this.agentMaNationauxGenreF))
    this.agentMaNonNationauxGenreM = _agentMaNonNationauxJeuneM + _agentMaNonNationauxVieuxM;
    this.agentMaNonNationauxGenreF = _agentMaNonNationauxJeuneF + _agentMaNonNationauxVieuxF;
    this.agentMaNonNationauxMoyenneM = ((this.agentMaNonNationauxGenreM * 100) / (this.agentMaNonNationauxGenreM + this.agentMaNonNationauxGenreF))
    this.agentMaNonNationauxMoyenneF = ((this.agentMaNonNationauxGenreF * 100) / (this.agentMaNonNationauxGenreM + this.agentMaNonNationauxGenreF))
    this.agentNationauxGenreM = _agentNationauxJeuneM + _agentNationauxVieuxM;
    this.agentNationauxGenreF = _agentNationauxJeuneF + _agentNationauxVieuxF;
    this.agentNationauxMoyenneM = ((this.agentNationauxGenreM * 100) / (this.agentNationauxGenreM + this.agentNationauxGenreF))
    this.agentNationauxMoyenneF = ((this.agentNationauxGenreF * 100) / (this.agentNationauxGenreM + this.agentNationauxGenreF))
    this.agentNonNationauxGenreM = _agentNonNationauxJeuneM + _agentNonNationauxVieuxM;
    this.agentNonNationauxGenreF = _agentNonNationauxJeuneF + _agentNonNationauxVieuxF;
    this.agentNonNationauxMoyenneM = ((this.agentNonNationauxGenreM * 100) / (this.agentNonNationauxGenreM + this.agentNonNationauxGenreF))
    this.agentNonNationauxMoyenneF = ((this.agentNonNationauxGenreF * 100) / (this.agentNonNationauxGenreM + this.agentNonNationauxGenreF))
    this.ouvrierNationauxGenreM = _ouvrierNationauxJeuneM + _ouvrierNationauxVieuxM;
    this.ouvrierNationauxGenreF = _ouvrierNationauxJeuneF + _ouvrierNationauxVieuxF;
    this.ouvrierNationauxMoyenneM = ((this.ouvrierNationauxGenreM * 100) / (this.ouvrierNationauxGenreM + this.ouvrierNationauxGenreF))
    this.ouvrierNationauxMoyenneF = ((this.ouvrierNationauxGenreF * 100) / (this.ouvrierNationauxGenreM + this.ouvrierNationauxGenreF))
    this.ouvrierNonNationauxGenreM = _ouvrierNonNationauxJeuneM + _ouvrierNonNationauxVieuxM;
    this.ouvrierNonNationauxGenreF = _ouvrierNonNationauxJeuneF + _ouvrierNonNationauxVieuxF;
    this.ouvrierNonNationauxMoyenneM = ((this.ouvrierNonNationauxGenreM * 100) / (this.ouvrierNonNationauxGenreM + this.ouvrierNonNationauxGenreF))
    this.ouvrierNonNationauxMoyenneF = ((this.ouvrierNonNationauxGenreF * 100) / (this.ouvrierNonNationauxGenreM + this.ouvrierNonNationauxGenreF))
    this.autreNationauxGenreM = _autreNationauxJeuneM + _autreNationauxVieuxM;
    this.autreNationauxGenreF = _autreNationauxJeuneF + _autreNationauxVieuxF;
    this.autreNationauxMoyenneM = ((this.autreNationauxGenreM * 100) / (this.autreNationauxGenreM + this.autreNationauxGenreF))
    this.autreNationauxMoyenneF = ((this.autreNationauxGenreF * 100) / (this.autreNationauxGenreM + this.autreNationauxGenreF))
    this.autreNonNationauxGenreM = _autreNonNationauxJeuneM + _autreNonNationauxVieuxM;
    this.autreNonNationauxGenreF = _autreNonNationauxJeuneF + _autreNonNationauxVieuxF;
    this.autreNonNationauxMoyenneM = ((this.autreNonNationauxGenreM * 100) / (this.autreNonNationauxGenreM + this.autreNonNationauxGenreF))
    this.autreNonNationauxMoyenneF = ((this.autreNonNationauxGenreF * 100) / (this.autreNonNationauxGenreM + this.autreNonNationauxGenreF))
    this.categories.push(
      {
        fonction: "Cadre",
        nationauxGenreM: this.cadreNationauxGenreM,
        nationauxGenreF: this.cadreNationauxGenreF,
        nationauxMoyenneM: this.cadreNationauxMoyenneM ? this.cadreNationauxMoyenneM : 0,
        nationauxMoyenneF: this.cadreNationauxMoyenneF ? this.cadreNationauxMoyenneF : 0,
        nonNationauxGenreM: this.cadreNonNationauxGenreM,
        nonNationauxGenreF: this.cadreNonNationauxGenreF,
        nonNationauxMoyenneM: this.cadreNonNationauxMoyenneM ? this.cadreNonNationauxMoyenneM : 0,
        nonNationauxMoyenneF: this.cadreNonNationauxMoyenneF ? this.cadreNonNationauxMoyenneF : 0,
      },
      {
        fonction: "Agent de maitrise",
        nationauxGenreM: this.agentMaNationauxGenreM,
        nationauxGenreF: this.agentMaNationauxGenreF,
        nationauxMoyenneM: this.agentMaNationauxMoyenneM ? this.agentMaNationauxMoyenneM : 0,
        nationauxMoyenneF: this.agentMaNationauxMoyenneF ? this.agentMaNationauxMoyenneF : 0,
        nonNationauxGenreM: this.agentMaNonNationauxGenreM,
        nonNationauxGenreF: this.agentMaNonNationauxGenreF,
        nonNationauxMoyenneM: this.agentMaNonNationauxMoyenneM ? this.agentMaNonNationauxMoyenneM : 0,
        nonNationauxMoyenneF: this.agentMaNonNationauxMoyenneF ? this.agentMaNonNationauxMoyenneF : 0,
      },
      {
        fonction: "Agent",
        nationauxGenreM: this.agentNationauxGenreM,
        nationauxGenreF: this.agentNationauxGenreF,
        nationauxMoyenneM: this.agentNationauxMoyenneM ? this.agentNationauxMoyenneM : 0,
        nationauxMoyenneF: this.agentNationauxMoyenneF ? this.agentNationauxMoyenneF : 0,
        nonNationauxGenreM: this.agentNonNationauxGenreM,
        nonNationauxGenreF: this.agentNonNationauxGenreF,
        nonNationauxMoyenneM: this.agentNonNationauxMoyenneM ? this.agentNonNationauxMoyenneM : 0,
        nonNationauxMoyenneF: this.agentNonNationauxMoyenneF ? this.agentNonNationauxMoyenneF : 0,
      },
      {
        fonction: "Ouvrier manoeuvre",
        nationauxGenreM: this.ouvrierNationauxGenreM,
        nationauxGenreF: this.ouvrierNationauxGenreF,
        nationauxMoyenneM: this.ouvrierNationauxMoyenneM ? this.ouvrierNationauxMoyenneM : 0,
        nationauxMoyenneF: this.ouvrierNationauxMoyenneF ? this.ouvrierNationauxMoyenneF : 0,
        nonNationauxGenreM: this.ouvrierNonNationauxGenreM,
        nonNationauxGenreF: this.ouvrierNonNationauxGenreF,
        nonNationauxMoyenneM: this.ouvrierNonNationauxMoyenneM ? this.ouvrierNonNationauxMoyenneM : 0,
        nonNationauxMoyenneF: this.ouvrierNonNationauxMoyenneF ? this.ouvrierNonNationauxMoyenneF : 0,
      },
      {
        fonction: "Autre",
        nationauxGenreM: this.autreNationauxGenreM,
        nationauxGenreF: this.autreNationauxGenreF,
        nationauxMoyenneM: this.autreNationauxMoyenneM ? this.autreNationauxMoyenneM : 0,
        nationauxMoyenneF: this.autreNationauxMoyenneF ? this.autreNationauxMoyenneF : 0,
        nonNationauxGenreM: this.autreNonNationauxGenreM,
        nonNationauxGenreF: this.autreNonNationauxGenreF,
        nonNationauxMoyenneM: this.autreNonNationauxMoyenneM ? this.autreNonNationauxMoyenneM : 0,
        nonNationauxMoyenneF: this.autreNonNationauxMoyenneF ? this.autreNonNationauxMoyenneF : 0,
      }
    )
    // ****************** FIN CATEGORIE SOCIALE ******************
  }

  ngOnInit() {
  }
  edit(row) {
    this.impactService.setImpact(row);
    this.impactService.edit = true;
    this.modal(ImpactAddComponent, 'modal-basic-title', 'xl', true, 'static', "sm-full-screen");
  }
  print(row) {
    this.impactService.printer('SHOW', this.currentUser, row);
  }
  delete(row) {
        const swalWithBootstrapButtons = Swal.mixin({
          customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
          buttonsStyling: false
        });
        swalWithBootstrapButtons.fire({
          title: "Suppresion",
          text: "Voulez-vous supprimer cet enregistrement ?",
          icon: "question",
          showCancelButton: true,
          confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
          cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
          reverseButtons: true
        }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.impactService.delete(row.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              const index = this.impactSocials.findIndex(x => x.id === row.id);
              if (index !== -1) { this.impactSocials.splice(index, 1); }
              Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            }
          });
        }
      });
      }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }


}
