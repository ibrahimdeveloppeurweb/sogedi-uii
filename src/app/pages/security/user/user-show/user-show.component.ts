import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { User } from '@core/models/security/user';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { UserService } from '@core/services/security/user.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';
import { UserAddComponent } from '../user-add/user-add.component';
import { environment } from '@env/environment';

@Component({
  selector: 'app-user-show',
  templateUrl: './user-show.component.html',
  styleUrl: './user-show.component.scss'
})
export class UserShowComponent implements OnInit {
  user: User;
  currentUser: any;
  isLoading: boolean = false;
  publicUrl = environment.publicUrl;

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private modaleService: NgbModal,
    private userService: UserService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getUserData();
  }

  goBack() {
    this.location.back();
  }

  getUserData() {
    this.isLoading = true;
    this.userService.show(this.route.snapshot.params['id']).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.user = res;
      }, error:(err) => {
        this.isLoading = false;
      },
    })
  }
  
  onEdit(user: User) {
    this.openModal(UserAddComponent, 'lg', true, 'static', false, false, '', { edit: true, user: user })
  }

  unLooked(user: User) {
    let data = {"email": user.email}
    this.userService.unLooked(data).subscribe(
      res => {
        if (res.status === 'success') {
          this.getUserData()
        }
      }, error => { }
    );
  }
  
  onDelete(user: User) {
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
        const deletion = this.userService.delete(user.uuid).subscribe((res) => {
          if (res.status === 'success') {
            this.goBack()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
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
        this.getUserData();
      }
    }, (reason) => {});
  }

}
