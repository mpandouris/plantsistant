var Ot=Object.defineProperty;var Lt=Object.getOwnPropertyDescriptor;var x=(n,e,t,s)=>{for(var r=s>1?void 0:s?Lt(e,t):e,i=n.length-1,a;i>=0;i--)(a=n[i])&&(r=(s?a(e,t,r):a(r))||r);return s&&r&&Ot(e,t,r),r};var H=globalThis,W=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,G=Symbol(),lt=new WeakMap,T=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==G)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(W&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=lt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&lt.set(t,e))}return e}toString(){return this.cssText}},dt=n=>new T(typeof n=="string"?n:n+"",void 0,G),V=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((s,r,i)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[i+1],n[0]);return new T(t,n,G)},ct=(n,e)=>{if(W)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),r=H.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=t.cssText,n.appendChild(s)}},K=W?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return dt(t)})(n):n;var{is:Mt,defineProperty:Nt,getOwnPropertyDescriptor:Ut,getOwnPropertyNames:Dt,getOwnPropertySymbols:Ht,getPrototypeOf:Wt}=Object,q=globalThis,pt=q.trustedTypes,qt=pt?pt.emptyScript:"",jt=q.reactiveElementPolyfillSupport,R=(n,e)=>n,O={toAttribute(n,e){switch(e){case Boolean:n=n?qt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},j=(n,e)=>!Mt(n,e),ht={attribute:!0,type:String,converter:O,reflect:!1,useDefault:!1,hasChanged:j};Symbol.metadata??=Symbol("metadata"),q.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ht){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(e,s,t);r!==void 0&&Nt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,s){let{get:r,set:i}=Ut(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:r,set(a){let l=r?.call(this);i?.call(this,a),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ht}static _$Ei(){if(this.hasOwnProperty(R("elementProperties")))return;let e=Wt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(R("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(R("properties"))){let t=this.properties,s=[...Dt(t),...Ht(t)];for(let r of s)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,r]of t)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let r=this._$Eu(t,s);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let r of s)t.unshift(K(r))}else e!==void 0&&t.push(K(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ct(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,s);if(r!==void 0&&s.reflect===!0){let i=(s.converter?.toAttribute!==void 0?s.converter:O).toAttribute(t,s.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let s=this.constructor,r=s._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=s.getPropertyOptions(r),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:O;this._$Em=r;let l=a.fromAttribute(t,i.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,t,s,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),s??=a.getPropertyOptions(e),!((s.hasChanged??j)(i,t)||s.useDefault&&s.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:r,wrapped:i},a){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,i]of s){let{wrapped:a}=i,l=this[r];a!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,i,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[R("elementProperties")]=new Map,g[R("finalized")]=new Map,jt?.({ReactiveElement:g}),(q.reactiveElementVersions??=[]).push("2.1.2");var et=globalThis,ut=n=>n,I=et.trustedTypes,mt=I?I.createPolicy("lit-html",{createHTML:n=>n}):void 0,vt="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,$t="?"+y,It=`<${$t}>`,S=document,M=()=>S.createComment(""),N=n=>n===null||typeof n!="object"&&typeof n!="function",st=Array.isArray,Bt=n=>st(n)||typeof n?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ft=/-->/g,_t=/>/g,w=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),gt=/'/g,bt=/"/g,xt=/^(?:script|style|textarea|title)$/i,rt=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),h=rt(1),de=rt(2),ce=rt(3),E=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),yt=new WeakMap,A=S.createTreeWalker(S,129);function wt(n,e){if(!st(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return mt!==void 0?mt.createHTML(e):e}var Ft=(n,e)=>{let t=n.length-1,s=[],r,i=e===2?"<svg>":e===3?"<math>":"",a=L;for(let l=0;l<t;l++){let o=n[l],d,u,p=-1,f=0;for(;f<o.length&&(a.lastIndex=f,u=a.exec(o),u!==null);)f=a.lastIndex,a===L?u[1]==="!--"?a=ft:u[1]!==void 0?a=_t:u[2]!==void 0?(xt.test(u[2])&&(r=RegExp("</"+u[2],"g")),a=w):u[3]!==void 0&&(a=w):a===w?u[0]===">"?(a=r??L,p=-1):u[1]===void 0?p=-2:(p=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?w:u[3]==='"'?bt:gt):a===bt||a===gt?a=w:a===ft||a===_t?a=L:(a=w,r=void 0);let m=a===w&&n[l+1].startsWith("/>")?" ":"";i+=a===L?o+It:p>=0?(s.push(d),o.slice(0,p)+vt+o.slice(p)+y+m):o+y+(p===-2?l:m)}return[wt(n,i+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},U=class n{constructor({strings:e,_$litType$:t},s){let r;this.parts=[];let i=0,a=0,l=e.length-1,o=this.parts,[d,u]=Ft(e,t);if(this.el=n.createElement(d,s),A.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=A.nextNode())!==null&&o.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(vt)){let f=u[a++],m=r.getAttribute(p).split(y),$=/([.?@])?(.*)/.exec(f);o.push({type:1,index:i,name:$[2],strings:m,ctor:$[1]==="."?Z:$[1]==="?"?Q:$[1]==="@"?X:P}),r.removeAttribute(p)}else p.startsWith(y)&&(o.push({type:6,index:i}),r.removeAttribute(p));if(xt.test(r.tagName)){let p=r.textContent.split(y),f=p.length-1;if(f>0){r.textContent=I?I.emptyScript:"";for(let m=0;m<f;m++)r.append(p[m],M()),A.nextNode(),o.push({type:2,index:++i});r.append(p[f],M())}}}else if(r.nodeType===8)if(r.data===$t)o.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(y,p+1))!==-1;)o.push({type:7,index:i}),p+=y.length-1}i++}}static createElement(e,t){let s=S.createElement("template");return s.innerHTML=e,s}};function k(n,e,t=n,s){if(e===E)return e;let r=s!==void 0?t._$Co?.[s]:t._$Cl,i=N(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(n),r._$AT(n,t,s)),s!==void 0?(t._$Co??=[])[s]=r:t._$Cl=r),r!==void 0&&(e=k(n,r._$AS(n,e.values),r,s)),e}var Y=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);A.currentNode=r;let i=A.nextNode(),a=0,l=0,o=s[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new D(i,i.nextSibling,this,e):o.type===1?d=new o.ctor(i,o.name,o.strings,this,e):o.type===6&&(d=new tt(i,this,e)),this._$AV.push(d),o=s[++l]}a!==o?.index&&(i=A.nextNode(),a++)}return A.currentNode=S,r}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},D=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,r){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),N(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==E&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Bt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=U.createElement(wt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(t);else{let i=new Y(r,this),a=i.u(this.options);i.p(t),this.T(a),this._$AH=i}}_$AC(e){let t=yt.get(e.strings);return t===void 0&&yt.set(e.strings,t=new U(e)),t}k(e){st(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,r=0;for(let i of e)r===t.length?t.push(s=new n(this.O(M()),this.O(M()),this,this.options)):s=t[r],s._$AI(i),r++;r<t.length&&(this._$AR(s&&s._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=ut(e).nextSibling;ut(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},P=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,r,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(e,t=this,s,r){let i=this.strings,a=!1;if(i===void 0)e=k(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==E,a&&(this._$AH=e);else{let l=e,o,d;for(e=i[0],o=0;o<i.length-1;o++)d=k(this,l[s+o],t,o),d===E&&(d=this._$AH[o]),a||=!N(d)||d!==this._$AH[o],d===c?e=c:e!==c&&(e+=(d??"")+i[o+1]),this._$AH[o]=d}a&&!r&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Z=class extends P{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},Q=class extends P{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},X=class extends P{constructor(e,t,s,r,i){super(e,t,s,r,i),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??c)===E)return;let s=this._$AH,r=e===c&&s!==c||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,i=e!==c&&(s===c||r);r&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},tt=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var Gt=et.litHtmlPolyfillSupport;Gt?.(U,D),(et.litHtmlVersions??=[]).push("3.3.3");var At=(n,e,t)=>{let s=t?.renderBefore??e,r=s._$litPart$;if(r===void 0){let i=t?.renderBefore??null;s._$litPart$=r=new D(e.insertBefore(M(),i),i,void 0,t??{})}return r._$AI(n),r};var it=globalThis,v=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=At(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};v._$litElement$=!0,v.finalized=!0,it.litElementHydrateSupport?.({LitElement:v});var Vt=it.litElementPolyfillSupport;Vt?.({LitElement:v});(it.litElementVersions??=[]).push("4.2.2");var St=n=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(n,e)}):customElements.define(n,e)};var Kt={attribute:!0,type:String,converter:O,reflect:!1,hasChanged:j},Jt=(n=Kt,e,t)=>{let{kind:s,metadata:r}=t,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),s==="setter"&&((n=Object.create(n)).wrapped=!0),i.set(t.name,n),s==="accessor"){let{name:a}=t;return{set(l){let o=e.get.call(this);e.set.call(this,l),this.requestUpdate(a,o,n,!0,l)},init(l){return l!==void 0&&this.C(a,void 0,n,l),l}}}if(s==="setter"){let{name:a}=t;return function(l){let o=this[a];e.call(this,l),this.requestUpdate(a,o,n,!0,l)}}throw Error("Unsupported decorator location: "+s)};function Et(n){return(e,t)=>typeof t=="object"?Jt(n,e,t):((s,r,i)=>{let a=r.hasOwnProperty(i);return r.constructor.createProperty(i,s),a?Object.getOwnPropertyDescriptor(r,i):void 0})(n,e,t)}function C(n){return Et({...n,state:!0,attribute:!1})}var z={soil_moisture:"Soil moisture",soil_temperature:"Soil temperature",soil_conductivity:"Fertility",soil_ph:"Soil pH",illuminance:"Light",air_temperature:"Room temperature",air_humidity:"Air humidity",co2:"CO\u2082"},kt={ok:"OK",needs_water:"Needs water",needs_care:"Needs care",attention:"Needs attention",sensor_issue:"Sensor issue",no_sensors:"No sensors",unknown:"Waiting for readings",unavailable:"Unavailable"},nt={small:"Small (about 0.5 L)",medium:"Medium (about 1.5 L)",large:"Large (about 4 L)",xl:"Extra large (about 10 L)"},at={sensor_or_interval:"Sensor, or the interval when there is no reading",sensor:"Only the moisture sensor",interval:"Only the interval"},b={name_required:"Give the plant a name.",area_required:"Choose the room the plant is in.",area_not_found:"That room no longer exists. Choose another one.",sensor_in_use:"That soil sensor is already used by another plant.",own_entity:"That is one of Plantsistant's own sensors. Pick the original sensor.",preset_not_found:"That plant type no longer exists.",plant_not_found:"That plant no longer exists.",not_set_up:"Plantsistant is not set up yet (Settings \u2192 Devices & services)."},Pt={name:"Name",area_id:"Room",preset:"Preset",show_all:"Show all sensors",pot_size:"Pot size",trigger:"When to water",every_days:"Water every",amount_ml:"Water amount (empty = estimate from the pot)",...Object.fromEntries(Object.entries(z).flatMap(([n,e])=>[[`${n}_min`,`${e}: minimum`],[`${n}_max`,`${e}: maximum`]])),...z};var Yt=Object.keys(z),Ct="__none__",Zt=["snake_plant","monstera","pothos","peace_lily","spider_plant","zz_plant","fiddle_leaf_fig","basil"],_=class extends v{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._entitySignature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_add",selector:{boolean:{}}}],computeLabel:t=>({title:"Title",area:"Only show this room",show_add:"Show the Add plant buttons"})[t.name]}}setConfig(t){this._config={show_add:!0,...t}}getCardSize(){return 2+Math.ceil(this._visiblePlants().length/2)*3}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let s=Object.values(t.entities??{}).filter(r=>r.platform==="plantsistant").map(r=>r.entity_id).sort().join(",");s!==this._entitySignature&&(this._entitySignature=s,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await this._hass.callWS({type:"plantsistant/plants/list"}),this._error=void 0}catch(t){this._error=b[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_visiblePlants(){let t=this._config?.area;return t?this._plants.filter(s=>s.area_id===t):this._plants}_groups(){let t=this._hass?.areas??{},s=new Map;for(let r of this._visiblePlants()){let i=r.area_id??Ct;s.has(i)||s.set(i,{areaId:i,name:t[i]?.name??"No room",plants:[]}),s.get(i).plants.push(r)}for(let r of s.values())r.plants.sort((i,a)=>i.name.localeCompare(a.name));return[...s.values()].sort((r,i)=>r.name.localeCompare(i.name))}render(){if(!this._config||!this._hass)return c;let t=this._groups(),s=this._config.show_add!==!1;return h`
      <ha-card>
        <div class="header">
          <div class="title">${this._config.title??"Plants"}</div>
          ${s?h`<button class="primary" @click=${()=>this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`:c}
        </div>
        ${this._error?h`<div class="error">${this._error}</div>`:c}
        ${!this._error&&t.length===0?h`<div class="empty">
              <ha-icon icon="mdi:sprout"></ha-icon>
              <div>No plants yet.${s?" Add your first one.":""}</div>
            </div>`:c}
        ${t.map(r=>h`
            <section class="area">
              <div class="area-head">
                <span>${r.name}</span>
                ${s&&r.areaId!==Ct?h`<button
                      class="text"
                      title="Add a plant to ${r.name}"
                      @click=${()=>this._openWizard(r.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`:c}
              </div>
              <div class="grid">${r.plants.map(i=>this._renderPlant(i))}</div>
            </section>
          `)}
        ${this._wizard?this._renderWizard():c}
      </ha-card>
    `}_renderPlant(t){let s=this._hass,r=t.entities,a=(r.status?s.states[r.status]:void 0)?.state??"unavailable",l=Yt.filter(d=>r[d]&&s.states[r[d]]),o=this._watered.has(t.plant_id);return h`
      <div class="plant status-${a}">
        <div class="plant-head">
          <button
            class="name"
            @click=${()=>r.status&&this._moreInfo(r.status)}
            title="Details"
          >
            ${t.name}
          </button>
          <span class="chip">${kt[a]??a}</span>
          ${this._config.show_add!==!1?h`<button
                class="icon"
                title="Edit ${t.name}"
                aria-label="Edit ${t.name}"
                @click=${()=>this._openWizard(t.area_id??void 0,t)}
              >
                <ha-icon icon="mdi:pencil"></ha-icon>
              </button>`:c}
        </div>
        ${l.length?h`<div class="metrics">
              ${l.map(d=>this._renderMetric(t,d))}
            </div>`:c}
        <div class="footer">
          <div class="when">${this._wateringText(t,a)}</div>
          ${r.mark_watered?h`<button
                class="water ${o?"done":""}"
                ?disabled=${o}
                @click=${()=>this._markWatered(t)}
              >
                <ha-icon icon=${o?"mdi:check":"mdi:watering-can"}></ha-icon>
                ${o?"Done":"Watered"}
              </button>`:c}
        </div>
      </div>
    `}_renderMetric(t,s){let r=this._hass,i=t.entities[s],a=r.states[i],l=Number(a.state),o=a.attributes.unit_of_measurement??"",d=Qt(t.limits[s]??{},s,o),u=a.state!=="unknown"&&a.state!=="unavailable"&&!isNaN(l),p=a.attributes.status??"unknown",f=o==="%"?100:Math.max(d.max??0,(d.min??0)*2,u?l*1.2:0,1),m=Rt=>Math.min(100,Math.max(0,Rt/f*100)),$=m(d.min??0),zt=m(d.max??f),Tt=d.min!==void 0||d.max!==void 0?ot(`${F(d.min)}\u2013${F(d.max)}`,o):"";return h`
      <button class="metric" @click=${()=>this._moreInfo(i)}>
        <span class="label">${z[s]}</span>
        <span class="value m-${p}">
          ${u?ot(F(l),o):"\u2013"}
        </span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${$}%;width:${Math.max(zt-$,0)}%"></span>
          ${u?h`<span class="dot m-${p}" style="left:${m(l)}%"></span>`:c}
        </span>
        <span class="range">${Tt}</span>
      </button>
    `}_wateringText(t,s){let r=this._hass,i=t.entities,a=i.water_amount?r.states[i.water_amount]:void 0,l=a&&!isNaN(Number(a.state))?`about ${ot(F(Number(a.state)),a.attributes.unit_of_measurement??"")}`:"until it drains";if(s==="needs_water")return`Water now, ${l}`;let o=i.next_watering?r.states[i.next_watering]?.state:void 0;return o&&!["unknown","unavailable"].includes(o)?`Next watering ${se(o,r.language)}`:t.sources.soil_moisture?.length?"The moisture sensor decides when":""}async _markWatered(t){let s=t.entities.mark_watered;!s||!this._hass||(await this._hass.callService("button","press",{entity_id:s}),this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(t.plant_id),this._watered=r},3e3))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async _openWizard(t,s){if(!this._hass)return;await re();let r=[];try{r=await this._hass.callWS({type:"plantsistant/presets/list"})}catch(a){this._error=b[a?.code]??a?.message??String(a);return}let i=s?{name:s.name,area_id:s.area_id??"",preset:s.preset_ref?.key??"",show_all:!1,sources:{...s.sources},pot_size:s.pot.size??"medium",trigger:s.watering.trigger??"sensor_or_interval",every_days:s.watering.every_days??7,amount_ml:s.watering.amount_ml??void 0,limits:structuredClone(s.limits??{})}:{name:"",area_id:t??"",preset:"",show_all:!1,sources:{}};this._wizard={mode:s?"edit":"add",plant:s,step:1,presets:r,busy:!1,data:i,query:"",typeChosen:!!s,nameTouched:!!s,confirmDelete:!1}}_closeWizard(){this._wizard=void 0}updated(){let t=this.renderRoot.querySelector("dialog#wizard");t&&!t.open&&t.showModal()}_patch(t){this._wizard&&(this._wizard={...this._wizard,...t})}_type(){let t=this._wizard;return t.presets.find(s=>s.key===t.data.preset)}_matches(){let t=this._wizard,s=t.query.trim().toLocaleLowerCase();if(!s){let i=Zt.map(l=>t.presets.find(o=>o.key===`builtin:${l}`));return[...t.presets.filter(l=>l.source==="household"),...i.filter(l=>!!l)].slice(0,8)}return t.presets.map(i=>{let a=[i.name,...i.aliases??[]].map(o=>o.toLocaleLowerCase()),l=a.some(o=>o.startsWith(s))?0:a.some(o=>o.split(/[\s(-]+/).some(d=>d.startsWith(s)))?1:a.some(o=>o.includes(s))?2:-1;return{p:i,score:l}}).filter(i=>i.score>=0).sort((i,a)=>i.score-a.score||i.p.name.localeCompare(a.p.name)).slice(0,8).map(i=>i.p)}_chooseType(t){let s=this._wizard,r=t?.routines?.[0],i={...s.data,preset:t?.key??""};(!s.nameTouched||!String(s.data.name??"").trim())&&(i.name=t?.name??""),t&&(i.trigger=r?.trigger??"sensor_or_interval",i.every_days=r?.every_days??7),i.limits=structuredClone(t?.limits??{}),this._patch({data:i,typeChosen:!0,query:"",error:void 0})}_renderTypePicker(){let t=this._wizard,s=this._type();if(t.typeChosen)return h`
        <div class="field-label">Plant type</div>
        <div class="type-chosen">
          <ha-icon icon=${s?.icon??"mdi:sprout"}></ha-icon>
          <span>${s?s.label??s.name:"Other / not sure"}</span>
          <button class="text" @click=${()=>this._patch({typeChosen:!1})}>Change</button>
        </div>
      `;let r=this._matches();return h`
      <label class="field-label" for="type-search">Plant type</label>
      <input
        id="type-search"
        class="search"
        type="search"
        autocomplete="off"
        placeholder="Search, e.g. snake plant"
        .value=${t.query}
        @input=${i=>this._patch({query:i.target.value})}
        @keydown=${i=>{i.key==="Enter"&&r.length&&(i.preventDefault(),this._chooseType(r[0]))}}
      />
      <div class="results" role="listbox" aria-label="Plant types">
        ${t.query.trim()?c:h`<div class="results-hint">Popular</div>`}
        ${r.map(i=>h`<button role="option" class="result" @click=${()=>this._chooseType(i)}>
            <ha-icon icon=${i.icon??"mdi:sprout"}></ha-icon>${i.label??i.name}
          </button>`)}
        ${t.query.trim()&&!r.length?h`<div class="results-hint">No match. Pick "Other / not sure" and set the
              watering yourself.</div>`:c}
        <button role="option" class="result other" @click=${()=>this._chooseType(void 0)}>
          <ha-icon icon="mdi:help-circle-outline"></ha-icon>Other / not sure
        </button>
      </div>
    `}_schema(){let t=this._wizard;if(t.step===1)return[{name:"name",required:!0,selector:{text:{}}},{name:"area_id",required:!0,selector:{area:{}}}];if(t.step===2){let r=d=>({name:d.key,selector:{entity:{multiple:!0,exclude_entities:d.exclude,filter:t.data.show_all?{domain:"sensor"}:{domain:"sensor",device_class:d.device_class}}}}),i=t.form?.metrics??[],a=i.filter(d=>d.key==="soil_moisture"),l=i.filter(d=>d.key!=="soil_moisture"),o=l.some(d=>(t.data.sources?.[d.key]??[]).length);return[...a.map(r),{type:"expandable",name:"more",title:"More sensors",expanded:o||t.data.show_all,flatten:!0,schema:[...l.map(r),{name:"show_all",selector:{boolean:{}}}]}]}return[{name:"pot_size",required:!0,selector:{select:{mode:"dropdown",options:Object.keys(t.form?.pot_sizes??nt).map(r=>({value:r,label:nt[r]??r}))}}},{type:"expandable",name:"advanced",title:"Watering (advanced)",expanded:!1,flatten:!0,schema:[{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:(t.form?.triggers??Object.keys(at)).map(r=>({value:r,label:at[r]??r}))}}},{name:"every_days",required:!0,selector:{number:{min:1,max:365,step:1,mode:"box",unit_of_measurement:"days"}}},{name:"amount_ml",selector:{number:{min:1,max:1e5,step:10,mode:"box",unit_of_measurement:"ml"}}}]},...this._limitsSchema()]}_limitsSchema(){let t=this._wizard,s=(t.form?.metrics??[]).filter(i=>(t.data.sources?.[i.key]??[]).length>0);return s.length?[{type:"expandable",name:"limits",title:"Limits (advanced)",expanded:!1,flatten:!0,schema:s.flatMap(i=>(i.key==="co2"?["max"]:["min","max"]).map(a=>({name:`${i.key}_${a}`,selector:{number:{mode:"box",step:i.key.includes("temperature")||i.key==="soil_ph"?.5:1,unit_of_measurement:ee(i.key,i.unit,this._tempUnit())}}})))}]:[]}_tempUnit(){return this._hass?.config?.unit_system?.temperature??"\xB0C"}_formData(){let t=this._wizard;if(t.step===2)return{show_all:t.data.show_all,...t.data.sources};if(t.step===3){let s={...t.data};for(let[r,i]of Object.entries(t.data.limits??{}))for(let a of["min","max"])i[a]!==void 0&&(s[`${r}_${a}`]=Xt(r,i[a],this._tempUnit()));return s}return t.data}_valueChanged(t){let s=this._wizard;if(!s)return;let r={...t.detail.value};if(s.step===2){let{show_all:l,...o}=r;this._patch({data:{...s.data,show_all:!!l,sources:o},error:void 0});return}let i=s.nameTouched||s.step===1&&r.name!==s.data.name,a={...s.data};if(s.step===3){let l=structuredClone(s.data.limits??{});for(let[o,d]of Object.entries(r)){let u=/^(.+)_(min|max)$/.exec(o);if(!u||!(u[1]in z))continue;delete r[o];let[,p,f]=u,m={...l[p]??{}};d==null||d===""?delete m[f]:m[f]=te(p,Number(d),this._tempUnit()),l[p]=m}a.limits=l}this._patch({data:{...a,...r},nameTouched:i,error:void 0})}async _next(){let t=this._wizard;t&&(t.step<3?await this._goto(t.step+1):await this._save())}async _goto(t){let s=this._wizard;if(!(!s||!this._hass||t===s.step)){if(t===1)return this._patch({step:t,error:void 0});if(!String(s.data.name??"").trim())return this._patch({step:1,error:b.name_required});if(!s.data.area_id)return this._patch({step:1,error:b.area_required});if(s.form&&s.formArea===s.data.area_id)return this._patch({step:t,error:void 0});this._patch({busy:!0});try{let r=await this._hass.callWS({type:"plantsistant/plant/form",area_id:s.data.area_id,...s.plant?{plant_id:s.plant.plant_id}:{}});this._patch({step:t,form:r,formArea:s.data.area_id,busy:!1,error:void 0,data:{...s.data,sources:this._sourcesFor(r),...this._wateringDefaults()}})}catch(r){this._patch({busy:!1,error:b[r?.code]??r?.message??String(r)})}}}_sourcesFor(t){let s=this._wizard;if(!s.plant)return{...t.suggested};if(s.data.area_id===s.plant.area_id)return{...s.data.sources};let r={};for(let i of t.metrics){let a=s.data.sources?.[i.key]??[],l=i.group==="soil"?a:t.suggested[i.key]??[];l.length&&(r[i.key]=l)}return r}_wateringDefaults(){let t=this._wizard,s=this._type()?.routines?.[0];return{pot_size:t.data.pot_size??"medium",trigger:t.data.trigger??s?.trigger??"sensor_or_interval",every_days:t.data.every_days??s?.every_days??7}}_back(){let t=this._wizard;t&&(t.step===1?this._closeWizard():this._patch({step:t.step-1,error:void 0}))}async _save(){let t=this._wizard;if(!String(t.data.name??"").trim())return this._patch({step:1,error:b.name_required});this._patch({busy:!0,error:void 0});let s=Object.fromEntries(Object.entries(t.data.sources??{}).filter(([,i])=>Array.isArray(i)&&i.length)),r={name:String(t.data.name).trim(),area_id:t.data.area_id,preset:t.data.preset||null,...this._wateringDefaults(),every_days:Number(this._wateringDefaults().every_days),amount_ml:t.data.amount_ml?Number(t.data.amount_ml):null,limits:t.data.limits??{}};try{t.plant?await this._hass.callWS({type:"plantsistant/plant/update",plant_id:t.plant.plant_id,...r,...t.form?{sources:s}:{}}):await this._hass.callWS({type:"plantsistant/plant/create",...r,sources:s}),this._closeWizard(),this._load()}catch(i){let a=i?.code==="sensor_in_use"||i?.code==="own_entity"?2:t.step;this._patch({busy:!1,step:a,error:b[i?.code]??i?.message??String(i)})}}async _delete(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/delete",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(s){this._patch({busy:!1,error:b[s?.code]??s?.message??String(s)})}}}_hint(){let t=this._wizard;if(t.step===1)return t.plant?"Change anything on these tabs, then Save. Sensors are on the Sensors tab.":"Pick the kind of plant: it fills in how much and how often to water.";if(t.step===2){let a=!t.plant&&Object.values(t.form?.suggested??{}).some(o=>o.length),l=this._hass?.areas?.[t.data.area_id]?.name??"this room";return a?`Sensors found in ${l} were filled in. No sensor? Leave it empty: the plant still gets reminders.`:"Pick the soil sensor in this plant's pot. No sensor? Leave it empty: the plant still gets reminders."}let s=this._type(),r=Number(this._wateringDefaults().every_days),i=`Without a moisture reading, it is watered about every ${r} day${r===1?"":"s"}.`;return s?.notes?`${s.name}: ${s.notes} ${i}`:i}_renderWizard(){let t=this._wizard,s=t.mode==="edit",r=s?{1:`Edit ${t.plant.name}`,2:`Edit ${t.plant.name}`,3:`Edit ${t.plant.name}`}:{1:"Add a plant",2:"Sensors",3:"Pot and watering"};return h`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${i=>{i.preventDefault(),this._closeWizard()}}
        @click=${i=>i.target===i.currentTarget&&this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${r[t.step]}</h2>
            ${s?c:h`<span class="step">Step ${t.step} of 3</span>`}
          </div>
          ${s?h`<div class="tabs" role="tablist">
                ${[[1,"Plant"],[2,"Sensors"],[3,"Pot & watering"]].map(([i,a])=>h`<button
                      role="tab"
                      class="tab ${t.step===i?"active":""}"
                      aria-selected=${t.step===i}
                      ?disabled=${t.busy}
                      @click=${()=>this._goto(i)}
                    >
                      ${a}
                    </button>`)}
              </div>`:c}
          <p class="hint">${this._hint()}</p>
          ${t.error?h`<div class="error" role="alert">${t.error}</div>`:c}
          ${t.step===1?this._renderTypePicker():c}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${i=>i.title??Pt[i.name]??i.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          ${t.confirmDelete?h`<div class="confirm" role="alert">
                <span>Delete ${t.plant.name}? Its history and reminders go too.</span>
                <button class="text" @click=${()=>this._patch({confirmDelete:!1})}>
                  Keep
                </button>
                <button class="danger" ?disabled=${t.busy} @click=${this._delete}>Delete</button>
              </div>`:h`<div class="actions">
                ${s&&t.step===1?h`<button
                      class="text danger-text"
                      @click=${()=>this._patch({confirmDelete:!0})}
                    >
                      Delete plant
                    </button>`:c}
                <span class="spacer"></span>
                ${s?h`<button class="text" @click=${this._closeWizard}>Cancel</button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._save}>Save</button>`:h`<button class="text" @click=${this._back}>
                        ${t.step===1?"Cancel":"Back"}
                      </button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._next}>
                        ${t.step<3?"Next":"Add plant"}
                      </button>`}
              </div>`}
        </div>
      </dialog>
    `}};_.styles=V`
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
      gap: 8px;
      margin-bottom: 8px;
    }
    .title {
      font-size: 1.25rem;
      font-weight: 500;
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
      padding: 24px 0;
      color: var(--ps-muted);
      --mdc-icon-size: 40px;
    }
    .area + .area {
      margin-top: 12px;
    }
    .area-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: var(--ps-muted);
      font-weight: 500;
      margin: 8px 0 6px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 10px;
    }
    .plant {
      --ps-status: var(--ps-ok);
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-left: 4px solid var(--ps-status);
      border-radius: var(--ps-radius);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--card-background-color);
    }
    .plant.status-needs_water {
      --ps-status: var(--ps-water);
    }
    .plant.status-attention,
    .plant.status-needs_care {
      --ps-status: var(--ps-attention);
    }
    .plant.status-sensor_issue,
    .plant.status-unavailable,
    .plant.status-unknown {
      --ps-status: var(--ps-issue);
    }
    .plant.status-no_sensors {
      --ps-status: var(--ps-muted);
    }
    .plant-head {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .name {
      flex: 1;
      min-width: 0;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
      font-weight: 500;
      font-size: 1.05rem;
    }
    .chip {
      font-size: 0.8rem;
      padding: 2px 8px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--ps-status) 18%, transparent);
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .metrics {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .metric {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-areas: "label value" "bar bar" "range range";
      row-gap: 2px;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
    }
    .metric .label {
      grid-area: label;
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .metric .value {
      grid-area: value;
      font-weight: 500;
    }
    .metric .range {
      grid-area: range;
      color: var(--ps-muted);
      font-size: 0.75rem;
    }
    .value.m-low,
    .value.m-high {
      color: var(--ps-attention);
    }
    .bar {
      grid-area: bar;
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
      background: color-mix(in srgb, var(--ps-ok) 45%, transparent);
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
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 6px;
      margin-top: auto;
    }
    .footer button.water {
      align-self: flex-end;
    }
    .when {
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .status-needs_water .when {
      color: var(--ps-water);
      font-weight: 500;
    }
    button.water {
      background: color-mix(in srgb, var(--ps-water) 14%, transparent);
      border: 1px solid color-mix(in srgb, var(--ps-water) 40%, transparent);
      color: var(--primary-text-color);
      flex-shrink: 0;
    }
    button.water.done {
      background: color-mix(in srgb, var(--ps-ok) 18%, transparent);
      border-color: transparent;
      cursor: default;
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
  `,x([C()],_.prototype,"_config",2),x([C()],_.prototype,"_plants",2),x([C()],_.prototype,"_error",2),x([C()],_.prototype,"_wizard",2),x([C()],_.prototype,"_watered",2),_=x([St("plantsistant-card")],_);function F(n){if(n===void 0||isNaN(n))return"";let e=Math.abs(n)>=100?0:1;return new Intl.NumberFormat(void 0,{maximumFractionDigits:e}).format(n)}function ot(n,e){return e?e==="%"?`${n}%`:`${n} ${e}`:n}function Qt(n,e,t){if(!e.includes("temperature")||t!=="\xB0F")return n;let s=r=>r===void 0?void 0:r*9/5+32;return{min:s(n.min),max:s(n.max)}}function Xt(n,e,t){let s=n.includes("temperature")&&t==="\xB0F"?e*9/5+32:e;return Math.round(s*10)/10}function te(n,e,t){let s=n.includes("temperature")&&t==="\xB0F"?(e-32)*5/9:e;return Math.round(s*100)/100}function ee(n,e,t){return n.includes("temperature")?t:e??""}function se(n,e){let t=new Date(n).getTime()-Date.now(),s=new Intl.RelativeTimeFormat(e||"en",{numeric:"auto"}),r=Math.round(t/6e4);if(Math.abs(r)<60)return s.format(r,"minute");let i=Math.round(r/60);return Math.abs(i)<36?s.format(i,"hour"):s.format(Math.round(i/24),"day")}async function re(){if(!customElements.get("ha-form")){try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(n=>window.setTimeout(n,3e3))])}}window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-card",name:"Plantsistant",description:"Your plants by room: readings, watering and an Add plant button.",preview:!0});console.info("%c PLANTSISTANT-CARD ","background:#2f9e5f;color:#fff");export{_ as PlantsistantCard};
