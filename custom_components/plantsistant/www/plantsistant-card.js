var pe=Object.defineProperty;var ge=Object.getOwnPropertyDescriptor;var f=(o,r,t,e)=>{for(var i=e>1?void 0:e?ge(r,t):r,s=o.length-1,n;s>=0;s--)(n=o[s])&&(i=(e?n(r,t,i):n(i))||i);return e&&i&&pe(r,t,i),i};var tt=globalThis,et=tt.ShadowRoot&&(tt.ShadyCSS===void 0||tt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,yt=Symbol(),Nt=new WeakMap,j=class{constructor(r,t,e){if(this._$cssResult$=!0,e!==yt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=t}get styleSheet(){let r=this.o,t=this.t;if(et&&r===void 0){let e=t!==void 0&&t.length===1;e&&(r=Nt.get(t)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),e&&Nt.set(t,r))}return r}toString(){return this.cssText}},Mt=o=>new j(typeof o=="string"?o:o+"",void 0,yt),S=(o,...r)=>{let t=o.length===1?o[0]:r.reduce((e,i,s)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[s+1],o[0]);return new j(t,o,yt)},Lt=(o,r)=>{if(et)o.adoptedStyleSheets=r.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of r){let e=document.createElement("style"),i=tt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,o.appendChild(e)}},xt=et?o=>o:o=>o instanceof CSSStyleSheet?(r=>{let t="";for(let e of r.cssRules)t+=e.cssText;return Mt(t)})(o):o;var{is:ue,defineProperty:fe,getOwnPropertyDescriptor:me,getOwnPropertyNames:ye,getOwnPropertySymbols:xe,getPrototypeOf:we}=Object,it=globalThis,Ot=it.trustedTypes,_e=Ot?Ot.emptyScript:"",be=it.reactiveElementPolyfillSupport,q=(o,r)=>o,G={toAttribute(o,r){switch(r){case Boolean:o=o?_e:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,r){let t=o;switch(r){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},rt=(o,r)=>!ue(o,r),Ht={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:rt};Symbol.metadata??=Symbol("metadata"),it.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,t=Ht){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(r,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(r,e,t);i!==void 0&&fe(this.prototype,r,i)}}static getPropertyDescriptor(r,t,e){let{get:i,set:s}=me(this.prototype,r)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let a=i?.call(this);s?.call(this,n),this.requestUpdate(r,a,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??Ht}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let r=we(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let t=this.properties,e=[...ye(t),...xe(t)];for(let i of e)this.createProperty(i,t[i])}let r=this[Symbol.metadata];if(r!==null){let t=litPropertyMetadata.get(r);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let t=[];if(Array.isArray(r)){let e=new Set(r.flat(1/0).reverse());for(let i of e)t.unshift(xt(i))}else r!==void 0&&t.push(xt(r));return t}static _$Eu(r,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(r.set(e,this[e]),delete this[e]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Lt(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,t,e){this._$AK(r,e)}_$ET(r,t){let e=this.constructor.elementProperties.get(r),i=this.constructor._$Eu(r,e);if(i!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:G).toAttribute(t,e.type);this._$Em=r,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(r,t){let e=this.constructor,i=e._$Eh.get(r);if(i!==void 0&&this._$Em!==i){let s=e.getPropertyOptions(i),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:G;this._$Em=i;let a=n.fromAttribute(t,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(r,t,e,i=!1,s){if(r!==void 0){let n=this.constructor;if(i===!1&&(s=this[r]),e??=n.getPropertyOptions(r),!((e.hasChanged??rt)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(r)&&!this.hasAttribute(n._$Eu(r,e))))return;this.C(r,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,t,{useDefault:e,reflect:i,wrapped:s},n){e&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,n??t??this[r]),s!==!0||n!==void 0)||(this._$AL.has(r)||(this.hasUpdated||e||(t=void 0),this._$AL.set(r,t)),i===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,s]of e){let{wrapped:n}=s,a=this[i];n!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let r=!1,t=this._$AL;try{r=this.shouldUpdate(t),r?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw r=!1,this._$EM(),e}r&&this._$AE(t)}willUpdate(r){}_$AE(r){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(r){}firstUpdated(r){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[q("elementProperties")]=new Map,R[q("finalized")]=new Map,be?.({ReactiveElement:R}),(it.reactiveElementVersions??=[]).push("2.1.2");var Ft=globalThis,Ut=o=>o,st=Ft.trustedTypes,Wt=st?st.createPolicy("lit-html",{createHTML:o=>o}):void 0,Vt="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,Kt="?"+z,ve=`<${Kt}>`,H=document,V=()=>H.createComment(""),K=o=>o===null||typeof o!="object"&&typeof o!="function",Et=Array.isArray,$e=o=>Et(o)||typeof o?.[Symbol.iterator]=="function",wt=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,It=/-->/g,jt=/>/g,L=RegExp(`>|${wt}(?:([^\\s"'>=/]+)(${wt}*=${wt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qt=/'/g,Gt=/"/g,Jt=/^(?:script|style|textarea|title)$/i,Ct=o=>(r,...t)=>({_$litType$:o,strings:r,values:t}),l=Ct(1),je=Ct(2),qe=Ct(3),T=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Yt=new WeakMap,O=H.createTreeWalker(H,129);function Zt(o,r){if(!Et(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wt!==void 0?Wt.createHTML(r):r}var Ae=(o,r)=>{let t=o.length-1,e=[],i,s=r===2?"<svg>":r===3?"<math>":"",n=Y;for(let a=0;a<t;a++){let h=o[a],d,p,u=-1,y=0;for(;y<h.length&&(n.lastIndex=y,p=n.exec(h),p!==null);)y=n.lastIndex,n===Y?p[1]==="!--"?n=It:p[1]!==void 0?n=jt:p[2]!==void 0?(Jt.test(p[2])&&(i=RegExp("</"+p[2],"g")),n=L):p[3]!==void 0&&(n=L):n===L?p[0]===">"?(n=i??Y,u=-1):p[1]===void 0?u=-2:(u=n.lastIndex-p[2].length,d=p[1],n=p[3]===void 0?L:p[3]==='"'?Gt:qt):n===Gt||n===qt?n=L:n===It||n===jt?n=Y:(n=L,i=void 0);let g=n===L&&o[a+1].startsWith("/>")?" ":"";s+=n===Y?h+ve:u>=0?(e.push(d),h.slice(0,u)+Vt+h.slice(u)+z+g):h+z+(u===-2?a:g)}return[Zt(o,s+(o[t]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),e]},J=class o{constructor({strings:r,_$litType$:t},e){let i;this.parts=[];let s=0,n=0,a=r.length-1,h=this.parts,[d,p]=Ae(r,t);if(this.el=o.createElement(d,e),O.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=O.nextNode())!==null&&h.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Vt)){let y=p[n++],g=i.getAttribute(u).split(z),x=/([.?@])?(.*)/.exec(y);h.push({type:1,index:s,name:x[2],strings:g,ctor:x[1]==="."?bt:x[1]==="?"?vt:x[1]==="@"?$t:I}),i.removeAttribute(u)}else u.startsWith(z)&&(h.push({type:6,index:s}),i.removeAttribute(u));if(Jt.test(i.tagName)){let u=i.textContent.split(z),y=u.length-1;if(y>0){i.textContent=st?st.emptyScript:"";for(let g=0;g<y;g++)i.append(u[g],V()),O.nextNode(),h.push({type:2,index:++s});i.append(u[y],V())}}}else if(i.nodeType===8)if(i.data===Kt)h.push({type:2,index:s});else{let u=-1;for(;(u=i.data.indexOf(z,u+1))!==-1;)h.push({type:7,index:s}),u+=z.length-1}s++}}static createElement(r,t){let e=H.createElement("template");return e.innerHTML=r,e}};function W(o,r,t=o,e){if(r===T)return r;let i=e!==void 0?t._$Co?.[e]:t._$Cl,s=K(r)?void 0:r._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(o),i._$AT(o,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(r=W(o,i._$AS(o,r.values),i,e)),r}var _t=class{constructor(r,t){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:t},parts:e}=this._$AD,i=(r?.creationScope??H).importNode(t,!0);O.currentNode=i;let s=O.nextNode(),n=0,a=0,h=e[0];for(;h!==void 0;){if(n===h.index){let d;h.type===2?d=new Z(s,s.nextSibling,this,r):h.type===1?d=new h.ctor(s,h.name,h.strings,this,r):h.type===6&&(d=new At(s,this,r)),this._$AV.push(d),h=e[++a]}n!==h?.index&&(s=O.nextNode(),n++)}return O.currentNode=H,i}p(r){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(r,e,t),t+=e.strings.length-2):e._$AI(r[t])),t++}},Z=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=r,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,t=this._$AM;return t!==void 0&&r?.nodeType===11&&(r=t.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,t=this){r=W(this,r,t),K(r)?r===c||r==null||r===""?(this._$AH!==c&&this._$AR(),this._$AH=c):r!==this._$AH&&r!==T&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):$e(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==c&&K(this._$AH)?this._$AA.nextSibling.data=r:this.T(H.createTextNode(r)),this._$AH=r}$(r){let{values:t,_$litType$:e}=r,i=typeof e=="number"?this._$AC(r):(e.el===void 0&&(e.el=J.createElement(Zt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let s=new _t(i,this),n=s.u(this.options);s.p(t),this.T(n),this._$AH=s}}_$AC(r){let t=Yt.get(r.strings);return t===void 0&&Yt.set(r.strings,t=new J(r)),t}k(r){Et(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let s of r)i===t.length?t.push(e=new o(this.O(V()),this.O(V()),this,this.options)):e=t[i],e._$AI(s),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(r=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);r!==this._$AB;){let e=Ut(r).nextSibling;Ut(r).remove(),r=e}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,t,e,i,s){this.type=1,this._$AH=c,this._$AN=void 0,this.element=r,this.name=t,this._$AM=i,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(r,t=this,e,i){let s=this.strings,n=!1;if(s===void 0)r=W(this,r,t,0),n=!K(r)||r!==this._$AH&&r!==T,n&&(this._$AH=r);else{let a=r,h,d;for(r=s[0],h=0;h<s.length-1;h++)d=W(this,a[e+h],t,h),d===T&&(d=this._$AH[h]),n||=!K(d)||d!==this._$AH[h],d===c?r=c:r!==c&&(r+=(d??"")+s[h+1]),this._$AH[h]=d}n&&!i&&this.j(r)}j(r){r===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},bt=class extends I{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===c?void 0:r}},vt=class extends I{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==c)}},$t=class extends I{constructor(r,t,e,i,s){super(r,t,e,i,s),this.type=5}_$AI(r,t=this){if((r=W(this,r,t,0)??c)===T)return;let e=this._$AH,i=r===c&&e!==c||r.capture!==e.capture||r.once!==e.once||r.passive!==e.passive,s=r!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},At=class{constructor(r,t,e){this.element=r,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(r){W(this,r)}};var Fe=Ft.litHtmlPolyfillSupport;Fe?.(J,Z),(Ft.litHtmlVersions??=[]).push("3.3.3");var Qt=(o,r,t)=>{let e=t?.renderBefore??r,i=e._$litPart$;if(i===void 0){let s=t?.renderBefore??null;e._$litPart$=i=new Z(r.insertBefore(V(),s),s,void 0,t??{})}return i._$AI(o),i};var kt=globalThis,b=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=Qt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return T}};b._$litElement$=!0,b.finalized=!0,kt.litElementHydrateSupport?.({LitElement:b});var Ee=kt.litElementPolyfillSupport;Ee?.({LitElement:b});(kt.litElementVersions??=[]).push("4.2.2");var N=o=>(r,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(o,r)}):customElements.define(o,r)};var Ce={attribute:!0,type:String,converter:G,reflect:!1,hasChanged:rt},ke=(o=Ce,r,t)=>{let{kind:e,metadata:i}=t,s=globalThis.litPropertyMetadata.get(i);if(s===void 0&&globalThis.litPropertyMetadata.set(i,s=new Map),e==="setter"&&((o=Object.create(o)).wrapped=!0),s.set(t.name,o),e==="accessor"){let{name:n}=t;return{set(a){let h=r.get.call(this);r.set.call(this,a),this.requestUpdate(n,h,o,!0,a)},init(a){return a!==void 0&&this.C(n,void 0,o,a),a}}}if(e==="setter"){let{name:n}=t;return function(a){let h=this[n];r.call(this,a),this.requestUpdate(n,h,o,!0,a)}}throw Error("Unsupported decorator location: "+e)};function M(o){return(r,t)=>typeof t=="object"?ke(o,r,t):((e,i,s)=>{let n=i.hasOwnProperty(s);return i.constructor.createProperty(s,e),n?Object.getOwnPropertyDescriptor(i,s):void 0})(o,r,t)}function m(o){return M({...o,state:!0,attribute:!1})}var Xt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},at=o=>(...r)=>({_$litDirective$:o,values:r}),ot=class{constructor(r){}get _$AU(){return this._$AM._$AU}_$AT(r,t,e){this._$Ct=r,this._$AM=t,this._$Ci=e}_$AS(r,t){return this.update(r,t)}update(r,t){return this.render(...t)}};var U=class extends ot{constructor(r){if(super(r),this.it=c,r.type!==Xt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(r){if(r===c||r==null)return this._t=void 0,this.it=r;if(r===T)return r;if(typeof r!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(r===this.it)return this._t;this.it=r;let t=[r];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};U.directiveName="unsafeHTML",U.resultType=1;var Pi=at(U);var Q=class extends U{};Q.directiveName="unsafeSVG",Q.resultType=2;var te=at(Q);var Dt={happy:'<rect x="29" y="1" width="1" height="1" fill="#FFE066"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="28" y="2" width="1" height="1" fill="#FFE066"/><rect x="30" y="2" width="1" height="1" fill="#FFE066"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="29" y="3" width="1" height="1" fill="#FFE066"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="3" y="15" width="1" height="1" fill="#FFE066"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="2" y="16" width="3" height="1" fill="#FFE066"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="3" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="28" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="27" y="18" width="3" height="1" fill="#FFE066"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="13" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="28" y="19" width="1" height="1" fill="#FFE066"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="10" y="21" width="12" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="6" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#FF7A9A"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="4" height="1" fill="#2B2D42"/><rect x="18" y="24" width="3" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',thirsty:'<rect x="29" y="2" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="30" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="6" width="3" height="1" fill="#3FA9F5"/><rect x="9" y="8" width="5" height="1" fill="#C9C26A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#C9C26A"/><rect x="7" y="9" width="7" height="1" fill="#C9C26A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#C9C26A"/><rect x="5" y="10" width="4" height="1" fill="#C9C26A"/><rect x="9" y="10" width="2" height="1" fill="#9C9440"/><rect x="11" y="10" width="2" height="1" fill="#C9C26A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#C9C26A"/><rect x="21" y="10" width="2" height="1" fill="#9C9440"/><rect x="23" y="10" width="4" height="1" fill="#C9C26A"/><rect x="4" y="11" width="3" height="1" fill="#C9C26A"/><rect x="7" y="11" width="2" height="1" fill="#9C9440"/><rect x="9" y="11" width="2" height="1" fill="#C9C26A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#C9C26A"/><rect x="23" y="11" width="2" height="1" fill="#9C9440"/><rect x="25" y="11" width="3" height="1" fill="#C9C26A"/><rect x="4" y="12" width="3" height="1" fill="#9C9440"/><rect x="7" y="12" width="2" height="1" fill="#C9C26A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#C9C26A"/><rect x="25" y="12" width="3" height="1" fill="#9C9440"/><rect x="3" y="13" width="3" height="1" fill="#C9C26A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#C9C26A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="4" height="1" fill="#E8845A"/><rect x="13" y="21" width="4" height="1" fill="#2B2D42"/><rect x="17" y="21" width="5" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="3" height="1" fill="#E8845A"/><rect x="12" y="22" width="6" height="1" fill="#2B2D42"/><rect x="18" y="22" width="4" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="4" height="1" fill="#FF7A9A"/><rect x="17" y="23" width="4" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="11" height="1" fill="#FF7A9A"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="5" height="1" fill="#FF7A9A"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="23" y="26" width="3" height="1" fill="#E0567A"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_hot:'<rect x="25" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="31" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="1" width="3" height="1" fill="#FFC83D"/><rect x="25" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="2" width="5" height="1" fill="#FFC83D"/><rect x="31" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="3" width="5" height="1" fill="#FFC83D"/><rect x="25" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="4" width="3" height="1" fill="#FFC83D"/><rect x="31" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="9" y="8" width="5" height="1" fill="#5FD28A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#5FD28A"/><rect x="7" y="9" width="7" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#5FD28A"/><rect x="5" y="10" width="4" height="1" fill="#5FD28A"/><rect x="9" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="10" width="2" height="1" fill="#5FD28A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#5FD28A"/><rect x="21" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="23" y="10" width="4" height="1" fill="#5FD28A"/><rect x="4" y="11" width="3" height="1" fill="#5FD28A"/><rect x="7" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="9" y="11" width="2" height="1" fill="#5FD28A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#5FD28A"/><rect x="23" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="25" y="11" width="3" height="1" fill="#5FD28A"/><rect x="4" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="7" y="12" width="2" height="1" fill="#5FD28A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#5FD28A"/><rect x="25" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="3" y="13" width="3" height="1" fill="#5FD28A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#5FD28A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_cold:'<rect x="27" y="1" width="1" height="1" fill="#9ED8FF"/><rect x="24" y="2" width="5" height="1" fill="#9ED8FF"/><rect x="5" y="3" width="3" height="1" fill="#9ED8FF"/><rect x="22" y="3" width="6" height="1" fill="#9ED8FF"/><rect x="4" y="4" width="6" height="1" fill="#9ED8FF"/><rect x="20" y="4" width="7" height="1" fill="#9ED8FF"/><rect x="27" y="4" width="1" height="1" fill="#5BB8F0"/><rect x="4" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="19" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="26" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="6" width="1" height="1" fill="#5BB8F0"/><rect x="6" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="17" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="24" y="6" width="2" height="1" fill="#5BB8F0"/><rect x="6" y="7" width="2" height="1" fill="#5BB8F0"/><rect x="8" y="7" width="6" height="1" fill="#9ED8FF"/><rect x="17" y="7" width="4" height="1" fill="#9ED8FF"/><rect x="21" y="7" width="3" height="1" fill="#5BB8F0"/><rect x="8" y="8" width="3" height="1" fill="#5BB8F0"/><rect x="11" y="8" width="4" height="1" fill="#9ED8FF"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#9ED8FF"/><rect x="19" y="8" width="2" height="1" fill="#5BB8F0"/><rect x="11" y="9" width="2" height="1" fill="#5BB8F0"/><rect x="13" y="9" width="2" height="1" fill="#9ED8FF"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="2" y="13" width="1" height="1" fill="#9ED8FF"/><rect x="6" y="13" width="20" height="1" fill="#5BB8F0"/><rect x="1" y="14" width="3" height="1" fill="#9ED8FF"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="2" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="5" y="15" width="6" height="1" fill="#B9542E"/><rect x="11" y="15" width="1" height="1" fill="#2B2D42"/><rect x="12" y="15" width="8" height="1" fill="#B9542E"/><rect x="20" y="15" width="1" height="1" fill="#2B2D42"/><rect x="21" y="15" width="6" height="1" fill="#B9542E"/><rect x="29" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="2" height="1" fill="#E8845A"/><rect x="10" y="16" width="1" height="1" fill="#2B2D42"/><rect x="11" y="16" width="10" height="1" fill="#E8845A"/><rect x="21" y="16" width="1" height="1" fill="#2B2D42"/><rect x="22" y="16" width="1" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="28" y="16" width="3" height="1" fill="#9ED8FF"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="29" y="17" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="2" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="2" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="5" height="1" fill="#E8845A"/><rect x="14" y="22" width="1" height="1" fill="#2B2D42"/><rect x="15" y="22" width="1" height="1" fill="#E8845A"/><rect x="16" y="22" width="1" height="1" fill="#2B2D42"/><rect x="17" y="22" width="1" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="1" height="1" fill="#2B2D42"/><rect x="14" y="23" width="1" height="1" fill="#E8845A"/><rect x="15" y="23" width="1" height="1" fill="#2B2D42"/><rect x="16" y="23" width="1" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="8" y="24" width="16" height="1" fill="#5BB8F0"/><rect x="9" y="25" width="14" height="1" fill="#9ED8FF"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#9ED8FF"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#9ED8FF"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="21" y="28" width="1" height="1" fill="#9ED8FF"/>',too_wet:'<rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="27" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="25" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="6" width="1" height="1" fill="#FFC83D"/><rect x="27" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="26" y="7" width="1" height="1" fill="#FFC83D"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="26" y="8" width="1" height="1" fill="#FFC83D"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="26" y="9" width="1" height="1" fill="#FFC83D"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="26" y="10" width="1" height="1" fill="#FFC83D"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="26" y="11" width="1" height="1" fill="#FFC83D"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="26" y="12" width="1" height="1" fill="#FFC83D"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="1" height="1" fill="#2B2D42"/><rect x="12" y="19" width="8" height="1" fill="#E8845A"/><rect x="20" y="19" width="1" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="4" y="20" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="4" y="21" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="27" y="22" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="27" y="23" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="3" y="25" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="3" y="26" width="1" height="1" fill="#3FA9F5"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="4" y="29" width="24" height="1" fill="#3FA9F5"/><rect x="2" y="30" width="28" height="1" fill="#BDE6FF"/>',sensor_issue:'<rect x="28" y="1" width="3" height="1" fill="#8A8F98"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="27" y="2" width="1" height="1" fill="#8A8F98"/><rect x="31" y="2" width="1" height="1" fill="#8A8F98"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="31" y="3" width="1" height="1" fill="#8A8F98"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="30" y="4" width="1" height="1" fill="#8A8F98"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="29" y="5" width="1" height="1" fill="#8A8F98"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="29" y="7" width="1" height="1" fill="#8A8F98"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="2" height="1" fill="#E8845A"/><rect x="10" y="17" width="1" height="1" fill="#2B2D42"/><rect x="11" y="17" width="1" height="1" fill="#E8845A"/><rect x="12" y="17" width="1" height="1" fill="#2B2D42"/><rect x="13" y="17" width="6" height="1" fill="#E8845A"/><rect x="19" y="17" width="1" height="1" fill="#2B2D42"/><rect x="20" y="17" width="1" height="1" fill="#E8845A"/><rect x="21" y="17" width="1" height="1" fill="#2B2D42"/><rect x="22" y="17" width="1" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="1" height="1" fill="#2B2D42"/><rect x="12" y="18" width="8" height="1" fill="#E8845A"/><rect x="20" y="18" width="1" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="1" height="1" fill="#2B2D42"/><rect x="11" y="19" width="1" height="1" fill="#E8845A"/><rect x="12" y="19" width="1" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="1" height="1" fill="#2B2D42"/><rect x="20" y="19" width="1" height="1" fill="#E8845A"/><rect x="21" y="19" width="1" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="13" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#2B2D42"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="25" y="26" width="2" height="1" fill="#5C616B"/><rect x="27" y="26" width="2" height="1" fill="#8A8F98"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="24" y="27" width="3" height="1" fill="#5C616B"/><rect x="27" y="27" width="2" height="1" fill="#8A8F98"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="23" y="28" width="1" height="1" fill="#5C616B"/><rect x="20" y="29" width="3" height="1" fill="#5C616B"/>',no_sensors:'<rect x="24" y="2" width="1" height="1" fill="#5FD28A"/><rect x="25" y="2" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="5" height="1" fill="#5FD28A"/><rect x="27" y="3" width="1" height="1" fill="#B7A6FF"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="6" height="1" fill="#5FD28A"/><rect x="26" y="4" width="1" height="1" fill="#B7A6FF"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="6" height="1" fill="#5FD28A"/><rect x="25" y="5" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="28" y="8" width="3" height="1" fill="#B7A6FF"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="29" y="9" width="1" height="1" fill="#B7A6FF"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="28" y="10" width="3" height="1" fill="#B7A6FF"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="15" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="3" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="3" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="1" height="1" fill="#2B2D42"/><rect x="14" y="22" width="4" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="4" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>'};function _(o){if(o===void 0||isNaN(o))return"";let r=Math.abs(o)>=100?0:1;return new Intl.NumberFormat(void 0,{maximumFractionDigits:r}).format(o)}function D(o,r){return r?r==="%"?`${o}%`:`${o} ${r}`:o}function lt(o,r,t){if(!r.includes("temperature")||t!=="\xB0F")return o;let e=i=>i===void 0?void 0:i*9/5+32;return{min:e(o.min),max:e(o.max)}}function B(o,r=""){return l`<svg
    class=${r}
    viewBox="0 0 32 32"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    ${te(Dt[o]??Dt.happy)}
  </svg>`}var ht={soil_moisture:"mdi:water-percent",soil_temperature:"mdi:thermometer",soil_conductivity:"mdi:flash",soil_ph:"mdi:ph",illuminance:"mdi:white-balance-sunny",air_temperature:"mdi:home-thermometer",air_humidity:"mdi:water",co2:"mdi:molecule-co2"};function De(o){let r=0;for(let t of o)r=r*31+t.charCodeAt(0)>>>0;return r}function St(o){return o.charAt(0).toUpperCase()+o.slice(1)}function se(o,r,t){let e=o.includes("temperature")&&t==="\xB0F"?r*9/5+32:r;return Math.round(e*10)/10}function ne(o,r,t){let e=o.includes("temperature")&&t==="\xB0F"?(r-32)*5/9:r;return Math.round(e*100)/100}function oe(o,r,t){return o.includes("temperature")?t:r??""}function P(o,r){let t=new Date(o).getTime()-Date.now(),e=new Intl.RelativeTimeFormat(r||"en",{numeric:"auto"}),i=Math.round(t/6e4);if(Math.abs(i)<60)return e.format(i,"minute");let s=Math.round(i/60);return Math.abs(s)<36?e.format(s,"hour"):e.format(Math.round(s/24),"day")}function X(o,r){let t=r.entities,e=t.status?o.states[t.status]:void 0,i=e?.state??"unavailable",s=e?.attributes.problems??[],n=(h,d)=>s.some(p=>p.metric===h&&p.status===d),a=h=>h[De(r.plant_id)%h.length];switch(i){case"ok":return{mood:"happy",say:a(["Feeling great!","Living my best life.","All good here!","Thriving!"])};case"needs_water":return{mood:"thirsty",say:`Thirsty! ${St(Se(o,r))}, please.`};case"attention":case"needs_care":return n("soil_moisture","high")?{mood:"too_wet",say:"Glug\u2026 too much water!"}:n("air_temperature","low")||n("soil_temperature","low")?{mood:"too_cold",say:"Brrr, it's cold in here."}:n("illuminance","high")?{mood:"too_hot",say:"Too much sun!"}:n("air_humidity","low")?{mood:"too_hot",say:"The air is so dry\u2026"}:{mood:"too_hot",say:"Phew, it's hot in here."};case"sensor_issue":return{mood:"sensor_issue",say:"I can't feel my sensor."};case"no_sensors":return{mood:"no_sensors",say:"Napping. I'll tell you when I'm thirsty."};default:return{mood:"no_sensors",say:"Waking up\u2026"}}}function Se(o,r){let t=r.entities.water_amount?o.states[r.entities.water_amount]:void 0;return t&&!isNaN(Number(t.state))?`about ${D(_(Number(t.state)),t.attributes.unit_of_measurement??"")}`:"until it drains"}var ct=["thirsty","too_hot","too_cold","too_wet","sensor_issue","no_sensors","happy"];async function dt(o){return o.callWS({type:"plantsistant/plants/list"})}function pt(o){return Object.values(o.entities??{}).filter(r=>r.platform==="plantsistant").map(r=>r.entity_id).sort().join(",")}var ee={1:"full sun (4+ hours of direct sun)",2:"bright light without direct sun",3:"medium light, a few metres from a window",4:"low light"},Re={1:[10,18],2:[18,24],3:[21,29]},ie={1:"Likes humid air (50%+): group plants together or use a humidifier.","1-2":"Likes fairly humid air (40%+).",2:"Normal indoor humidity is fine.","2-3":"Copes with dry air.",3:"Happy in dry air."},Te={1:"Keep the soil moist; don't let it dry out.","1-2":"Keep it lightly moist; water when the surface starts to dry.",2:"Water when the surface of the soil has dried.","2-3":"Let the top part of the soil dry out before watering.",3:"Let the soil get fairly dry before watering."};function re(o){let[r,t]=o.split("-").map(Number),e=Math.min(r,t??r),i=Math.max(r,t??r);return Array.from({length:i-e+1},(s,n)=>e+n)}function gt(o,r){let t=o?.care;if(!t)return[];let e=[],i=re(t.light),s=ee[String(i[0])],n=ee[String(i[i.length-1])];e.push({icon:"mdi:white-balance-sunny",text:i.length>1?`Best in ${s}; copes with ${n}.`:`Needs ${s}.`});let a=Te[t.water],h=o?.routines?.[0];a&&e.push({icon:"mdi:watering-can",text:h?`${a} Without a sensor: about every ${h.every_days} days.`:a});let d=re(t.temperature).map(p=>Re[String(p)]).filter(Boolean);if(d.length){let p=Math.min(...d.map(g=>g[0])),u=Math.max(...d.map(g=>g[1])),y=g=>r==="\xB0F"?`${Math.round(g*9/5+32)} \xB0F`:`${g} \xB0C`;e.push({icon:"mdi:thermometer",text:`Likes about ${y(p)} at night and ${y(u)} by day; avoid cold draughts.`})}return ie[t.humidity]&&e.push({icon:"mdi:water-percent",text:ie[t.humidity]}),o?.notes&&e.push({icon:"mdi:lightbulb-on-outline",text:o.notes}),e}function Rt(o){let r=Math.max(0,Math.round((Date.now()-new Date(o).getTime())/6e4));if(r<60)return`${r} minute${r===1?"":"s"}`;let t=Math.round(r/60);if(t<36)return`${t} hour${t===1?"":"s"}`;let e=Math.round(t/24);return`${e} day${e===1?"":"s"}`}async function ut(o){return o.callWS({type:"plantsistant/presets/list"})}var F={soil_moisture:"Soil moisture",soil_temperature:"Soil temperature",soil_conductivity:"Fertility",soil_ph:"Soil pH",illuminance:"Light",air_temperature:"Room temperature",air_humidity:"Air humidity",co2:"CO\u2082"},Tt={ok:"OK",needs_water:"Needs water",needs_care:"Needs care",attention:"Needs attention",sensor_issue:"Sensor issue",no_sensors:"No sensors",unknown:"Waiting for readings",unavailable:"Unavailable"},Bt={small:"Small (about 0.5 L)",medium:"Medium (about 1.5 L)",large:"Large (about 4 L)",xl:"Extra large (about 10 L)"},Pt={sensor_or_interval:"Sensor, or the interval when there is no reading",sensor:"Only the moisture sensor",interval:"Only the interval"},E={name_required:"Give the plant a name.",area_required:"Choose the room the plant is in.",area_not_found:"That room no longer exists. Choose another one.",sensor_in_use:"That soil sensor is already used by another plant.",own_entity:"That is one of Plantsistant's own sensors. Pick the original sensor.",preset_not_found:"That plant type no longer exists.",plant_not_found:"That plant no longer exists.",not_set_up:"Plantsistant is not set up yet (Settings \u2192 Devices & services)."},ae={name:"Name",area_id:"Room",preset:"Preset",show_all:"Show all sensors",pot_size:"Pot size",trigger:"When to water",every_days:"Water every",amount_ml:"Water amount (empty = estimate from the pot)",...Object.fromEntries(Object.entries(F).flatMap(([o,r])=>[[`${o}_min`,`${r}: minimum`],[`${o}_max`,`${r}: maximum`]])),...F};function ft(o){let r=o<500?10:50;return Math.max(r,Math.floor(o/r+.5)*r)}function mt(o,r){let t=r.entities.water_amount?o.states[r.entities.water_amount]:void 0,e=Number(t?.state);return t&&!isNaN(e)&&e>0?e:null}function le(o,r){let t=r.entities.water_amount?o.states[r.entities.water_amount]:void 0;if(!t)return[];let e=t.attributes,i=[],s=Number(t.state);e.points_per_100ml&&e.target_moisture!=null&&!isNaN(s)?i.push(`That brings the soil to ${Math.round(e.target_moisture)}%. Learned from ${e.learned_from} waterings: 100 ml \u2248 +${e.points_per_100ml} points.`):isNaN(s)||i.push("Estimated from the pot size. Say how much you gave when you water, and Plantsistant learns the right amount for this plant.");let n=e.last_watering;if(n&&n.before!=null&&n.after!=null&&n.after>n.before){let a=n.amount_ml?` with ${Math.round(n.amount_ml)} ml`:"";i.push(`Last time: ${Math.round(n.before)}% \u2192 ${Math.round(n.after)}%${a}.`)}return i}var k=class extends b{constructor(){super(...arguments);this.suggested=null;this._other=!1}connectedCallback(){super.connectedCallback(),this._timer=window.setTimeout(()=>this._close(),6e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}_choices(){let t=this.suggested;return t?[{label:`Less (~${ft(t*.6)} ml)`,ml:ft(t*.6)},{label:`About ${t} ml`,ml:t,main:!0},{label:`More (~${ft(t*1.5)} ml)`,ml:ft(t*1.5)}]:[{label:"A glass (~250 ml)",ml:250},{label:"A jug (~1 L)",ml:1e3},{label:"Lots (~2 L)",ml:2e3}]}render(){return this._thanks?l`<div class="ask done" role="status">
        <ha-icon icon="mdi:check"></ha-icon><span>${this._thanks}</span>
      </div>`:l`<div class="ask" role="group" aria-label="How much water did you give?">
      <div class="q">
        <span><b>${this.plant.name}</b> watered. How much did you give?</span>
        <button class="close" title="Skip" aria-label="Skip" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <div class="chips">
        ${this._choices().map(t=>l`<button class="chip ${t.main?"main":""}" @click=${()=>this._send(t.ml)}>
              ${t.label}
            </button>`)}
        ${this._other?l`<form class="other" @submit=${this._submitOther}>
              <input
                type="number"
                min="10"
                max="20000"
                step="10"
                inputmode="numeric"
                aria-label="Millilitres"
                placeholder="ml"
                autofocus
              />
              <button class="chip main" type="submit">Save</button>
            </form>`:l`<button class="chip" @click=${()=>this._other=!0}>Other…</button>`}
      </div>
      ${this._error?l`<div class="error">${this._error}</div>`:c}
    </div>`}_submitOther(t){t.preventDefault();let e=this.renderRoot.querySelector("form.other input"),i=Number(e?.value);i>0&&this._send(i)}async _send(t){try{await this.hass.callWS({type:"plantsistant/plant/watered_amount",plant_id:this.plant.plant_id,amount_ml:t}),this._thanks=`Thanks! ${t} ml noted.`,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._close(),2500)}catch(e){this._error=e?.message??String(e)}}_close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}};k.styles=S`
    :host {
      display: block;
    }
    .ask {
      margin: 8px 0;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }
    .ask.done {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--success-color, #43a047);
      --mdc-icon-size: 20px;
    }
    .q {
      display: flex;
      align-items: center;
      gap: 8px;
      justify-content: space-between;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button.close {
      background: none;
      border: none;
      padding: 2px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 18px;
    }
    .chip {
      border-radius: 16px;
      padding: 5px 12px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, #fff);
      font-size: 0.9rem;
    }
    .chip.main {
      border-color: var(--primary-color);
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    form.other {
      display: inline-flex;
      gap: 6px;
    }
    form.other input {
      width: 90px;
      font: inherit;
      padding: 4px 8px;
      border-radius: 12px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .error {
      color: var(--error-color, #db4437);
      margin-top: 6px;
    }
  `,f([M({attribute:!1})],k.prototype,"hass",2),f([M({attribute:!1})],k.prototype,"plant",2),f([M({type:Number})],k.prototype,"suggested",2),f([m()],k.prototype,"_other",2),f([m()],k.prototype,"_thanks",2),f([m()],k.prototype,"_error",2),k=f([N("plantsistant-amount-ask")],k);var Be={happy:["happy","happy"],thirsty:["thirsty","thirsty"],too_hot:["too hot","too hot"],too_cold:["too cold","too cold"],too_wet:["too wet","too wet"],sensor_issue:["sensor issue","sensor issues"],no_sensors:["napping","napping"]},zt=new Set(["thirsty","too_hot","too_cold","too_wet","sensor_issue"]),Pe=20,he=["show_upcoming","show_driest","show_rooms","show_tip"],C=class extends b{constructor(){super(...arguments);this._plants=[];this._presets=[];this._watered=new Set;this._signature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){let t={title:"Title",area:"Only show this room",show_upcoming:"Coming up: the next waterings",show_driest:"Driest first: soil moisture of plants with sensors",show_rooms:"Rooms: temperature and humidity",show_tip:"Tip of the day"};return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},...he.map(e=>({name:e,selector:{boolean:{}}}))],computeLabel:e=>t[e.name]}}setConfig(t){this._config=Object.fromEntries([...he.map(e=>[e,!0]),...Object.entries(t)])}getCardSize(){return 5+Math.ceil(this._plants.length/4)}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let e=pt(t);e!==this._signature&&(this._signature=e,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await dt(this._hass),this._presets.length||(this._presets=await ut(this._hass)),this._error=void 0}catch(t){this._error=E[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_state(t){return t?this._hass?.states[t]:void 0}_num(t){let e=this._state(t),i=e?Number(e.state):NaN;return isNaN(i)?void 0:i}_rows(){let t=this._hass,e=this._config.area;return this._plants.filter(i=>!e||i.area_id===e).map(i=>({plant:i,...X(t,i),room:i.area_id&&t.areas?.[i.area_id]?.name||""})).sort((i,s)=>ct.indexOf(i.mood)-ct.indexOf(s.mood)||i.room.localeCompare(s.room)||i.plant.name.localeCompare(s.plant.name))}_upcoming(t){return t.filter(e=>!zt.has(e.mood)).map(e=>{let i=this._state(e.plant.entities.next_watering)?.state,s=i&&!["unknown","unavailable"].includes(i)?new Date(i):null;return{row:e,when:s}}).filter(e=>!!e.when&&!isNaN(e.when.getTime())).sort((e,i)=>e.when.getTime()-i.when.getTime()).slice(0,3)}_lastWatered(t){let e=this._state(t.entities.last_watered);if(!e||["unknown","unavailable"].includes(e.state))return"";let i=P(e.state,this._hass.language),s=e.attributes.by,n=e.attributes.source;return s?`watered by ${s} ${i}`:n==="sensor"?`the sensor noticed a watering ${i}`:`watered ${i}`}_lowBatteries(t){let e=[];for(let i of t)for(let s of i.plant.batteries??[]){let n=this._state(s);if(!n)continue;let a=Number(n.state);["unknown","unavailable"].includes(n.state)?e.push({row:i,level:null}):!isNaN(a)&&a<=Pe&&e.push({row:i,level:a})}return e}_driest(t){return t.map(e=>{let i=this._num(e.plant.entities.soil_moisture),s=e.plant.limits.soil_moisture??{};if(i===void 0)return null;let n=s.min??0,a=s.max??100,h=Math.max(0,Math.min(100,(i-n)/Math.max(a-n,1)*100));return{row:e,value:i,pct:h,min:s.min}}).filter(e=>e!==null).sort((e,i)=>e.pct-i.pct).slice(0,4)}_rooms(t){let e=new Map;for(let i of t){if(!i.room)continue;let s=e.get(i.room)??{room:i.room},n=this._state(i.plant.entities.air_temperature),a=this._num(i.plant.entities.air_humidity);!s.temp&&n&&!isNaN(Number(n.state))&&(s.temp=D(_(Number(n.state)),n.attributes.unit_of_measurement??"")),!s.hum&&a!==void 0&&(s.hum=`${_(a)}%`),e.set(i.room,s)}return[...e.values()].filter(i=>i.temp||i.hum)}_tip(t){let e=new Set(t.map(a=>a.plant.preset_ref?.key).filter(Boolean)),i=this._presets.filter(a=>e.has(a.key)&&a.notes);if(!i.length)return null;let s=Math.floor(Date.now()/864e5),n=i[s%i.length];return{name:n.name,text:n.notes}}render(){if(!this._config||!this._hass)return c;let t=this._config,e=this._rows(),i=e.filter(g=>zt.has(g.mood)),s=e.filter(g=>!zt.has(g.mood)),n=i[0]?.mood??(e.some(g=>g.mood==="happy")?"happy":"no_sensors"),a=this._lowBatteries(e),h=e.filter(g=>g.plant.plant_type?.update_available),d=t.show_driest?this._driest(e):[],p=t.show_upcoming?this._upcoming(e):[],u=t.show_rooms?this._rooms(e):[],y=t.show_tip?this._tip(e):null;return l`
      <ha-card class="mood-${n}">
        <div class="hero">
          <div class="hero-face">${B(n)}</div>
          <div class="hero-text">
            <div class="eyebrow">${t.title??"Our plants"}</div>
            <div class="headline">${this._headline(e,i)}</div>
            ${e.length?l`<div class="chips">${this._chips(e)}</div>`:c}
          </div>
        </div>

        ${this._error?l`<div class="error">${this._error}</div>`:c}
        ${this._asking&&this._open!==this._asking.plant.plant_id?this._renderAsk():c}

        ${a.length||h.length?l`<div class="notices">
              ${a.map(({row:g,level:x})=>l`<div class="notice warn">
                  <ha-icon icon=${x===null?"mdi:battery-off-outline":"mdi:battery-alert-variant-outline"}></ha-icon>
                  <span>
                    <strong>${g.plant.name}</strong>'s sensor
                    ${x===null?"isn't reporting its battery":`battery is at ${_(x)}%`}
                  </span>
                </div>`)}
              ${h.length?l`<div class="notice info">
                    <ha-icon icon="mdi:new-box"></ha-icon>
                    <span>
                      New plant values for
                      <strong>${h.map(g=>g.plant.name).join(", ")}</strong>. Use
                      <em>Reload config</em> on the plant's pencil to load them.
                    </span>
                  </div>`:c}
            </div>`:c}

        ${i.length?this._renderNeeds(i):c}

        ${d.length?l`<section>
              <h3>Driest first</h3>
              <div class="driest">
                ${d.map(({row:g,value:x,pct:A,min:w})=>l`<button
                    class="dry mood-${g.mood}"
                    @click=${()=>this._openPlant(g.plant)}
                  >
                    <span class="dry-name">${g.plant.name}</span>
                    <span class="dry-bar" aria-hidden="true">
                      <span class="dry-fill" style="width:${Math.max(A,3)}%"></span>
                    </span>
                    <span class="dry-value">
                      ${_(x)}%${w!==void 0?l`<small> / ${_(w)}% min</small>`:c}
                    </span>
                  </button>`)}
              </div>
            </section>`:c}

        ${s.length?l`<section>
              <h3>${i.length?"Doing fine":"Everyone"}</h3>
              <div class="faces">${s.map(g=>this._renderFace(g))}</div>
            </section>`:c}

        ${p.length?l`<section>
              <h3>Coming up</h3>
              <div class="upcoming">
                ${p.map(({row:g,when:x})=>{let A=this._lastWatered(g.plant);return l`<button
                    class="up"
                    @click=${()=>this._openPlant(g.plant)}
                  >
                    <ha-icon icon="mdi:watering-can-outline"></ha-icon>
                    <span class="up-main">
                      <span class="up-name">${g.plant.name}</span>
                      <span class="up-meta">${[g.room,A].filter(Boolean).join(" \xB7 ")}</span>
                    </span>
                    <span class="up-when">${P(x.toISOString(),this._hass.language)}</span>
                  </button>`})}
              </div>
            </section>`:c}

        ${u.length?l`<section>
              <h3>Rooms</h3>
              <div class="rooms">
                ${u.map(g=>l`<div class="room-tile">
                    <span class="room-name">${g.room}</span>
                    <span class="room-values">
                      ${g.temp?l`<span><ha-icon icon="mdi:thermometer"></ha-icon>${g.temp}</span>`:c}
                      ${g.hum?l`<span><ha-icon icon="mdi:water-percent"></ha-icon>${g.hum}</span>`:c}
                    </span>
                  </div>`)}
              </div>
            </section>`:c}

        ${y?l`<div class="tip">
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span><strong>Tip · ${y.name}:</strong> ${y.text}</span>
            </div>`:c}
        ${this._open?this._renderPlantWindow():c}
      </ha-card>
    `}_headline(t,e){return t.length?e.length===1?`${e[0].plant.name} needs you`:e.length>1?`${e.length} plants need you`:t.length===1?`${t[0].plant.name} is doing fine`:t.every(i=>i.mood==="happy")?`All ${t.length} plants are happy`:`All ${t.length} plants are fine`:"No plants yet"}_chips(t){let e=new Map;for(let i of t)e.set(i.mood,(e.get(i.mood)??0)+1);return ct.filter(i=>e.has(i)).map(i=>{let s=e.get(i),[n,a]=Be[i]??[i,i];return l`<span class="chip chip-${i}">
        ${B(i,"mini")}<strong>${s}</strong> ${s===1?n:a}
      </span>`})}_renderNeeds(t){let e=t.filter(n=>n.mood==="thirsty"),i=e.reduce((n,a)=>n+(this._num(a.plant.entities.water_amount)??0),0),s=this._state(e[0]?.plant.entities.water_amount)?.attributes.unit_of_measurement??"mL";return l`<section>
      <h3>Needs you</h3>
      ${e.length?l`<div class="round">
            <ha-icon icon="mdi:watering-can"></ha-icon>
            <span>
              <strong>Watering round:</strong> ${e.length}
              plant${e.length===1?"":"s"}${i?l`, about <strong>${D(_(i),s)}</strong> in total`:c}
            </span>
          </div>`:c}
      <div class="needs">${t.map(n=>this._renderNeed(n))}</div>
    </section>`}_renderNeed(t){let e=this._watered.has(t.plant.plant_id),i=t.mood==="thirsty"&&!!t.plant.entities.mark_watered,s=this._state(t.plant.entities.status)?.attributes.due_since;return l`<div class="need mood-${t.mood}">
      <button class="need-face" @click=${()=>this._openPlant(t.plant)}>
        ${B(t.mood)}
      </button>
      <button class="need-text" @click=${()=>this._openPlant(t.plant)}>
        <span class="need-name">
          ${t.plant.name}${t.room?l`<span class="room"> · ${t.room}</span>`:c}
        </span>
        <span class="need-say">${t.say}</span>
        ${t.mood==="thirsty"&&s?l`<span class="need-since">Thirsty for ${Rt(s)}</span>`:c}
      </button>
      ${i?l`<button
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
      <span class="face">${B(t.mood)}</span>
      <span class="face-name">${t.plant.name}</span>
      ${t.room?l`<span class="face-room">${t.room}</span>`:c}
    </button>`}async _markWatered(t){let e=t.entities.mark_watered;if(!e||!this._hass)return;let i=mt(this._hass,t);await this._hass.callService("button","press",{entity_id:e}),this._asking={plant:t,suggested:i},this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let s=new Set(this._watered);s.delete(t.plant_id),this._watered=s},3e3)}_renderAsk(){let t=this._asking;return l`<plantsistant-amount-ask
      .hass=${this._hass}
      .plant=${t.plant}
      .suggested=${t.suggested}
      @closed=${()=>this._asking=void 0}
    ></plantsistant-amount-ask>`}_openPlant(t){this._open=t.plant_id}_closePlant(){this._open=void 0}updated(){let t=this.renderRoot.querySelector("dialog#plant");t&&!t.open&&(t.querySelectorAll("details").forEach(e=>e.open=!1),t.showModal())}_renderPlantWindow(){let t=this._hass,e=this._plants.find(w=>w.plant_id===this._open);if(!e)return c;let{mood:i,say:s}=X(t,e),n=e.area_id&&t.areas?.[e.area_id]?.name||"",a=this._presets.find(w=>w.key===e.preset_ref?.key),h=gt(a,t.config?.unit_system?.temperature??"\xB0C"),d=this._state(e.entities.status)?.attributes.due_since,p=Object.keys(F).filter(w=>e.entities[w]),u=this._state(e.entities.next_watering)?.state,y=i==="thirsty"?"now":u&&!["unknown","unavailable"].includes(u)?P(u,t.language):e.sources.soil_moisture?.length?"when the sensor says so":"",g=this._lastWatered(e),x=this._state(e.entities.water_amount),A=this._watered.has(e.plant_id);return l`<dialog
      id="plant"
      aria-labelledby="plant-title"
      @cancel=${w=>{w.preventDefault(),this._closePlant()}}
      @click=${w=>w.target===w.currentTarget&&this._closePlant()}
    >
      <div class="modal mood-${i}">
        <button class="close" aria-label="Close" @click=${this._closePlant}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
        <div class="m-hero">
          <div class="m-face">${B(i)}</div>
          <div class="m-id">
            <h2 id="plant-title">${e.name}</h2>
            <div class="m-sub">${[n,a?.name].filter(Boolean).join(" \xB7 ")}</div>
            <div class="m-say">${s}</div>
            ${i==="thirsty"&&d?l`<div class="need-since">Thirsty for ${Rt(d)}</div>`:c}
          </div>
        </div>

        ${p.length?l`<div class="m-section">
              ${p.map(w=>this._renderReading(e,w))}
            </div>`:c}

        ${i==="thirsty"&&e.entities.mark_watered?l`<button
              class="water big ${A?"done":""}"
              ?disabled=${A}
              @click=${()=>this._markWatered(e)}
            >
              <ha-icon icon=${A?"mdi:check":"mdi:watering-can"}></ha-icon>
              ${A?"Thanks!":"I watered it"}
            </button>`:c}
        ${this._asking?.plant.plant_id===e.plant_id?this._renderAsk():c}

        <details class="m-fold">
          <summary>
            <ha-icon icon="mdi:watering-can-outline"></ha-icon>
            <span class="fold-title">Watering</span>
            <span class="fold-hint">${y?`next: ${y}`:""}</span>
            <ha-icon class="fold-chevron" icon="mdi:chevron-down"></ha-icon>
          </summary>
          <div class="fold-body">
            ${g?l`<div class="m-line"><ha-icon icon="mdi:account-check-outline"></ha-icon>${St(g)}</div>`:c}
            ${x&&!isNaN(Number(x.state))?l`<div class="m-line">
                  <ha-icon icon="mdi:cup-water"></ha-icon>About
                  ${D(_(Number(x.state)),x.attributes.unit_of_measurement??"")}
                  now
                </div>`:c}
            ${le(this._hass,e).map(w=>l`<div class="m-line learn"><ha-icon icon="mdi:school-outline"></ha-icon>${w}</div>`)}
            ${y?l`<div class="m-line"><ha-icon icon="mdi:calendar-clock"></ha-icon>Next watering: ${y}</div>`:c}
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
                  ${h.map(w=>l`<li><ha-icon icon=${w.icon}></ha-icon><span>${w.text}</span></li>`)}
                </ul>
                ${a?.reference?l`<a
                      class="m-source"
                      href=${a.reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source: ${a.reference.title}
                    </a>`:c}
              </div>
            </details>`:c}

        <div class="m-actions">
          <button class="text" @click=${()=>this._moreInfo(e.entities.status)}>
            More details
          </button>
          <button class="primary" @click=${this._closePlant}>Close</button>
        </div>
      </div>
    </dialog>`}_renderReading(t,e){let i=this._state(t.entities[e]),s=i?Number(i.state):NaN,n=!isNaN(s),a=i?.attributes.unit_of_measurement??"",h=lt(t.limits[e]??{},e,a),d=i?.attributes.status??"unknown",p=a==="%"?100:Math.max(h.max??0,(h.min??0)*2,n?s*1.2:0,1),u=A=>Math.min(100,Math.max(0,A/p*100)),y=u(h.min??0),g=u(h.max??p),x=h.min!==void 0||h.max!==void 0?`Good range: ${D(`${_(h.min)}\u2013${_(h.max)}`,a)}`:"";return l`<button
      class="m-reading"
      title=${x}
      @click=${()=>this._moreInfo(t.entities[e])}
    >
      <ha-icon icon=${ht[e]??"mdi:gauge"}></ha-icon>
      <span class="m-label">${F[e]}</span>
      <span class="m-bar" aria-hidden="true">
        <span class="m-band" style="left:${y}%;width:${Math.max(g-y,0)}%"></span>
        ${n?l`<span class="m-dot m-${d}" style="left:${u(s)}%"></span>`:c}
      </span>
      <strong class="m-${d}">${n?D(_(s),a):"\u2013"}</strong>
    </button>`}_moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};C.styles=S`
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
    .m-line.learn {
      align-items: flex-start;
      font-size: 0.9rem;
      color: var(--ps-muted);
    }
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
  `,f([m()],C.prototype,"_config",2),f([m()],C.prototype,"_plants",2),f([m()],C.prototype,"_presets",2),f([m()],C.prototype,"_error",2),f([m()],C.prototype,"_watered",2),f([m()],C.prototype,"_asking",2),f([m()],C.prototype,"_open",2),C=f([N("plantsistant-summary-card")],C);window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-summary-card",name:"Plantsistant summary",description:"All your plants at a glance: their moods, who needs you, and what's coming up.",preview:!0});var ze={daily:"Daily backup",manual:"Backed up by hand",update:"Before an update",before_restore:"Before a restore",imported:"Loaded from a file"},v=class extends b{constructor(){super(...arguments);this._decisions={};this._showReady=!1;this._busy=!1}connectedCallback(){super.connectedCallback(),this._loadList()}firstUpdated(){this.renderRoot.querySelector("dialog")?.showModal()}async _loadList(){try{this._backups=await this.hass.callWS({type:"plantsistant/backups/list"})}catch(t){this._error=t?.message??String(t)}}render(){return l`<dialog
      aria-labelledby="backups-title"
      @cancel=${t=>{t.preventDefault(),this._close()}}
      @click=${t=>{t.target===t.currentTarget&&this._close()}}
    >
      <div class="body">
        ${this._result?this._renderResult():this._review?this._renderReview():this._renderList()}
      </div>
    </dialog>`}_renderList(){let t=this._backups;return l`
      <div class="head">
        <h2 id="backups-title">Backups</h2>
        <button class="icon" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <p class="hint">
        Your plants are backed up every night, before every Plantsistant update and before
        a restore. Restoring always shows you what will happen first.
      </p>
      <div class="actions">
        <button class="primary" ?disabled=${this._busy} @click=${this._backupNow}>
          <ha-icon icon="mdi:content-save-outline"></ha-icon>Back up now
        </button>
        <label class="text file">
          <ha-icon icon="mdi:file-upload-outline"></ha-icon>Load from file
          <input type="file" accept="application/json,.json" @change=${this._loadFile} />
        </label>
      </div>
      ${this._notice?l`<div class="notice">${this._notice}</div>`:c}
      ${this._error?l`<div class="error">${this._error}</div>`:c}
      ${t===void 0?l`<p class="hint">Loading…</p>`:t.length===0?l`<p class="hint">No backups yet. The first one is made tonight.</p>`:l`<ul class="list">
              ${t.map(e=>this._renderBackup(e))}
            </ul>`}
    `}_renderBackup(t){let e=t.reason==="update"&&t.from_version?`Before updating from ${t.from_version}`:ze[t.reason]??t.reason;return l`<li>
      <div class="what">
        <div class="when">${this._date(t.created)}</div>
        <div class="sub">
          ${e} · ${t.plants.length} plant${t.plants.length===1?"":"s"}
        </div>
      </div>
      <button class="icon" title="Save to a file" aria-label="Save to a file" @click=${()=>this._download(t)}>
        <ha-icon icon="mdi:download"></ha-icon>
      </button>
      <button class="text" ?disabled=${this._busy} @click=${()=>this._openReview(t.id)}>
        Restore…
      </button>
    </li>`}_date(t){return`${new Date(t).toLocaleString(this.hass.language,{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})} (${P(t,this.hass.language)})`}async _backupNow(){this._busy=!0,this._error=void 0;try{let t=await this.hass.callWS({type:"plantsistant/backups/create"});this._notice=`Backed up ${t.plants.length} plant${t.plants.length===1?"":"s"}.`,await this._loadList()}catch(t){this._error=t?.message??String(t)}finally{this._busy=!1}}async _download(t){let e=await this.hass.callWS({type:"plantsistant/backups/get",backup_id:t.id}),i=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(i),n=document.createElement("a");n.href=s,n.download=`plantsistant-backup-${t.created.slice(0,10)}.json`,n.click(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}async _loadFile(t){let e=t.target,i=e.files?.[0];if(e.value="",!!i){this._error=void 0;try{let s=JSON.parse(await i.text()),n=await this.hass.callWS({type:"plantsistant/backups/import",backup:s});await this._loadList(),await this._openReview(n.id)}catch(s){this._error=s instanceof SyntaxError?"That file is not a Plantsistant backup.":s?.message??String(s)}}}async _openReview(t){this._busy=!0,this._error=void 0;try{let e=await this.hass.callWS({type:"plantsistant/backups/review",backup_id:t}),i={};for(let s of e.plants)s.state!=="same"&&(i[s.plant_id]={action:s.default});this._decisions=i,this._showReady=!1,this._review=e}catch(e){this._error=e?.message??String(e)}finally{this._busy=!1}}_renderReview(){let t=this._review,e=t.plants,i=e.filter(a=>a.needs_decision),s=e.filter(a=>!a.needs_decision),n=this._restoreCount();return l`
      <div class="head">
        <h2 id="backups-title">Restore plants from ${this._date(t.backup.created)}</h2>
        <button class="icon" aria-label="Back" @click=${()=>this._review=void 0}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <p class="hint">
        ${e.length} plant${e.length===1?"":"s"} in this backup.
        ${i.length?l`<b>${i.length} need${i.length===1?"s":""} a decision.</b>`:c}
        Nothing changes until you press Restore. Plants that are not in the backup are left as
        they are.
      </p>
      ${i.length>1?l`<div class="bulk">
            <span>For all that need a decision:</span>
            <button class="chip" @click=${()=>this._bulk("restore")}>Restore</button>
            <button class="chip" @click=${()=>this._bulk("skip")}>Skip</button>
          </div>`:c}
      <ul class="review">
        ${i.map(a=>this._renderReviewRow(a))}
        ${s.length?this._showReady||!i.length?s.map(a=>this._renderReviewRow(a)):l`<li class="more">
                <span>${s.length} more with nothing in the way</span>
                <button class="text" @click=${()=>this._showReady=!0}>Show</button>
              </li>`:c}
      </ul>
      ${this._error?l`<div class="error">${this._error}</div>`:c}
      <div class="foot">
        <span class="safe">
          <ha-icon icon="mdi:shield-check-outline"></ha-icon>Your plants as they are now are
          backed up first
        </span>
        <span class="spacer"></span>
        <button class="text" @click=${()=>this._review=void 0}>Cancel</button>
        <button class="primary" ?disabled=${this._busy||!n} @click=${this._restore}>
          ${n?`Restore ${n} plant${n===1?"":"s"}`:"Nothing to restore"}
        </button>
      </div>
    `}_renderReviewRow(t){let e=this._decisions[t.plant_id],i=t.area_id?this.hass.areas?.[t.area_id]?.name:void 0,s=[];for(let p of t.missing_sensors)s.push(`${F[p.metric]??p.metric} sensor is gone (${p.entity_id})`);for(let p of t.sensors_in_use)s.push(`${F[p.metric]??p.metric} sensor is now used by ${p.plant}`);t.area_missing&&s.push("Its room was deleted: choose where it lives now"),t.state==="changed"&&s.push("Changed since this backup"),t.type_missing&&s.push("Its plant type is gone; its values are kept");let n,a,h;t.state==="same"?[n,a,h]=["Unchanged","mdi:check-circle-outline","ok"]:t.needs_decision?[n,a,h]=["","mdi:alert-outline","warn"]:[n,a,h]=["Will be added back","mdi:check-circle-outline","ok"];let d=t.dropped.length?" without it":"";return l`<li class=${h}>
      <ha-icon icon=${a}></ha-icon>
      <div class="what">
        <div class="name">${t.name}${i?l` <span class="room">· ${i}</span>`:c}</div>
        ${s.map(p=>l`<div class="issue">${p}</div>`)}
        ${n?l`<div class="sub">${n}</div>`:c}
        ${t.area_missing&&e?.action==="restore"?l`<select
              aria-label="Room for ${t.name}"
              @change=${p=>this._decide(t.plant_id,{action:"restore",area_id:p.target.value||void 0})}
            >
              <option value="">Choose a room…</option>
              ${Object.values(this.hass.areas??{}).sort((p,u)=>p.name.localeCompare(u.name)).map(p=>l`<option value=${p.area_id} ?selected=${e.area_id===p.area_id}>
                      ${p.name}
                    </option>`)}
            </select>`:c}
      </div>
      ${t.needs_decision&&e?l`<select
            aria-label="What to do with ${t.name}"
            @change=${p=>this._decide(t.plant_id,{...e,action:p.target.value})}
          >
            ${t.state==="changed"?l`<option value="skip" ?selected=${e.action==="skip"}>
                    Keep current
                  </option>
                  <option value="restore" ?selected=${e.action==="restore"}>
                    Replace with backup${d}
                  </option>`:l`<option value="restore" ?selected=${e.action==="restore"}>
                    Restore${d}
                  </option>
                  <option value="skip" ?selected=${e.action==="skip"}>Skip</option>`}
          </select>`:c}
    </li>`}_decide(t,e){this._decisions={...this._decisions,[t]:e}}_bulk(t){let e={...this._decisions};for(let i of this._review.plants)i.needs_decision&&(e[i.plant_id]={...e[i.plant_id],action:t});this._decisions=e}_restoreCount(){return this._review.plants.filter(t=>{let e=this._decisions[t.plant_id];return e?.action==="restore"&&(!t.area_missing||e.area_id)}).length}async _restore(){this._busy=!0,this._error=void 0;try{this._result=await this.hass.callWS({type:"plantsistant/backups/restore",backup_id:this._review.backup.id,decisions:this._decisions})}catch(t){this._error=t?.message??String(t)}finally{this._busy=!1}}_renderResult(){let t=this._result,e=(i,s)=>i.length?l`<li><b>${s}:</b> ${i.join(", ")}</li>`:c;return l`
      <div class="head">
        <h2 id="backups-title">Done</h2>
      </div>
      <ul class="result">
        ${e(t.restored,"Added back")} ${e(t.replaced,"Replaced")}
        ${e(t.skipped,"Left as they are")}
      </ul>
      <p class="hint">
        Changed your mind? Your plants from just before this restore are in Backups as
        "Before a restore".
      </p>
      <div class="foot">
        <span class="spacer"></span>
        <button class="primary" @click=${this._close}>Close</button>
      </div>
    `}_close(){this.renderRoot.querySelector("dialog")?.close(),this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}};v.styles=S`
    dialog {
      border: none;
      padding: 0;
      border-radius: 16px;
      width: min(580px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    .body {
      padding: 20px;
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }
    h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 500;
    }
    .hint {
      color: var(--secondary-text-color);
      margin: 8px 0 12px;
    }
    button,
    label.file {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button.primary,
    button.text,
    label.file {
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
    button[disabled] {
      opacity: 0.5;
      cursor: default;
    }
    button.text,
    label.file {
      background: none;
      border: none;
      color: var(--primary-color);
    }
    label.file input {
      display: none;
    }
    button.icon {
      background: none;
      border: none;
      padding: 4px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
    }
    .actions,
    .bulk,
    .foot {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .bulk {
      margin-bottom: 10px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .chip {
      border-radius: 16px;
      padding: 4px 12px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: none;
    }
    .foot {
      margin-top: 16px;
    }
    .spacer {
      flex: 1;
    }
    .safe {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--secondary-text-color);
      font-size: 0.85rem;
      --mdc-icon-size: 18px;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    ul.list,
    ul.review {
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: 12px;
      overflow: hidden;
    }
    ul.list li,
    ul.review li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    ul.list li:first-child,
    ul.review li:first-child {
      border-top: none;
    }
    ul.review li > ha-icon {
      --mdc-icon-size: 20px;
      align-self: flex-start;
      margin-top: 1px;
    }
    ul.review li.ok > ha-icon {
      color: var(--success-color, #43a047);
    }
    ul.review li.warn {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent);
    }
    ul.review li.warn > ha-icon {
      color: var(--warning-color, #ffa600);
    }
    ul.review li.more {
      justify-content: space-between;
      color: var(--secondary-text-color);
    }
    .what {
      flex: 1;
      min-width: 0;
    }
    .when,
    .name {
      font-weight: 500;
    }
    .room,
    .sub {
      color: var(--secondary-text-color);
      font-weight: 400;
      font-size: 0.9rem;
    }
    .issue {
      font-size: 0.85rem;
      color: var(--warning-color, #b26a00);
      overflow-wrap: anywhere;
    }
    select {
      font: inherit;
      padding: 4px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      margin-top: 4px;
    }
    ul.result li {
      padding: 4px 0;
    }
    .notice {
      margin-top: 10px;
      color: var(--success-color, #43a047);
    }
    .error {
      margin-top: 10px;
      color: var(--error-color, #db4437);
    }
  `,f([M({attribute:!1})],v.prototype,"hass",2),f([m()],v.prototype,"_backups",2),f([m()],v.prototype,"_review",2),f([m()],v.prototype,"_decisions",2),f([m()],v.prototype,"_showReady",2),f([m()],v.prototype,"_result",2),f([m()],v.prototype,"_busy",2),f([m()],v.prototype,"_error",2),f([m()],v.prototype,"_notice",2),v=f([N("plantsistant-backups")],v);var Ne=Object.keys(F),ce="__none__",Me=["snake_plant","monstera","pothos","peace_lily","spider_plant","zz_plant","fiddle_leaf_fig","basil"],$=class extends b{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._info=new Set;this._presets=[];this._backupsOpen=!1;this._entitySignature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_add",selector:{boolean:{}}}],computeLabel:t=>({title:"Title",area:"Only show this room",show_add:"Show the Add plant buttons"})[t.name]}}setConfig(t){this._config={show_add:!0,...t}}getCardSize(){return 2+Math.ceil(this._visiblePlants().length/2)*3}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let e=pt(t);e!==this._entitySignature&&(this._entitySignature=e,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await dt(this._hass),this._presets.length||(this._presets=await ut(this._hass)),this._error=void 0}catch(t){this._error=E[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_visiblePlants(){let t=this._config?.area;return t?this._plants.filter(e=>e.area_id===t):this._plants}_groups(){let t=this._hass?.areas??{},e=new Map;for(let i of this._visiblePlants()){let s=i.area_id??ce;e.has(s)||e.set(s,{areaId:s,name:t[s]?.name??"No room",plants:[]}),e.get(s).plants.push(i)}for(let i of e.values())i.plants.sort((s,n)=>s.name.localeCompare(n.name));return[...e.values()].sort((i,s)=>i.name.localeCompare(s.name))}render(){if(!this._config||!this._hass)return c;let t=this._groups(),e=this._config.show_add!==!1;return l`
      <ha-card>
        <div class="header">
          <div class="heading">
            <div class="title">${this._config.title??"Plants"}</div>
            ${t.length?l`<div class="summary">${this._summary()}</div>`:c}
          </div>
          <div class="head-actions">
            <button
              class="icon"
              title="Backups"
              aria-label="Backups"
              @click=${()=>this._backupsOpen=!0}
            >
              <ha-icon icon="mdi:backup-restore"></ha-icon>
            </button>
            ${e?l`<button class="primary" @click=${()=>this._openWizard(this._config.area)}>
                  <ha-icon icon="mdi:plus"></ha-icon>Add plant
                </button>`:c}
          </div>
        </div>
        ${this._error?l`<div class="error">${this._error}</div>`:c}
        ${this._asking?l`<plantsistant-amount-ask
              .hass=${this._hass}
              .plant=${this._asking.plant}
              .suggested=${this._asking.suggested}
              @closed=${()=>this._asking=void 0}
            ></plantsistant-amount-ask>`:c}
        ${!this._error&&t.length===0?l`<div class="empty">
              ${B("no_sensors","big")}
              <div>No plants yet.${e?" Add your first one!":""}</div>
            </div>`:c}
        ${t.map(i=>l`
            <section class="area">
              <div class="area-head">
                <span>${i.name}</span>
                ${e&&i.areaId!==ce?l`<button
                      class="text small"
                      title="Add a plant to ${i.name}"
                      @click=${()=>this._openWizard(i.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`:c}
              </div>
              <div class="grid">${i.plants.map(s=>this._renderPlant(s))}</div>
            </section>
          `)}
        ${this._wizard?this._renderWizard():c}
        ${this._backupsOpen?l`<plantsistant-backups
              .hass=${this._hass}
              @closed=${()=>{this._backupsOpen=!1,this._load()}}
            ></plantsistant-backups>`:c}
      </ha-card>
    `}_summary(){let t=this._visiblePlants(),e={};for(let n of t){let a=this._mood(n).mood;e[a]=(e[a]??0)+1}let i=[`${t.length} plant${t.length===1?"":"s"}`];e.thirsty&&i.push(`${e.thirsty} thirsty`);let s=(e.too_hot??0)+(e.too_cold??0)+(e.too_wet??0);return s&&i.push(`${s} need${s===1?"s":""} attention`),e.sensor_issue&&i.push(`${e.sensor_issue} sensor issue`),i.length===1&&e.happy===t.length&&i.push("all happy"),i.join(" \xB7 ")}_mood(t){return X(this._hass,t)}_renderPlant(t){let e=this._hass,i=t.entities,s=i.status&&e.states[i.status]?.state||"unavailable",n=Ne.filter(u=>i[u]&&e.states[i[u]]),a=this._watered.has(t.plant_id),{mood:h,say:d}=this._mood(t),p=!!t.plant_type?.update_available;return l`
      <div class="plant mood-${h}">
        <button
          class="face"
          title=${Tt[s]??s}
          aria-label="${t.name}: ${Tt[s]??s}"
          @click=${()=>i.status&&this._moreInfo(i.status)}
        >
          ${B(h)}
        </button>
        <div class="body">
          <div class="plant-head">
            <button
              class="name"
              @click=${()=>i.status&&this._moreInfo(i.status)}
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
                </button>`:c}
            ${this._config.show_add!==!1?l`<button
                  class="icon ${p?"has-update":""}"
                  title=${p?`Edit ${t.name} (new values available)`:`Edit ${t.name}`}
                  aria-label="Edit ${t.name}"
                  @click=${()=>this._openWizard(t.area_id??void 0,t)}
                >
                  <ha-icon icon="mdi:pencil"></ha-icon>
                </button>`:c}
          </div>
          <div class="say">${d}</div>
        </div>
        ${this._info.has(t.plant_id)?this._renderInfo(t):c}
        ${n.length?l`<div class="metrics">
              ${n.map(u=>this._renderMetric(t,u))}
            </div>`:c}
        <div class="footer">
          <span class="when">${this._wateringText(t,s)}</span>
          ${i.mark_watered?l`<button
                class="water ${a?"done":""}"
                ?disabled=${a}
                @click=${()=>this._markWatered(t)}
              >
                <ha-icon icon=${a?"mdi:check":"mdi:watering-can"}></ha-icon>
                ${a?"Thanks!":"Watered"}
              </button>`:c}
        </div>
      </div>
    `}_renderMetric(t,e){let i=this._hass,s=t.entities[e],n=i.states[s],a=Number(n.state),h=n.attributes.unit_of_measurement??"",d=lt(t.limits[e]??{},e,h),p=n.state!=="unknown"&&n.state!=="unavailable"&&!isNaN(a),u=n.attributes.status??"unknown",y=h==="%"?100:Math.max(d.max??0,(d.min??0)*2,p?a*1.2:0,1),g=de=>Math.min(100,Math.max(0,de/y*100)),x=g(d.min??0),A=g(d.max??y),w=d.min!==void 0||d.max!==void 0?`Good range: ${D(`${_(d.min)}\u2013${_(d.max)}`,h)}`:"No limits set";return l`
      <button class="metric" title=${w} @click=${()=>this._moreInfo(s)}>
        <ha-icon class="metric-icon" icon=${ht[e]??"mdi:gauge"}></ha-icon>
        <span class="label">${F[e]}</span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${x}%;width:${Math.max(A-x,0)}%"></span>
          ${p?l`<span class="dot m-${u}" style="left:${g(a)}%"></span>`:c}
        </span>
        <span class="value m-${u}">${p?D(_(a),h):"\u2013"}</span>
      </button>
    `}_wateringText(t,e){let i=this._hass,s=t.entities,n=s.last_watered?i.states[s.last_watered]?.state:void 0,a=n&&!["unknown","unavailable"].includes(n)?`Watered ${P(n,i.language)}`:"";if(e==="needs_water")return a||"Not watered yet";let h=s.next_watering?i.states[s.next_watering]?.state:void 0;return h&&!["unknown","unavailable"].includes(h)?`Next watering ${P(h,i.language)}`:a||(t.sources.soil_moisture?.length?"The sensor decides when":"")}_typeOf(t){let e=t.preset_ref?.key;return e?this._presets.find(i=>i.key===e):void 0}_careFor(t){return gt(this._typeOf(t),this._hass?.config?.unit_system?.temperature??"\xB0C")}_toggleInfo(t){let e=new Set(this._info);e.has(t)?e.delete(t):e.add(t),this._info=e}_renderInfo(t){let e=this._typeOf(t);return l`<div class="info" role="note">
      <div class="info-title">How to care for ${e?.name??t.name}</div>
      <ul>
        ${this._careFor(t).map(i=>l`<li><ha-icon icon=${i.icon}></ha-icon><span>${i.text}</span></li>`)}
      </ul>
      ${e?.reference?l`<a class="source" href=${e.reference.url} target="_blank" rel="noopener noreferrer">
            Source: ${e.reference.title}
          </a>`:c}
    </div>`}async _markWatered(t){let e=t.entities.mark_watered;if(!e||!this._hass)return;let i=mt(this._hass,t);await this._hass.callService("button","press",{entity_id:e}),this._asking={plant:t,suggested:i},this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let s=new Set(this._watered);s.delete(t.plant_id),this._watered=s},3e3)}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async _openWizard(t,e){if(!this._hass)return;await Le();let i=[];try{i=await this._hass.callWS({type:"plantsistant/presets/list"})}catch(n){this._error=E[n?.code]??n?.message??String(n);return}let s=e?{name:e.name,area_id:e.area_id??"",preset:e.preset_ref?.key??"",show_all:!1,sources:{...e.sources},pot_size:e.pot.size??"medium",trigger:e.watering.trigger??"sensor_or_interval",every_days:e.watering.every_days??7,amount_ml:e.watering.amount_ml??void 0,limits:structuredClone(e.limits??{})}:{name:"",area_id:t??"",preset:"",show_all:!1,sources:{}};this._wizard={mode:e?"edit":"add",plant:e,step:1,presets:i,busy:!1,data:s,query:"",typeChosen:!!e,nameTouched:!!e,confirmDelete:!1}}_closeWizard(){this._wizard=void 0}updated(){let t=this.renderRoot.querySelector("dialog#wizard");t&&!t.open&&t.showModal()}_patch(t){this._wizard&&(this._wizard={...this._wizard,...t})}_type(){let t=this._wizard;return t.presets.find(e=>e.key===t.data.preset)}_matches(){let t=this._wizard,e=t.query.trim().toLocaleLowerCase();if(!e){let s=Me.map(a=>t.presets.find(h=>h.key===`builtin:${a}`));return[...t.presets.filter(a=>a.source==="household"),...s.filter(a=>!!a)].slice(0,8)}return t.presets.map(s=>{let n=[s.name,...s.aliases??[]].map(h=>h.toLocaleLowerCase()),a=n.some(h=>h.startsWith(e))?0:n.some(h=>h.split(/[\s(-]+/).some(d=>d.startsWith(e)))?1:n.some(h=>h.includes(e))?2:-1;return{p:s,score:a}}).filter(s=>s.score>=0).sort((s,n)=>s.score-n.score||s.p.name.localeCompare(n.p.name)).slice(0,8).map(s=>s.p)}_chooseType(t){let e=this._wizard,i=t?.routines?.[0],s={...e.data,preset:t?.key??""};(!e.nameTouched||!String(e.data.name??"").trim())&&(s.name=t?.name??""),t&&(s.trigger=i?.trigger??"sensor_or_interval",s.every_days=i?.every_days??7),s.limits=structuredClone(t?.limits??{}),this._patch({data:s,typeChosen:!0,query:"",error:void 0})}_renderTypePicker(){let t=this._wizard,e=this._type();if(t.typeChosen)return l`
        <div class="field-label">Plant type</div>
        <div class="type-chosen">
          <ha-icon icon=${e?.icon??"mdi:sprout"}></ha-icon>
          <span>${e?e.label??e.name:"Other / not sure"}</span>
          <button class="text" @click=${()=>this._patch({typeChosen:!1})}>Change</button>
        </div>
      `;let i=this._matches();return l`
      <label class="field-label" for="type-search">Plant type</label>
      <input
        id="type-search"
        class="search"
        type="search"
        autocomplete="off"
        placeholder="Search, e.g. snake plant"
        .value=${t.query}
        @input=${s=>this._patch({query:s.target.value})}
        @keydown=${s=>{s.key==="Enter"&&i.length&&(s.preventDefault(),this._chooseType(i[0]))}}
      />
      <div class="results" role="listbox" aria-label="Plant types">
        ${t.query.trim()?c:l`<div class="results-hint">Popular</div>`}
        ${i.map(s=>l`<button role="option" class="result" @click=${()=>this._chooseType(s)}>
            <ha-icon icon=${s.icon??"mdi:sprout"}></ha-icon>${s.label??s.name}
          </button>`)}
        ${t.query.trim()&&!i.length?l`<div class="results-hint">No match. Pick "Other / not sure" and set the
              watering yourself.</div>`:c}
        <button role="option" class="result other" @click=${()=>this._chooseType(void 0)}>
          <ha-icon icon="mdi:help-circle-outline"></ha-icon>Other / not sure
        </button>
      </div>
    `}_schema(){let t=this._wizard;if(t.step===1)return[{name:"name",required:!0,selector:{text:{}}},{name:"area_id",required:!0,selector:{area:{}}}];if(t.step===2){let i=d=>({name:d.key,selector:{entity:{multiple:!0,exclude_entities:d.exclude,filter:t.data.show_all?{domain:"sensor"}:{domain:"sensor",device_class:d.device_class}}}}),s=t.form?.metrics??[],n=s.filter(d=>d.key==="soil_moisture"),a=s.filter(d=>d.key!=="soil_moisture"),h=a.some(d=>(t.data.sources?.[d.key]??[]).length);return[...n.map(i),{type:"expandable",name:"more",title:"More sensors",expanded:h||t.data.show_all,flatten:!0,schema:[...a.map(i),{name:"show_all",selector:{boolean:{}}}]}]}return[{name:"pot_size",required:!0,selector:{select:{mode:"dropdown",options:Object.keys(t.form?.pot_sizes??Bt).map(i=>({value:i,label:Bt[i]??i}))}}},{type:"expandable",name:"advanced",title:"Watering (advanced)",expanded:!1,flatten:!0,schema:[{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:(t.form?.triggers??Object.keys(Pt)).map(i=>({value:i,label:Pt[i]??i}))}}},{name:"every_days",required:!0,selector:{number:{min:1,max:365,step:1,mode:"box",unit_of_measurement:"days"}}},{name:"amount_ml",selector:{number:{min:1,max:1e5,step:10,mode:"box",unit_of_measurement:"ml"}}}]},...this._limitsSchema()]}_limitsSchema(){let t=this._wizard,e=(t.form?.metrics??[]).filter(s=>(t.data.sources?.[s.key]??[]).length>0);return e.length?[{type:"expandable",name:"limits",title:"Limits (advanced)",expanded:!1,flatten:!0,schema:e.flatMap(s=>(s.key==="co2"?["max"]:["min","max"]).map(n=>({name:`${s.key}_${n}`,selector:{number:{mode:"box",step:s.key.includes("temperature")||s.key==="soil_ph"?.5:1,unit_of_measurement:oe(s.key,s.unit,this._tempUnit())}}})))}]:[]}_tempUnit(){return this._hass?.config?.unit_system?.temperature??"\xB0C"}_formData(){let t=this._wizard;if(t.step===2)return{show_all:t.data.show_all,...t.data.sources};if(t.step===3){let e={...t.data};for(let[i,s]of Object.entries(t.data.limits??{}))for(let n of["min","max"])s[n]!==void 0&&(e[`${i}_${n}`]=se(i,s[n],this._tempUnit()));return e}return t.data}_valueChanged(t){let e=this._wizard;if(!e)return;let i={...t.detail.value};if(e.step===2){let{show_all:a,...h}=i;this._patch({data:{...e.data,show_all:!!a,sources:h},error:void 0});return}let s=e.nameTouched||e.step===1&&i.name!==e.data.name,n={...e.data};if(e.step===3){let a=structuredClone(e.data.limits??{});for(let[h,d]of Object.entries(i)){let p=/^(.+)_(min|max)$/.exec(h);if(!p||!(p[1]in F))continue;delete i[h];let[,u,y]=p,g={...a[u]??{}};d==null||d===""?delete g[y]:g[y]=ne(u,Number(d),this._tempUnit()),a[u]=g}n.limits=a}this._patch({data:{...n,...i},nameTouched:s,error:void 0})}async _next(){let t=this._wizard;t&&(t.step<3?await this._goto(t.step+1):await this._save())}async _goto(t){let e=this._wizard;if(!(!e||!this._hass||t===e.step)){if(t===1)return this._patch({step:t,error:void 0});if(!String(e.data.name??"").trim())return this._patch({step:1,error:E.name_required});if(!e.data.area_id)return this._patch({step:1,error:E.area_required});if(e.form&&e.formArea===e.data.area_id)return this._patch({step:t,error:void 0});this._patch({busy:!0});try{let i=await this._hass.callWS({type:"plantsistant/plant/form",area_id:e.data.area_id,...e.plant?{plant_id:e.plant.plant_id}:{}});this._patch({step:t,form:i,formArea:e.data.area_id,busy:!1,error:void 0,data:{...e.data,sources:this._sourcesFor(i),...this._wateringDefaults()}})}catch(i){this._patch({busy:!1,error:E[i?.code]??i?.message??String(i)})}}}_sourcesFor(t){let e=this._wizard;if(!e.plant)return{...t.suggested};if(e.data.area_id===e.plant.area_id)return{...e.data.sources};let i={};for(let s of t.metrics){let n=e.data.sources?.[s.key]??[],a=s.group==="soil"?n:t.suggested[s.key]??[];a.length&&(i[s.key]=a)}return i}_wateringDefaults(){let t=this._wizard,e=this._type()?.routines?.[0];return{pot_size:t.data.pot_size??"medium",trigger:t.data.trigger??e?.trigger??"sensor_or_interval",every_days:t.data.every_days??e?.every_days??7}}_back(){let t=this._wizard;t&&(t.step===1?this._closeWizard():this._patch({step:t.step-1,error:void 0}))}async _save(){let t=this._wizard;if(!String(t.data.name??"").trim())return this._patch({step:1,error:E.name_required});this._patch({busy:!0,error:void 0});let e=Object.fromEntries(Object.entries(t.data.sources??{}).filter(([,s])=>Array.isArray(s)&&s.length)),i={name:String(t.data.name).trim(),area_id:t.data.area_id,preset:t.data.preset||null,...this._wateringDefaults(),every_days:Number(this._wateringDefaults().every_days),amount_ml:t.data.amount_ml?Number(t.data.amount_ml):null,limits:t.data.limits??{}};try{t.plant?await this._hass.callWS({type:"plantsistant/plant/update",plant_id:t.plant.plant_id,...i,...t.form?{sources:e}:{}}):await this._hass.callWS({type:"plantsistant/plant/create",...i,sources:e}),this._closeWizard(),this._load()}catch(s){let n=s?.code==="sensor_in_use"||s?.code==="own_entity"?2:t.step;this._patch({busy:!1,step:n,error:E[s?.code]??s?.message??String(s)})}}_renderReloadNotice(t){let e=this._wizard;return e.confirmReload?l`<div class="notice" role="alert">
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
        ${t.update_available?l`<strong>New ${t.name} values are available.</strong> `:c}
        Plantsistant never changes your plants by itself: when new plant values are released,
        you choose whether to load them, so your own adjustments are never wiped.
        <strong>Reload config</strong> loads the latest ${t.name} values into this plant.
      </p>
      <div class="notice-actions">
        <button class="text" @click=${()=>this._patch({confirmReload:!0})}>
          Reload config
        </button>
      </div>
    </div>`}async _reloadType(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/reload_type",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(e){this._patch({busy:!1,error:E[e?.code]??e?.message??String(e)})}}}async _delete(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/delete",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(e){this._patch({busy:!1,error:E[e?.code]??e?.message??String(e)})}}}_hint(){let t=this._wizard;if(t.step===1)return t.plant?"Change anything on these tabs, then Save. Sensors are on the Sensors tab.":"Pick the kind of plant: it fills in how much and how often to water.";if(t.step===2){let n=!t.plant&&Object.values(t.form?.suggested??{}).some(h=>h.length),a=this._hass?.areas?.[t.data.area_id]?.name??"this room";return n?`Sensors found in ${a} were filled in. No sensor? Leave it empty: the plant still gets reminders.`:"Pick the soil sensor in this plant's pot. No sensor? Leave it empty: the plant still gets reminders."}let e=this._type(),i=Number(this._wateringDefaults().every_days),s=`Without a moisture reading, it is watered about every ${i} day${i===1?"":"s"}.`;return e?.notes?`${e.name}: ${e.notes} ${s}`:s}_renderWizard(){let t=this._wizard,e=t.mode==="edit",i=e?{1:`Edit ${t.plant.name}`,2:`Edit ${t.plant.name}`,3:`Edit ${t.plant.name}`}:{1:"Add a plant",2:"Sensors",3:"Pot and watering"};return l`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${s=>{s.preventDefault(),this._closeWizard()}}
        @click=${s=>s.target===s.currentTarget&&this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${i[t.step]}</h2>
            ${e?c:l`<span class="step">Step ${t.step} of 3</span>`}
          </div>
          ${e&&t.plant?.plant_type?this._renderReloadNotice(t.plant.plant_type):c}
          ${e?l`<div class="tabs" role="tablist">
                ${[[1,"Plant"],[2,"Sensors"],[3,"Pot & watering"]].map(([s,n])=>l`<button
                      role="tab"
                      class="tab ${t.step===s?"active":""}"
                      aria-selected=${t.step===s}
                      ?disabled=${t.busy}
                      @click=${()=>this._goto(s)}
                    >
                      ${n}
                    </button>`)}
              </div>`:c}
          <p class="hint">${this._hint()}</p>
          ${t.error?l`<div class="error" role="alert">${t.error}</div>`:c}
          ${t.step===1?this._renderTypePicker():c}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${s=>s.title??ae[s.name]??s.name}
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
                    </button>`:c}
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
    `}};$.styles=S`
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
    .head-actions {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .head-actions button.icon {
      --mdc-icon-size: 22px;
      padding: 6px;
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
  `,f([m()],$.prototype,"_config",2),f([m()],$.prototype,"_plants",2),f([m()],$.prototype,"_error",2),f([m()],$.prototype,"_wizard",2),f([m()],$.prototype,"_watered",2),f([m()],$.prototype,"_info",2),f([m()],$.prototype,"_presets",2),f([m()],$.prototype,"_backupsOpen",2),f([m()],$.prototype,"_asking",2),$=f([N("plantsistant-card")],$);async function Le(){if(!customElements.get("ha-form")){try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(o=>window.setTimeout(o,3e3))])}}window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-card",name:"Plantsistant",description:"Your plants by room: readings, watering and an Add plant button.",preview:!0});console.info("%c PLANTSISTANT-CARD ","background:#2f9e5f;color:#fff");export{$ as PlantsistantCard};
