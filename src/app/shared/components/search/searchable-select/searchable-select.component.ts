import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ControlContainer, FormGroup } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { environment } from '@env/environment';
import { concat, Observable, of, pipe, Subject, throwError } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap, tap, map, filter } from 'rxjs/operators';

@Component({
  selector: 'app-searchable-select',
  templateUrl: './searchable-select.component.html',
  styleUrls: ['./searchable-select.component.scss']
})
export class SearchableSelectComponent implements OnInit {

  datas$: Observable<any>;
  dataLoading = false;
  searchInput$ = new Subject<string>();
  selectedValue: any;
  minLengthTerm = 1;

  defaultBindLabel = "title"
  defaultBindValue = "id"
  defaultMultiple = true
  defaultGroups = ['default']

  public form: FormGroup;
  @Output() onSearch = new EventEmitter<string>();

  @Input() multiple: boolean = this.defaultMultiple
  @Input() controlName: string
  @Input() namespace: string
  @Input() groups: string[] = this.defaultGroups
  @Input() class = null;

  @Input() bindLabel: string = this.defaultBindLabel
  @Input() bindValue: string = this.defaultBindValue

  token: string;
  user: any;

  public url = environment.serverUrl;
  public publicUrl = environment.publicUrl;

  constructor(
    private controlContainer: ControlContainer,
    private http: HttpClient,
    private emitter: EmitterService,
    private tokenService: TokenStorageService,
  ) {
    this.searchInput$.subscribe((value) => this.onSearch.emit(value))
  }

  ngOnInit() {
    this.loadDatas()
    this.form = <FormGroup>this.controlContainer.control;
  }

  trackByFn(item: any) {
    type ObjectKey = keyof typeof item;
    const key = 'id' as ObjectKey;
    return item[key];
  }

  loadDatas() {
    this.groups = this.groups == null ? this.defaultGroups : this.groups
    this.datas$ = concat(
      of([]), // default items
      this.searchInput$.pipe(
        filter(res => {
          return res !== null && res.length >= this.minLengthTerm
        }),
        distinctUntilChanged(),
        debounceTime(800),
        tap(() => {
          this.emitter.disallowLoading(),
          this.dataLoading = true
        }),
        switchMap(term => {
          const body = { namespace: this.namespace, class: this.class, groups: this.groups, value: term, params: [] };
          const user = this.tokenService.getDataToken() ? this.tokenService.getDataToken().role : null;
          if (user) { this.token = this.tokenService.getDataToken().token; }
          const headers = { 'Authorization': `Bearer ${this.token}` };
          return this.http.post(this.url + '/secure/extra/shared/', body, { headers }).pipe(
            map<any, any>(data => data.data),
            catchError(() => of([])), // empty list on error
            tap(() => {
              this.dataLoading = false
              this.emitter.allowLoading();
            })
          )
        })
      )
    );

  }
}
