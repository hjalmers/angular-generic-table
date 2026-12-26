import{F as Kv,N as JI,Rt as lg,S as Gg,St as dv,T as Go,Tt as fh,an as tu,c as Aw,n as Be,nn as sh,ot as Yv,pn as xI,pt as ah,rt as Y,st as Z,tt as Ug,u as C,v as Ei,w as Gn,x as GE,xn as zg}from"./main-MIN7YAVB.js";import{a as Mn,i as Cn,l as Zt,n as An,o as Vn,r as Be$1,t as $t,u as bn}from"./chunk-Cft6tuF9.js";import{i as xi,n as ai,t as Vn$1}from"./chunk-BJHyWw1l.js";import{t as ii}from"./chunk-e54es5Sw.js";var j=[{name:`server-side-pagination.component.ts`,code:`import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, formatDate } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import {
  CoreComponent,
  GtPageChangeEvent,
  GtPaginationInfo,
  GtSortEvent,
  GtSortOrder,
  PaginationComponent,
  TableConfig,
  sortOrderToParams,
} from '@angular-generic-table/core';
import { BehaviorSubject } from 'rxjs';
import { shareReplay, switchMap, tap } from 'rxjs/operators';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { SOURCE_TABS } from './_source';

interface LazyLoadingData {
  birthday: string;
  email: string;
  favorite_color: string;
  first_name: string;
  gender: string;
  id: number;
  last_name: string;
}

interface LazyLoadingResponse {
  data: Array<LazyLoadingData>;
  paging: GtPaginationInfo;
  sorting: GtSortOrder<LazyLoadingData>;
}

@Component({
  selector: 'docs-lazy-loading',
  templateUrl: './server-side-pagination.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CoreComponent, PaginationComponent, ReactiveFormsModule, TabsComponent],
})
export class ServerSidePaginationComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  paginationForm = this.fb.group({ search: [''] });
  searchValue = signal<string | null>(null);

  loading = signal(true);
  data = signal<Array<LazyLoadingData>>([]);
  pagingInfo = signal<GtPaginationInfo | null>(null);
  sorting = signal<GtSortOrder<LazyLoadingData>>([]);
  tableConfig = signal<TableConfig<LazyLoadingData>>({});

  private requestParams$ = new BehaviorSubject({ page: 1, page_size: 10, sort_by: '+id' });

  SNIPPETS = SOURCE_TABS;

  ngOnInit(): void {
    this.paginationForm.get('search')?.valueChanges.subscribe((value) => {
      this.searchValue.set(value);
    });

    this.requestParams$
      .pipe(
        tap(() => this.loading.set(true)),
        switchMap((params) =>
          this.http.get<LazyLoadingResponse>('https://private-a6da3-generictableapi.apiary-mock.com/data', { params }),
        ),
        shareReplay(1),
      )
      .subscribe((res) => {
        this.data.set(res.data);
        this.pagingInfo.set(res.paging);
        this.sorting.set(res.sorting);
        this.loading.set(false);
      });

    this.tableConfig.set({
      class: 'table text-nowrap',
      columns: {
        id: { sortable: true },
        first_name: {},
        last_name: { sortable: true },
        gender: { sortable: true },
        birthday: {
          class: 'text-end justify-content-end',
          search: (row, column) => formatDate(row[column], 'longDate', 'en'),
          transform: { pipe: DatePipe, args: ['longDate'] },
        },
        favorite_color: { hidden: true },
        email: { hidden: true },
      },
      pagination: { length: 10 },
    });
  }

  onPageChange(event: GtPageChangeEvent): void {
    const current = { ...this.requestParams$.value };
    if (current.page !== event.index + 1) {
      this.requestParams$.next({ ...current, page: event.index + 1 });
    }
  }

  onSortOrderChange(event: GtSortEvent): void {
    const sort_by = sortOrderToParams([...event.currentSortOrder]);
    const current = { ...this.requestParams$.value };
    if (current.sort_by !== sort_by) {
      this.requestParams$.next({ ...current, page: 1, sort_by });
    }
  }
}
`,language:`typescript`},{name:`server-side-pagination.component.html`,code:`<form [formGroup]="paginationForm">
  <div class="row gy-3">
    <div class="form-group col-12 col-sm-auto">
      <label for="search_input">Search</label>
      <input id="search_input" formControlName="search" type="text" class="form-control" />
    </div>
  </div>
</form>
<div class="mx-n3 mx-sm-0 my-3 overflow-auto">
  <angular-generic-table
    [data]="data()"
    [config]="tableConfig()"
    [search]="searchValue()"
    [loading]="loading()"
    [pagingInfo]="pagingInfo()"
    [sortOrder]="sorting()"
    (pageChange)="onPageChange($event)"
    (columnSort)="onSortOrderChange($event)"
    #table
  >
    <div class="table-loading gt-skeleton-loader"></div>
    <div class="table-no-data alert alert-info mt-3">Table is empty</div>
  </angular-generic-table>
</div>
<angular-generic-table-pagination [table]="table"></angular-generic-table-pagination>
<docs-tabs [content]="SNIPPETS"></docs-tabs>`,language:`xml`}];var ne=(()=>{class g{constructor(){this.fb=C(bn),this.http=C(Be),this.paginationForm=this.fb.group({search:[``]}),this.searchValue=Go(null),this.loading=Go(!0),this.data=Go([]),this.pagingInfo=Go(null),this.sorting=Go([]),this.tableConfig=Go({}),this.requestParams$=new Gn({page:1,page_size:10,sort_by:`+id`}),this.SNIPPETS=j}ngOnInit(){this.paginationForm.get(`search`)?.valueChanges.subscribe(e=>{this.searchValue.set(e)}),this.requestParams$.pipe(zg(()=>this.loading.set(!0)),Gg(e=>this.http.get(`https://private-a6da3-generictableapi.apiary-mock.com/data`,{params:e})),Ug(1)).subscribe(e=>{this.data.set(e.data),this.pagingInfo.set(e.paging),this.sorting.set(e.sorting),this.loading.set(!1)}),this.tableConfig.set({class:`table text-nowrap`,columns:{id:{sortable:!0},first_name:{},last_name:{sortable:!0},gender:{sortable:!0},birthday:{class:`text-end justify-content-end`,search:(e,t)=>lg(e[t],`longDate`,`en`),transform:{pipe:Aw,args:[`longDate`]}},favorite_color:{hidden:!0},email:{hidden:!0}},pagination:{length:10}})}onPageChange(e){let t=Z({},this.requestParams$.value);t.page!==e.index+1&&this.requestParams$.next(Y(Z({},t),{page:e.index+1}))}onSortOrderChange(e){let t=Vn$1([...e.currentSortOrder]),n=Z({},this.requestParams$.value);n.sort_by!==t&&this.requestParams$.next(Y(Z({},n),{page:1,sort_by:t}))}static{this.ɵfac=function(t){return new(t||g)}}static{this.ɵcmp=GE({type:g,selectors:[[`docs-lazy-loading`]],decls:14,vars:9,consts:[[`table`,``],[3,`formGroup`],[1,`row`,`gy-3`],[1,`form-group`,`col-12`,`col-sm-auto`],[`for`,`search_input`],[`id`,`search_input`,`formControlName`,`search`,`type`,`text`,1,`form-control`],[1,`mx-n3`,`mx-sm-0`,`my-3`,`overflow-auto`],[3,`pageChange`,`columnSort`,`data`,`config`,`search`,`loading`,`pagingInfo`,`sortOrder`],[1,`table-loading`,`gt-skeleton-loader`],[1,`table-no-data`,`alert`,`alert-info`,`mt-3`],[3,`table`],[3,`content`]],template:function(t,n){if(t&1&&(Ei(0,`form`,1)(1,`div`,2)(2,`div`,3)(3,`label`,4),JI(4,`Search`),tu(),Ei(5,`input`,5),Yv(),tu()()()(),Ei(6,`div`,6)(7,`angular-generic-table`,7,0),fh(`pageChange`,function(p){return n.onPageChange(p)})(`columnSort`,function(p){return n.onSortOrderChange(p)}),ah(9,`div`,8),Ei(10,`div`,9),JI(11,`Table is empty`),tu()()(),ah(12,`angular-generic-table-pagination`,10)(13,`docs-tabs`,11)),t&2){let m=xI(8);sh(`formGroup`,n.paginationForm),dv(5),Kv(),dv(2),sh(`data`,n.data())(`config`,n.tableConfig())(`search`,n.searchValue())(`loading`,n.loading())(`pagingInfo`,n.pagingInfo())(`sortOrder`,n.sorting()),dv(5),sh(`table`,m),dv(),sh(`content`,n.SNIPPETS)}},dependencies:[ai,xi,Mn,An,Be$1,Cn,Vn,$t,Zt,ii],encapsulation:2})}}return g})();export{ne as ServerSidePaginationComponent};