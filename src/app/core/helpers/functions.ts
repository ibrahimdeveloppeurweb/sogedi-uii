import { AbstractControl, ValidationErrors } from "@angular/forms";
import moment from 'moment';

export const capitalize = (value: string) => {
  return value.replace(/(?:^|\s)\S/g, a => a.toUpperCase());
};

export const getFileExtension = (filename) => {
  return (/[.]/.exec(filename)) ? /[^.]+$/.exec(filename)[0] : undefined;
};

export const dateFormat = (date) => {
  const a = date.split('/', 3);
  return a[2] + '-' + a[1] + '-' + a[0];
};

export const formatInputDate = (date) => {
  [date] = new Date(date).toISOString().match(/\d{4}\-\d{2}\-\d{2}/);
  return date;
};

export const findInArray = (array, value) => {
  return array.find(element => element === value) !== undefined;
};

export const findByProp = (array: any[], prop: string, value: any) => {
  return array.find(item => item[prop] === value) || null;
};

export const formatToNumber = (value) => {
  if (value === undefined || value === null) {
    return 0;
  }
  return +value.toString().replace(/ /g, '').replace(',', '.');
};

export const formatToStringNumber = (value: number, decimal = 3) => {
  if (typeof value === 'string') {
    return value;
  }
  if (value === undefined || value === null) {
    return '0';
  }
  if (!Number.isInteger(value)) {
    value = +value.toFixed(decimal);
  }
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
};

export const sumArray = (value: any[], property: string = null) => {
  return value.reduce((acc, cv) => acc + (property ? cv[property] : cv), 0);
};

export const sumPropertyArray = (items: any[], properties: string) => {
  return items.reduce((acc, cv) => {
    let value = null;
    properties.split('.').map(property => value = value === null ? cv[property] : value[property]);
    return formatToNumber(value) + acc;
  }, 0);
};

export const somePropertyArray = (items: any[], properties: string, someCallback) => {
  return items.some((element) => {
    let value = null;
    properties.split('.').map(property => value = value === null ? element[property] : value[property]);
    return someCallback(value);
  });
};

export const fileHasExtension = (fileExtensions: string[], file: File) => fileExtensions.includes(getFileExtension(file.name));

export const fileUnderMaxSize = (fileMaxSize: number, file: File) => file.size <= fileMaxSize;

export const round = (value: number, precision: number) => {
  if (value === undefined || value === null) {
    return 0;
  }
  return +value.toFixed(precision);
};

export const ETAT = (etat: string) => {
  let validation = {
    etat: etat !== null? etat.toUpperCase():'',
    class: 'secondary'
  };

  if (etat === 'BROUILLON') {
    validation.etat = "BROUILLON";
    validation.class = "dark";
  }
  if (etat === 'ATTENTE') {
    validation.etat = "EN ATTENTE D'ENVOI POUR VALIDATION INTERNE";
    validation.class = "warning";
  }
  if (etat === 'EN COURS') {
    validation.etat = "EN COURS DE VALIDATION INTERNE";
    validation.class = "info";
  }
  if (etat === 'VALIDE' || etat === 'VALIDER') {
    validation.etat = "VALIDÉ";
    validation.class = "success";
  }
  if (etat === 'REJETER') {
    validation.etat = "REJETÉ";
    validation.class = "danger";
  }
  if (etat === 'REVISION') {
    validation.etat = "EN COURS DE RÉVISION";
    validation.class = "info";
  }

  return validation
};


export const STATUS_DEVIS = (etat: string) => {
  let status = {
    etat: etat.toUpperCase(),
    class: 'secondary'
  };

  if (etat === 'BROUILLON') {
    status.etat = "BROUILLON";
    status.class = "dark";
  }
  if (etat === 'SOUMIS') {
    status.etat = "EN ATTENTE D'ENVOI POUR VALIDATION INTERNE";
    status.class = "warning";
  }
  if (etat === 'NON SELECTIONNER') {
    status.etat = "EN COURS DE VALIDATION INTERNE";
    status.class = "info";
  }
  if (etat === 'SELECTIONNER') {
    status.etat = "VALIDÉ";
    status.class = "success";
  }

  return status
};

export const VALIDATION = (etat: string) => {
  if (etat === 'INVALIDE') {
    return "EN ATTENTE DE VALIDATION"
  }
  if (etat === 'VALIDE') {
    return "VALIDÉ"
  }
  return etat
};
export const CONFIRMATION = (etat: string) => {
  if (etat === 'ATTENTE') {
    return "EN ATTENTE DE CONFIRMATION"
  }
  return etat
};
export const PAYMENT = (etat: string) => {
  if (etat === 'EN COURS') {
    return "EN COURS DE PAIEMENT"
  }
  if (etat === 'ATTENTE') {
    return "EN ATTENTE DE PAIEMENT"
  }
  return etat
};

