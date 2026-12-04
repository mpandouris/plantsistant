var Mt=Object.defineProperty;var Ot=Object.getOwnPropertyDescriptor;var b=(i,t,e,s)=>{for(var r=s>1?void 0:s?Ot(t,e):t,n=i.length-1,a;n>=0;n--)(a=i[n])&&(r=(s?a(t,e,r):a(r))||r);return s&&r&&Mt(t,e,r),r};var H=globalThis,D=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,G=Symbol(),lt=new WeakMap,k=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==G)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(D&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=lt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&lt.set(e,t))}return t}toString(){return this.cssText}},dt=i=>new k(typeof i=="string"?i:i+"",void 0,G),V=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,r,n)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[n+1],i[0]);return new k(e,i,G)},ct=(i,t)=>{if(D)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),r=H.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}},K=D?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return dt(e)})(i):i;var{is:Nt,defineProperty:Lt,getOwnPropertyDescriptor:Ut,getOwnPropertyNames:Ht,getOwnPropertySymbols:Dt,getPrototypeOf:jt}=Object,j=globalThis,pt=j.trustedTypes,Wt=pt?pt.emptyScript:"",It=j.reactiveElementPolyfillSupport,T=(i,t)=>i,z={toAttribute(i,t){switch(t){case Boolean:i=i?Wt:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},W=(i,t)=>!Nt(i,t),ht={attribute:!0,type:String,converter:z,reflect:!1,useDefault:!1,hasChanged:W};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ht){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(t,s,e);r!==void 0&&Lt(this.prototype,t,r)}}static getPropertyDescriptor(t,e,s){let{get:r,set:n}=Ut(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:r,set(a){let l=r?.call(this);n?.call(this,a),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ht}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;let t=jt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){let e=this.properties,s=[...Ht(e),...Dt(e)];for(let r of s)this.createProperty(r,e[r])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,r]of e)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let r=this._$Eu(e,s);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let r of s)e.unshift(K(r))}else t!==void 0&&e.push(K(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ct(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:z).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let n=s.getPropertyOptions(r),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:z;this._$Em=r;let l=a.fromAttribute(e,n.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(t,e,s,r=!1,n){if(t!==void 0){let a=this.constructor;if(r===!1&&(n=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??W)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:r,wrapped:n},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,n]of s){let{wrapped:a}=n,l=this[r];a!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,n,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[T("elementProperties")]=new Map,g[T("finalized")]=new Map,It?.({ReactiveElement:g}),(j.reactiveElementVersions??=[]).push("2.1.2");var et=globalThis,ut=i=>i,I=et.trustedTypes,mt=I?I.createPolicy("lit-html",{createHTML:i=>i}):void 0,$t="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,bt="?"+v,qt=`<${bt}>`,A=document,O=()=>A.createComment(""),N=i=>i===null||typeof i!="object"&&typeof i!="function",st=Array.isArray,Bt=i=>st(i)||typeof i?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ft=/-->/g,_t=/>/g,w=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),gt=/'/g,vt=/"/g,wt=/^(?:script|style|textarea|title)$/i,rt=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),u=rt(1),ne=rt(2),ae=rt(3),S=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),yt=new WeakMap,x=A.createTreeWalker(A,129);function xt(i,t){if(!st(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return mt!==void 0?mt.createHTML(t):t}var Ft=(i,t)=>{let e=i.length-1,s=[],r,n=t===2?"<svg>":t===3?"<math>":"",a=M;for(let l=0;l<e;l++){let o=i[l],d,h,p=-1,m=0;for(;m<o.length&&(a.lastIndex=m,h=a.exec(o),h!==null);)m=a.lastIndex,a===M?h[1]==="!--"?a=ft:h[1]!==void 0?a=_t:h[2]!==void 0?(wt.test(h[2])&&(r=RegExp("</"+h[2],"g")),a=w):h[3]!==void 0&&(a=w):a===w?h[0]===">"?(a=r??M,p=-1):h[1]===void 0?p=-2:(p=a.lastIndex-h[2].length,d=h[1],a=h[3]===void 0?w:h[3]==='"'?vt:gt):a===vt||a===gt?a=w:a===ft||a===_t?a=M:(a=w,r=void 0);let f=a===w&&i[l+1].startsWith("/>")?" ":"";n+=a===M?o+qt:p>=0?(s.push(d),o.slice(0,p)+$t+o.slice(p)+v+f):o+v+(p===-2?l:f)}return[xt(i,n+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},L=class i{constructor({strings:t,_$litType$:e},s){let r;this.parts=[];let n=0,a=0,l=t.length-1,o=this.parts,[d,h]=Ft(t,e);if(this.el=i.createElement(d,s),x.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=x.nextNode())!==null&&o.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith($t)){let m=h[a++],f=r.getAttribute(p).split(v),$=/([.?@])?(.*)/.exec(m);o.push({type:1,index:n,name:$[2],strings:f,ctor:$[1]==="."?Z:$[1]==="?"?Q:$[1]==="@"?X:P}),r.removeAttribute(p)}else p.startsWith(v)&&(o.push({type:6,index:n}),r.removeAttribute(p));if(wt.test(r.tagName)){let p=r.textContent.split(v),m=p.length-1;if(m>0){r.textContent=I?I.emptyScript:"";for(let f=0;f<m;f++)r.append(p[f],O()),x.nextNode(),o.push({type:2,index:++n});r.append(p[m],O())}}}else if(r.nodeType===8)if(r.data===bt)o.push({type:2,index:n});else{let p=-1;for(;(p=r.data.indexOf(v,p+1))!==-1;)o.push({type:7,index:n}),p+=v.length-1}n++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function C(i,t,e=i,s){if(t===S)return t;let r=s!==void 0?e._$Co?.[s]:e._$Cl,n=N(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(i),r._$AT(i,e,s)),s!==void 0?(e._$Co??=[])[s]=r:e._$Cl=r),r!==void 0&&(t=C(i,r._$AS(i,t.values),r,s)),t}var Y=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,r=(t?.creationScope??A).importNode(e,!0);x.currentNode=r;let n=x.nextNode(),a=0,l=0,o=s[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new U(n,n.nextSibling,this,t):o.type===1?d=new o.ctor(n,o.name,o.strings,this,t):o.type===6&&(d=new tt(n,this,t)),this._$AV.push(d),o=s[++l]}a!==o?.index&&(n=x.nextNode(),a++)}return x.currentNode=A,r}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},U=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,r){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=C(this,t,e),N(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==S&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Bt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=L.createElement(xt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(e);else{let n=new Y(r,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(t){let e=yt.get(t.strings);return e===void 0&&yt.set(t.strings,e=new L(t)),e}k(t){st(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,r=0;for(let n of t)r===e.length?e.push(s=new i(this.O(O()),this.O(O()),this,this.options)):s=e[r],s._$AI(n),r++;r<e.length&&(this._$AR(s&&s._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=ut(t).nextSibling;ut(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},P=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,r,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(t,e=this,s,r){let n=this.strings,a=!1;if(n===void 0)t=C(this,t,e,0),a=!N(t)||t!==this._$AH&&t!==S,a&&(this._$AH=t);else{let l=t,o,d;for(t=n[0],o=0;o<n.length-1;o++)d=C(this,l[s+o],e,o),d===S&&(d=this._$AH[o]),a||=!N(d)||d!==this._$AH[o],d===c?t=c:t!==c&&(t+=(d??"")+n[o+1]),this._$AH[o]=d}a&&!r&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Z=class extends P{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},Q=class extends P{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},X=class extends P{constructor(t,e,s,r,n){super(t,e,s,r,n),this.type=5}_$AI(t,e=this){if((t=C(this,t,e,0)??c)===S)return;let s=this._$AH,r=t===c&&s!==c||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==c&&(s===c||r);r&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},tt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){C(this,t)}};var Gt=et.litHtmlPolyfillSupport;Gt?.(L,U),(et.litHtmlVersions??=[]).push("3.3.3");var At=(i,t,e)=>{let s=e?.renderBefore??t,r=s._$litPart$;if(r===void 0){let n=e?.renderBefore??null;s._$litPart$=r=new U(t.insertBefore(O(),n),n,void 0,e??{})}return r._$AI(i),r};var it=globalThis,y=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=At(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};y._$litElement$=!0,y.finalized=!0,it.litElementHydrateSupport?.({LitElement:y});var Vt=it.litElementPolyfillSupport;Vt?.({LitElement:y});(it.litElementVersions??=[]).push("4.2.2");var St=i=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(i,t)}):customElements.define(i,t)};var Kt={attribute:!0,type:String,converter:z,reflect:!1,hasChanged:W},Jt=(i=Kt,t,e)=>{let{kind:s,metadata:r}=e,n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),s==="setter"&&((i=Object.create(i)).wrapped=!0),n.set(e.name,i),s==="accessor"){let{name:a}=e;return{set(l){let o=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,o,i,!0,l)},init(l){return l!==void 0&&this.C(a,void 0,i,l),l}}}if(s==="setter"){let{name:a}=e;return function(l){let o=this[a];t.call(this,l),this.requestUpdate(a,o,i,!0,l)}}throw Error("Unsupported decorator location: "+s)};function Et(i){return(t,e)=>typeof e=="object"?Jt(i,t,e):((s,r,n)=>{let a=r.hasOwnProperty(n);return r.constructor.createProperty(n,s),a?Object.getOwnPropertyDescriptor(r,n):void 0})(i,t,e)}function R(i){return Et({...i,state:!0,attribute:!1})}var B={soil_moisture:"Soil moisture",soil_temperature:"Soil temperature",soil_conductivity:"Fertility",soil_ph:"Soil pH",illuminance:"Light",air_temperature:"Room temperature",air_humidity:"Air humidity",co2:"CO\u2082"},Ct={ok:"OK",needs_water:"Needs water",needs_care:"Needs care",attention:"Needs attention",sensor_issue:"Sensor issue",no_sensors:"No sensors",unknown:"Waiting for readings",unavailable:"Unavailable"},nt={small:"Small (about 0.5 L)",medium:"Medium (about 1.5 L)",large:"Large (about 4 L)",xl:"Extra large (about 10 L)"},at={sensor_or_interval:"Sensor, or the interval when there is no reading",sensor:"Only the moisture sensor",interval:"Only the interval"},E={name_required:"Give the plant a name.",area_required:"Choose the room the plant is in.",area_not_found:"That room no longer exists. Choose another one.",sensor_in_use:"That soil sensor is already used by another plant.",own_entity:"That is one of Plantsistant's own sensors. Pick the original sensor.",preset_not_found:"That preset no longer exists.",not_set_up:"Plantsistant is not set up yet (Settings \u2192 Devices & services)."},Pt={name:"Name",area_id:"Room",preset:"Preset",show_all:"Show all sensors",pot_size:"Pot size",trigger:"When to water",every_days:"Water every (days)",...B};var Yt=Object.keys(B),Rt="__none__",_=class extends y{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._entitySignature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_add",selector:{boolean:{}}}],computeLabel:e=>({title:"Title",area:"Only show this room",show_add:"Show the Add plant buttons"})[e.name]}}setConfig(e){this._config={show_add:!0,...e}}getCardSize(){return 2+Math.ceil(this._visiblePlants().length/2)*3}getGridOptions(){return{columns:12,min_columns:6}}set hass(e){this._hass=e;let s=Object.values(e.entities??{}).filter(r=>r.platform==="plantsistant").map(r=>r.entity_id).sort().join(",");s!==this._entitySignature&&(this._entitySignature=s,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await this._hass.callWS({type:"plantsistant/plants/list"}),this._error=void 0}catch(e){this._error=E[e?.code]??e?.message??String(e)}finally{this._loading=!1}}}_visiblePlants(){let e=this._config?.area;return e?this._plants.filter(s=>s.area_id===e):this._plants}_groups(){let e=this._hass?.areas??{},s=new Map;for(let r of this._visiblePlants()){let n=r.area_id??Rt;s.has(n)||s.set(n,{areaId:n,name:e[n]?.name??"No room",plants:[]}),s.get(n).plants.push(r)}for(let r of s.values())r.plants.sort((n,a)=>n.name.localeCompare(a.name));return[...s.values()].sort((r,n)=>r.name.localeCompare(n.name))}render(){if(!this._config||!this._hass)return c;let e=this._groups(),s=this._config.show_add!==!1;return u`
      <ha-card>
        <div class="header">
          <div class="title">${this._config.title??"Plants"}</div>
          ${s?u`<button class="primary" @click=${()=>this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`:c}
        </div>
        ${this._error?u`<div class="error">${this._error}</div>`:c}
        ${!this._error&&e.length===0?u`<div class="empty">
              <ha-icon icon="mdi:sprout"></ha-icon>
              <div>No plants yet.${s?" Add your first one.":""}</div>
            </div>`:c}
        ${e.map(r=>u`
            <section class="area">
              <div class="area-head">
                <span>${r.name}</span>
                ${s&&r.areaId!==Rt?u`<button
                      class="text"
                      title="Add a plant to ${r.name}"
                      @click=${()=>this._openWizard(r.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`:c}
              </div>
              <div class="grid">${r.plants.map(n=>this._renderPlant(n))}</div>
            </section>
          `)}
        ${this._wizard?this._renderWizard():c}
      </ha-card>
    `}_renderPlant(e){let s=this._hass,r=e.entities,a=(r.status?s.states[r.status]:void 0)?.state??"unavailable",l=Yt.filter(d=>r[d]&&s.states[r[d]]),o=this._watered.has(e.plant_id);return u`
      <div class="plant status-${a}">
        <button
          class="plant-head"
          @click=${()=>r.status&&this._moreInfo(r.status)}
          title="Details"
        >
          <span class="name">${e.name}</span>
          <span class="chip">${Ct[a]??a}</span>
        </button>
        ${l.length?u`<div class="metrics">
              ${l.map(d=>this._renderMetric(e,d))}
            </div>`:c}
        <div class="footer">
          <div class="when">${this._wateringText(e,a)}</div>
          ${r.mark_watered?u`<button
                class="water ${o?"done":""}"
                ?disabled=${o}
                @click=${()=>this._markWatered(e)}
              >
                <ha-icon icon=${o?"mdi:check":"mdi:watering-can"}></ha-icon>
                ${o?"Done":"Watered"}
              </button>`:c}
        </div>
      </div>
    `}_renderMetric(e,s){let r=this._hass,n=e.entities[s],a=r.states[n],l=Number(a.state),o=a.attributes.unit_of_measurement??"",d=Zt(e.limits[s]??{},s,o),h=a.state!=="unknown"&&a.state!=="unavailable"&&!isNaN(l),p=a.attributes.status??"unknown",m=o==="%"?100:Math.max(d.max??0,(d.min??0)*2,h?l*1.2:0,1),f=zt=>Math.min(100,Math.max(0,zt/m*100)),$=f(d.min??0),kt=f(d.max??m),Tt=d.min!==void 0||d.max!==void 0?ot(`${F(d.min)}\u2013${F(d.max)}`,o):"";return u`
      <button class="metric" @click=${()=>this._moreInfo(n)}>
        <span class="label">${B[s]}</span>
        <span class="value m-${p}">
          ${h?ot(F(l),o):"\u2013"}
        </span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${$}%;width:${Math.max(kt-$,0)}%"></span>
          ${h?u`<span class="dot m-${p}" style="left:${f(l)}%"></span>`:c}
        </span>
        <span class="range">${Tt}</span>
      </button>
    `}_wateringText(e,s){let r=this._hass,n=e.entities,a=n.water_amount?r.states[n.water_amount]:void 0,l=a&&!isNaN(Number(a.state))?`about ${ot(F(Number(a.state)),a.attributes.unit_of_measurement??"")}`:"until it drains";if(s==="needs_water")return`Water now, ${l}`;let o=n.next_watering?r.states[n.next_watering]?.state:void 0;return o&&!["unknown","unavailable"].includes(o)?`Next watering ${Qt(o,r.language)}`:e.sources.soil_moisture?.length?"The moisture sensor decides when":""}async _markWatered(e){let s=e.entities.mark_watered;!s||!this._hass||(await this._hass.callService("button","press",{entity_id:s}),this._watered=new Set([...this._watered,e.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(e.plant_id),this._watered=r},3e3))}_moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}async _openWizard(e){if(!this._hass)return;await Xt();let s=[];try{s=await this._hass.callWS({type:"plantsistant/presets/list"})}catch(r){this._error=E[r?.code]??r?.message??String(r);return}this._wizard={step:1,presets:s,busy:!1,data:{name:"",area_id:e??"",preset:"",show_all:!1,sources:{}}}}_closeWizard(){this._wizard=void 0}updated(){let e=this.renderRoot.querySelector("dialog#wizard");e&&!e.open&&e.showModal()}_patch(e){this._wizard&&(this._wizard={...this._wizard,...e})}_schema(){let e=this._wizard;if(e.step===1)return[{name:"name",required:!0,selector:{text:{}}},{name:"area_id",required:!0,selector:{area:{}}},{name:"preset",selector:{select:{mode:"dropdown",options:[{value:"",label:"No preset (set limits later)"},...e.presets.map(r=>({value:r.key,label:r.source==="household"?`${r.name} (household)`:r.name}))]}}}];if(e.step===2){let r=a=>({name:a.key,selector:{entity:{multiple:!0,exclude_entities:a.exclude,filter:e.data.show_all?{domain:"sensor"}:{domain:"sensor",device_class:a.device_class}}}}),n=e.form?.metrics??[];return[{type:"expandable",name:"soil",title:"Soil (in the pot)",expanded:!0,flatten:!0,schema:n.filter(a=>a.group==="soil").map(r)},{type:"expandable",name:"room",title:"Room",expanded:!0,flatten:!0,schema:n.filter(a=>a.group==="room").map(r)},{name:"show_all",selector:{boolean:{}}}]}return[{name:"pot_size",required:!0,selector:{select:{mode:"dropdown",options:Object.keys(e.form?.pot_sizes??nt).map(r=>({value:r,label:nt[r]??r}))}}},{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:(e.form?.triggers??Object.keys(at)).map(r=>({value:r,label:at[r]??r}))}}},{name:"every_days",required:!0,selector:{number:{min:1,max:365,step:1,mode:"box",unit_of_measurement:"days"}}}]}_formData(){let e=this._wizard;return e.step===2?{show_all:e.data.show_all,...e.data.sources}:e.data}_valueChanged(e){let s=this._wizard;if(!s)return;let r={...e.detail.value};if(s.step===2){let{show_all:n,...a}=r;this._patch({data:{...s.data,show_all:!!n,sources:a},error:void 0})}else this._patch({data:{...s.data,...r},error:void 0})}async _next(){let e=this._wizard;if(!(!e||!this._hass)){if(e.step===1){if(!String(e.data.name??"").trim())return this._patch({error:E.name_required});if(!e.data.area_id)return this._patch({error:E.area_required});this._patch({busy:!0});try{let s=await this._hass.callWS({type:"plantsistant/plant/form",area_id:e.data.area_id}),n=e.presets.find(a=>a.key===e.data.preset)?.routines?.[0];this._patch({step:2,form:s,busy:!1,data:{...e.data,sources:{...s.suggested},pot_size:e.data.pot_size??"medium",trigger:n?.trigger??"sensor_or_interval",every_days:n?.every_days??7}})}catch(s){this._patch({busy:!1,error:E[s?.code]??s?.message??String(s)})}return}if(e.step===2){this._patch({step:3});return}await this._create()}}_back(){let e=this._wizard;e&&(e.step===1?this._closeWizard():this._patch({step:e.step-1,error:void 0}))}async _create(){let e=this._wizard;this._patch({busy:!0,error:void 0});let s=Object.fromEntries(Object.entries(e.data.sources??{}).filter(([,r])=>Array.isArray(r)&&r.length));try{await this._hass.callWS({type:"plantsistant/plant/create",name:String(e.data.name).trim(),area_id:e.data.area_id,preset:e.data.preset||null,sources:s,pot_size:e.data.pot_size,trigger:e.data.trigger,every_days:Number(e.data.every_days)}),this._closeWizard(),this._load()}catch(r){let n=r?.code==="sensor_in_use"||r?.code==="own_entity"?2:e.step;this._patch({busy:!1,step:n,error:E[r?.code]??r?.message??String(r)})}}_renderWizard(){let e=this._wizard,s=e.presets.find(a=>a.key===e.data.preset),r={1:"Add a plant",2:"Sensors",3:"Watering"},n={1:"Give it a name and choose its room. A preset fills in sensible limits and watering for this kind of plant.",2:"Link the sensors that measure this plant. Leave a field empty if there is none: the plant still gets watering reminders on an interval. Sensors in the room were filled in for you.",3:s?.notes?`${s.name}: ${s.notes}`:"You can fine-tune limits later under Settings \u2192 Devices & services \u2192 Plantsistant \u2192 Edit plant."};return u`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${a=>{a.preventDefault(),this._closeWizard()}}
        @click=${a=>a.target===a.currentTarget&&this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${r[e.step]}</h2>
            <span class="step">Step ${e.step} of 3</span>
          </div>
          <p class="hint">${n[e.step]}</p>
          ${e.error?u`<div class="error" role="alert">${e.error}</div>`:c}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${a=>a.title??Pt[a.name]??a.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          <div class="actions">
            <button class="text" @click=${this._back}>${e.step===1?"Cancel":"Back"}</button>
            <button class="primary" ?disabled=${e.busy} @click=${this._next}>
              ${e.step===3?"Add plant":"Next"}
            </button>
          </div>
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
      justify-content: space-between;
      gap: 8px;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
    }
    .name {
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
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
    }
  `,b([R()],_.prototype,"_config",2),b([R()],_.prototype,"_plants",2),b([R()],_.prototype,"_error",2),b([R()],_.prototype,"_wizard",2),b([R()],_.prototype,"_watered",2),_=b([St("plantsistant-card")],_);function F(i){if(i===void 0||isNaN(i))return"";let t=Math.abs(i)>=100?0:1;return new Intl.NumberFormat(void 0,{maximumFractionDigits:t}).format(i)}function ot(i,t){return t?t==="%"?`${i}%`:`${i} ${t}`:i}function Zt(i,t,e){if(!t.includes("temperature")||e!=="\xB0F")return i;let s=r=>r===void 0?void 0:r*9/5+32;return{min:s(i.min),max:s(i.max)}}function Qt(i,t){let e=new Date(i).getTime()-Date.now(),s=new Intl.RelativeTimeFormat(t||"en",{numeric:"auto"}),r=Math.round(e/6e4);if(Math.abs(r)<60)return s.format(r,"minute");let n=Math.round(r/60);return Math.abs(n)<36?s.format(n,"hour"):s.format(Math.round(n/24),"day")}async function Xt(){if(!customElements.get("ha-form")){try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(i=>window.setTimeout(i,3e3))])}}window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-card",name:"Plantsistant",description:"Your plants by room: readings, watering and an Add plant button.",preview:!0});console.info("%c PLANTSISTANT-CARD ","background:#2f9e5f;color:#fff");export{_ as PlantsistantCard};
