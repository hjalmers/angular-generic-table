import{n as ai}from"./chunk-BJHyWw1l.js";import{N as JI,St as dv,T as Go,Tt as fh,an as tu,f as CI,nn as sh,nt as Ul,o as $l,pn as xI,pt as ah,rn as su,v as Ei,x as GE}from"./main-MIN7YAVB.js";import{t as ii}from"./chunk-e54es5Sw.js";var h=[{name:`row-hover-click.component.ts`,code:`import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CoreComponent, GtRowClickEvent, GtRowActiveEvent, TableConfig } from '@angular-generic-table/core';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { SOURCE_TABS } from './_source';

@Component({
  selector: 'docs-row-hover-click',
  template: \`
    <div class="overflow-auto">
      <button class="btn btn-outline-primary me-3" (click)="tableRef.activateRow(1)">Mark second row as active</button>
      <button class="btn btn-outline-primary" (click)="tableRef.activateRow(null)">Remove active state</button>
      <angular-generic-table
        [data]="data"
        [config]="config"
        (rowClick)="onRowClick($event)"
        (rowActive)="onRowHover($event)"
        #tableRef
      ></angular-generic-table>
    </div>
    {{ clicked() }}
    <docs-tabs [content]="SNIPPETS"></docs-tabs>
  \`,
  styles: [
    \`
      :host ::ng-deep .gt-active {
        --bs-table-bg-state: var(--bs-highlight-bg);
      }
    \`,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CoreComponent, TabsComponent],
})
export class RowHoverClickComponent {
  clicked = signal('');
  data = [
    { firstName: 'Peter', lastName: 'Parker', gender: 'male', favoriteFood: 'Pasta' },
    { firstName: 'Mary Jane', lastName: 'Watson', gender: 'female', favoriteFood: 'Pizza' },
  ];
  config: TableConfig = {
    columns: { firstName: {}, lastName: {}, gender: {}, favoriteFood: {} },
    rowClick: true,
    activateRowOnHover: true,
  };

  onRowClick(event: GtRowClickEvent) {
    console.log('row clicked', event);
    this.clicked.set(\`clicked row number: \${event.index}\`);
  }
  onRowHover(event: GtRowActiveEvent) {
    console.log('row hovered', event);
  }

  SNIPPETS = SOURCE_TABS;
}
`,language:`typescript`}];var D=(()=>{class o{constructor(){this.clicked=Go(``),this.data=[{firstName:`Peter`,lastName:`Parker`,gender:`male`,favoriteFood:`Pasta`},{firstName:`Mary Jane`,lastName:`Watson`,gender:`female`,favoriteFood:`Pizza`}],this.config={columns:{firstName:{},lastName:{},gender:{},favoriteFood:{}},rowClick:!0,activateRowOnHover:!0},this.SNIPPETS=h}onRowClick(t){console.log(`row clicked`,t),this.clicked.set(`clicked row number: ${t.index}`)}onRowHover(t){console.log(`row hovered`,t)}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=GE({type:o,selectors:[[`docs-row-hover-click`]],decls:9,vars:4,consts:[[`tableRef`,``],[1,`overflow-auto`],[1,`btn`,`btn-outline-primary`,`me-3`,3,`click`],[1,`btn`,`btn-outline-primary`,3,`click`],[3,`rowClick`,`rowActive`,`data`,`config`],[3,`content`]],template:function(i,n){if(i&1){let w=CI();Ei(0,`div`,1)(1,`button`,2),fh(`click`,function(){$l(w);let e=xI(6);return Ul(e.activateRow(1))}),JI(2,`Mark second row as active`),tu(),Ei(3,`button`,3),fh(`click`,function(){$l(w);let e=xI(6);return Ul(e.activateRow(null))}),JI(4,`Remove active state`),tu(),Ei(5,`angular-generic-table`,4,0),fh(`rowClick`,function(e){return n.onRowClick(e)})(`rowActive`,function(e){return n.onRowHover(e)}),tu()(),JI(7),ah(8,`docs-tabs`,5)}i&2&&(dv(5),sh(`data`,n.data)(`config`,n.config),dv(2),su(` `,n.clicked(),` `),dv(),sh(`content`,n.SNIPPETS))},dependencies:[ai,ii],styles:[`[_nghost-%COMP%]     .gt-active{--%NS%bs-table-bg-state: var(--%NS%bs-highlight-bg)}`],changeDetection:1})}}return o})();export{D as RowHoverClickComponent};