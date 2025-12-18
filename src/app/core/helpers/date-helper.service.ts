import { Injectable } from '@angular/core';
import moment from 'moment';
import 'moment/locale/fr';

@Injectable({
  providedIn: 'root'
})
export class DateHelperService {
  constructor() {
    moment.locale('fr');
  }
  /**
   * Comparer des dates
   * @param start 
   * @param end 
   * @returns 
   */
  static compareFlatpickrDate(start: string, end: string) {
    if (!start || !end) {
      return null;
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    return endDate > startDate ? true : null;
  }

  static getFormatFrenchDateTime(dateformat: any): any {
    return moment(dateformat).format('DD-MM-YYYY HH:mm:ss');
  }

  static getFormatFrenchDate(dateformat: any): any {
    return moment(dateformat).format('DD-MM-YYYY');
  }
  static getFormatFrenchTime(dateformat: any): any {
    return moment(dateformat).format('HH:mm');
  }
  static getAddDay(date: any, day: any): any {
    var date_fomat = moment(date, "DD-MM-YYYY HH:mm:ss");
    return date_fomat.add(day, 'days').format("DD-MM-YYYY HH:mm:ss");
  }

  static getAddDayFormat(date: any, day: any): any {
    var date_fomat = moment(date, "YYYY-MM-DD");
    return date_fomat.add(day, 'days').format("YYYY-MM-DD");
  }

 static compareNgbDateStruct(
    startDate: string,
    endDate: string
  ): boolean {
    if (!startDate || !endDate) {
      return false;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return false;
    }

    // Retourne true si la date de fin est postérieure ou égale à la date de début
    return end >= start;
  }

  static compareTime(
    startTime: string,
    endTime: string,
  ) {
    if (!startTime || !endTime) {
      return false;
    }

    const [startHours, startMinutes] = startTime.split(':').map(Number);
    const [endHours, endMinutes] = endTime.split(':').map(Number);

    const startTotalMinutes = startHours * 60 + startMinutes;
    const endTotalMinutes = endHours * 60 + endMinutes;

    console.log('compare', endTotalMinutes, startTotalMinutes);
    if (endTotalMinutes > startTotalMinutes) {
      return true;
    } else {
      return false;
    }
  }
  static fromJsonDate(jDate): string {
    const bDate: Date = new Date(jDate);
    try {
      jDate = bDate.toISOString().substring(0, 10);
    } catch (e) {
    }
    return jDate;

  }
  static onGetJoursFeries(an) { // RETOURNE LES JOURS FERIES PAR ANNEE
    var JourAn = new Date(an, 0o0, 0o1) // 1er janvier
    var FeteTravail = new Date(an, 0o4, 0o1) // 1er Mai
    var independance = new Date(an, 0o7, 7) // 7 Aout
    var Assomption = new Date(an, 0o7, 15) // 15 Aout
    var Toussaint = new Date(an, 10, 0o1) // 1er Novembre
    var Noel = new Date(an, 11, 25) // 25 Décembre

    var G = an % 19
    var C = Math.floor(an / 100)
    var H = (C - Math.floor(C / 4) - Math.floor((8 * C + 13) / 25) + 19 * G + 15) % 30
    var I = H - Math.floor(H / 28) * (1 - Math.floor(H / 28) * Math.floor(29 / (H + 1)) * Math.floor((21 - G) / 11))
    var J = (an * 1 + Math.floor(an / 4) + I + 2 - C + Math.floor(C / 4)) % 7
    var L = I - J
    var MoisPaques = 3 + Math.floor((L + 40) / 44)
    var JourPaques = L + 28 - 31 * Math.floor(MoisPaques / 4)
    var Paques = new Date(an, MoisPaques - 1, JourPaques) // Dimanche de Paques
    var LundiPaques = new Date(an, MoisPaques - 1, JourPaques + 1) // Lundi de Paques
    var Ascension = new Date(an, MoisPaques - 1, JourPaques + 39)
    var Pentecote = new Date(an, MoisPaques - 1, JourPaques + 49) // Pentecote
    var LundiPentecote = new Date(an, MoisPaques - 1, JourPaques + 50) // Lundi de Pentecote

    return new Array(new Date(JourAn), new Date(Paques), new Date(LundiPaques), new Date(FeteTravail), new Date(Ascension), new Date(Pentecote), new Date(LundiPentecote), new Date(independance), new Date(Assomption), new Date(Toussaint), new Date(Noel))
  }

  static getFormatFrenchDateTimeInverse(dateformat: any): any {
    return moment(dateformat).format('DD-MM-YYYY HH:mm:ss');
  }

}