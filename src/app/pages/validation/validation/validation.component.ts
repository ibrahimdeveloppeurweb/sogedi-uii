import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DashboardRouteEnum, ValidationApiRouteEnum, ValidationEnum, ValidationsConstants } from '@core/enums/validation.enum';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ValidationModalComponent } from '../validation-modal/validation-modal.component';
import Swal from 'sweetalert2';

// 💡 Création d'un mapping inverse des labels vers les clés de l'enum
const ValidationLabelToKey: Record<string, keyof typeof ValidationEnum> = Object.fromEntries(
  Object.entries(ValidationEnum).map(([key, value]) => [value, key])
) as Record<string, keyof typeof ValidationEnum>;

@Component({
  selector: 'app-validation',
  templateUrl: './validation.component.html',
  styleUrls: ['./validation.component.scss']
})
export class ValidationComponent implements OnInit {
  token: any;
  datas: any;
  widget: any;
  widgetList: any;
  isLoading = false;
  dashboardRoute: string;
  validationRoute: string;
  title: string = 'Validation';
  validationEnum = ValidationEnum;
  validationRessources: string[] = [];
  paramType!: keyof typeof ValidationEnum;
  breadCrumbItems: Array<{ label: string; active: boolean }> = [];
  validationRoles: Record<string, any[]> = {}; // Rôles du validateur extraits du token (ex: { DG: [...], DGA: [...] })
  initialEvent = {
    categorie: null,
    code: null,
    count: 10,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    ordre: "ASC",
    type: 'ABSENCE',
    uuid: null,
    structure: null
  }

