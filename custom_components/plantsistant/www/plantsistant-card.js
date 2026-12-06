var ae=Object.defineProperty;var he=Object.getOwnPropertyDescriptor;var x=(n,i,t,e)=>{for(var r=e>1?void 0:e?he(i,t):i,s=n.length-1,o;s>=0;s--)(o=n[s])&&(r=(e?o(i,t,r):o(r))||r);return e&&r&&ae(i,t,r),r};var J=globalThis,Z=J.ShadowRoot&&(J.ShadyCSS===void 0||J.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pt=Symbol(),Rt=new WeakMap,L=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==pt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(Z&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=Rt.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&Rt.set(t,i))}return i}toString(){return this.cssText}},Pt=n=>new L(typeof n=="string"?n:n+"",void 0,pt),H=(n,...i)=>{let t=n.length===1?n[0]:i.reduce((e,r,s)=>e+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[s+1],n[0]);return new L(t,n,pt)},Bt=(n,i)=>{if(Z)n.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),r=J.litNonce;r!==void 0&&e.setAttribute("nonce",r),e.textContent=t.cssText,n.appendChild(e)}},gt=Z?n=>n:n=>n instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Pt(t)})(n):n;var{is:le,defineProperty:de,getOwnPropertyDescriptor:ce,getOwnPropertyNames:pe,getOwnPropertySymbols:ge,getPrototypeOf:fe}=Object,Q=globalThis,Tt=Q.trustedTypes,me=Tt?Tt.emptyScript:"",ue=Q.reactiveElementPolyfillSupport,U=(n,i)=>n,W={toAttribute(n,i){switch(i){case Boolean:n=n?me:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,i){let t=n;switch(i){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},X=(n,i)=>!le(n,i),zt={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:X};Symbol.metadata??=Symbol("metadata"),Q.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=zt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),r=this.getPropertyDescriptor(i,e,t);r!==void 0&&de(this.prototype,i,r)}}static getPropertyDescriptor(i,t,e){let{get:r,set:s}=ce(this.prototype,i)??{get(){return this[t]},set(o){this[t]=o}};return{get:r,set(o){let a=r?.call(this);s?.call(this,o),this.requestUpdate(i,a,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??zt}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let i=fe(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let t=this.properties,e=[...pe(t),...ge(t)];for(let r of e)this.createProperty(r,t[r])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,r]of t)this.elementProperties.set(e,r)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let r=this._$Eu(t,e);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let r of e)t.unshift(gt(r))}else i!==void 0&&t.push(gt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Bt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,e);if(r!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:W).toAttribute(t,e.type);this._$Em=i,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(i,t){let e=this.constructor,r=e._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let s=e.getPropertyOptions(r),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:W;this._$Em=r;let a=o.fromAttribute(t,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(i,t,e,r=!1,s){if(i!==void 0){let o=this.constructor;if(r===!1&&(s=this[i]),e??=o.getPropertyOptions(i),!((e.hasChanged??X)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(i)&&!this.hasAttribute(o._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:r,wrapped:s},o){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,o??t??this[i]),s!==!0||o!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[r,s]of e){let{wrapped:o}=s,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[U("elementProperties")]=new Map,C[U("finalized")]=new Map,ue?.({ReactiveElement:C}),(Q.reactiveElementVersions??=[]).push("2.1.2");var _t=globalThis,Nt=n=>n,tt=_t.trustedTypes,Mt=tt?tt.createPolicy("lit-html",{createHTML:n=>n}):void 0,It="$lit$",R=`lit$${Math.random().toFixed(9).slice(2)}$`,jt="?"+R,ye=`<${jt}>`,T=document,j=()=>T.createComment(""),q=n=>n===null||typeof n!="object"&&typeof n!="function",bt=Array.isArray,xe=n=>bt(n)||typeof n?.[Symbol.iterator]=="function",ft=`[ 	
\f\r]`,I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ot=/-->/g,Lt=/>/g,P=RegExp(`>|${ft}(?:([^\\s"'>=/]+)(${ft}*=${ft}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ht=/'/g,Ut=/"/g,qt=/^(?:script|style|textarea|title)$/i,vt=n=>(i,...t)=>({_$litType$:n,strings:i,values:t}),l=vt(1),Oe=vt(2),Le=vt(3),D=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Wt=new WeakMap,B=T.createTreeWalker(T,129);function Gt(n,i){if(!bt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Mt!==void 0?Mt.createHTML(i):i}var we=(n,i)=>{let t=n.length-1,e=[],r,s=i===2?"<svg>":i===3?"<math>":"",o=I;for(let a=0;a<t;a++){let h=n[a],c,f,g=-1,m=0;for(;m<h.length&&(o.lastIndex=m,f=o.exec(h),f!==null);)m=o.lastIndex,o===I?f[1]==="!--"?o=Ot:f[1]!==void 0?o=Lt:f[2]!==void 0?(qt.test(f[2])&&(r=RegExp("</"+f[2],"g")),o=P):f[3]!==void 0&&(o=P):o===P?f[0]===">"?(o=r??I,g=-1):f[1]===void 0?g=-2:(g=o.lastIndex-f[2].length,c=f[1],o=f[3]===void 0?P:f[3]==='"'?Ut:Ht):o===Ut||o===Ht?o=P:o===Ot||o===Lt?o=I:(o=P,r=void 0);let p=o===P&&n[a+1].startsWith("/>")?" ":"";s+=o===I?h+ye:g>=0?(e.push(c),h.slice(0,g)+It+h.slice(g)+R+p):h+R+(g===-2?a:p)}return[Gt(n,s+(n[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},G=class n{constructor({strings:i,_$litType$:t},e){let r;this.parts=[];let s=0,o=0,a=i.length-1,h=this.parts,[c,f]=we(i,t);if(this.el=n.createElement(c,e),B.currentNode=this.el.content,t===2||t===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(r=B.nextNode())!==null&&h.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let g of r.getAttributeNames())if(g.endsWith(It)){let m=f[o++],p=r.getAttribute(g).split(R),u=/([.?@])?(.*)/.exec(m);h.push({type:1,index:s,name:u[2],strings:p,ctor:u[1]==="."?ut:u[1]==="?"?yt:u[1]==="@"?xt:O}),r.removeAttribute(g)}else g.startsWith(R)&&(h.push({type:6,index:s}),r.removeAttribute(g));if(qt.test(r.tagName)){let g=r.textContent.split(R),m=g.length-1;if(m>0){r.textContent=tt?tt.emptyScript:"";for(let p=0;p<m;p++)r.append(g[p],j()),B.nextNode(),h.push({type:2,index:++s});r.append(g[m],j())}}}else if(r.nodeType===8)if(r.data===jt)h.push({type:2,index:s});else{let g=-1;for(;(g=r.data.indexOf(R,g+1))!==-1;)h.push({type:7,index:s}),g+=R.length-1}s++}}static createElement(i,t){let e=T.createElement("template");return e.innerHTML=i,e}};function M(n,i,t=n,e){if(i===D)return i;let r=e!==void 0?t._$Co?.[e]:t._$Cl,s=q(i)?void 0:i._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(n),r._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=r:t._$Cl=r),r!==void 0&&(i=M(n,r._$AS(n,i.values),r,e)),i}var mt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,r=(i?.creationScope??T).importNode(t,!0);B.currentNode=r;let s=B.nextNode(),o=0,a=0,h=e[0];for(;h!==void 0;){if(o===h.index){let c;h.type===2?c=new V(s,s.nextSibling,this,i):h.type===1?c=new h.ctor(s,h.name,h.strings,this,i):h.type===6&&(c=new wt(s,this,i)),this._$AV.push(c),h=e[++a]}o!==h?.index&&(s=B.nextNode(),o++)}return B.currentNode=T,r}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},V=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,r){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=M(this,i,t),q(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==D&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):xe(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&q(this._$AH)?this._$AA.nextSibling.data=i:this.T(T.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,r=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=G.createElement(Gt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new mt(r,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(i){let t=Wt.get(i.strings);return t===void 0&&Wt.set(i.strings,t=new G(i)),t}k(i){bt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,r=0;for(let s of i)r===t.length?t.push(e=new n(this.O(j()),this.O(j()),this,this.options)):e=t[r],e._$AI(s),r++;r<t.length&&(this._$AR(e&&e._$AB.nextSibling,r),t.length=r)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Nt(i).nextSibling;Nt(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},O=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,r,s){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=t,this._$AM=r,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(i,t=this,e,r){let s=this.strings,o=!1;if(s===void 0)i=M(this,i,t,0),o=!q(i)||i!==this._$AH&&i!==D,o&&(this._$AH=i);else{let a=i,h,c;for(i=s[0],h=0;h<s.length-1;h++)c=M(this,a[e+h],t,h),c===D&&(c=this._$AH[h]),o||=!q(c)||c!==this._$AH[h],c===d?i=d:i!==d&&(i+=(c??"")+s[h+1]),this._$AH[h]=c}o&&!r&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},ut=class extends O{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},yt=class extends O{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},xt=class extends O{constructor(i,t,e,r,s){super(i,t,e,r,s),this.type=5}_$AI(i,t=this){if((i=M(this,i,t,0)??d)===D)return;let e=this._$AH,r=i===d&&e!==d||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,s=i!==d&&(e===d||r);r&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},wt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){M(this,i)}};var _e=_t.litHtmlPolyfillSupport;_e?.(G,V),(_t.litHtmlVersions??=[]).push("3.3.3");var Vt=(n,i,t)=>{let e=t?.renderBefore??i,r=e._$litPart$;if(r===void 0){let s=t?.renderBefore??null;e._$litPart$=r=new V(i.insertBefore(j(),s),s,void 0,t??{})}return r._$AI(n),r};var At=globalThis,F=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Vt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};F._$litElement$=!0,F.finalized=!0,At.litElementHydrateSupport?.({LitElement:F});var be=At.litElementPolyfillSupport;be?.({LitElement:F});(At.litElementVersions??=[]).push("4.2.2");var et=n=>(i,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(n,i)}):customElements.define(n,i)};var ve={attribute:!0,type:String,converter:W,reflect:!1,hasChanged:X},Ae=(n=ve,i,t)=>{let{kind:e,metadata:r}=t,s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),e==="setter"&&((n=Object.create(n)).wrapped=!0),s.set(t.name,n),e==="accessor"){let{name:o}=t;return{set(a){let h=i.get.call(this);i.set.call(this,a),this.requestUpdate(o,h,n,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,n,a),a}}}if(e==="setter"){let{name:o}=t;return function(a){let h=this[o];i.call(this,a),this.requestUpdate(o,h,n,!0,a)}}throw Error("Unsupported decorator location: "+e)};function Yt(n){return(i,t)=>typeof t=="object"?Ae(n,i,t):((e,r,s)=>{let o=r.hasOwnProperty(s);return r.constructor.createProperty(s,e),o?Object.getOwnPropertyDescriptor(r,s):void 0})(n,i,t)}function _(n){return Yt({...n,state:!0,attribute:!1})}var Kt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},st=n=>(...i)=>({_$litDirective$:n,values:i}),rt=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var z=class extends rt{constructor(i){if(super(i),this.it=d,i.type!==Kt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(i){if(i===d||i==null)return this._t=void 0,this.it=i;if(i===D)return i;if(typeof i!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(i===this.it)return this._t;this.it=i;let t=[i];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};z.directiveName="unsafeHTML",z.resultType=1;var Di=st(z);var Y=class extends z{};Y.directiveName="unsafeSVG",Y.resultType=2;var Jt=st(Y);var $t={happy:'<rect x="29" y="1" width="1" height="1" fill="#FFE066"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="28" y="2" width="1" height="1" fill="#FFE066"/><rect x="30" y="2" width="1" height="1" fill="#FFE066"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="29" y="3" width="1" height="1" fill="#FFE066"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="3" y="15" width="1" height="1" fill="#FFE066"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="2" y="16" width="3" height="1" fill="#FFE066"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="3" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="28" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="27" y="18" width="3" height="1" fill="#FFE066"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="13" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="28" y="19" width="1" height="1" fill="#FFE066"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="10" y="21" width="12" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="6" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#FF7A9A"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="4" height="1" fill="#2B2D42"/><rect x="18" y="24" width="3" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',thirsty:'<rect x="29" y="2" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="30" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="6" width="3" height="1" fill="#3FA9F5"/><rect x="9" y="8" width="5" height="1" fill="#C9C26A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#C9C26A"/><rect x="7" y="9" width="7" height="1" fill="#C9C26A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#C9C26A"/><rect x="5" y="10" width="4" height="1" fill="#C9C26A"/><rect x="9" y="10" width="2" height="1" fill="#9C9440"/><rect x="11" y="10" width="2" height="1" fill="#C9C26A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#C9C26A"/><rect x="21" y="10" width="2" height="1" fill="#9C9440"/><rect x="23" y="10" width="4" height="1" fill="#C9C26A"/><rect x="4" y="11" width="3" height="1" fill="#C9C26A"/><rect x="7" y="11" width="2" height="1" fill="#9C9440"/><rect x="9" y="11" width="2" height="1" fill="#C9C26A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#C9C26A"/><rect x="23" y="11" width="2" height="1" fill="#9C9440"/><rect x="25" y="11" width="3" height="1" fill="#C9C26A"/><rect x="4" y="12" width="3" height="1" fill="#9C9440"/><rect x="7" y="12" width="2" height="1" fill="#C9C26A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#C9C26A"/><rect x="25" y="12" width="3" height="1" fill="#9C9440"/><rect x="3" y="13" width="3" height="1" fill="#C9C26A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#C9C26A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="4" height="1" fill="#E8845A"/><rect x="13" y="21" width="4" height="1" fill="#2B2D42"/><rect x="17" y="21" width="5" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="3" height="1" fill="#E8845A"/><rect x="12" y="22" width="6" height="1" fill="#2B2D42"/><rect x="18" y="22" width="4" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="4" height="1" fill="#FF7A9A"/><rect x="17" y="23" width="4" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="11" height="1" fill="#FF7A9A"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="5" height="1" fill="#FF7A9A"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="23" y="26" width="3" height="1" fill="#E0567A"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_hot:'<rect x="25" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="31" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="1" width="3" height="1" fill="#FFC83D"/><rect x="25" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="2" width="5" height="1" fill="#FFC83D"/><rect x="31" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="3" width="5" height="1" fill="#FFC83D"/><rect x="25" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="4" width="3" height="1" fill="#FFC83D"/><rect x="31" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="9" y="8" width="5" height="1" fill="#5FD28A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#5FD28A"/><rect x="7" y="9" width="7" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#5FD28A"/><rect x="5" y="10" width="4" height="1" fill="#5FD28A"/><rect x="9" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="10" width="2" height="1" fill="#5FD28A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#5FD28A"/><rect x="21" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="23" y="10" width="4" height="1" fill="#5FD28A"/><rect x="4" y="11" width="3" height="1" fill="#5FD28A"/><rect x="7" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="9" y="11" width="2" height="1" fill="#5FD28A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#5FD28A"/><rect x="23" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="25" y="11" width="3" height="1" fill="#5FD28A"/><rect x="4" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="7" y="12" width="2" height="1" fill="#5FD28A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#5FD28A"/><rect x="25" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="3" y="13" width="3" height="1" fill="#5FD28A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#5FD28A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_cold:'<rect x="27" y="1" width="1" height="1" fill="#9ED8FF"/><rect x="24" y="2" width="5" height="1" fill="#9ED8FF"/><rect x="5" y="3" width="3" height="1" fill="#9ED8FF"/><rect x="22" y="3" width="6" height="1" fill="#9ED8FF"/><rect x="4" y="4" width="6" height="1" fill="#9ED8FF"/><rect x="20" y="4" width="7" height="1" fill="#9ED8FF"/><rect x="27" y="4" width="1" height="1" fill="#5BB8F0"/><rect x="4" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="19" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="26" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="6" width="1" height="1" fill="#5BB8F0"/><rect x="6" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="17" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="24" y="6" width="2" height="1" fill="#5BB8F0"/><rect x="6" y="7" width="2" height="1" fill="#5BB8F0"/><rect x="8" y="7" width="6" height="1" fill="#9ED8FF"/><rect x="17" y="7" width="4" height="1" fill="#9ED8FF"/><rect x="21" y="7" width="3" height="1" fill="#5BB8F0"/><rect x="8" y="8" width="3" height="1" fill="#5BB8F0"/><rect x="11" y="8" width="4" height="1" fill="#9ED8FF"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#9ED8FF"/><rect x="19" y="8" width="2" height="1" fill="#5BB8F0"/><rect x="11" y="9" width="2" height="1" fill="#5BB8F0"/><rect x="13" y="9" width="2" height="1" fill="#9ED8FF"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="2" y="13" width="1" height="1" fill="#9ED8FF"/><rect x="6" y="13" width="20" height="1" fill="#5BB8F0"/><rect x="1" y="14" width="3" height="1" fill="#9ED8FF"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="2" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="5" y="15" width="6" height="1" fill="#B9542E"/><rect x="11" y="15" width="1" height="1" fill="#2B2D42"/><rect x="12" y="15" width="8" height="1" fill="#B9542E"/><rect x="20" y="15" width="1" height="1" fill="#2B2D42"/><rect x="21" y="15" width="6" height="1" fill="#B9542E"/><rect x="29" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="2" height="1" fill="#E8845A"/><rect x="10" y="16" width="1" height="1" fill="#2B2D42"/><rect x="11" y="16" width="10" height="1" fill="#E8845A"/><rect x="21" y="16" width="1" height="1" fill="#2B2D42"/><rect x="22" y="16" width="1" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="28" y="16" width="3" height="1" fill="#9ED8FF"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="29" y="17" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="2" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="2" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="5" height="1" fill="#E8845A"/><rect x="14" y="22" width="1" height="1" fill="#2B2D42"/><rect x="15" y="22" width="1" height="1" fill="#E8845A"/><rect x="16" y="22" width="1" height="1" fill="#2B2D42"/><rect x="17" y="22" width="1" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="1" height="1" fill="#2B2D42"/><rect x="14" y="23" width="1" height="1" fill="#E8845A"/><rect x="15" y="23" width="1" height="1" fill="#2B2D42"/><rect x="16" y="23" width="1" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="8" y="24" width="16" height="1" fill="#5BB8F0"/><rect x="9" y="25" width="14" height="1" fill="#9ED8FF"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#9ED8FF"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#9ED8FF"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="21" y="28" width="1" height="1" fill="#9ED8FF"/>',too_wet:'<rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="27" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="25" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="6" width="1" height="1" fill="#FFC83D"/><rect x="27" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="26" y="7" width="1" height="1" fill="#FFC83D"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="26" y="8" width="1" height="1" fill="#FFC83D"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="26" y="9" width="1" height="1" fill="#FFC83D"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="26" y="10" width="1" height="1" fill="#FFC83D"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="26" y="11" width="1" height="1" fill="#FFC83D"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="26" y="12" width="1" height="1" fill="#FFC83D"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="1" height="1" fill="#2B2D42"/><rect x="12" y="19" width="8" height="1" fill="#E8845A"/><rect x="20" y="19" width="1" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="4" y="20" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="4" y="21" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="27" y="22" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="27" y="23" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="3" y="25" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="3" y="26" width="1" height="1" fill="#3FA9F5"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="4" y="29" width="24" height="1" fill="#3FA9F5"/><rect x="2" y="30" width="28" height="1" fill="#BDE6FF"/>',sensor_issue:'<rect x="28" y="1" width="3" height="1" fill="#8A8F98"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="27" y="2" width="1" height="1" fill="#8A8F98"/><rect x="31" y="2" width="1" height="1" fill="#8A8F98"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="31" y="3" width="1" height="1" fill="#8A8F98"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="30" y="4" width="1" height="1" fill="#8A8F98"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="29" y="5" width="1" height="1" fill="#8A8F98"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="29" y="7" width="1" height="1" fill="#8A8F98"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="2" height="1" fill="#E8845A"/><rect x="10" y="17" width="1" height="1" fill="#2B2D42"/><rect x="11" y="17" width="1" height="1" fill="#E8845A"/><rect x="12" y="17" width="1" height="1" fill="#2B2D42"/><rect x="13" y="17" width="6" height="1" fill="#E8845A"/><rect x="19" y="17" width="1" height="1" fill="#2B2D42"/><rect x="20" y="17" width="1" height="1" fill="#E8845A"/><rect x="21" y="17" width="1" height="1" fill="#2B2D42"/><rect x="22" y="17" width="1" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="1" height="1" fill="#2B2D42"/><rect x="12" y="18" width="8" height="1" fill="#E8845A"/><rect x="20" y="18" width="1" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="1" height="1" fill="#2B2D42"/><rect x="11" y="19" width="1" height="1" fill="#E8845A"/><rect x="12" y="19" width="1" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="1" height="1" fill="#2B2D42"/><rect x="20" y="19" width="1" height="1" fill="#E8845A"/><rect x="21" y="19" width="1" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="13" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#2B2D42"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="25" y="26" width="2" height="1" fill="#5C616B"/><rect x="27" y="26" width="2" height="1" fill="#8A8F98"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="24" y="27" width="3" height="1" fill="#5C616B"/><rect x="27" y="27" width="2" height="1" fill="#8A8F98"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="23" y="28" width="1" height="1" fill="#5C616B"/><rect x="20" y="29" width="3" height="1" fill="#5C616B"/>',no_sensors:'<rect x="24" y="2" width="1" height="1" fill="#5FD28A"/><rect x="25" y="2" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="5" height="1" fill="#5FD28A"/><rect x="27" y="3" width="1" height="1" fill="#B7A6FF"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="6" height="1" fill="#5FD28A"/><rect x="26" y="4" width="1" height="1" fill="#B7A6FF"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="6" height="1" fill="#5FD28A"/><rect x="25" y="5" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="28" y="8" width="3" height="1" fill="#B7A6FF"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="29" y="9" width="1" height="1" fill="#B7A6FF"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="28" y="10" width="3" height="1" fill="#B7A6FF"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="15" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="3" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="3" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="1" height="1" fill="#2B2D42"/><rect x="14" y="22" width="4" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="4" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>'};function w(n){if(n===void 0||isNaN(n))return"";let i=Math.abs(n)>=100?0:1;return new Intl.NumberFormat(void 0,{maximumFractionDigits:i}).format(n)}function E(n,i){return i?i==="%"?`${n}%`:`${n} ${i}`:n}function nt(n,i,t){if(!i.includes("temperature")||t!=="\xB0F")return n;let e=r=>r===void 0?void 0:r*9/5+32;return{min:e(n.min),max:e(n.max)}}function k(n,i=""){return l`<svg
    class=${i}
    viewBox="0 0 32 32"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    ${Jt($t[n]??$t.happy)}
  </svg>`}var ot={soil_moisture:"mdi:water-percent",soil_temperature:"mdi:thermometer",soil_conductivity:"mdi:flash",soil_ph:"mdi:ph",illuminance:"mdi:white-balance-sunny",air_temperature:"mdi:home-thermometer",air_humidity:"mdi:water",co2:"mdi:molecule-co2"};function $e(n){let i=0;for(let t of n)i=i*31+t.charCodeAt(0)>>>0;return i}function Ft(n){return n.charAt(0).toUpperCase()+n.slice(1)}function te(n,i,t){let e=n.includes("temperature")&&t==="\xB0F"?i*9/5+32:i;return Math.round(e*10)/10}function ee(n,i,t){let e=n.includes("temperature")&&t==="\xB0F"?(i-32)*5/9:i;return Math.round(e*100)/100}function ie(n,i,t){return n.includes("temperature")?t:i??""}function N(n,i){let t=new Date(n).getTime()-Date.now(),e=new Intl.RelativeTimeFormat(i||"en",{numeric:"auto"}),r=Math.round(t/6e4);if(Math.abs(r)<60)return e.format(r,"minute");let s=Math.round(r/60);return Math.abs(s)<36?e.format(s,"hour"):e.format(Math.round(s/24),"day")}function K(n,i){let t=i.entities,e=t.status?n.states[t.status]:void 0,r=e?.state??"unavailable",s=e?.attributes.problems??[],o=(h,c)=>s.some(f=>f.metric===h&&f.status===c),a=h=>h[$e(i.plant_id)%h.length];switch(r){case"ok":return{mood:"happy",say:a(["Feeling great!","Living my best life.","All good here!","Thriving!"])};case"needs_water":return{mood:"thirsty",say:`Thirsty! ${Ft(Fe(n,i))}, please.`};case"attention":case"needs_care":return o("soil_moisture","high")?{mood:"too_wet",say:"Glug\u2026 too much water!"}:o("air_temperature","low")||o("soil_temperature","low")?{mood:"too_cold",say:"Brrr, it's cold in here."}:o("illuminance","high")?{mood:"too_hot",say:"Too much sun!"}:o("air_humidity","low")?{mood:"too_hot",say:"The air is so dry\u2026"}:{mood:"too_hot",say:"Phew, it's hot in here."};case"sensor_issue":return{mood:"sensor_issue",say:"I can't feel my sensor."};case"no_sensors":return{mood:"no_sensors",say:"Napping. I'll tell you when I'm thirsty."};default:return{mood:"no_sensors",say:"Waking up\u2026"}}}function Fe(n,i){let t=i.entities.water_amount?n.states[i.entities.water_amount]:void 0;return t&&!isNaN(Number(t.state))?`about ${E(w(Number(t.state)),t.attributes.unit_of_measurement??"")}`:"until it drains"}var at=["thirsty","too_hot","too_cold","too_wet","sensor_issue","no_sensors","happy"];async function ht(n){return n.callWS({type:"plantsistant/plants/list"})}function lt(n){return Object.values(n.entities??{}).filter(i=>i.platform==="plantsistant").map(i=>i.entity_id).sort().join(",")}var Zt={1:"full sun (4+ hours of direct sun)",2:"bright light without direct sun",3:"medium light, a few metres from a window",4:"low light"},Ee={1:[10,18],2:[18,24],3:[21,29]},Qt={1:"Likes humid air (50%+): group plants together or use a humidifier.","1-2":"Likes fairly humid air (40%+).",2:"Normal indoor humidity is fine.","2-3":"Copes with dry air.",3:"Happy in dry air."},Ce={1:"Keep the soil moist; don't let it dry out.","1-2":"Keep it lightly moist; water when the surface starts to dry.",2:"Water when the surface of the soil has dried.","2-3":"Let the top part of the soil dry out before watering.",3:"Let the soil get fairly dry before watering."};function Xt(n){let[i,t]=n.split("-").map(Number),e=Math.min(i,t??i),r=Math.max(i,t??i);return Array.from({length:r-e+1},(s,o)=>e+o)}function dt(n,i){let t=n?.care;if(!t)return[];let e=[],r=Xt(t.light),s=Zt[String(r[0])],o=Zt[String(r[r.length-1])];e.push({icon:"mdi:white-balance-sunny",text:r.length>1?`Best in ${s}; copes with ${o}.`:`Needs ${s}.`});let a=Ce[t.water],h=n?.routines?.[0];a&&e.push({icon:"mdi:watering-can",text:h?`${a} Without a sensor: about every ${h.every_days} days.`:a});let c=Xt(t.temperature).map(f=>Ee[String(f)]).filter(Boolean);if(c.length){let f=Math.min(...c.map(p=>p[0])),g=Math.max(...c.map(p=>p[1])),m=p=>i==="\xB0F"?`${Math.round(p*9/5+32)} \xB0F`:`${p} \xB0C`;e.push({icon:"mdi:thermometer",text:`Likes about ${m(f)} at night and ${m(g)} by day; avoid cold draughts.`})}return Qt[t.humidity]&&e.push({icon:"mdi:water-percent",text:Qt[t.humidity]}),n?.notes&&e.push({icon:"mdi:lightbulb-on-outline",text:n.notes}),e}function Et(n){let i=Math.max(0,Math.round((Date.now()-new Date(n).getTime())/6e4));if(i<60)return`${i} minute${i===1?"":"s"}`;let t=Math.round(i/60);if(t<36)return`${t} hour${t===1?"":"s"}`;let e=Math.round(t/24);return`${e} day${e===1?"":"s"}`}async function ct(n){return n.callWS({type:"plantsistant/presets/list"})}var S={soil_moisture:"Soil moisture",soil_temperature:"Soil temperature",soil_conductivity:"Fertility",soil_ph:"Soil pH",illuminance:"Light",air_temperature:"Room temperature",air_humidity:"Air humidity",co2:"CO\u2082"},Ct={ok:"OK",needs_water:"Needs water",needs_care:"Needs care",attention:"Needs attention",sensor_issue:"Sensor issue",no_sensors:"No sensors",unknown:"Waiting for readings",unavailable:"Unavailable"},Dt={small:"Small (about 0.5 L)",medium:"Medium (about 1.5 L)",large:"Large (about 4 L)",xl:"Extra large (about 10 L)"},kt={sensor_or_interval:"Sensor, or the interval when there is no reading",sensor:"Only the moisture sensor",interval:"Only the interval"},v={name_required:"Give the plant a name.",area_required:"Choose the room the plant is in.",area_not_found:"That room no longer exists. Choose another one.",sensor_in_use:"That soil sensor is already used by another plant.",own_entity:"That is one of Plantsistant's own sensors. Pick the original sensor.",preset_not_found:"That plant type no longer exists.",plant_not_found:"That plant no longer exists.",not_set_up:"Plantsistant is not set up yet (Settings \u2192 Devices & services)."},re={name:"Name",area_id:"Room",preset:"Preset",show_all:"Show all sensors",pot_size:"Pot size",trigger:"When to water",every_days:"Water every",amount_ml:"Water amount (empty = estimate from the pot)",...Object.fromEntries(Object.entries(S).flatMap(([n,i])=>[[`${n}_min`,`${i}: minimum`],[`${n}_max`,`${i}: maximum`]])),...S};var De={happy:["happy","happy"],thirsty:["thirsty","thirsty"],too_hot:["too hot","too hot"],too_cold:["too cold","too cold"],too_wet:["too wet","too wet"],sensor_issue:["sensor issue","sensor issues"],no_sensors:["napping","napping"]},St=new Set(["thirsty","too_hot","too_cold","too_wet","sensor_issue"]),ke=20,se=["show_upcoming","show_driest","show_rooms","show_tip"],$=class extends F{constructor(){super(...arguments);this._plants=[];this._presets=[];this._watered=new Set;this._signature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){let t={title:"Title",area:"Only show this room",show_upcoming:"Coming up: the next waterings",show_driest:"Driest first: soil moisture of plants with sensors",show_rooms:"Rooms: temperature and humidity",show_tip:"Tip of the day"};return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},...se.map(e=>({name:e,selector:{boolean:{}}}))],computeLabel:e=>t[e.name]}}setConfig(t){this._config=Object.fromEntries([...se.map(e=>[e,!0]),...Object.entries(t)])}getCardSize(){return 5+Math.ceil(this._plants.length/4)}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let e=lt(t);e!==this._signature&&(this._signature=e,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await ht(this._hass),this._presets.length||(this._presets=await ct(this._hass)),this._error=void 0}catch(t){this._error=v[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_state(t){return t?this._hass?.states[t]:void 0}_num(t){let e=this._state(t),r=e?Number(e.state):NaN;return isNaN(r)?void 0:r}_rows(){let t=this._hass,e=this._config.area;return this._plants.filter(r=>!e||r.area_id===e).map(r=>({plant:r,...K(t,r),room:r.area_id&&t.areas?.[r.area_id]?.name||""})).sort((r,s)=>at.indexOf(r.mood)-at.indexOf(s.mood)||r.room.localeCompare(s.room)||r.plant.name.localeCompare(s.plant.name))}_upcoming(t){return t.filter(e=>!St.has(e.mood)).map(e=>{let r=this._state(e.plant.entities.next_watering)?.state,s=r&&!["unknown","unavailable"].includes(r)?new Date(r):null;return{row:e,when:s}}).filter(e=>!!e.when&&!isNaN(e.when.getTime())).sort((e,r)=>e.when.getTime()-r.when.getTime()).slice(0,3)}_lastWatered(t){let e=this._state(t.entities.last_watered);if(!e||["unknown","unavailable"].includes(e.state))return"";let r=N(e.state,this._hass.language),s=e.attributes.by,o=e.attributes.source;return s?`watered by ${s} ${r}`:o==="sensor"?`the sensor noticed a watering ${r}`:`watered ${r}`}_lowBatteries(t){let e=[];for(let r of t)for(let s of r.plant.batteries??[]){let o=this._state(s);if(!o)continue;let a=Number(o.state);["unknown","unavailable"].includes(o.state)?e.push({row:r,level:null}):!isNaN(a)&&a<=ke&&e.push({row:r,level:a})}return e}_driest(t){return t.map(e=>{let r=this._num(e.plant.entities.soil_moisture),s=e.plant.limits.soil_moisture??{};if(r===void 0)return null;let o=s.min??0,a=s.max??100,h=Math.max(0,Math.min(100,(r-o)/Math.max(a-o,1)*100));return{row:e,value:r,pct:h,min:s.min}}).filter(e=>e!==null).sort((e,r)=>e.pct-r.pct).slice(0,4)}_rooms(t){let e=new Map;for(let r of t){if(!r.room)continue;let s=e.get(r.room)??{room:r.room},o=this._state(r.plant.entities.air_temperature),a=this._num(r.plant.entities.air_humidity);!s.temp&&o&&!isNaN(Number(o.state))&&(s.temp=E(w(Number(o.state)),o.attributes.unit_of_measurement??"")),!s.hum&&a!==void 0&&(s.hum=`${w(a)}%`),e.set(r.room,s)}return[...e.values()].filter(r=>r.temp||r.hum)}_tip(t){let e=new Set(t.map(a=>a.plant.preset_ref?.key).filter(Boolean)),r=this._presets.filter(a=>e.has(a.key)&&a.notes);if(!r.length)return null;let s=Math.floor(Date.now()/864e5),o=r[s%r.length];return{name:o.name,text:o.notes}}render(){if(!this._config||!this._hass)return d;let t=this._config,e=this._rows(),r=e.filter(p=>St.has(p.mood)),s=e.filter(p=>!St.has(p.mood)),o=r[0]?.mood??(e.some(p=>p.mood==="happy")?"happy":"no_sensors"),a=this._lowBatteries(e),h=e.filter(p=>p.plant.plant_type?.update_available),c=t.show_driest?this._driest(e):[],f=t.show_upcoming?this._upcoming(e):[],g=t.show_rooms?this._rooms(e):[],m=t.show_tip?this._tip(e):null;return l`
      <ha-card class="mood-${o}">
        <div class="hero">
          <div class="hero-face">${k(o)}</div>
          <div class="hero-text">
            <div class="eyebrow">${t.title??"Our plants"}</div>
            <div class="headline">${this._headline(e,r)}</div>
            ${e.length?l`<div class="chips">${this._chips(e)}</div>`:d}
          </div>
        </div>

        ${this._error?l`<div class="error">${this._error}</div>`:d}

        ${a.length||h.length?l`<div class="notices">
              ${a.map(({row:p,level:u})=>l`<div class="notice warn">
                  <ha-icon icon=${u===null?"mdi:battery-off-outline":"mdi:battery-alert-variant-outline"}></ha-icon>
                  <span>
                    <strong>${p.plant.name}</strong>'s sensor
                    ${u===null?"isn't reporting its battery":`battery is at ${w(u)}%`}
                  </span>
                </div>`)}
              ${h.length?l`<div class="notice info">
                    <ha-icon icon="mdi:new-box"></ha-icon>
                    <span>
                      New plant values for
                      <strong>${h.map(p=>p.plant.name).join(", ")}</strong>. Use
                      <em>Reload config</em> on the plant's pencil to load them.
                    </span>
                  </div>`:d}
            </div>`:d}

        ${r.length?this._renderNeeds(r):d}

        ${c.length?l`<section>
              <h3>Driest first</h3>
              <div class="driest">
                ${c.map(({row:p,value:u,pct:b,min:y})=>l`<button
                    class="dry mood-${p.mood}"
                    @click=${()=>this._openPlant(p.plant)}
                  >
                    <span class="dry-name">${p.plant.name}</span>
                    <span class="dry-bar" aria-hidden="true">
                      <span class="dry-fill" style="width:${Math.max(b,3)}%"></span>
                    </span>
                    <span class="dry-value">
                      ${w(u)}%${y!==void 0?l`<small> / ${w(y)}% min</small>`:d}
                    </span>
                  </button>`)}
              </div>
            </section>`:d}

        ${s.length?l`<section>
              <h3>${r.length?"Doing fine":"Everyone"}</h3>
              <div class="faces">${s.map(p=>this._renderFace(p))}</div>
            </section>`:d}

        ${f.length?l`<section>
              <h3>Coming up</h3>
              <div class="upcoming">
                ${f.map(({row:p,when:u})=>{let b=this._lastWatered(p.plant);return l`<button
                    class="up"
                    @click=${()=>this._openPlant(p.plant)}
                  >
                    <ha-icon icon="mdi:watering-can-outline"></ha-icon>
                    <span class="up-main">
                      <span class="up-name">${p.plant.name}</span>
                      <span class="up-meta">${[p.room,b].filter(Boolean).join(" \xB7 ")}</span>
                    </span>
                    <span class="up-when">${N(u.toISOString(),this._hass.language)}</span>
                  </button>`})}
              </div>
            </section>`:d}

        ${g.length?l`<section>
              <h3>Rooms</h3>
              <div class="rooms">
                ${g.map(p=>l`<div class="room-tile">
                    <span class="room-name">${p.room}</span>
                    <span class="room-values">
                      ${p.temp?l`<span><ha-icon icon="mdi:thermometer"></ha-icon>${p.temp}</span>`:d}
                      ${p.hum?l`<span><ha-icon icon="mdi:water-percent"></ha-icon>${p.hum}</span>`:d}
                    </span>
                  </div>`)}
              </div>
            </section>`:d}

        ${m?l`<div class="tip">
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span><strong>Tip · ${m.name}:</strong> ${m.text}</span>
            </div>`:d}
        ${this._open?this._renderPlantWindow():d}
      </ha-card>
    `}_headline(t,e){return t.length?e.length===1?`${e[0].plant.name} needs you`:e.length>1?`${e.length} plants need you`:t.length===1?`${t[0].plant.name} is doing fine`:t.every(r=>r.mood==="happy")?`All ${t.length} plants are happy`:`All ${t.length} plants are fine`:"No plants yet"}_chips(t){let e=new Map;for(let r of t)e.set(r.mood,(e.get(r.mood)??0)+1);return at.filter(r=>e.has(r)).map(r=>{let s=e.get(r),[o,a]=De[r]??[r,r];return l`<span class="chip chip-${r}">
        ${k(r,"mini")}<strong>${s}</strong> ${s===1?o:a}
      </span>`})}_renderNeeds(t){let e=t.filter(o=>o.mood==="thirsty"),r=e.reduce((o,a)=>o+(this._num(a.plant.entities.water_amount)??0),0),s=this._state(e[0]?.plant.entities.water_amount)?.attributes.unit_of_measurement??"mL";return l`<section>
      <h3>Needs you</h3>
      ${e.length?l`<div class="round">
            <ha-icon icon="mdi:watering-can"></ha-icon>
            <span>
              <strong>Watering round:</strong> ${e.length}
              plant${e.length===1?"":"s"}${r?l`, about <strong>${E(w(r),s)}</strong> in total`:d}
            </span>
          </div>`:d}
      <div class="needs">${t.map(o=>this._renderNeed(o))}</div>
    </section>`}_renderNeed(t){let e=this._watered.has(t.plant.plant_id),r=t.mood==="thirsty"&&!!t.plant.entities.mark_watered,s=this._state(t.plant.entities.status)?.attributes.due_since;return l`<div class="need mood-${t.mood}">
      <button class="need-face" @click=${()=>this._openPlant(t.plant)}>
        ${k(t.mood)}
      </button>
      <button class="need-text" @click=${()=>this._openPlant(t.plant)}>
        <span class="need-name">
          ${t.plant.name}${t.room?l`<span class="room"> · ${t.room}</span>`:d}
        </span>
        <span class="need-say">${t.say}</span>
        ${t.mood==="thirsty"&&s?l`<span class="need-since">Thirsty for ${Et(s)}</span>`:d}
      </button>
      ${r?l`<button
            class="water ${e?"done":""}"
            ?disabled=${e}
            @click=${()=>this._markWatered(t.plant)}
          >
            <ha-icon icon=${e?"mdi:check":"mdi:watering-can"}></ha-icon>
            ${e?"Thanks!":"Watered"}
          </button>`:l`<ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>`}
    </div>`}_renderFace(t){return l`<button
      class="face-tile mood-${t.mood}"
      title="${t.plant.name}: ${t.say}"
      @click=${()=>this._openPlant(t.plant)}
    >
      <span class="face">${k(t.mood)}</span>
      <span class="face-name">${t.plant.name}</span>
      ${t.room?l`<span class="face-room">${t.room}</span>`:d}
    </button>`}async _markWatered(t){let e=t.entities.mark_watered;!e||!this._hass||(await this._hass.callService("button","press",{entity_id:e}),this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(t.plant_id),this._watered=r},3e3))}_openPlant(t){this._open=t.plant_id}_closePlant(){this._open=void 0}updated(){let t=this.renderRoot.querySelector("dialog#plant");t&&!t.open&&(t.querySelectorAll("details").forEach(e=>e.open=!1),t.showModal())}_renderPlantWindow(){let t=this._hass,e=this._plants.find(y=>y.plant_id===this._open);if(!e)return d;let{mood:r,say:s}=K(t,e),o=e.area_id&&t.areas?.[e.area_id]?.name||"",a=this._presets.find(y=>y.key===e.preset_ref?.key),h=dt(a,t.config?.unit_system?.temperature??"\xB0C"),c=this._state(e.entities.status)?.attributes.due_since,f=Object.keys(S).filter(y=>e.entities[y]),g=this._state(e.entities.next_watering)?.state,m=r==="thirsty"?"now":g&&!["unknown","unavailable"].includes(g)?N(g,t.language):e.sources.soil_moisture?.length?"when the sensor says so":"",p=this._lastWatered(e),u=this._state(e.entities.water_amount),b=this._watered.has(e.plant_id);return l`<dialog
      id="plant"
      aria-labelledby="plant-title"
      @cancel=${y=>{y.preventDefault(),this._closePlant()}}
      @click=${y=>y.target===y.currentTarget&&this._closePlant()}
    >
      <div class="modal mood-${r}">
        <button class="close" aria-label="Close" @click=${this._closePlant}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
        <div class="m-hero">
          <div class="m-face">${k(r)}</div>
          <div class="m-id">
            <h2 id="plant-title">${e.name}</h2>
            <div class="m-sub">${[o,a?.name].filter(Boolean).join(" \xB7 ")}</div>
            <div class="m-say">${s}</div>
            ${r==="thirsty"&&c?l`<div class="need-since">Thirsty for ${Et(c)}</div>`:d}
          </div>
        </div>

        ${f.length?l`<div class="m-section">
              ${f.map(y=>this._renderReading(e,y))}
            </div>`:d}

        ${r==="thirsty"&&e.entities.mark_watered?l`<button
              class="water big ${b?"done":""}"
              ?disabled=${b}
              @click=${()=>this._markWatered(e)}
            >
              <ha-icon icon=${b?"mdi:check":"mdi:watering-can"}></ha-icon>
              ${b?"Thanks!":"I watered it"}
            </button>`:d}

        <details class="m-fold">
          <summary>
            <ha-icon icon="mdi:watering-can-outline"></ha-icon>
            <span class="fold-title">Watering</span>
            <span class="fold-hint">${m?`next: ${m}`:""}</span>
            <ha-icon class="fold-chevron" icon="mdi:chevron-down"></ha-icon>
          </summary>
          <div class="fold-body">
            ${p?l`<div class="m-line"><ha-icon icon="mdi:account-check-outline"></ha-icon>${Ft(p)}</div>`:d}
            ${u&&!isNaN(Number(u.state))?l`<div class="m-line">
                  <ha-icon icon="mdi:cup-water"></ha-icon>About
                  ${E(w(Number(u.state)),u.attributes.unit_of_measurement??"")}
                  each time
                </div>`:d}
            ${m?l`<div class="m-line"><ha-icon icon="mdi:calendar-clock"></ha-icon>Next watering: ${m}</div>`:d}
          </div>
        </details>

        ${h.length?l`<details class="m-fold">
              <summary>
                <ha-icon icon="mdi:sprout-outline"></ha-icon>
                <span class="fold-title">How to care for ${a?.name??e.name}</span>
                <span class="fold-hint"></span>
                <ha-icon class="fold-chevron" icon="mdi:chevron-down"></ha-icon>
              </summary>
              <div class="fold-body">
                <ul class="m-guide">
                  ${h.map(y=>l`<li><ha-icon icon=${y.icon}></ha-icon><span>${y.text}</span></li>`)}
                </ul>
                ${a?.reference?l`<a
                      class="m-source"
                      href=${a.reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source: ${a.reference.title}
                    </a>`:d}
              </div>
            </details>`:d}

        <div class="m-actions">
          <button class="text" @click=${()=>this._moreInfo(e.entities.status)}>
            More details
          </button>
          <button class="primary" @click=${this._closePlant}>Close</button>
        </div>
      </div>
    </dialog>`}_renderReading(t,e){let r=this._state(t.entities[e]),s=r?Number(r.state):NaN,o=!isNaN(s),a=r?.attributes.unit_of_measurement??"",h=nt(t.limits[e]??{},e,a),c=r?.attributes.status??"unknown",f=a==="%"?100:Math.max(h.max??0,(h.min??0)*2,o?s*1.2:0,1),g=b=>Math.min(100,Math.max(0,b/f*100)),m=g(h.min??0),p=g(h.max??f),u=h.min!==void 0||h.max!==void 0?`Good range: ${E(`${w(h.min)}\u2013${w(h.max)}`,a)}`:"";return l`<button
      class="m-reading"
      title=${u}
      @click=${()=>this._moreInfo(t.entities[e])}
    >
      <ha-icon icon=${ot[e]??"mdi:gauge"}></ha-icon>
      <span class="m-label">${S[e]}</span>
      <span class="m-bar" aria-hidden="true">
        <span class="m-band" style="left:${m}%;width:${Math.max(p-m,0)}%"></span>
        ${o?l`<span class="m-dot m-${c}" style="left:${g(s)}%"></span>`:d}
      </span>
      <strong class="m-${c}">${o?E(w(s),a):"\u2013"}</strong>
    </button>`}_moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};$.styles=H`
    :host {
      --ps-ok: var(--success-color, #43a047);
      --ps-water: var(--info-color, #039be5);
      --ps-attention: var(--warning-color, #ffa000);
      --ps-issue: var(--disabled-text-color, #9e9e9e);
      --ps-muted: var(--secondary-text-color, #727272);
    }
    ha-card {
      --ps-mood: var(--ps-ok);
      padding: 18px;
      overflow: hidden;
      background:
        radial-gradient(
          120% 90% at 0% 0%,
          color-mix(in srgb, var(--ps-mood) 22%, transparent),
          transparent 60%
        ),
        var(--ha-card-background, var(--card-background-color, #fff));
    }
    ha-card.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    ha-card.mood-too_hot,
    ha-card.mood-too_cold,
    ha-card.mood-too_wet {
      --ps-mood: var(--ps-attention);
    }
    ha-card.mood-sensor_issue,
    ha-card.mood-no_sensors {
      --ps-mood: var(--ps-issue);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
      border-radius: 8px;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    svg.mini {
      width: 20px;
      height: 20px;
    }

    /* hero */
    .hero {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .hero-face {
      flex: 0 0 auto;
      width: 104px;
      height: 104px;
      padding: 8px;
      box-sizing: border-box;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
      box-shadow: 0 0 0 6px color-mix(in srgb, var(--ps-mood) 8%, transparent);
    }
    .mood-happy .hero-face svg {
      animation: bob 3s ease-in-out infinite;
    }
    .mood-thirsty .hero-face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    @keyframes wobble {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-4deg); }
      75% { transform: rotate(4deg); }
    }
    @keyframes bob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-2px); }
    }
    @media (prefers-reduced-motion: reduce) {
      svg {
        animation: none !important;
      }
    }
    .hero-text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .eyebrow {
      color: var(--ps-muted);
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .headline {
      font-size: 1.5rem;
      font-weight: 700;
      line-height: 1.15;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px 3px 4px;
      border-radius: 999px;
      font-size: 0.85rem;
      background: color-mix(in srgb, var(--ps-muted) 14%, transparent);
    }
    .chip-happy {
      background: color-mix(in srgb, var(--ps-ok) 18%, transparent);
    }
    .chip-thirsty {
      background: color-mix(in srgb, var(--ps-water) 20%, transparent);
    }
    .chip-too_hot,
    .chip-too_cold,
    .chip-too_wet {
      background: color-mix(in srgb, var(--ps-attention) 20%, transparent);
    }
    .error {
      color: var(--error-color, #db4437);
      margin-top: 12px;
    }

    /* notices */
    .notices {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 14px;
    }
    .notice {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 10px;
      font-size: 0.88rem;
      --mdc-icon-size: 20px;
    }
    .notice.warn {
      background: color-mix(in srgb, var(--ps-attention) 14%, transparent);
    }
    .notice.warn ha-icon {
      color: var(--ps-attention);
    }
    .notice.info {
      background: color-mix(in srgb, var(--ps-water) 12%, transparent);
    }
    .notice.info ha-icon {
      color: var(--ps-water);
    }

    /* sections */
    section {
      margin-top: 18px;
    }
    h3 {
      margin: 0 0 8px;
      color: var(--ps-muted);
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    /* needs you */
    .round {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      margin-bottom: 8px;
      border-radius: 12px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--ps-water) 26%, transparent),
        color-mix(in srgb, var(--ps-water) 8%, transparent)
      );
      --mdc-icon-size: 22px;
    }
    .round ha-icon {
      color: var(--ps-water);
    }
    .needs {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .need {
      --ps-mood: var(--ps-attention);
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 10px 8px 8px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--ps-mood) 12%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--ps-mood) 35%, transparent);
    }
    .need.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    .need.mood-sensor_issue {
      --ps-mood: var(--ps-issue);
    }
    .need-face {
      flex: 0 0 auto;
      width: 52px;
      height: 52px;
      padding: 4px;
      box-sizing: border-box;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
    }
    .need.mood-thirsty .need-face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    .need-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .need-name {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .room {
      color: var(--ps-muted);
      font-weight: 400;
    }
    .need-say {
      font-size: 0.9rem;
    }
    .need-since {
      font-size: 0.78rem;
      color: var(--ps-water);
      font-weight: 600;
    }
    .chevron {
      color: var(--ps-muted);
      --mdc-icon-size: 20px;
    }
    button.water {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 7px 14px;
      border-radius: 18px;
      font-weight: 600;
      background: var(--ps-water);
      color: #fff;
      --mdc-icon-size: 18px;
    }
    button.water.done {
      background: var(--ps-ok);
      cursor: default;
    }

    /* driest first */
    .driest {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .dry {
      display: grid;
      grid-template-columns: minmax(80px, 30%) 1fr auto;
      align-items: center;
      gap: 10px;
      font-size: 0.88rem;
    }
    .dry-name {
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dry-bar {
      height: 8px;
      border-radius: 4px;
      background: var(--divider-color, rgba(0, 0, 0, 0.12));
      overflow: hidden;
    }
    .dry-fill {
      display: block;
      height: 100%;
      border-radius: 4px;
      background: linear-gradient(90deg, var(--ps-attention), var(--ps-water));
    }
    .dry.mood-thirsty .dry-fill {
      background: var(--ps-attention);
    }
    .dry-value {
      font-weight: 600;
      white-space: nowrap;
    }
    .dry-value small {
      color: var(--ps-muted);
      font-weight: 400;
    }

    /* faces grid */
    .faces {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 8px;
    }
    .face-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 10px 6px 8px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--ps-muted) 7%, transparent);
      text-align: center;
      transition: transform 0.15s, background 0.15s;
    }
    .face-tile:hover {
      transform: translateY(-2px);
      background: color-mix(in srgb, var(--ps-ok) 12%, transparent);
    }
    .face {
      width: 56px;
      height: 56px;
    }
    .face-tile.mood-happy .face svg {
      animation: bob 3s ease-in-out infinite;
    }
    .face-name {
      font-weight: 600;
      font-size: 0.85rem;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .face-room {
      color: var(--ps-muted);
      font-size: 0.72rem;
    }

    /* coming up */
    .upcoming {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .up {
      display: grid;
      grid-template-columns: 22px 1fr auto;
      align-items: center;
      gap: 10px;
      padding: 6px 4px;
      border-radius: 8px;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .up:hover {
      background: color-mix(in srgb, var(--ps-muted) 8%, transparent);
    }
    .up ha-icon {
      color: var(--ps-water);
    }
    .up-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .up-name {
      font-weight: 600;
    }
    .up-meta {
      color: var(--ps-muted);
      font-size: 0.8rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .up-when {
      color: var(--ps-muted);
      white-space: nowrap;
    }

    /* rooms */
    .rooms {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 8px;
    }
    .room-tile {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--ps-muted) 7%, transparent);
    }
    .room-name {
      font-weight: 600;
      font-size: 0.88rem;
    }
    .room-values {
      display: flex;
      gap: 12px;
      font-size: 0.9rem;
      --mdc-icon-size: 16px;
    }
    .room-values ha-icon {
      color: var(--ps-muted);
      margin-right: 2px;
    }

    /* tip */
    .tip {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      margin-top: 18px;
      padding: 10px 12px;
      border-radius: 12px;
      font-size: 0.88rem;
      background: color-mix(in srgb, var(--ps-ok) 10%, transparent);
      --mdc-icon-size: 20px;
    }
    .tip ha-icon {
      color: var(--ps-ok);
    }

    /* plant window */
    dialog {
      border: none;
      padding: 0;
      border-radius: 20px;
      width: min(460px, calc(100vw - 24px));
      max-height: calc(100vh - 24px);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.5);
    }
    .modal {
      --ps-mood: var(--ps-ok);
      position: relative;
      padding: 20px;
      background: radial-gradient(
          120% 70% at 0% 0%,
          color-mix(in srgb, var(--ps-mood) 22%, transparent),
          transparent 60%
        );
    }
    .modal.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    .modal.mood-too_hot,
    .modal.mood-too_cold,
    .modal.mood-too_wet {
      --ps-mood: var(--ps-attention);
    }
    .modal.mood-sensor_issue,
    .modal.mood-no_sensors {
      --ps-mood: var(--ps-issue);
    }
    .close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-muted) 14%, transparent);
      --mdc-icon-size: 20px;
    }
    .m-hero {
      display: flex;
      gap: 14px;
      align-items: center;
      padding-right: 36px;
    }
    .m-face {
      flex: 0 0 auto;
      width: 96px;
      height: 96px;
      padding: 8px;
      box-sizing: border-box;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
    }
    .modal.mood-happy .m-face svg {
      animation: bob 3s ease-in-out infinite;
    }
    .modal.mood-thirsty .m-face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    .m-id {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .m-id h2 {
      margin: 0;
      font-size: 1.4rem;
      line-height: 1.15;
    }
    .m-sub {
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .m-say {
      align-self: flex-start;
      margin-top: 4px;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 0.9rem;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
    }
    .m-section {
      margin-top: 16px;
    }
    .m-reading {
      width: 100%;
      display: grid;
      grid-template-columns: 20px auto minmax(60px, 1fr) auto;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .m-label {
      color: var(--ps-muted);
    }
    .m-bar {
      position: relative;
      height: 8px;
      border-radius: 4px;
      background: var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .m-band {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 4px;
      background: color-mix(in srgb, var(--ps-ok) 50%, transparent);
    }
    .m-dot {
      position: absolute;
      top: 50%;
      width: 12px;
      height: 12px;
      margin: -6px 0 0 -6px;
      border-radius: 50%;
      background: var(--primary-text-color);
      border: 2px solid var(--card-background-color);
    }
    .m-dot.m-low,
    .m-dot.m-high {
      background: var(--ps-attention);
    }
    .m-fold {
      margin-top: 10px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--ps-muted) 8%, transparent);
    }
    .m-fold summary {
      list-style: none;
      display: grid;
      grid-template-columns: 20px auto 1fr 20px;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.92rem;
      --mdc-icon-size: 18px;
    }
    .m-fold summary::-webkit-details-marker {
      display: none;
    }
    .fold-hint {
      color: var(--ps-muted);
      font-weight: 400;
      font-size: 0.85rem;
      text-align: right;
    }
    .fold-chevron {
      color: var(--ps-muted);
      transition: transform 0.2s;
    }
    .m-fold[open] .fold-chevron {
      transform: rotate(180deg);
    }
    .fold-body {
      padding: 0 12px 12px;
    }
    .m-line {
      display: grid;
      grid-template-columns: 20px 1fr;
      align-items: center;
      gap: 8px;
      padding: 5px 0;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .m-reading ha-icon,
    .m-line ha-icon {
      color: var(--ps-muted);
    }
    .m-range {
      color: var(--ps-muted);
      font-size: 0.8rem;
    }
    .m-low,
    .m-high {
      color: var(--ps-attention);
    }
    button.water.big {
      margin-top: 8px;
      width: 100%;
      justify-content: center;
      padding: 10px;
    }
    .m-guide {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .m-guide li {
      display: grid;
      grid-template-columns: 20px 1fr;
      gap: 8px;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .m-guide ha-icon {
      color: var(--ps-ok);
      margin-top: 1px;
    }
    .m-source {
      display: block;
      margin-top: 10px;
      font-size: 0.75rem;
      color: var(--ps-muted);
    }
    .m-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 18px;
    }
    .m-actions button.text {
      color: var(--primary-color);
      font-weight: 600;
      padding: 8px 12px;
    }
    .m-actions button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 600;
      padding: 8px 18px;
      border-radius: 18px;
    }
  `,x([_()],$.prototype,"_config",2),x([_()],$.prototype,"_plants",2),x([_()],$.prototype,"_presets",2),x([_()],$.prototype,"_error",2),x([_()],$.prototype,"_watered",2),x([_()],$.prototype,"_open",2),$=x([et("plantsistant-summary-card")],$);window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-summary-card",name:"Plantsistant summary",description:"All your plants at a glance: their moods, who needs you, and what's coming up.",preview:!0});var Se=Object.keys(S),ne="__none__",Re=["snake_plant","monstera","pothos","peace_lily","spider_plant","zz_plant","fiddle_leaf_fig","basil"],A=class extends F{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._info=new Set;this._presets=[];this._entitySignature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_add",selector:{boolean:{}}}],computeLabel:t=>({title:"Title",area:"Only show this room",show_add:"Show the Add plant buttons"})[t.name]}}setConfig(t){this._config={show_add:!0,...t}}getCardSize(){return 2+Math.ceil(this._visiblePlants().length/2)*3}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let e=lt(t);e!==this._entitySignature&&(this._entitySignature=e,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await ht(this._hass),this._presets.length||(this._presets=await ct(this._hass)),this._error=void 0}catch(t){this._error=v[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_visiblePlants(){let t=this._config?.area;return t?this._plants.filter(e=>e.area_id===t):this._plants}_groups(){let t=this._hass?.areas??{},e=new Map;for(let r of this._visiblePlants()){let s=r.area_id??ne;e.has(s)||e.set(s,{areaId:s,name:t[s]?.name??"No room",plants:[]}),e.get(s).plants.push(r)}for(let r of e.values())r.plants.sort((s,o)=>s.name.localeCompare(o.name));return[...e.values()].sort((r,s)=>r.name.localeCompare(s.name))}render(){if(!this._config||!this._hass)return d;let t=this._groups(),e=this._config.show_add!==!1;return l`
      <ha-card>
        <div class="header">
          <div class="heading">
            <div class="title">${this._config.title??"Plants"}</div>
            ${t.length?l`<div class="summary">${this._summary()}</div>`:d}
          </div>
          ${e?l`<button class="primary" @click=${()=>this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`:d}
        </div>
        ${this._error?l`<div class="error">${this._error}</div>`:d}
        ${!this._error&&t.length===0?l`<div class="empty">
              ${k("no_sensors","big")}
              <div>No plants yet.${e?" Add your first one!":""}</div>
            </div>`:d}
        ${t.map(r=>l`
            <section class="area">
              <div class="area-head">
                <span>${r.name}</span>
                ${e&&r.areaId!==ne?l`<button
                      class="text small"
                      title="Add a plant to ${r.name}"
                      @click=${()=>this._openWizard(r.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`:d}
              </div>
              <div class="grid">${r.plants.map(s=>this._renderPlant(s))}</div>
            </section>
          `)}
        ${this._wizard?this._renderWizard():d}
      </ha-card>
    `}_summary(){let t=this._visiblePlants(),e={};for(let o of t){let a=this._mood(o).mood;e[a]=(e[a]??0)+1}let r=[`${t.length} plant${t.length===1?"":"s"}`];e.thirsty&&r.push(`${e.thirsty} thirsty`);let s=(e.too_hot??0)+(e.too_cold??0)+(e.too_wet??0);return s&&r.push(`${s} need${s===1?"s":""} attention`),e.sensor_issue&&r.push(`${e.sensor_issue} sensor issue`),r.length===1&&e.happy===t.length&&r.push("all happy"),r.join(" \xB7 ")}_mood(t){return K(this._hass,t)}_renderPlant(t){let e=this._hass,r=t.entities,s=r.status&&e.states[r.status]?.state||"unavailable",o=Se.filter(g=>r[g]&&e.states[r[g]]),a=this._watered.has(t.plant_id),{mood:h,say:c}=this._mood(t),f=!!t.plant_type?.update_available;return l`
      <div class="plant mood-${h}">
        <button
          class="face"
          title=${Ct[s]??s}
          aria-label="${t.name}: ${Ct[s]??s}"
          @click=${()=>r.status&&this._moreInfo(r.status)}
        >
          ${k(h)}
        </button>
        <div class="body">
          <div class="plant-head">
            <button
              class="name"
              @click=${()=>r.status&&this._moreInfo(r.status)}
              title="Details"
            >
              ${t.name}
            </button>
            ${this._careFor(t).length?l`<button
                  class="icon ${this._info.has(t.plant_id)?"active":""}"
                  title="How to care for ${t.name}"
                  aria-label="How to care for ${t.name}"
                  aria-expanded=${this._info.has(t.plant_id)}
                  @click=${()=>this._toggleInfo(t.plant_id)}
                >
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                </button>`:d}
            ${this._config.show_add!==!1?l`<button
                  class="icon ${f?"has-update":""}"
                  title=${f?`Edit ${t.name} (new values available)`:`Edit ${t.name}`}
                  aria-label="Edit ${t.name}"
                  @click=${()=>this._openWizard(t.area_id??void 0,t)}
                >
                  <ha-icon icon="mdi:pencil"></ha-icon>
                </button>`:d}
          </div>
          <div class="say">${c}</div>
        </div>
        ${this._info.has(t.plant_id)?this._renderInfo(t):d}
        ${o.length?l`<div class="metrics">
              ${o.map(g=>this._renderMetric(t,g))}
            </div>`:d}
        <div class="footer">
          <span class="when">${this._wateringText(t,s)}</span>
          ${r.mark_watered?l`<button
                class="water ${a?"done":""}"
                ?disabled=${a}
                @click=${()=>this._markWatered(t)}
              >
                <ha-icon icon=${a?"mdi:check":"mdi:watering-can"}></ha-icon>
                ${a?"Thanks!":"Watered"}
              </button>`:d}
        </div>
      </div>
    `}_renderMetric(t,e){let r=this._hass,s=t.entities[e],o=r.states[s],a=Number(o.state),h=o.attributes.unit_of_measurement??"",c=nt(t.limits[e]??{},e,h),f=o.state!=="unknown"&&o.state!=="unavailable"&&!isNaN(a),g=o.attributes.status??"unknown",m=h==="%"?100:Math.max(c.max??0,(c.min??0)*2,f?a*1.2:0,1),p=oe=>Math.min(100,Math.max(0,oe/m*100)),u=p(c.min??0),b=p(c.max??m),y=c.min!==void 0||c.max!==void 0?`Good range: ${E(`${w(c.min)}\u2013${w(c.max)}`,h)}`:"No limits set";return l`
      <button class="metric" title=${y} @click=${()=>this._moreInfo(s)}>
        <ha-icon class="metric-icon" icon=${ot[e]??"mdi:gauge"}></ha-icon>
        <span class="label">${S[e]}</span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${u}%;width:${Math.max(b-u,0)}%"></span>
          ${f?l`<span class="dot m-${g}" style="left:${p(a)}%"></span>`:d}
        </span>
        <span class="value m-${g}">${f?E(w(a),h):"\u2013"}</span>
      </button>
    `}_wateringText(t,e){let r=this._hass,s=t.entities,o=s.last_watered?r.states[s.last_watered]?.state:void 0,a=o&&!["unknown","unavailable"].includes(o)?`Watered ${N(o,r.language)}`:"";if(e==="needs_water")return a||"Not watered yet";let h=s.next_watering?r.states[s.next_watering]?.state:void 0;return h&&!["unknown","unavailable"].includes(h)?`Next watering ${N(h,r.language)}`:a||(t.sources.soil_moisture?.length?"The sensor decides when":"")}_typeOf(t){let e=t.preset_ref?.key;return e?this._presets.find(r=>r.key===e):void 0}_careFor(t){return dt(this._typeOf(t),this._hass?.config?.unit_system?.temperature??"\xB0C")}_toggleInfo(t){let e=new Set(this._info);e.has(t)?e.delete(t):e.add(t),this._info=e}_renderInfo(t){let e=this._typeOf(t);return l`<div class="info" role="note">
      <div class="info-title">How to care for ${e?.name??t.name}</div>
      <ul>
        ${this._careFor(t).map(r=>l`<li><ha-icon icon=${r.icon}></ha-icon><span>${r.text}</span></li>`)}
      </ul>
      ${e?.reference?l`<a class="source" href=${e.reference.url} target="_blank" rel="noopener noreferrer">
            Source: ${e.reference.title}
          </a>`:d}
    </div>`}async _markWatered(t){let e=t.entities.mark_watered;!e||!this._hass||(await this._hass.callService("button","press",{entity_id:e}),this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(t.plant_id),this._watered=r},3e3))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async _openWizard(t,e){if(!this._hass)return;await Pe();let r=[];try{r=await this._hass.callWS({type:"plantsistant/presets/list"})}catch(o){this._error=v[o?.code]??o?.message??String(o);return}let s=e?{name:e.name,area_id:e.area_id??"",preset:e.preset_ref?.key??"",show_all:!1,sources:{...e.sources},pot_size:e.pot.size??"medium",trigger:e.watering.trigger??"sensor_or_interval",every_days:e.watering.every_days??7,amount_ml:e.watering.amount_ml??void 0,limits:structuredClone(e.limits??{})}:{name:"",area_id:t??"",preset:"",show_all:!1,sources:{}};this._wizard={mode:e?"edit":"add",plant:e,step:1,presets:r,busy:!1,data:s,query:"",typeChosen:!!e,nameTouched:!!e,confirmDelete:!1}}_closeWizard(){this._wizard=void 0}updated(){let t=this.renderRoot.querySelector("dialog#wizard");t&&!t.open&&t.showModal()}_patch(t){this._wizard&&(this._wizard={...this._wizard,...t})}_type(){let t=this._wizard;return t.presets.find(e=>e.key===t.data.preset)}_matches(){let t=this._wizard,e=t.query.trim().toLocaleLowerCase();if(!e){let s=Re.map(a=>t.presets.find(h=>h.key===`builtin:${a}`));return[...t.presets.filter(a=>a.source==="household"),...s.filter(a=>!!a)].slice(0,8)}return t.presets.map(s=>{let o=[s.name,...s.aliases??[]].map(h=>h.toLocaleLowerCase()),a=o.some(h=>h.startsWith(e))?0:o.some(h=>h.split(/[\s(-]+/).some(c=>c.startsWith(e)))?1:o.some(h=>h.includes(e))?2:-1;return{p:s,score:a}}).filter(s=>s.score>=0).sort((s,o)=>s.score-o.score||s.p.name.localeCompare(o.p.name)).slice(0,8).map(s=>s.p)}_chooseType(t){let e=this._wizard,r=t?.routines?.[0],s={...e.data,preset:t?.key??""};(!e.nameTouched||!String(e.data.name??"").trim())&&(s.name=t?.name??""),t&&(s.trigger=r?.trigger??"sensor_or_interval",s.every_days=r?.every_days??7),s.limits=structuredClone(t?.limits??{}),this._patch({data:s,typeChosen:!0,query:"",error:void 0})}_renderTypePicker(){let t=this._wizard,e=this._type();if(t.typeChosen)return l`
        <div class="field-label">Plant type</div>
        <div class="type-chosen">
          <ha-icon icon=${e?.icon??"mdi:sprout"}></ha-icon>
          <span>${e?e.label??e.name:"Other / not sure"}</span>
          <button class="text" @click=${()=>this._patch({typeChosen:!1})}>Change</button>
        </div>
      `;let r=this._matches();return l`
      <label class="field-label" for="type-search">Plant type</label>
      <input
        id="type-search"
        class="search"
        type="search"
        autocomplete="off"
        placeholder="Search, e.g. snake plant"
        .value=${t.query}
        @input=${s=>this._patch({query:s.target.value})}
        @keydown=${s=>{s.key==="Enter"&&r.length&&(s.preventDefault(),this._chooseType(r[0]))}}
      />
      <div class="results" role="listbox" aria-label="Plant types">
        ${t.query.trim()?d:l`<div class="results-hint">Popular</div>`}
        ${r.map(s=>l`<button role="option" class="result" @click=${()=>this._chooseType(s)}>
            <ha-icon icon=${s.icon??"mdi:sprout"}></ha-icon>${s.label??s.name}
          </button>`)}
        ${t.query.trim()&&!r.length?l`<div class="results-hint">No match. Pick "Other / not sure" and set the
              watering yourself.</div>`:d}
        <button role="option" class="result other" @click=${()=>this._chooseType(void 0)}>
          <ha-icon icon="mdi:help-circle-outline"></ha-icon>Other / not sure
        </button>
      </div>
    `}_schema(){let t=this._wizard;if(t.step===1)return[{name:"name",required:!0,selector:{text:{}}},{name:"area_id",required:!0,selector:{area:{}}}];if(t.step===2){let r=c=>({name:c.key,selector:{entity:{multiple:!0,exclude_entities:c.exclude,filter:t.data.show_all?{domain:"sensor"}:{domain:"sensor",device_class:c.device_class}}}}),s=t.form?.metrics??[],o=s.filter(c=>c.key==="soil_moisture"),a=s.filter(c=>c.key!=="soil_moisture"),h=a.some(c=>(t.data.sources?.[c.key]??[]).length);return[...o.map(r),{type:"expandable",name:"more",title:"More sensors",expanded:h||t.data.show_all,flatten:!0,schema:[...a.map(r),{name:"show_all",selector:{boolean:{}}}]}]}return[{name:"pot_size",required:!0,selector:{select:{mode:"dropdown",options:Object.keys(t.form?.pot_sizes??Dt).map(r=>({value:r,label:Dt[r]??r}))}}},{type:"expandable",name:"advanced",title:"Watering (advanced)",expanded:!1,flatten:!0,schema:[{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:(t.form?.triggers??Object.keys(kt)).map(r=>({value:r,label:kt[r]??r}))}}},{name:"every_days",required:!0,selector:{number:{min:1,max:365,step:1,mode:"box",unit_of_measurement:"days"}}},{name:"amount_ml",selector:{number:{min:1,max:1e5,step:10,mode:"box",unit_of_measurement:"ml"}}}]},...this._limitsSchema()]}_limitsSchema(){let t=this._wizard,e=(t.form?.metrics??[]).filter(s=>(t.data.sources?.[s.key]??[]).length>0);return e.length?[{type:"expandable",name:"limits",title:"Limits (advanced)",expanded:!1,flatten:!0,schema:e.flatMap(s=>(s.key==="co2"?["max"]:["min","max"]).map(o=>({name:`${s.key}_${o}`,selector:{number:{mode:"box",step:s.key.includes("temperature")||s.key==="soil_ph"?.5:1,unit_of_measurement:ie(s.key,s.unit,this._tempUnit())}}})))}]:[]}_tempUnit(){return this._hass?.config?.unit_system?.temperature??"\xB0C"}_formData(){let t=this._wizard;if(t.step===2)return{show_all:t.data.show_all,...t.data.sources};if(t.step===3){let e={...t.data};for(let[r,s]of Object.entries(t.data.limits??{}))for(let o of["min","max"])s[o]!==void 0&&(e[`${r}_${o}`]=te(r,s[o],this._tempUnit()));return e}return t.data}_valueChanged(t){let e=this._wizard;if(!e)return;let r={...t.detail.value};if(e.step===2){let{show_all:a,...h}=r;this._patch({data:{...e.data,show_all:!!a,sources:h},error:void 0});return}let s=e.nameTouched||e.step===1&&r.name!==e.data.name,o={...e.data};if(e.step===3){let a=structuredClone(e.data.limits??{});for(let[h,c]of Object.entries(r)){let f=/^(.+)_(min|max)$/.exec(h);if(!f||!(f[1]in S))continue;delete r[h];let[,g,m]=f,p={...a[g]??{}};c==null||c===""?delete p[m]:p[m]=ee(g,Number(c),this._tempUnit()),a[g]=p}o.limits=a}this._patch({data:{...o,...r},nameTouched:s,error:void 0})}async _next(){let t=this._wizard;t&&(t.step<3?await this._goto(t.step+1):await this._save())}async _goto(t){let e=this._wizard;if(!(!e||!this._hass||t===e.step)){if(t===1)return this._patch({step:t,error:void 0});if(!String(e.data.name??"").trim())return this._patch({step:1,error:v.name_required});if(!e.data.area_id)return this._patch({step:1,error:v.area_required});if(e.form&&e.formArea===e.data.area_id)return this._patch({step:t,error:void 0});this._patch({busy:!0});try{let r=await this._hass.callWS({type:"plantsistant/plant/form",area_id:e.data.area_id,...e.plant?{plant_id:e.plant.plant_id}:{}});this._patch({step:t,form:r,formArea:e.data.area_id,busy:!1,error:void 0,data:{...e.data,sources:this._sourcesFor(r),...this._wateringDefaults()}})}catch(r){this._patch({busy:!1,error:v[r?.code]??r?.message??String(r)})}}}_sourcesFor(t){let e=this._wizard;if(!e.plant)return{...t.suggested};if(e.data.area_id===e.plant.area_id)return{...e.data.sources};let r={};for(let s of t.metrics){let o=e.data.sources?.[s.key]??[],a=s.group==="soil"?o:t.suggested[s.key]??[];a.length&&(r[s.key]=a)}return r}_wateringDefaults(){let t=this._wizard,e=this._type()?.routines?.[0];return{pot_size:t.data.pot_size??"medium",trigger:t.data.trigger??e?.trigger??"sensor_or_interval",every_days:t.data.every_days??e?.every_days??7}}_back(){let t=this._wizard;t&&(t.step===1?this._closeWizard():this._patch({step:t.step-1,error:void 0}))}async _save(){let t=this._wizard;if(!String(t.data.name??"").trim())return this._patch({step:1,error:v.name_required});this._patch({busy:!0,error:void 0});let e=Object.fromEntries(Object.entries(t.data.sources??{}).filter(([,s])=>Array.isArray(s)&&s.length)),r={name:String(t.data.name).trim(),area_id:t.data.area_id,preset:t.data.preset||null,...this._wateringDefaults(),every_days:Number(this._wateringDefaults().every_days),amount_ml:t.data.amount_ml?Number(t.data.amount_ml):null,limits:t.data.limits??{}};try{t.plant?await this._hass.callWS({type:"plantsistant/plant/update",plant_id:t.plant.plant_id,...r,...t.form?{sources:e}:{}}):await this._hass.callWS({type:"plantsistant/plant/create",...r,sources:e}),this._closeWizard(),this._load()}catch(s){let o=s?.code==="sensor_in_use"||s?.code==="own_entity"?2:t.step;this._patch({busy:!1,step:o,error:v[s?.code]??s?.message??String(s)})}}_renderReloadNotice(t){let e=this._wizard;return e.confirmReload?l`<div class="notice" role="alert">
        <ha-icon icon="mdi:restore"></ha-icon>
        <p>
          Replace this plant's limits and watering with the latest ${t.name} values? Its
          sensors, room, name and pot size stay. Your own changes to limits, watering interval
          and water amount are replaced.
        </p>
        <div class="notice-actions">
          <button class="text" @click=${()=>this._patch({confirmReload:!1})}>Keep</button>
          <button class="primary" ?disabled=${e.busy} @click=${this._reloadType}>
            Reload config
          </button>
        </div>
      </div>`:l`<div class="notice ${t.update_available?"":"quiet"}">
      <ha-icon icon=${t.update_available?"mdi:new-box":"mdi:information-outline"}></ha-icon>
      <p>
        ${t.update_available?l`<strong>New ${t.name} values are available.</strong> `:d}
        Plantsistant never changes your plants by itself: when new plant values are released,
        you choose whether to load them, so your own adjustments are never wiped.
        <strong>Reload config</strong> loads the latest ${t.name} values into this plant.
      </p>
      <div class="notice-actions">
        <button class="text" @click=${()=>this._patch({confirmReload:!0})}>
          Reload config
        </button>
      </div>
    </div>`}async _reloadType(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/reload_type",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(e){this._patch({busy:!1,error:v[e?.code]??e?.message??String(e)})}}}async _delete(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/delete",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(e){this._patch({busy:!1,error:v[e?.code]??e?.message??String(e)})}}}_hint(){let t=this._wizard;if(t.step===1)return t.plant?"Change anything on these tabs, then Save. Sensors are on the Sensors tab.":"Pick the kind of plant: it fills in how much and how often to water.";if(t.step===2){let o=!t.plant&&Object.values(t.form?.suggested??{}).some(h=>h.length),a=this._hass?.areas?.[t.data.area_id]?.name??"this room";return o?`Sensors found in ${a} were filled in. No sensor? Leave it empty: the plant still gets reminders.`:"Pick the soil sensor in this plant's pot. No sensor? Leave it empty: the plant still gets reminders."}let e=this._type(),r=Number(this._wateringDefaults().every_days),s=`Without a moisture reading, it is watered about every ${r} day${r===1?"":"s"}.`;return e?.notes?`${e.name}: ${e.notes} ${s}`:s}_renderWizard(){let t=this._wizard,e=t.mode==="edit",r=e?{1:`Edit ${t.plant.name}`,2:`Edit ${t.plant.name}`,3:`Edit ${t.plant.name}`}:{1:"Add a plant",2:"Sensors",3:"Pot and watering"};return l`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${s=>{s.preventDefault(),this._closeWizard()}}
        @click=${s=>s.target===s.currentTarget&&this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${r[t.step]}</h2>
            ${e?d:l`<span class="step">Step ${t.step} of 3</span>`}
          </div>
          ${e&&t.plant?.plant_type?this._renderReloadNotice(t.plant.plant_type):d}
          ${e?l`<div class="tabs" role="tablist">
                ${[[1,"Plant"],[2,"Sensors"],[3,"Pot & watering"]].map(([s,o])=>l`<button
                      role="tab"
                      class="tab ${t.step===s?"active":""}"
                      aria-selected=${t.step===s}
                      ?disabled=${t.busy}
                      @click=${()=>this._goto(s)}
                    >
                      ${o}
                    </button>`)}
              </div>`:d}
          <p class="hint">${this._hint()}</p>
          ${t.error?l`<div class="error" role="alert">${t.error}</div>`:d}
          ${t.step===1?this._renderTypePicker():d}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${s=>s.title??re[s.name]??s.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          ${t.confirmDelete?l`<div class="confirm" role="alert">
                <span>Delete ${t.plant.name}? Its history and reminders go too.</span>
                <button class="text" @click=${()=>this._patch({confirmDelete:!1})}>
                  Keep
                </button>
                <button class="danger" ?disabled=${t.busy} @click=${this._delete}>Delete</button>
              </div>`:l`<div class="actions">
                ${e&&t.step===1?l`<button
                      class="text danger-text"
                      @click=${()=>this._patch({confirmDelete:!0})}
                    >
                      Delete plant
                    </button>`:d}
                <span class="spacer"></span>
                ${e?l`<button class="text" @click=${this._closeWizard}>Cancel</button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._save}>Save</button>`:l`<button class="text" @click=${this._back}>
                        ${t.step===1?"Cancel":"Back"}
                      </button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._next}>
                        ${t.step<3?"Next":"Add plant"}
                      </button>`}
              </div>`}
        </div>
      </dialog>
    `}};A.styles=H`
    :host {
      --ps-ok: var(--success-color, #43a047);
      --ps-water: var(--info-color, #039be5);
      --ps-attention: var(--warning-color, #ffa000);
      --ps-issue: var(--disabled-text-color, #9e9e9e);
      --ps-muted: var(--secondary-text-color, #727272);
      --ps-radius: var(--ha-card-border-radius, 12px);
    }
    ha-card {
      padding: 16px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button.primary,
    button.text,
    button.water {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border-radius: 18px;
      padding: 6px 14px;
      font-weight: 500;
      --mdc-icon-size: 18px;
    }
    button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border: none;
    }
    button.primary[disabled] {
      opacity: 0.5;
      cursor: default;
    }
    button.text {
      background: none;
      border: none;
      color: var(--primary-color);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 4px;
    }
    .title {
      font-size: 1.35rem;
      font-weight: 600;
      line-height: 1.2;
    }
    .summary {
      color: var(--ps-muted);
      font-size: 0.9rem;
      margin-top: 2px;
    }
    .error {
      color: var(--error-color, #db4437);
      margin: 8px 0;
    }
    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 16px 0 8px;
      color: var(--ps-muted);
    }
    .area + .area {
      margin-top: 16px;
    }
    .area-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: var(--ps-muted);
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin: 14px 2px 8px;
    }
    button.small {
      padding: 2px 8px;
      font-size: 0.85rem;
      text-transform: none;
      letter-spacing: normal;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
      align-items: start;
    }
    .plant {
      --ps-mood: var(--ps-ok);
      display: grid;
      grid-template-columns: 76px 1fr;
      grid-template-areas: "face body" "info info" "metrics metrics" "footer footer";
      column-gap: 12px;
      row-gap: 10px;
      padding: 12px;
      border-radius: var(--ps-radius);
      background: color-mix(in srgb, var(--ps-mood) 7%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--ps-mood) 30%, transparent);
      transition: background 0.3s;
    }
    .plant.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    .plant.mood-too_hot,
    .plant.mood-too_cold,
    .plant.mood-too_wet {
      --ps-mood: var(--ps-attention);
    }
    .plant.mood-sensor_issue,
    .plant.mood-no_sensors {
      --ps-mood: var(--ps-issue);
    }
    .face {
      grid-area: face;
      align-self: start;
      width: 76px;
      height: 76px;
      padding: 6px;
      border: none;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 16%, transparent);
    }
    .face svg,
    .empty svg {
      display: block;
      width: 100%;
      height: 100%;
      image-rendering: pixelated;
    }
    .empty svg {
      width: 88px;
      height: 88px;
    }
    .mood-thirsty .face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    .mood-happy .face svg {
      animation: bob 3s ease-in-out infinite;
    }
    @keyframes wobble {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-4deg); }
      75% { transform: rotate(4deg); }
    }
    @keyframes bob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-2px); }
    }
    @media (prefers-reduced-motion: reduce) {
      .face svg {
        animation: none !important;
      }
    }
    .body {
      grid-area: body;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .plant-head {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .name {
      flex: 1;
      min-width: 0;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
      font-weight: 600;
      font-size: 1.05rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .say {
      align-self: flex-start;
      position: relative;
      font-size: 0.9rem;
      padding: 4px 10px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
      color: var(--primary-text-color);
    }
    .say::before {
      content: "";
      position: absolute;
      left: -5px;
      top: 9px;
      border: 5px solid transparent;
      border-right-color: color-mix(in srgb, var(--ps-mood) 18%, transparent);
      border-left: 0;
    }
    .metrics {
      grid-area: metrics;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .metric {
      display: grid;
      grid-template-columns: 18px auto minmax(40px, 1fr) auto;
      align-items: center;
      column-gap: 6px;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
      font-size: 0.85rem;
    }
    .metric-icon {
      --mdc-icon-size: 16px;
      color: var(--ps-muted);
    }
    .metric .label {
      color: var(--ps-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .metric .value {
      font-weight: 600;
      text-align: right;
      min-width: 44px;
    }
    .value.m-low,
    .value.m-high {
      color: var(--ps-attention);
    }
    .bar {
      position: relative;
      height: 6px;
      border-radius: 3px;
      background: var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .band {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 3px;
      background: color-mix(in srgb, var(--ps-ok) 50%, transparent);
    }
    .dot {
      position: absolute;
      top: 50%;
      width: 10px;
      height: 10px;
      margin-left: -5px;
      margin-top: -5px;
      border-radius: 50%;
      background: var(--primary-text-color);
      border: 2px solid var(--card-background-color);
    }
    .dot.m-low,
    .dot.m-high {
      background: var(--ps-attention);
    }
    .footer {
      grid-area: footer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid color-mix(in srgb, var(--ps-mood) 20%, transparent);
    }
    .when {
      color: var(--ps-muted);
      font-size: 0.85rem;
      min-width: 0;
    }
    button.water {
      background: var(--ps-water);
      border: none;
      color: #fff;
      flex-shrink: 0;
    }
    .mood-thirsty button.water {
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--ps-water) 30%, transparent);
    }
    button.water.done {
      background: var(--ps-ok);
      cursor: default;
    }
    button.icon.active {
      color: var(--primary-color);
    }
    .info {
      grid-area: info;
      position: relative;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-color) 9%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--primary-color) 25%, transparent);
      font-size: 0.85rem;
    }
    .info::before {
      content: "";
      position: absolute;
      top: -7px;
      right: 46px;
      width: 12px;
      height: 12px;
      background: inherit;
      border-left: inherit;
      border-top: inherit;
      transform: rotate(45deg);
    }
    .info-title {
      font-weight: 600;
      margin-bottom: 6px;
    }
    .info ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .info li {
      display: grid;
      grid-template-columns: 18px 1fr;
      gap: 8px;
      align-items: start;
      --mdc-icon-size: 16px;
    }
    .info li ha-icon {
      color: var(--primary-color);
      margin-top: 1px;
    }
    .info .source {
      display: block;
      margin-top: 8px;
      font-size: 0.75rem;
      color: var(--ps-muted);
    }
    button.icon.has-update {
      position: relative;
    }
    button.icon.has-update::after {
      content: "";
      position: absolute;
      top: 3px;
      right: 3px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--ps-water);
    }
    .notice {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 10px;
      align-items: start;
      padding: 10px 12px;
      margin: 10px 0 4px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--ps-water) 12%, transparent);
      font-size: 0.85rem;
      --mdc-icon-size: 20px;
    }
    .notice.quiet {
      background: color-mix(in srgb, var(--ps-muted) 10%, transparent);
    }
    .notice p {
      margin: 0;
    }
    .notice .notice-actions {
      grid-column: 2;
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    dialog {
      border: none;
      padding: 0;
      border-radius: 16px;
      width: min(520px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    .dialog {
      padding: 20px;
    }
    .dialog-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .dialog h2 {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 500;
    }
    .step {
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .hint {
      color: var(--ps-muted);
      margin: 8px 0 12px;
    }
    .actions,
    .confirm {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      flex-wrap: wrap;
    }
    .spacer {
      flex: 1;
    }
    .tabs {
      display: flex;
      gap: 4px;
      margin: 12px 0 4px;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .tab {
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      padding: 8px 12px;
      color: var(--ps-muted);
      font-weight: 500;
      margin-bottom: -1px;
    }
    .tab.active {
      color: var(--primary-color);
      border-bottom-color: var(--primary-color);
    }
    .confirm {
      padding: 10px 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }
    .confirm span {
      flex: 1;
      min-width: 180px;
    }
    button.danger {
      display: inline-flex;
      align-items: center;
      border-radius: 18px;
      padding: 6px 14px;
      font-weight: 500;
      border: none;
      background: var(--error-color, #db4437);
      color: #fff;
    }
    button.text.danger-text {
      color: var(--error-color, #db4437);
      padding-left: 0;
    }
    button.icon {
      background: none;
      border: none;
      padding: 4px;
      border-radius: 50%;
      color: var(--ps-muted);
      --mdc-icon-size: 18px;
      display: inline-flex;
    }
    button.icon:hover {
      color: var(--primary-text-color);
    }
    .field-label {
      display: block;
      font-size: 0.85rem;
      color: var(--ps-muted);
      margin: 0 0 6px;
    }
    .search {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
    }
    .search:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: 0;
    }
    .results {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 16px;
    }
    .results-hint {
      width: 100%;
      font-size: 0.8rem;
      color: var(--ps-muted);
    }
    .result {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 16px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: none;
      --mdc-icon-size: 16px;
    }
    .result:hover {
      border-color: var(--primary-color);
    }
    .result.other {
      color: var(--ps-muted);
    }
    .type-chosen {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      margin-bottom: 16px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--ps-ok) 14%, transparent);
      --mdc-icon-size: 20px;
    }
    .type-chosen span {
      flex: 1;
      font-weight: 500;
    }
  `,x([_()],A.prototype,"_config",2),x([_()],A.prototype,"_plants",2),x([_()],A.prototype,"_error",2),x([_()],A.prototype,"_wizard",2),x([_()],A.prototype,"_watered",2),x([_()],A.prototype,"_info",2),x([_()],A.prototype,"_presets",2),A=x([et("plantsistant-card")],A);async function Pe(){if(!customElements.get("ha-form")){try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(n=>window.setTimeout(n,3e3))])}}window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-card",name:"Plantsistant",description:"Your plants by room: readings, watering and an Add plant button.",preview:!0});console.info("%c PLANTSISTANT-CARD ","background:#2f9e5f;color:#fff");export{A as PlantsistantCard};
