import{n as ai}from"./chunk-BJHyWw1l.js";import{$t as ru,L as MC,N as JI,R as MI,St as dv,T as Go,Tt as fh,V as NI,Wt as mh,_ as Eh,an as tu,cn as wI,f as CI,in as th,nn as sh,nt as Ul,o as $l,p as CL,pt as ah,qt as nu,rn as su,v as Ei,x as GE,yt as ch}from"./main-MIN7YAVB.js";import{t as ii}from"./chunk-e54es5Sw.js";var E=[{name:`custom-templates.component.ts`,code:`import { ChangeDetectionStrategy, Component, OnInit, signal, TemplateRef, ViewChild, input } from '@angular/core';
import { CoreComponent, TableConfig, TableRow, TableColumn } from '@angular-generic-table/core';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { SOURCE_TABS } from './_source';

@Component({
  selector: 'docs-color-cell',
  template: \`
    <div [style.background]="row()[col().key]" style="width: 1.5rem; height: 1.5rem; border-radius: 50%"></div>
  \`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorCellComponent {
  readonly row = input.required<any>();
  readonly col = input.required<{ key: string; value: TableColumn }>();
  readonly index = input.required<number>();
  readonly data = input<any[]>();
  readonly search = input<string | null>(null);
}

@Component({
  selector: 'docs-color-header',
  template: \`<span>&#127912; {{ column().value.header || column().key }}</span>\`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorHeaderComponent {
  readonly column = input.required<{ key: string; value: TableColumn }>();
  readonly sortable = input(false);
  readonly sortOrder = input<any[]>([]);
  readonly search = input<string | null>(null);
}

@Component({
  selector: 'docs-custom-templates',
  template: \`
    <div class="overflow-auto">
      <angular-generic-table [data]="data" [config]="config()"></angular-generic-table>
    </div>
    <ng-template #actions let-row="row" let-col="col" let-index="index">
      <button class="btn btn-outline-primary btn-sm my-sm-n3 text-nowrap" (click)="clickAction(row, col, index)">
        Click me!
      </button>
    </ng-template>
    {{ clicked() }}
    <docs-tabs [content]="SNIPPETS"></docs-tabs>
  \`,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CoreComponent, TabsComponent],
})
export class CustomTemplatesComponent implements OnInit {
  @ViewChild('actions', { static: true }) actions: TemplateRef<any> | undefined;
  clicked = signal('');

  data = [
    { firstName: 'Peter', lastName: 'Parker', gender: 'male', favoriteColor: '#26BFAF', favoriteFood: 'Pasta' },
    { firstName: 'Mary Jane', lastName: 'Watson', gender: 'female', favoriteColor: '#0f0', favoriteFood: 'Pizza' },
  ];
  config = signal<TableConfig>({});

  SNIPPETS = SOURCE_TABS;

  ngOnInit(): void {
    this.config.set({
      columns: {
        firstName: {},
        lastName: {},
        gender: {},
        favoriteColor: { component: ColorCellComponent, headerComponent: ColorHeaderComponent, header: 'Color' },
        favoriteFood: {},
        action: { templateRef: this.actions },
      },
    });
  }

  clickAction(row: TableRow, column: { key: string; value: TableColumn }, index: number): void {
    console.log('clicked row:', row, 'col:', column);
    this.clicked.set(\`clicked row number: \${index}\`);
  }
}
`,language:`typescript`}];var A=[`actions`];function I(t,V){if(t&1){let o=CI();Ei(0,`button`,4),fh(`click`,function(){let n=$l(o),i=n.row,O=n.col,F=n.index,R=wI();return Ul(R.clickAction(i,O,F))}),JI(1,` Click me! `),tu()}}var q=(()=>{class t{constructor(){this.row=CL.required(),this.col=CL.required(),this.index=CL.required(),this.data=CL(),this.search=CL(null)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=GE({type:t,selectors:[[`docs-color-cell`]],inputs:{row:[1,`row`],col:[1,`col`],index:[1,`index`],data:[1,`data`],search:[1,`search`]},decls:1,vars:2,consts:[[2,`width`,`1.5rem`,`height`,`1.5rem`,`border-radius`,`50%`]],template:function(e,n){e&1&&ch(0,`div`,0),e&2&&Eh(`background`,n.row()[n.col().key])},encapsulation:2})}}return t})();var B=(()=>{class t{constructor(){this.column=CL.required(),this.sortable=CL(!1),this.sortOrder=CL([]),this.search=CL(null)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=GE({type:t,selectors:[[`docs-color-header`]],inputs:{column:[1,`column`],sortable:[1,`sortable`],sortOrder:[1,`sortOrder`],search:[1,`search`]},decls:2,vars:1,template:function(e,n){e&1&&(nu(0,`span`),JI(1),ru()),e&2&&(dv(),su(`🎨 `,n.column().value.header||n.column().key))},encapsulation:2})}}return t})();var K=(()=>{class t{constructor(){this.clicked=Go(``),this.data=[{firstName:`Peter`,lastName:`Parker`,gender:`male`,favoriteColor:`#26BFAF`,favoriteFood:`Pasta`},{firstName:`Mary Jane`,lastName:`Watson`,gender:`female`,favoriteColor:`#0f0`,favoriteFood:`Pizza`}],this.config=Go({}),this.SNIPPETS=E}ngOnInit(){this.config.set({columns:{firstName:{},lastName:{},gender:{},favoriteColor:{component:q,headerComponent:B,header:`Color`},favoriteFood:{},action:{templateRef:this.actions}}})}clickAction(o,e,n){console.log(`clicked row:`,o,`col:`,e),this.clicked.set(`clicked row number: ${n}`)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=GE({type:t,selectors:[[`docs-custom-templates`]],viewQuery:function(e,n){if(e&1&&mh(A,7),e&2){let i;MI(i=NI())&&(n.actions=i.first)}},decls:6,vars:4,consts:[[`actions`,``],[1,`overflow-auto`],[3,`data`,`config`],[3,`content`],[1,`btn`,`btn-outline-primary`,`btn-sm`,`my-sm-n3`,`text-nowrap`,3,`click`]],template:function(e,n){e&1&&(Ei(0,`div`,1),ah(1,`angular-generic-table`,2),tu(),th(2,I,2,0,`ng-template`,null,0,MC),JI(4),ah(5,`docs-tabs`,3)),e&2&&(dv(),sh(`data`,n.data)(`config`,n.config()),dv(3),su(` `,n.clicked(),` `),dv(),sh(`content`,n.SNIPPETS))},dependencies:[ai,ii],encapsulation:2,changeDetection:1})}}return t})();export{K as CustomTemplatesComponent};