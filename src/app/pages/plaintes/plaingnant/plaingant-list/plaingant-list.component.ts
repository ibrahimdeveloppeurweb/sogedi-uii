import { Router } from "@angular/router";
import { environment } from "@env/environment";
import { Component, Input, OnInit } from "@angular/core";
// import { ThemeOptions } from "app/theme-options";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { Plaignant } from "@core/models/plainte/plaignant";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
// import { Globals } from "@theme/shared/utils/globals";
import { FilterService } from "@core/services/other/filter.service";
import { ImportationService } from "@core/services/other/importation.service";
import { PlaignantService } from "@core/services/indemnisation/plaignant.service";
// import { ImportationComponent } from "@theme/shared/components/importation/importation.component";
import { PlaingantAddComponent } from "@pages/plaintes/plaingnant/plaingant-add/plaingant-add.component";
import { UntypedFormGroup,FormBuilder } from "@angular/forms";
import { GlobalComponent } from "src/app/global-component";
import { Subscription } from "rxjs";

@Component({
  selector: "app-plaingant-list",
  templateUrl: "./plaingant-list.component.html",
  styleUrls: ["./plaingant-list.component.scss"]
})
export class PlaingantListComponent implements OnInit {
  //jauge 
  basicRadialbarChart: any;
  gradientCircleChart: any;
  //
  @Input() isChild: boolean = false;
  @Input() plaignants: Plaignant[] = [];
  // @Input() plaignants: [];
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  breadCrumbItems!: Array<{}>;
  isLoading: boolean = false;
  isTableView: boolean = false;
  counts = GlobalComponent.counts;
  columns: any[] = [];
  unsubscribe: Subscription[] = [];
  filterForm!: UntypedFormGroup;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;
  filter: any;
  widget: any;
  indemnisation: any;
  bien: any;
  type = "PLAINGNANT";
  visible = false;

  label = true;
  autre = true;
  labelTitle = "Profession";
  autreTitle = "Domicile";

  etatTitle = "";
  categorieTitle = "";
  nameTitle = "Nom et prénoms";
  userTitle = "Crée le";
  etatRow = [];
  categorieRow = [];

  typeRow = [{ label: "PLAIGNANT", value: "PLAINGNANT" }];
  // userSession = Globals.user;
  event = {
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
    type: "TOUT",
    uuid: null
  };

