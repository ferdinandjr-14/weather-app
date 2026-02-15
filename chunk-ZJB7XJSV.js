import{b as pe,d as se}from"./chunk-LX4OL75K.js";import{$ as Q,T as H,V as q,Y as J,_ as K,aa as U,ba as X,ca as Z,da as ee,ea as ae,fa as le,ha as y,ia as ie,ka as oe,la as re}from"./chunk-7FGRKL4W.js";import{c as P,d,f as r,h as g,j as R,l as h,m as G}from"./chunk-MWTC53R7.js";import{a as ne}from"./chunk-DXONMM7C.js";import{a as te}from"./chunk-7MHLGCTP.js";import{l as z}from"./chunk-5UJFDJXY.js";import{$ as x,$a as N,Ib as V,Jb as f,Na as c,Nb as Y,Ob as j,Pb as W,Q as S,Ra as F,Sa as D,Sb as $,T as O,Ua as T,V as s,_,_a as k,eb as E,fb as I,gb as M,hb as i,ib as o,jb as b,ma as v,qb as A,ub as w,vb as m,wb as B,xb as L,ya as u}from"./chunk-DMCMNL6A.js";var ce=`
    .p-floatlabel {
        display: block;
        position: relative;
    }

    .p-floatlabel label {
        position: absolute;
        pointer-events: none;
        top: 50%;
        transform: translateY(-50%);
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-weight: dt('floatlabel.font.weight');
        inset-inline-start: dt('floatlabel.position.x');
        color: dt('floatlabel.color');
        transition-duration: dt('floatlabel.transition.duration');
    }

    .p-floatlabel:has(.p-textarea) label {
        top: dt('floatlabel.position.y');
        transform: translateY(0);
    }

    .p-floatlabel:has(.p-inputicon:first-child) label {
        inset-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-floatlabel:has(input:focus) label,
    .p-floatlabel:has(input.p-filled) label,
    .p-floatlabel:has(input:-webkit-autofill) label,
    .p-floatlabel:has(textarea:focus) label,
    .p-floatlabel:has(textarea.p-filled) label,
    .p-floatlabel:has(.p-inputwrapper-focus) label,
    .p-floatlabel:has(.p-inputwrapper-filled) label,
    .p-floatlabel:has(input[placeholder]) label,
    .p-floatlabel:has(textarea[placeholder]) label {
        top: dt('floatlabel.over.active.top');
        transform: translateY(0);
        font-size: dt('floatlabel.active.font.size');
        font-weight: dt('floatlabel.active.font.weight');
    }

    .p-floatlabel:has(input.p-filled) label,
    .p-floatlabel:has(textarea.p-filled) label,
    .p-floatlabel:has(.p-inputwrapper-filled) label {
        color: dt('floatlabel.active.color');
    }

    .p-floatlabel:has(input:focus) label,
    .p-floatlabel:has(input:-webkit-autofill) label,
    .p-floatlabel:has(textarea:focus) label,
    .p-floatlabel:has(.p-inputwrapper-focus) label {
        color: dt('floatlabel.focus.color');
    }

    .p-floatlabel-in .p-inputtext,
    .p-floatlabel-in .p-textarea,
    .p-floatlabel-in .p-select-label,
    .p-floatlabel-in .p-multiselect-label,
    .p-floatlabel-in .p-multiselect-label:has(.p-chip),
    .p-floatlabel-in .p-autocomplete-input-multiple,
    .p-floatlabel-in .p-cascadeselect-label,
    .p-floatlabel-in .p-treeselect-label {
        padding-block-start: dt('floatlabel.in.input.padding.top');
        padding-block-end: dt('floatlabel.in.input.padding.bottom');
    }

    .p-floatlabel-in:has(input:focus) label,
    .p-floatlabel-in:has(input.p-filled) label,
    .p-floatlabel-in:has(input:-webkit-autofill) label,
    .p-floatlabel-in:has(textarea:focus) label,
    .p-floatlabel-in:has(textarea.p-filled) label,
    .p-floatlabel-in:has(.p-inputwrapper-focus) label,
    .p-floatlabel-in:has(.p-inputwrapper-filled) label,
    .p-floatlabel-in:has(input[placeholder]) label,
    .p-floatlabel-in:has(textarea[placeholder]) label {
        top: dt('floatlabel.in.active.top');
    }

    .p-floatlabel-on:has(input:focus) label,
    .p-floatlabel-on:has(input.p-filled) label,
    .p-floatlabel-on:has(input:-webkit-autofill) label,
    .p-floatlabel-on:has(textarea:focus) label,
    .p-floatlabel-on:has(textarea.p-filled) label,
    .p-floatlabel-on:has(.p-inputwrapper-focus) label,
    .p-floatlabel-on:has(.p-inputwrapper-filled) label,
    .p-floatlabel-on:has(input[placeholder]) label,
    .p-floatlabel-on:has(textarea[placeholder]) label {
        top: 0;
        transform: translateY(-50%);
        border-radius: dt('floatlabel.on.border.radius');
        background: dt('floatlabel.on.active.background');
        padding: dt('floatlabel.on.active.padding');
    }

    .p-floatlabel:has([class^='p-'][class$='-fluid']) {
        width: 100%;
    }

    .p-floatlabel:has(.p-invalid) label {
        color: dt('floatlabel.invalid.color');
    }
`;var ge=["*"],he=`
    ${ce}

    /* For PrimeNG */
    .p-floatlabel:has(.ng-invalid.ng-dirty) label {
        color: dt('floatlabel.invalid.color');
    }
`,ye={root:({instance:e})=>["p-floatlabel",{"p-floatlabel-over":e.variant==="over","p-floatlabel-on":e.variant==="on","p-floatlabel-in":e.variant==="in"}]},fe=(()=>{class e extends q{name="floatlabel";style=he;classes=ye;static \u0275fac=(()=>{let t;return function(a){return(t||(t=v(e)))(a||e)}})();static \u0275prov=S({token:e,factory:e.\u0275fac})}return e})();var de=new O("FLOATLABEL_INSTANCE"),be=(()=>{class e extends le{_componentStyle=s(fe);$pcFloatLabel=s(de,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=s(y,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}variant="over";static \u0275fac=(()=>{let t;return function(a){return(t||(t=v(e)))(a||e)}})();static \u0275cmp=c({type:e,selectors:[["p-floatlabel"],["p-floatLabel"],["p-float-label"]],hostVars:2,hostBindings:function(n,a){n&2&&V(a.cx("root"))},inputs:{variant:"variant"},features:[$([fe,{provide:de,useExisting:e},{provide:ae,useExisting:e}]),D([y]),F],ngContentSelectors:ge,decls:1,vars:0,template:function(n,a){n&1&&(B(),L(0))},dependencies:[z,H,ie],encapsulation:2,changeDetection:0})}return e})();var _e=()=>[import("./chunk-DYER6APS.js").then(e=>e.CityCard)],xe=(e,l)=>l.id;function ve(e,l){if(e&1){let t=A();i(0,"app-city-card",7),w("favCity",function(a){_(t);let p=m(2);return x(p.cityService.favCity(a))})("deleteCity",function(a){_(t);let p=m(2);return x(p.cityService.deleteCity(a))}),o()}if(e&2){let t=m().$implicit;M("current",t.current)("location",t.location)("city",t)("@cardAnimation",void 0)}}function Me(e,l){e&1&&(i(0,"div",8),f(1,"Loading..."),o())}function we(e,l){e&1&&(T(0,ve,1,4)(1,Me,2,0),k(2,0,_e,null,1),N(0,-1))}function Pe(e,l){e&1&&(i(0,"p"),f(1,"No cities searched"),o())}var C=class e{cityService=s(ne);inputCity="";toastService=s(te);sub;getCurrentWeather(l){if(l.length<1){this.toastService.show("Please enter a city","info");return}this.sub=this.cityService.getCurrentWeather(l).subscribe({next:t=>{let n=this.cityService.cities().filter(a=>a.location.name===t.location.name)[0]?.location.name;n?this.toastService.show(`${n} already added`,"info"):(this.toastService.show(`${t.location.name} added`,"success"),this.cityService.addCity(null,t.current,t.location,t.forecast,t.favorite))},error:t=>{this.toastService.show("City not found","error"),console.log(t)}}),this.inputCity=""}ngOnDestroy(){this.sub?.unsubscribe()}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=c({type:e,selectors:[["app-main-cities"]],decls:15,vars:3,consts:[["id","main-cities-container"],["variant","on"],["pInputText","","id","on_label","autocomplete","off","name","city",3,"ngModelChange","ngModel"],["for","on_label"],["pButton","","type","button","styleClass","button",3,"click"],[1,"bi","bi-check2"],["id","cities-container"],[3,"favCity","deleteCity","current","location","city"],[2,"height","200px"]],template:function(t,n){t&1&&(i(0,"div",0)(1,"form")(2,"span")(3,"p-floatlabel",1)(4,"input",2),W("ngModelChange",function(p){return j(n.inputCity,p)||(n.inputCity=p),p}),o(),i(5,"label",3),f(6,"Search city"),o()(),i(7,"button",4),w("click",function(){return n.getCurrentWeather(n.inputCity)}),b(8,"i",5),o()()(),i(9,"h2"),f(10,"CITIES"),o(),i(11,"div",6),E(12,we,4,0,null,null,xe,!1,Pe,2,0,"p"),o()()),t&2&&(u(4),Y("ngModel",n.inputCity),u(7),M("@listAnimation",n.cityService.cities().length),u(),I(n.cityService.cities()))},dependencies:[ee,Z,J,K,Q,X,U,re,oe,be,se,pe],styles:["#main-cities-container[_ngcontent-%COMP%]{width:100%;max-width:800px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:10px}form[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;width:100%;gap:10px;margin-top:20px}form[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%;gap:5px}.p-floatlabel[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{text-align:center;color:gray}.p-floatlabel-on[_ngcontent-%COMP%]:has(input:focus)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(input.p-filled)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(input:-webkit-autofill)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(textarea:focus)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(textarea.p-filled)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(.p-inputwrapper-focus)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(.p-inputwrapper-filled)   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(input[placeholder])   label[_ngcontent-%COMP%], .p-floatlabel-on[_ngcontent-%COMP%]:has(textarea[placeholder])   label[_ngcontent-%COMP%]{color:#fff}input[_ngcontent-%COMP%]{padding:10px;width:100%;border:1px solid grey}.p-inputtext[_ngcontent-%COMP%]:enabled:focus{border:1px solid white}button[_ngcontent-%COMP%]{max-width:50px;width:100%;padding:5px;background-color:#121212;border:1px solid grey}.p-button[_ngcontent-%COMP%]{background-color:#121212}.p-button[_ngcontent-%COMP%]:is(:hover,:focus,:active){background-color:#121212;border:1px solid grey}i[_ngcontent-%COMP%]{color:#fff;font-size:larger}#cities-container[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;padding:15px;max-height:calc(100vh - 220px);height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-gutter:stable}#cities-container[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{grid-column:1 / 4;text-align:center}"],data:{animation:[P("listAnimation",[g("* <=> *",[h(":leave",[r({opacity:1,transform:"translateY(0)"}),d("300ms ease-in",r({opacity:0,transform:"translateY(20px)"}))],{optional:!0}),h("@cardAnimation",[R()],{optional:!0}),h(":enter",[r({opacity:0,transform:"translateY(20px)"}),G(50,[d("400ms ease-out",r({opacity:1,transform:"translateY(0)"}))])],{optional:!0})])]),P("cardAnimation",[g(":enter",[r({opacity:0,transform:"translateY(20px)"}),d("400ms ease-out",r({opacity:1,transform:"translateY(0)"}))]),g(":leave",[d("300ms ease-in",r({opacity:0,transform:"translateY(20px)"}))])])]}})};var me=class e{static \u0275fac=function(t){return new(t||e)};static \u0275cmp=c({type:e,selectors:[["app-main"]],decls:2,vars:0,template:function(t,n){t&1&&(i(0,"main"),b(1,"app-main-cities"),o())},dependencies:[C],encapsulation:2})};export{me as Main};
