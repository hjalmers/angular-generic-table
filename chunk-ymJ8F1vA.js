import{n as ai,r as ui}from"./chunk-BJHyWw1l.js";import{Ct as fI,L as MC,Lt as lI,N as JI,R as MI,St as dv,T as Go,Tt as fh,V as NI,Wt as mh,an as tu,in as th,nn as sh,pt as ah,v as Ei,x as GE}from"./main-MIN7YAVB.js";import{t as ii}from"./chunk-e54es5Sw.js";var S=[{name:`horizontal-table.component.ts`,code:`import { Component, OnInit, signal, TemplateRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { CoreComponent, GtDeltaComponent, TableConfig } from '@angular-generic-table/core';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { SOURCE_TABS } from './_source';

@Component({
  selector: 'docs-horizontal-table',
  template: \`
    <button class="btn btn-outline-primary" (click)="simulateLoad()">Simulate load</button>
    <button class="btn btn-outline-danger mx-3" (click)="empty()">Empty</button>
    <button class="btn btn-outline-primary" (click)="load()">Reset</button>
    <div class="overflow-auto">
      <angular-generic-table [data]="data()" [config]="config()" [loading]="loading()">
        <div class="table-loading gt-skeleton-loader"></div>
        <div class="table-no-data alert alert-info mt-3">Table is empty</div>
      </angular-generic-table>
    </div>
    <ng-template #feelings let-row="row" let-col="col">
      @switch (row[col.key]) {
        @case ('thrilled') {
          \u{1F600}
        }
        @case ('positive') {
          \u{1F642}
        }
        @case ('neutral') {
          \u{1F610}
        }
        @case ('negative') {
          \u{1F62D}
        }
      }
    </ng-template>
    <ng-template #delta let-data="data" let-index="index">
      <gt-delta [index]="index" [data]="data"></gt-delta>
    </ng-template>
    <ng-template #deltaIndex let-data="data" let-index="index">
      <gt-delta [index]="index" [baseIndex]="0" [data]="data"></gt-delta>
    </ng-template>
    <docs-tabs [content]="SNIPPETS"></docs-tabs>
  \`,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CoreComponent, GtDeltaComponent, TabsComponent],
})
export class HorizontalTableComponent implements OnInit {
  @ViewChild('feelings', { static: true }) feelings: TemplateRef<any> | undefined;
  @ViewChild('delta', { static: true }) delta: TemplateRef<any> | undefined;
  @ViewChild('deltaIndex', { static: true }) deltaIndex: TemplateRef<any> | undefined;

  loading = signal(false);
  config = signal<TableConfig>({});
  data = signal<any>([]);

  ngOnInit(): void {
    this.config.set({
      stickyHeaders: { row: true },
      mobileLayout: true,
      rows: {
        year: { class: 'text-end', header: false },
        value: { class: 'text-end' },
        delta: { header: 'Delta %', templateRef: this.delta, class: 'text-end' },
        deltaIndex: { header: 'Since inception %', templateRef: this.deltaIndex, class: 'text-end' },
        feeling: { templateRef: this.feelings, class: 'text-end' },
      },
    });
    this.load();
  }

  simulateLoad(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }

  empty(): void {
    this.data.set([]);
  }

  load(): void {
    this.data.set([
      { year: '2017', value: 50, feeling: 'neutral' },
      { year: '2018', value: 75, feeling: 'positive' },
      { year: '2019', value: 100, feeling: 'thrilled' },
      { year: '2020', value: 250, feeling: 'thrilled' },
      { year: '2021', value: 50, feeling: 'negative' },
    ]);
  }

  SNIPPETS = SOURCE_TABS;
}
`,language:`typescript`}];var E=[`feelings`];var R=[`delta`];var I=[`deltaIndex`];function w(e,a){e&1&&JI(0,` 😀 `)}function k(e,a){e&1&&JI(0,` 🙂 `)}function z(e,a){e&1&&JI(0,` 😐 `)}function H(e,a){e&1&&JI(0,` 😭 `)}function O(e,a){if(e&1&&lI(0,w,1,0)(1,k,1,0)(2,z,1,0)(3,H,1,0),e&2){let i,t=a.row,n=a.col;fI((i=t[n.key])===`thrilled`?0:i===`positive`?1:i===`neutral`?2:i===`negative`?3:-1)}}function P(e,a){if(e&1&&ah(0,`gt-delta`,10),e&2){let i=a.data,t=a.index;sh(`index`,t)(`data`,i)}}function N(e,a){if(e&1&&ah(0,`gt-delta`,11),e&2){let i=a.data,t=a.index;sh(`index`,t)(`baseIndex`,0)(`data`,i)}}var F=(()=>{class e{constructor(){this.loading=Go(!1),this.config=Go({}),this.data=Go([]),this.SNIPPETS=S}ngOnInit(){this.config.set({stickyHeaders:{row:!0},mobileLayout:!0,rows:{year:{class:`text-end`,header:!1},value:{class:`text-end`},delta:{header:`Delta %`,templateRef:this.delta,class:`text-end`},deltaIndex:{header:`Since inception %`,templateRef:this.deltaIndex,class:`text-end`},feeling:{templateRef:this.feelings,class:`text-end`}}}),this.load()}simulateLoad(){this.loading.set(!0),setTimeout(()=>this.loading.set(!1),2e3)}empty(){this.data.set([])}load(){this.data.set([{year:`2017`,value:50,feeling:`neutral`},{year:`2018`,value:75,feeling:`positive`},{year:`2019`,value:100,feeling:`thrilled`},{year:`2020`,value:250,feeling:`thrilled`},{year:`2021`,value:50,feeling:`negative`}])}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=GE({type:e,selectors:[[`docs-horizontal-table`]],viewQuery:function(t,n){if(t&1&&mh(E,7)(R,7)(I,7),t&2){let l;MI(l=NI())&&(n.feelings=l.first),MI(l=NI())&&(n.delta=l.first),MI(l=NI())&&(n.deltaIndex=l.first)}},decls:18,vars:4,consts:[[`feelings`,``],[`delta`,``],[`deltaIndex`,``],[1,`btn`,`btn-outline-primary`,3,`click`],[1,`btn`,`btn-outline-danger`,`mx-3`,3,`click`],[1,`overflow-auto`],[3,`data`,`config`,`loading`],[1,`table-loading`,`gt-skeleton-loader`],[1,`table-no-data`,`alert`,`alert-info`,`mt-3`],[3,`content`],[3,`index`,`data`],[3,`index`,`baseIndex`,`data`]],template:function(t,n){t&1&&(Ei(0,`button`,3),fh(`click`,function(){return n.simulateLoad()}),JI(1,`Simulate load`),tu(),Ei(2,`button`,4),fh(`click`,function(){return n.empty()}),JI(3,`Empty`),tu(),Ei(4,`button`,3),fh(`click`,function(){return n.load()}),JI(5,`Reset`),tu(),Ei(6,`div`,5)(7,`angular-generic-table`,6),ah(8,`div`,7),Ei(9,`div`,8),JI(10,`Table is empty`),tu()()(),th(11,O,4,1,`ng-template`,null,0,MC)(13,P,1,2,`ng-template`,null,1,MC)(15,N,1,3,`ng-template`,null,2,MC),ah(17,`docs-tabs`,9)),t&2&&(dv(7),sh(`data`,n.data())(`config`,n.config())(`loading`,n.loading()),dv(10),sh(`content`,n.SNIPPETS))},dependencies:[ai,ui,ii],encapsulation:2,changeDetection:1})}}return e})();export{F as HorizontalTableComponent};