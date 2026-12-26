import{F as Kv,N as JI,Rt as lg,St as dv,T as Go,an as tu,c as Aw,n as Be,nn as sh,ot as Yv,pn as xI,pt as ah,rt as Y,st as Z,u as C,v as Ei,x as GE}from"./main-MIN7YAVB.js";import{a as Mn,f as kt,i as Cn,l as Zt,n as An,o as Vn,r as Be$1,s as Wt,t as $t,u as bn}from"./chunk-Cft6tuF9.js";import{i as xi,n as ai}from"./chunk-BJHyWw1l.js";import{t as ii}from"./chunk-e54es5Sw.js";var I=[{name:`pagination.component.ts`,code:`import { Component, OnInit, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DatePipe, formatDate } from '@angular/common';
import { CoreComponent, PaginationComponent as GtPaginationComponent, TableConfig } from '@angular-generic-table/core';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { SOURCE_TABS } from './_source';

@Component({
  selector: 'docs-pagination',
  templateUrl: './pagination.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CoreComponent, GtPaginationComponent, ReactiveFormsModule, TabsComponent],
})
export class PaginationComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  paginationForm = this.fb.group({
    length: [10],
    search: [''],
  });

  loading = signal(true);
  searchValue = signal<string | null>(null);
  data = signal<any[]>([]);
  tableConfig = signal<TableConfig>({});

  SNIPPETS = SOURCE_TABS;

  ngOnInit(): void {
    this.http.get<{ data: any[] }>('https://private-730c61-generictable.apiary-mock.com/data').subscribe((res) => {
      this.data.set(res.data);
      this.loading.set(false);
    });

    this.paginationForm.get('length')?.valueChanges.subscribe((length) => {
      this.tableConfig.set({
        ...this.tableConfig(),
        pagination: { ...this.tableConfig().pagination, length: +(length || 0) },
      });
    });
    this.paginationForm.get('search')?.valueChanges.subscribe((value) => {
      this.searchValue.set(value);
    });

    this.tableConfig.set({
      class: 'table text-nowrap',
      columns: {
        first_name: { sortable: true },
        last_name: { sortable: true },
        gender: { sortable: true },
        birthday: {
          sortable: true,
          class: 'text-end justify-content-end',
          search: (row, column) => formatDate(row[column], 'longDate', 'en'),
          transform: { pipe: DatePipe, args: ['longDate'] },
        },
      },
      pagination: { length: this.paginationForm.get('length')?.value || 0 },
    });
  }
}
`,language:`typescript`},{name:`pagination.component.html`,code:`<form [formGroup]="paginationForm">
  <div class="row gy-3">
    <div class="form-group col-12 col-sm-auto">
      <label for="length_input">Number of rows</label>
      <input id="length_input" formControlName="length" type="number" class="form-control" min="0" />
    </div>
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
    #table
  >
    <div class="table-loading gt-skeleton-loader"></div>
    <div class="table-no-data alert alert-info mt-3">Table is empty</div>
  </angular-generic-table>
</div>
<angular-generic-table-pagination [table]="table"></angular-generic-table-pagination>
<docs-tabs [content]="SNIPPETS"></docs-tabs>`,language:`xml`}];var Q=(()=>{class s{constructor(){this.fb=C(bn),this.http=C(Be),this.paginationForm=this.fb.group({length:[10],search:[``]}),this.loading=Go(!0),this.searchValue=Go(null),this.data=Go([]),this.tableConfig=Go({}),this.SNIPPETS=I}ngOnInit(){this.http.get(`https://private-730c61-generictable.apiary-mock.com/data`).subscribe(t=>{this.data.set(t.data),this.loading.set(!1)}),this.paginationForm.get(`length`)?.valueChanges.subscribe(t=>{this.tableConfig.set(Y(Z({},this.tableConfig()),{pagination:Y(Z({},this.tableConfig().pagination),{length:+(t||0)})}))}),this.paginationForm.get(`search`)?.valueChanges.subscribe(t=>{this.searchValue.set(t)}),this.tableConfig.set({class:`table text-nowrap`,columns:{first_name:{sortable:!0},last_name:{sortable:!0},gender:{sortable:!0},birthday:{sortable:!0,class:`text-end justify-content-end`,search:(t,e)=>lg(t[e],`longDate`,`en`),transform:{pipe:Aw,args:[`longDate`]}}},pagination:{length:this.paginationForm.get(`length`)?.value||0}})}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=GE({type:s,selectors:[[`docs-pagination`]],decls:18,vars:7,consts:[[`table`,``],[3,`formGroup`],[1,`row`,`gy-3`],[1,`form-group`,`col-12`,`col-sm-auto`],[`for`,`length_input`],[`id`,`length_input`,`formControlName`,`length`,`type`,`number`,`min`,`0`,1,`form-control`],[`for`,`search_input`],[`id`,`search_input`,`formControlName`,`search`,`type`,`text`,1,`form-control`],[1,`mx-n3`,`mx-sm-0`,`my-3`,`overflow-auto`],[3,`data`,`config`,`search`,`loading`],[1,`table-loading`,`gt-skeleton-loader`],[1,`table-no-data`,`alert`,`alert-info`,`mt-3`],[3,`table`],[3,`content`]],template:function(e,a){if(e&1&&(Ei(0,`form`,1)(1,`div`,2)(2,`div`,3)(3,`label`,4),JI(4,`Number of rows`),tu(),Ei(5,`input`,5),Yv(),tu()(),Ei(6,`div`,3)(7,`label`,6),JI(8,`Search`),tu(),Ei(9,`input`,7),Yv(),tu()()()(),Ei(10,`div`,8)(11,`angular-generic-table`,9,0),ah(13,`div`,10),Ei(14,`div`,11),JI(15,`Table is empty`),tu()()(),ah(16,`angular-generic-table-pagination`,12)(17,`docs-tabs`,13)),e&2){let O=xI(12);sh(`formGroup`,a.paginationForm),dv(5),Kv(),dv(4),Kv(),dv(2),sh(`data`,a.data())(`config`,a.tableConfig())(`search`,a.searchValue())(`loading`,a.loading()),dv(5),sh(`table`,O),dv(),sh(`content`,a.SNIPPETS)}},dependencies:[ai,xi,Mn,An,Be$1,Wt,Cn,Vn,kt,$t,Zt,ii],encapsulation:2,changeDetection:1})}}return s})();export{Q as PaginationComponent};