  constructor(
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private filterService: FilterService,
    private tokenStorageService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {}

  ngOnInit(): void {
    
    // Récupération du paramètre dynamique `fonction` depuis l’URL
    this.route.params.subscribe(params => {

      this.token = this.tokenStorageService.getDataToken();
      
      this.paramType = params['fonction'] as keyof typeof ValidationEnum;   
         
      this.title = this.getValidationLabel(this.paramType);
      this.dashboardRoute = this.getDashboardApiRoute(this.paramType);
      this.validationRoute = this.getValidationApiRoute(this.paramType);

      this.validationRoles = this.tokenStorageService.getValidateurToken();

      // Recherche de la clé correspondant à paramType dans l’objet des rôles
      const matchingEntry = Object.entries(this.validationRoles).find(
        ([key, _value]) => key === this.paramType
      );
      this.getBreadCrumbItems();

      /**
       * roleKey => Ex: DG
       * roleValue => Ex: ['ABSENCE', .....]
       */
      if (matchingEntry) {
        const [roleKey, roleValue] = matchingEntry;
        this.validationRessources = roleValue;
      } else {
        console.warn(`Aucun rôle trouvé pour ${this.paramType}`);
      }
      
      this.permissionsService.loadPermissions(this.paramType && this.validationRessources && this.validationRessources.length > 0 ? this.validationRessources : []);

      this.onLoadInitalDatas(this.initialEvent, this.dashboardRoute);
    });
  }
  
  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: 'Validation', active: false },
      { label: this.title, active: true },
    ];
  }

  onFilter($event, route:string) {
    this.datas = [];
    this.isLoading = true;
    this.filterService.search($event, `validation/${route}`, this.token.agent).subscribe({
      next: (res) => {
        this.datas = res;
        this.isLoading = false;
      },error:(error) => {
        this.isLoading = false;
        console.error(error)
      },
    })
  }

  onLoadInitalDatas($event, route: string) {
    this.isLoading = true;
    this.widgetList = [];
    this.filterService.dashboard($event, route, this.token.agent).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.widget = res.widget;

        this.widgetList = Object.entries(this.widget).map(([key, value]) => {
          const found = ValidationsConstants.find(v => v.key === key);          
          return {
            dataKey: found?.value || key,
            originalLabel: key,
            label: found?.title || this.formatLabel(key),
            value: value,
            permissions: found?.permissions || [],
          };
        });

        this.onFilter($event, this.validationRoute);
      },
      error: (error) => {
        this.isLoading = false;
        console.error(error);
      },
    });
  }

  /**
   * Vérifie si l'utilisateur possède au moins une des permissions requises pour afficher un widget de validation.
   * 
   * Cette méthode implémente une logique "OR" pour les permissions, contrairement à ngxPermissionsOnly
   * qui nécessite toutes les permissions (logique "AND").
   * 
   * @param {string[]} permissions - Liste des permissions requises pour afficher le widget
   * @returns {boolean} - `true` si l'utilisateur a au moins une permission ou si aucune permission n'est requise, `false` sinon
   * 
   * @example
   * // Widget avec permissions multiples - l'utilisateur doit avoir au moins une de ces permissions
   * const widgetPermissions = ['ABSENCE', 'ABSENCE_CONSEIL', 'ABSENCE_COORDINATION'];
   * if (this.hasAnyPermission(widgetPermissions)) {
   *   // Afficher le widget
   * }
   * 
   * @example  
   * // Widget sans permissions - toujours affiché
   * const publicWidget = [];
   * if (this.hasAnyPermission(publicWidget)) {
   *   // Toujours true, widget public
   * }
   * 
   * @since 1.0.0
   * @author Votre nom
   * @see this.validationRessources - Contient les permissions de l'utilisateur actuel
   */
  hasAnyPermission(permissions: string[]): boolean {
    // Si aucune permission n'est requise, afficher le widget
    if (!permissions || permissions.length === 0) return true;
    
    // Vérifier si l'utilisateur a au moins une des permissions
    return permissions.some(permission => {
      return this.validationRessources.includes(permission);
    });
  }

  onDisplayData(dataKey:string, value: number, label:string, originalLabel:string) {

    if(value === 0) {
      Swal.fire({
        icon: 'info',
        title: 'Validation',
        html: `Pas de <span class="text-primary fw-bold text-uppercase"> [ ${label} ]</span> à valider`,
      });
      return;
    } else {
      this.datas = []
      this.initialEvent.type = dataKey;
      // this.onFilter(this.initialEvent, this.validationRoute);      
      this.filterService.search(this.initialEvent, `validation/${this.validationRoute}`, this.token.agent).subscribe({
        next: (res) => {
          this.datas = res.data;
          if(this.datas.length > 0) {
            const modalRef = this.modalService.open(ValidationModalComponent, {
              size: 'xl', centered: true, animation: true, backdrop: 'static', windowClass:'xxl-modal'
            })
            modalRef.componentInstance.modalRefTitle = label;
            modalRef.componentInstance.modalRefDatas = this.datas;
            modalRef.componentInstance.modalRefServiceKey = originalLabel;
            modalRef.result.then((result: any) => {
              this.onLoadInitalDatas(this.initialEvent, this.dashboardRoute);
            }, (reason) => {});
          }
          this.isLoading = false;
        },error:(error) => {
          this.isLoading = false;
          console.error(error)
        },
      })
      
    }

  }

  /**
   * Retourne le label lisible à partir de la clé d’enum
   */
  private getValidationLabel(key: keyof typeof ValidationEnum): string {
    return ValidationEnum[key];
  }

  private getValidationApiRoute(key: keyof typeof ValidationApiRouteEnum): string {
    return ValidationApiRouteEnum[key];
  }
  
  private getDashboardApiRoute(key: keyof typeof DashboardRouteEnum): string {
    return DashboardRouteEnum[key];
  }

  private formatLabel(key: string): string {
    // Ajoute un espace avant chaque majuscule sauf la première lettre
    return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim();
  }

  /**
   * Retourne la clé d’enum à partir du label lisible
   */
  private getValidationKey(label: string): keyof typeof ValidationEnum | undefined {
    return ValidationLabelToKey[label];
  }
}
