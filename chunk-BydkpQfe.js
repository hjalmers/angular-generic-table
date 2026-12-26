import{N as JI,St as dv,an as tu,nn as sh,pt as ah,r as Qt,v as Ei,x as GE}from"./main-MIN7YAVB.js";import{t as ii}from"./chunk-e54es5Sw.js";var g=`// {project}/src/styles.scss
@use '@angular-generic-table/core/scss' as generic-table-styles;
@include generic-table-styles.styles(); // all styles

// Or include only the parts you need:
// @include generic-table-styles.search-style();     // search highlight
// @include generic-table-styles.mobile-style();     // mobile layout
// @include generic-table-styles.pagination-style(); // pagination
`;var u=`import { Component } from '@angular/core';
import { CoreComponent, TableConfig } from '@angular-generic-table/core';

interface Person {
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-people',
  template: \`
    <angular-generic-table [data]="data" [config]="config"></angular-generic-table>
  \`,
  imports: [CoreComponent],
})
export class PeopleComponent {
  data: Array<Person> = [
    { firstName: 'Peter', lastName: 'Parker' },
    { firstName: 'Mary Jane', lastName: 'Watson' },
  ];
  config: TableConfig<Person> = {
    class: 'table table-striped',
    columns: {
      firstName: {},
      lastName: {},
    },
  };
}
`;var S=(()=>{class a{constructor(){this.scssTabs=[{name:`styles.scss`,code:g,language:`scss`}],this.usageTabs=[{name:`people.component.ts`,code:u,language:`typescript`}]}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=GE({type:a,selectors:[[`docs-get-started`]],decls:39,vars:2,consts:[[1,`py-4`],[1,`mb-3`],[1,`lead`,`mb-4`],[1,`h5`,`mt-4`,`mb-2`],[1,`bg-body-tertiary`,`border`,`rounded`,`p-3`],[1,`h5`,`mt-5`,`mb-2`],[3,`content`],[1,`mt-5`],[`routerLink`,`/simple`]],template:function(i,r){i&1&&(Ei(0,`div`,0)(1,`h1`,1),JI(2,`Get started`),tu(),Ei(3,`p`,2),JI(4,`Install the package, pull in the styles, and drop the component into a template.`),tu(),Ei(5,`h2`,3),JI(6,`1. Install`),tu(),Ei(7,`p`),JI(8,`Add the library to your Angular project:`),tu(),Ei(9,`pre`,4)(10,`code`),JI(11,`npm install @angular-generic-table/core`),tu()(),Ei(12,`h2`,5),JI(13,`2. Add styles`),tu(),Ei(14,`p`),JI(15,` Import the SCSS in your global stylesheet. Override the exposed variables in the `),Ei(16,`code`),JI(17,`with(...)`),tu(),JI(18,` block if you want to theme it: `),tu(),ah(19,`docs-tabs`,6),Ei(20,`h2`,5),JI(21,`3. Use the component`),tu(),Ei(22,`p`),JI(23,` Import `),Ei(24,`code`),JI(25,`CoreComponent`),tu(),JI(26,` in any standalone component and pass it a `),Ei(27,`code`),JI(28,`data`),tu(),JI(29,` array plus a `),Ei(30,`code`),JI(31,`config`),tu(),JI(32,` describing the columns: `),tu(),ah(33,`docs-tabs`,6),Ei(34,`p`,7),JI(35,` Next: explore the `),Ei(36,`a`,8),JI(37,`examples`),tu(),JI(38,` to see sorting, pagination, custom templates, and more. `),tu()()),i&2&&(dv(19),sh(`content`,r.scssTabs),dv(14),sh(`content`,r.usageTabs))},dependencies:[Qt,ii],encapsulation:2})}}return a})();export{S as GetStartedComponent};