  count = 0
  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private fb: FormBuilder,
    private modalService: NgbModal,
    private filterService: FilterService,
    private plaignantService: PlaignantService,
    private importationService: ImportationService,
  ) {
    this.plaignants = [];
    this.initFilterForm();
    // this.plaignantService.getList().subscribe(res => {
    //   this.calculeWidget(res)
    //   return this.plaignants = res;
    // }, error => { });
  }

  ngOnInit() {
    this.getPlaignant();
    this.getColumns();

    // Chart Color Data Get Function
    // this._basicRadialbarChart('["--vz-warning"]');
    // this._multipleRadialbarChart('["--vz-primary", "--vz-success", "--vz-secondary", "--vz-info"]');
    // this._customAngleChart('["--vz-primary", "--vz-primary-rgb, 0.65", "--vz-primary-rgb, 0.45", "--vz-primary-rgb, 0.30"]');
    this._gradientCircleChart('["--vz-success"]');
    // this._strokedCircleChart('["--vz-primary"]');
    // this._radialbarsChart('["--vz-success"]');
    // this._semiCircleChart('["--vz-primary"]');
  }

  onFilter() {
    // this.filterService.type = this.type;
    // this.filter = null;
    // this.plaignants = [];
    // this.filterService.search($event, "plainte/plaignant", null).subscribe(
    //   res => {
    //     this.filter = this.filterService.filter;
    //     if (this.type === "PLAINGNANT") {
    //       this.plaignants = res.data;
    //       this.calculeWidget(this.plaignants)
    //       return this.plaignants;
    //     }
    //   },
    //   err => { }
    // );
    this.plaignants = []
    this.filterService.search(this.filterForm.getRawValue(), 'Paramètre',null).subscribe(
    res => {
      this.plaignants = res.data;
      // console.log(res.data,"data");
    }, err => { }
  )
  }
  // onReload() {
  //   this.onFilter(this.event);
  // }
  calculeWidget(items): void {
    this.count = items.length
  }
  onChangeLoad($event) {
    this.type = $event;
    // if ($event === "PLAINGNANT") {
    //   this.plaignants = [];
    //   this.nameTitle = "Nom et prénoms";
    //   this.plaignantService.getList().subscribe(res => {
    //     this.calculeWidget(res)
    //     return this.plaignants = res;
    //   }, error => { }
    //   );
    // }
  }
  // add() {
  //   // this.modalService.dismissAll();
  //   // this.plaignantService.edit = false;
  //   // this.modal(PlaingantAddComponent, "modal-basic-title", "xl", true, "static");
  // }
  showPlaignant(row) {
    // this.router.navigate(["/admin/plaintes/plaignant/show/" + row.uuid]);
  }
  // edit(row) {
  //   // this.plaignantService.setPlaignant(row);
  //   // this.plaignantService.edit = true;
  //   // this.modal(PlaingantAddComponent, "modal-basic-title", "xl", true, "static");
  // }
  delete(item) {
  //   Swal.fire({
  //     title: "",
  //     text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: "Annuler",
  //     confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
  //     confirmButtonColor: "#d33"
  //   }).then(willDelete => {
  //     if (willDelete.dismiss) {
  //     } else {
  //       this.plaignantService.getDelete(item.uuid).subscribe((res: any) => {
  //         if (res.status === "success") {
  //           const index = this.plaignants.findIndex(x => {
  //             return x.uuid === item.uuid;
  //           });
  //           if (index !== -1) {
  //             this.plaignants.splice(index, 1);
  //           }
  //           Swal.fire(
  //             "",
  //             "La suppression a été éffectuée avec succès !",
  //             "success"
  //           );
  //         }
  //       });
  //     }
  //   });
  // }
  // printerPlaignant(row): void {
  //   // this.plaignantService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  // }
  // onPrinter() {
  //   // if (this.type === "PLAINGNANT") {
  //   //   this.plaignantService.getPrinter("LISTE", this.userSession.uuid, this.filter);
  //   // }
  // }
  // onExport() {
  //   // if (this.type === "PLAINGNANT") {
  //   //   this.plaignantService.getExport("LISTE", this.userSession.uuid, this.filter);
  //   // }
  // }
  // onImportation() {
  //   // this.modalService.dismissAll();
  //   // this.importationService.setType(this.type);
  //   // this.modal(ImportationComponent, "modal-basic-title", "md", true, "static");
  // }
  // onModel() {
  //   // if (this.type === "PLAINGNANT") {
  //   //   this.plaignantService.getGenerer();
  //   // }
  // }
  // modal(component, type, size, center, backdrop, style?) {
  //   this.modalService
  //     .open(component, {
  //       windowClass: style,
  //       ariaLabelledBy: type,
  //       size,
  //       centered: center,
  //       backdrop
  //     })
  //     .result.then(
  //       (result: any) => {
  //         if (result == "new" || result == "PLAINGNANT") {
  //           this.plaignantService.getList().subscribe(
  //             res => (this.plaignants = res),
  //             error => { }
  //           );
  //         }
  //       },
  //       reason => { }
  //     );
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  onExport() {
    // this.categorieService.getExport(this.userSession.uuid, this.filter);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }

  onPrinter() {
    // this.categorieService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  onGenerateImportModel(){
    // this.directionService.generateImportModel()
  }

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
  }

  /**
      * Open modal
      * @param content modal content
      */
  add() {
    this.openModal(PlaingantAddComponent, 'xl', true, 'static', false, false, '',  {
      edit: true,
    });
      }
   
     edit(row) {
      this.openModal(PlaingantAddComponent, 'lg', true, 'static', false, false, '',  {
        edit: true,
        categorie: row,
        categorieP: row.categories
      });
           }
  
  //    show(row) {
  //     this.openModal(CategoriePlShowComponent, 'lg', true, 'static', false, false, '',  {
  //       edit: true,
  //       categorie: row,
  //       categorieP: row.categories
  //     });
  // } 
  onResetFilterForm() {
    this.filterForm.reset();
    this.onFilter();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['PLAIGNANT'],
      reference: [null],
      nom: [null],
      domicile: [null],
      dateD: [null],
      dateF: [null],
      ordre: ['ASC'],
      count: [10],
    });
  }

  openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getPlaignant();
      }
    }, (reason) => {});
  }

  getPlaignant(){
    this.plaignantService.index(null, null).subscribe((res:any) => {
      this.plaignants = res.data;
      console.log(this.plaignants);
    })
  }

  onDelete(plaignants: Plaignant) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Enregistrement",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        const deletion = this.plaignantService.delete(plaignants.uuid).subscribe((res) => {
          if (res.status === 'success') {
            this.getPlaignant()
          }
        })
        this.unsubscribe.push(deletion);
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

  }

  getColumns() {
    return this.columns = [
      { name: 'code', dataField: 'code', caption: "Code", datatype: 'string', alignment: "left" },
      { name: 'nom', dataField: 'nom', caption: "Nom et prénoms", datatype: 'string', alignment: "left" },
      { name: 'email', dataField: 'email', caption: "Email", datatype: 'string', alignment: "left" },
      { name: 'contact', dataField: 'contact', caption: "Contact", datatype: 'string', alignment: "left" },
      { name: 'createdAt', dataField: 'createdAt', caption: "Crée le", datatype: 'string', alignment: "left" }
      // { 
      //   dataField: 'libelle', 
      //   caption: "Libellé", 
      //   datatype: 'string', 
      //   alignment: "left" 
      // },
      // {
      //   dataField: 'creation',
      //   caption: "Crée le",
      //   datatype: 'string',
      //   alignment: "left",
      //   calculateCellValue: (row: any) =>
      //     row.createdAt ? `${row.createdAt} ` : '—' 
      // }
    ]
  }

  // Chart Colors Set
  private getChartColorsArray(colors:any) {
    colors = JSON.parse(colors);
    return colors.map(function (value:any) {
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

  /**
 * Basic Radialbar Chart
 */
  // private _basicRadialbarChart(colors:any) {
  //   colors = this.getChartColorsArray(colors);
  //   this.basicRadialbarChart = {
  //     // series: [70],
  //     series: [100],
  //     chart: {
  //         height: 150,
  //         type: "radialBar",
  //     },
  //     plotOptions: {
  //         radialBar: {
  //             hollow: {
  //                 size: "70%",
  //             },
  //         },
  //     },
  //     labels: ["Plaignant"],
  //     colors: ["#F6ED76"]
  //   };
  // }

  /**
 * Gradient Circle Chart
 */
  private _gradientCircleChart(colors:any) {
    colors = this.getChartColorsArray(colors);
    this.gradientCircleChart = {
      series: [100],
      chart: {
          height: 150,
          type: "radialBar",
          toolbar: {
              show: false,
          },
      },
      plotOptions: {
          radialBar: {
              startAngle: -135,
              endAngle: 225,
              hollow: {
                  margin: 0,
                  size: "70%",
                  image: undefined,
                  imageOffsetX: 0,
                  imageOffsetY: 0,
                  position: "front",
              },
              track: {
                  strokeWidth: "67%",
                  margin: 0,
              },
              dataLabels: {
                  show: true,
                  name: {
                      offsetY: -10,
                      show: true,
                      color: "#888",
                      fontSize: "50px",
                  },
                  value: {
                      color: "#111",
                      fontSize: "20px",
                      show: true,
                      offsetY: -7,
                      formatter: function(val) {
                        return val + "%";
                      }
                  },
              },
          },
      },
      fill: {
          type: "gradient",
          gradient: {
              shade: "dark",
              type: "horizontal",
              shadeIntensity: 0.5,
              gradientToColors: colors,
              inverseColors: true,
              opacityFrom: 1,
              opacityTo: 1,
              stops: [0, 100],
          },
      },
      stroke: {
          lineCap: "round",
      },
      labels: [""],
    };
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
