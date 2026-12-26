import{n as ai}from"./chunk-BJHyWw1l.js";import{L as MC,N as JI,R as MI,St as dv,T as Go,Tt as fh,U as Nt,V as NI,Wt as mh,Y as Sh,an as tu,cn as wI,f as CI,in as th,j as Ih,nn as sh,nt as Ul,o as $l,pt as ah,rn as su,rt as Y,st as Z,v as Ei,x as GE}from"./main-MIN7YAVB.js";import{t as ii}from"./chunk-e54es5Sw.js";var R=[{name:`mobile-layout.component.ts`,code:`import {
  Component,
  Pipe,
  PipeTransform,
  signal,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CoreComponent, TableColumn, TableConfig, TableRow } from '@angular-generic-table/core';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { SOURCE_TABS } from './_source';

@Pipe({ name: 'genderPipe' })
export class GenderPipe implements PipeTransform {
  transform(gender: 'male' | 'female'): string {
    return gender === 'male' ? '\u{1F468}' : '\u{1F469}';
  }
}

@Component({
  selector: 'docs-mobile-layout',
  template: \`
    <div class="alert alert-info" role="alert">
      The mobile layout kicks in via a media query &mdash; by default below
      <code>576px</code> wide. Resize your browser (or use device emulation in dev tools) to see it in action. The
      breakpoint can be customized by overriding <code>$mobile-style-max-width</code> in the library&rsquo;s SCSS.
    </div>
    <div class="d-flex justify-content-end mb-1 align-items-center">
      {{ clicked() }}
      <button class="btn btn-link" (click)="toggleLayout()">
        Toggle <code>mobileLayout</code> &mdash; currently
        <strong>{{ mobileLayout() ? 'on' : 'off' }}</strong>
      </button>
    </div>
    <div [class.overflow-auto]="!mobileLayout()">
      <angular-generic-table [data]="data" [config]="config()"></angular-generic-table>
    </div>
    <ng-template #actions let-row="row" let-col="col" let-index="index">
      <button class="btn btn-outline-primary btn-sm my-sm-n3 text-nowrap" (click)="clickAction(row, col, index)">
        Click me!
      </button>
    </ng-template>
    <docs-tabs [content]="SNIPPETS"></docs-tabs>
  \`,
  styles: [
    \`
      .table th {
        white-space: nowrap;
      }
    \`,
  ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CoreComponent, TabsComponent],
})
export class MobileLayoutComponent {
  @ViewChild('actions', { static: true }) actions: TemplateRef<any> | undefined;
  clicked = signal('');
  mobileLayout = signal(true);

  data = [
    { firstName: 'Peter', lastName: 'Parker', gender: 'male', favoriteFood: 'Pasta' },
    { firstName: 'Mary Jane', lastName: 'Watson', gender: 'female', favoriteFood: 'Pizza' },
  ];

  config = signal<TableConfig>({
    mobileLayout: this.mobileLayout(),
    columns: {
      firstName: { mobileHeader: true, sortable: true },
      lastName: { mobileHeader: true, sortable: true },
      gender: { mobileHeader: true, transform: { pipe: GenderPipe } },
      favoriteFood: { mobileHeader: true },
      action: { mobileHeader: false, header: false, templateRef: undefined },
    },
  });

  SNIPPETS = SOURCE_TABS;

  toggleLayout(): void {
    this.mobileLayout.set(!this.mobileLayout());
    this.config.set({
      ...this.config(),
      mobileLayout: this.mobileLayout(),
      columns: {
        ...this.config().columns,
        action: { ...this.config().columns!['action'], templateRef: this.actions },
      },
    });
  }

  clickAction(row: TableRow, column: { key: string; value: TableColumn }, index: number): void {
    console.log('clicked row:', row, 'col:', column);
    this.clicked.set(\`Clicked row number: \${index}\`);
  }
}
`,language:`typescript`}];var V=[`actions`];function z(o,F){if(o&1){let a=CI();Ei(0,`button`,6),fh(`click`,function(){let e=$l(a),c=e.row,M=e.col,D=e.index,H=wI();return Ul(H.clickAction(c,M,D))}),JI(1,` Click me! `),tu()}}var A=(()=>{class o{transform(a){return a===`male`?`👨`:`👩`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵpipe=Nt({name:`genderPipe`,type:o,pure:!0})}}return o})();var K=(()=>{class o{constructor(){this.clicked=Go(``),this.mobileLayout=Go(!0),this.data=[{firstName:`Peter`,lastName:`Parker`,gender:`male`,favoriteFood:`Pasta`},{firstName:`Mary Jane`,lastName:`Watson`,gender:`female`,favoriteFood:`Pizza`}],this.config=Go({mobileLayout:this.mobileLayout(),columns:{firstName:{mobileHeader:!0,sortable:!0},lastName:{mobileHeader:!0,sortable:!0},gender:{mobileHeader:!0,transform:{pipe:A}},favoriteFood:{mobileHeader:!0},action:{mobileHeader:!1,header:!1,templateRef:void 0}}}),this.SNIPPETS=R}toggleLayout(){this.mobileLayout.set(!this.mobileLayout()),this.config.set(Y(Z({},this.config()),{mobileLayout:this.mobileLayout(),columns:Y(Z({},this.config().columns),{action:Y(Z({},this.config().columns.action),{templateRef:this.actions})})}))}clickAction(a,t,e){console.log(`clicked row:`,a,`col:`,t),this.clicked.set(`Clicked row number: ${e}`)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=GE({type:o,selectors:[[`docs-mobile-layout`]],viewQuery:function(t,e){if(t&1&&mh(V,7),t&2){let c;MI(c=NI())&&(e.actions=c.first)}},decls:22,vars:7,consts:[[`actions`,``],[`role`,`alert`,1,`alert`,`alert-info`],[1,`d-flex`,`justify-content-end`,`mb-1`,`align-items-center`],[1,`btn`,`btn-link`,3,`click`],[3,`data`,`config`],[3,`content`],[1,`btn`,`btn-outline-primary`,`btn-sm`,`my-sm-n3`,`text-nowrap`,3,`click`]],template:function(t,e){t&1&&(Ei(0,`div`,1),JI(1,` The mobile layout kicks in via a media query — by default below `),Ei(2,`code`),JI(3,`576px`),tu(),JI(4,` wide. Resize your browser (or use device emulation in dev tools) to see it in action. The breakpoint can be customized by overriding `),Ei(5,`code`),JI(6,`$mobile-style-max-width`),tu(),JI(7,` in the library’s SCSS. `),tu(),Ei(8,`div`,2),JI(9),Ei(10,`button`,3),fh(`click`,function(){return e.toggleLayout()}),JI(11,` Toggle `),Ei(12,`code`),JI(13,`mobileLayout`),tu(),JI(14,` — currently `),Ei(15,`strong`),JI(16),tu()()(),Ei(17,`div`),ah(18,`angular-generic-table`,4),tu(),th(19,z,2,0,`ng-template`,null,0,MC),ah(21,`docs-tabs`,5)),t&2&&(dv(9),su(` `,e.clicked(),` `),dv(7),Sh(e.mobileLayout()?`on`:`off`),dv(),Ih(`overflow-auto`,!e.mobileLayout()),dv(),sh(`data`,e.data)(`config`,e.config()),dv(3),sh(`content`,e.SNIPPETS))},dependencies:[ai,ii],styles:[`.table th{white-space:nowrap}
`],encapsulation:2,changeDetection:1})}}return o})();export{K as MobileLayoutComponent};