export const DIRECTION = (etat: string = null) => {
  if (etat === 'DG') {
    return "Direction Générale"
  }else if(etat === 'ROUTES'){
    return "Direction des Routes"
  }else if(etat === 'DGA'){
    return "Direction Générale Adjointe"
  }else if(etat === 'OUVRAGES'){
    return "Direction des Ouvrages"
  }else if(etat === 'MARCHE'){
    return "Direction des Marchés et Contrats"
  }else if(etat === 'DAFC'){
    return "Direction Administrative, Financière et Comptable"
  }else if(etat === 'RESEAU'){
    return "Direction de la Gestion du Reseau et de la recherche"
  }else if(etat === 'ROUTES'){
    return "Direction des Routes"
  }else if(etat === 'JURIDIQUE'){
    return "Direction des Affaire Juridiques, des Moyens Généraux, et Systeme d'information"
  }else if(etat === 'CONSEIL'){
    return "Conseil d'Administration"
  }else if(etat === 'UNITE_COORDINATION'){
    return "Unité de coordination"
  }else if(etat === 'DPCM'){
    return "Direction Promotion, Commerce et Marchés"
  }else if(etat === 'RH'){
    return "Direction des Ressources Humaines"
  }else if(etat === 'DPP'){
    return "Direction Partenariat et Prospective"
  }else if(etat === 'DEA'){
    return "Direction Etudes et Aménagement"
  }else if(etat === 'DE'){
    return "Direction Exploitation"
  }else if(etat === 'DMR'){
    return "Direction Des Missions Régionales"
  }
  return etat
};

export const MODE_PAIEMENT = (etat: string = null) => {
  if (etat === 'ESPECE') {
    return "Paiement en espèce"
  }else if(etat === 'Caisse'){
    return "Paiement à la caisse"
  }else if(etat === 'CHEQUE'){
    return "Paiement par chèque"
  }else if(etat === 'VIREMENT'){
    return "Paiement par virement"
  }
  return etat
};

export const VALIDATEUR = (etat: string = null) => {
  if (etat === 'SERVICE') {
    return "Responsable de service"
  }else if (etat === 'DEPARTEMENT') {
    return "Responsable de département"
  }else if(etat === 'DIRECTION'){
    return "Directeur de Direction"
  }else if(etat === 'DRH'){
    return "Ressources Humaines"
  }else if(etat === 'CONTROLLEUR'){
    return "Contrôle de Gestion"
  }else if(etat === 'MOYEN_GENERAUX'){
    return "Moyens généraux"
  }else if(etat === 'DAFC'){
    return "Direction Administrative, Financière et Comptable"
  }else if(etat === 'DG'){
    return "Direction Générale"
  }else if(etat === 'UNITE_COORDINATION'){
    return "Unité de coordination"
  }else if(etat === 'CONSEIL'){
    return "Conseil d'Administration"    
  }else if(etat === 'DPCM'){
    return "Direction Promotion, Commerce et Marchés"
  }else if(etat === 'RH'){
    return "Direction des Ressources Humaines"
  }else if(etat === 'DPP'){
    return "Direction Partenariat et Prospective"
  }else if(etat === 'DEA'){
    return "Direction Etudes et Aménagement"
  }else if(etat === 'DE'){
    return "Direction Exploitation"
  }else if(etat === 'DMR'){
    return "Direction Des Missions Régionales"
  }
  return etat
};


export const TYPE_PROJET = (type: string = null) => {
  if(type === 'ROUTE') {
    return "REALISATION TRAVAUX ROUTE";
  } else if(type === 'SERVICE') {
    return "PRESTATION DE SERVICE";
  } else if(type === 'CONSULTANT') {
    return "SERVICE CONSULTANT";
  } else if(type === 'BATIMENT') {
    return "REALISATION TRAVAUX BATIMENT";
  } else if(type === 'FOURNITURE') {
    return "FOURNITURE";
  } else if(type === 'AUDIT') {
    return "AUDIT";
  }
  return type
};

