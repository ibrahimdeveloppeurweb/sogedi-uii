export class Globals {
  public static country: string = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).country : null;
  public static device: string = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).device : null;
  public static required: any = {
    novide: 'Ce champ est requis.',
    nolettre: 'Ce champ ne peut contenir de lettre.',
    nonumber: 'Ce champ ne peut contenir de chiffre.',
    noemail: 'Ce champ doit être au format E-mail.',
    min: 'Ce mot est trop court.',
    max: 'Ce mot est trop long.',
    maxNumber: 'La valeur ne doit pas être supérieure à',
    minNumber: 'La valeur ne doit pas être inférieure à',
  };
  public static lat: number = 5.360410;
  public static lng: number = -4.009880;
  public static zoom: number = 15;
  public static dataTable = {
    pagingType: 'full_numbers',
    pageLength: 5,
    scrollY: "auto",
    // scrollY: 300,
    scrollX: true,
    lengthMenu: [5, 10, 25, 50],
    processing: true,
    language: {
      processing: 'Traitement en cours...',
      search: 'Recherche:',
      lengthMenu: '_MENU_',
      info: 'Affichage de l\'&eacute;lement _START_ &agrave; _END_ sur _TOTAL_ &eacute;l&eacute;ments',
      infoEmpty: 'Affichage de l\'&eacute;lement 0 &agrave; 0 sur 0 &eacute;l&eacute;ments',
      infoFiltered: '(filtr&eacute; de _MAX_ &eacute;l&eacute;ments au total)',
      infoPostFix: '',
      loadingRecords: 'Veuillez patientez...',
      zeroRecords: 'Aucun &eacute;l&eacute;ment &agrave; afficher',
      emptyTable: 'Aucune donn&eacute;e disponible dans le tableau',
      paginate: {
        sFirst: 'Premier',
        sPrevious: 'Pr&eacute;c&eacute;dent',
        sNext: 'Suivant',
        sLast: 'Dernier'
      },
      aria: {
        sSortAscending: ': activer pour trier la colonne par ordre croissant',
        sSortDescending: ': activer pour trier la colonne par ordre d&eacute;croissant'
      }
    },
    ordering: true,
    order: []
  };
  public static user: any = {
    uuid: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).uuid : null,
    nom: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).nom : null,
    contact: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).contact : null,
    email: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).email : null,
    isFirstUser: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).isFirstUser : null,
    role: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).role : null,
    photo: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).photo : null,
    type: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).type : null,
    groupe: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).groupe : null,
    fonction: JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).fonction : null,
  };
  public static autorisation: any = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')).autorisation : null;
  public static numMask: any[] = [/[0-9]/, '225', ' ', /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/];
  public static formatCreatedAt(item: any): any {
    let formattedDate = 'Date non disponible';    
    try {
      if (item.createdAt) {
        const date = new Date(item.createdAt);
        formattedDate = date.toLocaleDateString('fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        }) + ' à ' + date.toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
      }
    } catch (error) {
      console.error('Erreur formatage date:', error, item.createdAt);
    }
    
    return {
      ...item,
      id: item.uuid || item.id,
      dateCreation: formattedDate
    };
  }
}

