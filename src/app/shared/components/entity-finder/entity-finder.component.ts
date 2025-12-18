import {environment} from '@env/environment';
import {HttpClient} from '@angular/common/http';
import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-entity-finder',
  templateUrl: './entity-finder.component.html',
  styleUrls: ['./entity-finder.component.scss']
})
export class EntityFinderComponent implements OnInit {

  @Input() class = null;
  @Input() groups = ['default'];
  @Input() namespace = '';
  @Input() name = 'name';
  @Input() required = false;
  @Input() enabled = true;
  @Input() disabledMessage = 'Désactivé';
  @Input() filterBy: any;
  @Input() label?: any;
  @Input() placeholder = 'Rechercher un élément';
  @Output() uuid = new EventEmitter();
  @Input() disabled = false;
  @Input() params = [];
  @Input() selected;
  token: string;
  user: any;

  private request = null;
  public results = [];
  public isTyping = false;
  public isSearching = false;
  public url = environment.serverUrl;
  public publicUrl = environment.publicUrl;

  constructor(
    private http: HttpClient,
    private emitter: EmitterService,
    private tokenService: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.user = this.tokenService.getDataToken() ? this.tokenService.getDataToken().role : null;
  }

  search($event) {
    const value = $event.target.value;
    
    this.isTyping = true;
    if (value.trim === '') {
      this.isTyping = false;
      return;
    }
    const body = {namespace: this.namespace, class: this.class, groups: this.groups, value: value, params: this.params};
    this.isTyping = false;
    this.isSearching = true;
    this.emitter.disallowLoading();
    const user = this.tokenService.getDataToken() ? this.tokenService.getDataToken().role : null;
    if (user) { this.token = this.tokenService.getDataToken().token;}
    const headers = { 'Authorization': `Bearer ${this.token}`};
    this.request =  this.http.post(this.url + '/secure/extra/shared/', body, { headers }).subscribe((res: any) => {
      this.isSearching = false;
      if (res.status === 'success') {
        this.results = res.data;
      }
    }, (error: any) => {
      this.isSearching = false;
    });
  }

  select(entity) {
    this.results = [];
    this.selected = entity;
    this.uuid.emit(entity.uuid);
  }

  clear() {
    this.uuid.emit(null);
    this.selected = null;
    this.results = [];
  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 20) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }
}