export const NATURE_TRAVAUX = (type: string = null) => {
  if(type === 'REHABILITATION_TERRE') {
    return "Réhabilitation route en terre";
  } else if(type === 'REHABILITATION_REVERTU') {
    return "Réhabilitation route revêtue";
  } else if(type === 'SOCIO_CULTURELLE') {
    return "Infrastructures socio-culturelles";
  } else if(type === 'ENTRETIEN') {
    return "Programme d'Entretien Routier";
  } else if(type === 'POINT_TEMPS') {
    return "Travaux de point à temps";
  } else if(type === 'REPROFILAGE_LEGER') {
    return "Travaux de reprofilage léger";
  } else if(type === 'REPROFILAGE_LOURD') {
    return "Travaux de reprofilage lourd";
  } else if(type === 'ART') {
    return "Travaux d'ouvrage d'Art";
  }
  // else if(type === 'URGENCE') {
  //   return "Travaux d'urgence";
  // }
  else if(type === 'NEUF') {
    return "Travaux neufs";
  }
  else if(type === 'BITUMAGE') {
    return "Travaux de bitumage";
  }
  else if(type === 'NEUF_VOIRIE') {
    return "Travaux neufs + voiries";
  } else if(type === 'RENFORCEMENT') {
    return "Travaux de renforcement";
  } else if (type === 'RENFORCEMENT_VOIRIE') {
    return "Renforcement + Voiries"
  } else if(type === 'VOIRIE') {
    return "Voirie urbaine";
  } else if(type === 'AMENAGEMENT') {
    return "Aménagement paysagé";
  } else if(type === 'AUTRE') {
    return "Autres projets";
  }
  return 'NON DEFINI';
};

export const ETAT_PROJET = (type: string = null) => {
  if(type === 'TERMINE') {
    return "TERMINE";
  } else if(type === 'ACHEVE') {
    return "ACHEVE";
  } else if(type === 'SUSPENDU') {
    return "SUSPENDU";
  } else if(type === 'EN COURS') {
    return "EN COURS DE REALISATION";
  } else if(type === 'ATTENTE') {
    return "EN ATTENTE DE DÉMARRAGE";
  } else if(type === 'RESILIE') {
    return "RESILIE";
  }
  return type;
};

export const MODE_FINANCEMENT = (type: string = null) => {
  if(type === 'ENTETE_DIRECT') {
    return "Entente directe";
  } else if(type === 'GRE_A_GRE') {
    return "Gré a gré";
  }
  return type;
};



export const PasswordValidator = function (control: AbstractControl): ValidationErrors | null {
  let value: string = control.value || '';

  if (!value) {
    return null
  }

  let upperCaseCharacters = /[A-Z]+/g
  if (upperCaseCharacters.test(value) === false) {
    return { passwordStrength: `Le mot de passe doit contenir des caractères majuscules` };
  }

  let lowerCaseCharacters = /[a-z]+/g
  if (lowerCaseCharacters.test(value) === false) {
    return { passwordStrength: `Le mot de passe doit contenir des caractères minuscules` };
  }

  let numberCharacters = /[0-9]+/g
  if (numberCharacters.test(value) === false) {
    return { passwordStrength: `Le mot de passe doit contenir des nombres` };
  }

  let specialCharacters = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/
  if (specialCharacters.test(value) === false) {
    return { passwordStrength: `Le mot de passe doit contenir un caractère spécial` };
  }
  return null;
}


export const getTimeDifferenceTwoDate = function (fin) {
  const endDate = moment(fin);
  const now = moment();
  const duration = moment.duration(endDate.diff(now));

  const days = Math.floor(duration.asDays());
  const hours = duration.hours();
  const minutes = duration.minutes();
  const seconds = duration.seconds();

  const dayString = (days > 0) ? ((days === 1) ? "1 jour, " : days + " jours, ") : "";
  const hourString = (hours > 0) ? (hours + " heures, ") : '';
  const minuteString = (minutes > 0) ? (minutes + " minutes, ") : "";
  const secondString = (seconds > 0) ? (seconds + " secondes") : "0 seconde";

  return dayString + hourString + minuteString + secondString;
}

export const getChartColorsArray = function(colors: any) {
  colors = JSON.parse(colors);
  return colors.map(function (value: any) {
    var newValue = value.replace(" ", "");
    if (newValue.indexOf(",") === -1) {
      var color = getComputedStyle(document.documentElement).getPropertyValue(newValue);
      if (color) {
        color = color.replace(" ", "");
        return color;
      }
      else return newValue;;
    } else {
      var val = value.split(',');
      if (val.length == 2) {
        var rgbaColor = getComputedStyle(document.documentElement).getPropertyValue(val[0]);
        rgbaColor = "rgba(" + rgbaColor + "," + val[1] + ")";
        return rgbaColor;
      } else {
        return newValue;
      }
    }
  });
}

export const truncated = function(value: number) {
  return Math.floor(value * 100) / 100;
}
