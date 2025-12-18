import { French } from "flatpickr/dist/l10n/fr";
import Swal from "sweetalert2";

export const GlobalComponent = {
  // Api Calling
  API_URL : 'https://api-node.themesbrand.website/',
  // API_URL : 'http://127.0.0.1:3000/',
  headerToken : {'Authorization': `Bearer ${localStorage.getItem('token')}`},

  // Auth Api
  AUTH_API:"https://api-node.themesbrand.website/auth/",
  // AUTH_API:"http://127.0.0.1:3000/auth/",

  
  // Products Api
  product:'apps/product',
  productDelete:'apps/product/',

  // Orders Api
  order:'apps/order',
  orderId:'apps/order/',

  // Customers Api
  customer:'apps/customer',
  
  validation: {
    required: 'Ce champ est requis.',
    nolettre: 'Ce champ ne peut contenir de lettre.',
    nonumber: 'Ce champ ne peut contenir de chiffre.',
    noemail: 'Ce champ doit être au format E-mail.',
    min: 'Ce mot est trop court.',
    max: 'Ce mot est trop long.'
  },
  counts: [
    { label: "Tout", value: 0 },
    { label: "1", value: 1 },
    { label: "5", value: 5 },
    { label: "10", value: 10 },
    { label: "25", value: 25 },
    { label: "50", value: 50 },
    { label: "100", value: 100 },
    { label: "200", value: 200 },
    { label: "500", value: 500 },
    { label: "1000", value: 1000 },
  ],
  
  Toast: Swal.mixin({
    toast: true,
    position: 'top',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true
  }),
  
  flatpickrOptions: {
    altInput: true,
    altFormat: 'd-m-Y',      // Affichage alternatif
    dateFormat: 'd-m-Y',     // Format du modèle (model)
    locale: French
  },

  theming: {
    buttons: {
      add: 'primary',
      save: 'primary',
      show: 'subtle-info',
      edit: 'subtle-primary',
      delete: 'subtle-danger',
      validate: 'subtle-success',
      
      goBack: 'info',
      import: 'success',
      export: 'success',
      printer: 'warning',
      resetForm: 'light',
      closeModal: 'light',
      generateImport: 'info',
      filter: 'subtle-primary',
      tools: 'subtle-secondary',
      displayFilter: 'secondary',
      refreshData: 'outline-dark',
      cancel: 'danger',
    }
  },
  currency: 'XOF',
}
export class NoInternetHelper {
    static internet() {
      Swal.fire({
        title: 'OUPS !',
        text: 'Pas de connexion internet !',
        icon: 'question',
        iconHtml: '<i class="feather icon-wifi-off" width="50" height="50"></i>',
        timer: 4000,
        allowOutsideClick: false,
        showConfirmButton: false,
      })
    }
}