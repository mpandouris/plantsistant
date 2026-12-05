var Wt=Object.defineProperty;var It=Object.getOwnPropertyDescriptor;var b=(s,e,t,i)=>{for(var r=i>1?void 0:i?It(e,t):e,h=s.length-1,l;h>=0;h--)(l=s[h])&&(r=(i?l(e,t,r):l(r))||r);return i&&r&&Wt(e,t,r),r};var H=globalThis,W=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,J=Symbol(),yt=new WeakMap,P=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==J)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(W&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=yt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&yt.set(t,e))}return e}toString(){return this.cssText}},pt=s=>new P(typeof s=="string"?s:s+"",void 0,J),Z=(s,...e)=>{let t=s.length===1?s[0]:e.reduce((i,r,h)=>i+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+s[h+1],s[0]);return new P(t,s,J)},ut=(s,e)=>{if(W)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),r=H.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,s.appendChild(i)}},Q=W?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return pt(t)})(s):s;var{is:qt,defineProperty:jt,getOwnPropertyDescriptor:Gt,getOwnPropertyNames:Vt,getOwnPropertySymbols:Kt,getPrototypeOf:Yt}=Object,I=globalThis,xt=I.trustedTypes,Jt=xt?xt.emptyScript:"",Zt=I.reactiveElementPolyfillSupport,T=(s,e)=>s,R={toAttribute(s,e){switch(e){case Boolean:s=s?Jt:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},q=(s,e)=>!qt(s,e),wt={attribute:!0,type:String,converter:R,reflect:!1,useDefault:!1,hasChanged:q};Symbol.metadata??=Symbol("metadata"),I.litPropertyMetadata??=new WeakMap;var w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=wt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),r=this.getPropertyDescriptor(e,i,t);r!==void 0&&jt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){let{get:r,set:h}=Gt(this.prototype,e)??{get(){return this[t]},set(l){this[t]=l}};return{get:r,set(l){let o=r?.call(this);h?.call(this,l),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??wt}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;let e=Yt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){let t=this.properties,i=[...Vt(t),...Kt(t)];for(let r of i)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,r]of t)this.elementProperties.set(i,r)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let r=this._$Eu(t,i);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let r of i)t.unshift(Q(r))}else e!==void 0&&t.push(Q(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ut(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){let h=(i.converter?.toAttribute!==void 0?i.converter:R).toAttribute(t,i.type);this._$Em=e,h==null?this.removeAttribute(r):this.setAttribute(r,h),this._$Em=null}}_$AK(e,t){let i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let h=i.getPropertyOptions(r),l=typeof h.converter=="function"?{fromAttribute:h.converter}:h.converter?.fromAttribute!==void 0?h.converter:R;this._$Em=r;let o=l.fromAttribute(t,h.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(e,t,i,r=!1,h){if(e!==void 0){let l=this.constructor;if(r===!1&&(h=this[e]),i??=l.getPropertyOptions(e),!((i.hasChanged??q)(h,t)||i.useDefault&&i.reflect&&h===this._$Ej?.get(e)&&!this.hasAttribute(l._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:h},l){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,l??t??this[e]),h!==!0||l!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,h]of this._$Ep)this[r]=h;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[r,h]of i){let{wrapped:l}=h,o=this[r];l!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,h,o)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[T("elementProperties")]=new Map,w[T("finalized")]=new Map,Zt?.({ReactiveElement:w}),(I.reactiveElementVersions??=[]).push("2.1.2");var st=globalThis,mt=s=>s,j=st.trustedTypes,_t=j?j.createPolicy("lit-html",{createHTML:s=>s}):void 0,$t="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,Ct="?"+_,Qt=`<${Ct}>`,$=document,N=()=>$.createComment(""),L=s=>s===null||typeof s!="object"&&typeof s!="function",lt=Array.isArray,Xt=s=>lt(s)||typeof s?.[Symbol.iterator]=="function",X=`[ 	
\f\r]`,z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,At=/-->/g,Ft=/>/g,v=RegExp(`>|${X}(?:([^\\s"'>=/]+)(${X}*=${X}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),bt=/'/g,vt=/"/g,Dt=/^(?:script|style|textarea|title)$/i,nt=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),f=nt(1),_e=nt(2),Ae=nt(3),m=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Et=new WeakMap,E=$.createTreeWalker($,129);function St(s,e){if(!lt(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return _t!==void 0?_t.createHTML(e):e}var te=(s,e)=>{let t=s.length-1,i=[],r,h=e===2?"<svg>":e===3?"<math>":"",l=z;for(let o=0;o<t;o++){let n=s[o],a,g,c=-1,y=0;for(;y<n.length&&(l.lastIndex=y,g=l.exec(n),g!==null);)y=l.lastIndex,l===z?g[1]==="!--"?l=At:g[1]!==void 0?l=Ft:g[2]!==void 0?(Dt.test(g[2])&&(r=RegExp("</"+g[2],"g")),l=v):g[3]!==void 0&&(l=v):l===v?g[0]===">"?(l=r??z,c=-1):g[1]===void 0?c=-2:(c=l.lastIndex-g[2].length,a=g[1],l=g[3]===void 0?v:g[3]==='"'?vt:bt):l===vt||l===bt?l=v:l===At||l===Ft?l=z:(l=v,r=void 0);let p=l===v&&s[o+1].startsWith("/>")?" ":"";h+=l===z?n+Qt:c>=0?(i.push(a),n.slice(0,c)+$t+n.slice(c)+_+p):n+_+(c===-2?o:p)}return[St(s,h+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},O=class s{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let h=0,l=0,o=e.length-1,n=this.parts,[a,g]=te(e,t);if(this.el=s.createElement(a,i),E.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(r=E.nextNode())!==null&&n.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let c of r.getAttributeNames())if(c.endsWith($t)){let y=g[l++],p=r.getAttribute(c).split(_),F=/([.?@])?(.*)/.exec(y);n.push({type:1,index:h,name:F[2],strings:p,ctor:F[1]==="."?et:F[1]==="?"?it:F[1]==="@"?rt:S}),r.removeAttribute(c)}else c.startsWith(_)&&(n.push({type:6,index:h}),r.removeAttribute(c));if(Dt.test(r.tagName)){let c=r.textContent.split(_),y=c.length-1;if(y>0){r.textContent=j?j.emptyScript:"";for(let p=0;p<y;p++)r.append(c[p],N()),E.nextNode(),n.push({type:2,index:++h});r.append(c[y],N())}}}else if(r.nodeType===8)if(r.data===Ct)n.push({type:2,index:h});else{let c=-1;for(;(c=r.data.indexOf(_,c+1))!==-1;)n.push({type:7,index:h}),c+=_.length-1}h++}}static createElement(e,t){let i=$.createElement("template");return i.innerHTML=e,i}};function D(s,e,t=s,i){if(e===m)return e;let r=i!==void 0?t._$Co?.[i]:t._$Cl,h=L(e)?void 0:e._$litDirective$;return r?.constructor!==h&&(r?._$AO?.(!1),h===void 0?r=void 0:(r=new h(s),r._$AT(s,t,i)),i!==void 0?(t._$Co??=[])[i]=r:t._$Cl=r),r!==void 0&&(e=D(s,r._$AS(s,e.values),r,i)),e}var tt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??$).importNode(t,!0);E.currentNode=r;let h=E.nextNode(),l=0,o=0,n=i[0];for(;n!==void 0;){if(l===n.index){let a;n.type===2?a=new M(h,h.nextSibling,this,e):n.type===1?a=new n.ctor(h,n.name,n.strings,this,e):n.type===6&&(a=new ht(h,this,e)),this._$AV.push(a),n=i[++o]}l!==n?.index&&(h=E.nextNode(),l++)}return E.currentNode=$,r}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},M=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=D(this,e,t),L(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==m&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Xt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&L(this._$AH)?this._$AA.nextSibling.data=e:this.T($.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=O.createElement(St(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{let h=new tt(r,this),l=h.u(this.options);h.p(t),this.T(l),this._$AH=h}}_$AC(e){let t=Et.get(e.strings);return t===void 0&&Et.set(e.strings,t=new O(e)),t}k(e){lt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,r=0;for(let h of e)r===t.length?t.push(i=new s(this.O(N()),this.O(N()),this,this.options)):i=t[r],i._$AI(h),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=mt(e).nextSibling;mt(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,h){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=h,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=d}_$AI(e,t=this,i,r){let h=this.strings,l=!1;if(h===void 0)e=D(this,e,t,0),l=!L(e)||e!==this._$AH&&e!==m,l&&(this._$AH=e);else{let o=e,n,a;for(e=h[0],n=0;n<h.length-1;n++)a=D(this,o[i+n],t,n),a===m&&(a=this._$AH[n]),l||=!L(a)||a!==this._$AH[n],a===d?e=d:e!==d&&(e+=(a??"")+h[n+1]),this._$AH[n]=a}l&&!r&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},et=class extends S{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},it=class extends S{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},rt=class extends S{constructor(e,t,i,r,h){super(e,t,i,r,h),this.type=5}_$AI(e,t=this){if((e=D(this,e,t,0)??d)===m)return;let i=this._$AH,r=e===d&&i!==d||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,h=e!==d&&(i===d||r);r&&this.element.removeEventListener(this.name,this,i),h&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ht=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){D(this,e)}};var ee=st.litHtmlPolyfillSupport;ee?.(O,M),(st.litHtmlVersions??=[]).push("3.3.3");var Bt=(s,e,t)=>{let i=t?.renderBefore??e,r=i._$litPart$;if(r===void 0){let h=t?.renderBefore??null;i._$litPart$=r=new M(e.insertBefore(N(),h),h,void 0,t??{})}return r._$AI(s),r};var ot=globalThis,A=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Bt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return m}};A._$litElement$=!0,A.finalized=!0,ot.litElementHydrateSupport?.({LitElement:A});var ie=ot.litElementPolyfillSupport;ie?.({LitElement:A});(ot.litElementVersions??=[]).push("4.2.2");var kt=s=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(s,e)}):customElements.define(s,e)};var re={attribute:!0,type:String,converter:R,reflect:!1,hasChanged:q},he=(s=re,e,t)=>{let{kind:i,metadata:r}=t,h=globalThis.litPropertyMetadata.get(r);if(h===void 0&&globalThis.litPropertyMetadata.set(r,h=new Map),i==="setter"&&((s=Object.create(s)).wrapped=!0),h.set(t.name,s),i==="accessor"){let{name:l}=t;return{set(o){let n=e.get.call(this);e.set.call(this,o),this.requestUpdate(l,n,s,!0,o)},init(o){return o!==void 0&&this.C(l,void 0,s,o),o}}}if(i==="setter"){let{name:l}=t;return function(o){let n=this[l];e.call(this,o),this.requestUpdate(l,n,s,!0,o)}}throw Error("Unsupported decorator location: "+i)};function Pt(s){return(e,t)=>typeof t=="object"?he(s,e,t):((i,r,h)=>{let l=r.hasOwnProperty(h);return r.constructor.createProperty(h,i),l?Object.getOwnPropertyDescriptor(r,h):void 0})(s,e,t)}function B(s){return Pt({...s,state:!0,attribute:!1})}var Tt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},K=s=>(...e)=>({_$litDirective$:s,values:e}),V=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var C=class extends V{constructor(e){if(super(e),this.it=d,e.type!==Tt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===d||e==null)return this._t=void 0,this.it=e;if(e===m)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};C.directiveName="unsafeHTML",C.resultType=1;var di=K(C);var U=class extends C{};U.directiveName="unsafeSVG",U.resultType=2;var Rt=K(U);var at={happy:'<rect x="29" y="1" width="1" height="1" fill="#FFE066"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="28" y="2" width="1" height="1" fill="#FFE066"/><rect x="30" y="2" width="1" height="1" fill="#FFE066"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="29" y="3" width="1" height="1" fill="#FFE066"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="3" y="15" width="1" height="1" fill="#FFE066"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="2" y="16" width="3" height="1" fill="#FFE066"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="3" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="28" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="27" y="18" width="3" height="1" fill="#FFE066"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="13" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="28" y="19" width="1" height="1" fill="#FFE066"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="10" y="21" width="12" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="6" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#FF7A9A"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="4" height="1" fill="#2B2D42"/><rect x="18" y="24" width="3" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',thirsty:'<rect x="29" y="2" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="30" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="6" width="3" height="1" fill="#3FA9F5"/><rect x="9" y="8" width="5" height="1" fill="#C9C26A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#C9C26A"/><rect x="7" y="9" width="7" height="1" fill="#C9C26A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#C9C26A"/><rect x="5" y="10" width="4" height="1" fill="#C9C26A"/><rect x="9" y="10" width="2" height="1" fill="#9C9440"/><rect x="11" y="10" width="2" height="1" fill="#C9C26A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#C9C26A"/><rect x="21" y="10" width="2" height="1" fill="#9C9440"/><rect x="23" y="10" width="4" height="1" fill="#C9C26A"/><rect x="4" y="11" width="3" height="1" fill="#C9C26A"/><rect x="7" y="11" width="2" height="1" fill="#9C9440"/><rect x="9" y="11" width="2" height="1" fill="#C9C26A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#C9C26A"/><rect x="23" y="11" width="2" height="1" fill="#9C9440"/><rect x="25" y="11" width="3" height="1" fill="#C9C26A"/><rect x="4" y="12" width="3" height="1" fill="#9C9440"/><rect x="7" y="12" width="2" height="1" fill="#C9C26A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#C9C26A"/><rect x="25" y="12" width="3" height="1" fill="#9C9440"/><rect x="3" y="13" width="3" height="1" fill="#C9C26A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#C9C26A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="4" height="1" fill="#E8845A"/><rect x="13" y="21" width="4" height="1" fill="#2B2D42"/><rect x="17" y="21" width="5" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="3" height="1" fill="#E8845A"/><rect x="12" y="22" width="6" height="1" fill="#2B2D42"/><rect x="18" y="22" width="4" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="4" height="1" fill="#FF7A9A"/><rect x="17" y="23" width="4" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="11" height="1" fill="#FF7A9A"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="5" height="1" fill="#FF7A9A"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="23" y="26" width="3" height="1" fill="#E0567A"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_hot:'<rect x="25" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="31" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="1" width="3" height="1" fill="#FFC83D"/><rect x="25" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="2" width="5" height="1" fill="#FFC83D"/><rect x="31" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="3" width="5" height="1" fill="#FFC83D"/><rect x="25" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="4" width="3" height="1" fill="#FFC83D"/><rect x="31" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="9" y="8" width="5" height="1" fill="#5FD28A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#5FD28A"/><rect x="7" y="9" width="7" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#5FD28A"/><rect x="5" y="10" width="4" height="1" fill="#5FD28A"/><rect x="9" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="10" width="2" height="1" fill="#5FD28A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#5FD28A"/><rect x="21" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="23" y="10" width="4" height="1" fill="#5FD28A"/><rect x="4" y="11" width="3" height="1" fill="#5FD28A"/><rect x="7" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="9" y="11" width="2" height="1" fill="#5FD28A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#5FD28A"/><rect x="23" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="25" y="11" width="3" height="1" fill="#5FD28A"/><rect x="4" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="7" y="12" width="2" height="1" fill="#5FD28A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#5FD28A"/><rect x="25" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="3" y="13" width="3" height="1" fill="#5FD28A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#5FD28A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_cold:'<rect x="27" y="1" width="1" height="1" fill="#9ED8FF"/><rect x="24" y="2" width="5" height="1" fill="#9ED8FF"/><rect x="5" y="3" width="3" height="1" fill="#9ED8FF"/><rect x="22" y="3" width="6" height="1" fill="#9ED8FF"/><rect x="4" y="4" width="6" height="1" fill="#9ED8FF"/><rect x="20" y="4" width="7" height="1" fill="#9ED8FF"/><rect x="27" y="4" width="1" height="1" fill="#5BB8F0"/><rect x="4" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="19" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="26" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="6" width="1" height="1" fill="#5BB8F0"/><rect x="6" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="17" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="24" y="6" width="2" height="1" fill="#5BB8F0"/><rect x="6" y="7" width="2" height="1" fill="#5BB8F0"/><rect x="8" y="7" width="6" height="1" fill="#9ED8FF"/><rect x="17" y="7" width="4" height="1" fill="#9ED8FF"/><rect x="21" y="7" width="3" height="1" fill="#5BB8F0"/><rect x="8" y="8" width="3" height="1" fill="#5BB8F0"/><rect x="11" y="8" width="4" height="1" fill="#9ED8FF"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#9ED8FF"/><rect x="19" y="8" width="2" height="1" fill="#5BB8F0"/><rect x="11" y="9" width="2" height="1" fill="#5BB8F0"/><rect x="13" y="9" width="2" height="1" fill="#9ED8FF"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="2" y="13" width="1" height="1" fill="#9ED8FF"/><rect x="6" y="13" width="20" height="1" fill="#5BB8F0"/><rect x="1" y="14" width="3" height="1" fill="#9ED8FF"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="2" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="5" y="15" width="6" height="1" fill="#B9542E"/><rect x="11" y="15" width="1" height="1" fill="#2B2D42"/><rect x="12" y="15" width="8" height="1" fill="#B9542E"/><rect x="20" y="15" width="1" height="1" fill="#2B2D42"/><rect x="21" y="15" width="6" height="1" fill="#B9542E"/><rect x="29" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="2" height="1" fill="#E8845A"/><rect x="10" y="16" width="1" height="1" fill="#2B2D42"/><rect x="11" y="16" width="10" height="1" fill="#E8845A"/><rect x="21" y="16" width="1" height="1" fill="#2B2D42"/><rect x="22" y="16" width="1" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="28" y="16" width="3" height="1" fill="#9ED8FF"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="29" y="17" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="2" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="2" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="5" height="1" fill="#E8845A"/><rect x="14" y="22" width="1" height="1" fill="#2B2D42"/><rect x="15" y="22" width="1" height="1" fill="#E8845A"/><rect x="16" y="22" width="1" height="1" fill="#2B2D42"/><rect x="17" y="22" width="1" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="1" height="1" fill="#2B2D42"/><rect x="14" y="23" width="1" height="1" fill="#E8845A"/><rect x="15" y="23" width="1" height="1" fill="#2B2D42"/><rect x="16" y="23" width="1" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="8" y="24" width="16" height="1" fill="#5BB8F0"/><rect x="9" y="25" width="14" height="1" fill="#9ED8FF"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#9ED8FF"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#9ED8FF"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="21" y="28" width="1" height="1" fill="#9ED8FF"/>',too_wet:'<rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="27" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="25" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="6" width="1" height="1" fill="#FFC83D"/><rect x="27" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="26" y="7" width="1" height="1" fill="#FFC83D"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="26" y="8" width="1" height="1" fill="#FFC83D"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="26" y="9" width="1" height="1" fill="#FFC83D"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="26" y="10" width="1" height="1" fill="#FFC83D"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="26" y="11" width="1" height="1" fill="#FFC83D"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="26" y="12" width="1" height="1" fill="#FFC83D"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="1" height="1" fill="#2B2D42"/><rect x="12" y="19" width="8" height="1" fill="#E8845A"/><rect x="20" y="19" width="1" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="4" y="20" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="4" y="21" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="27" y="22" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="27" y="23" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="3" y="25" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="3" y="26" width="1" height="1" fill="#3FA9F5"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="4" y="29" width="24" height="1" fill="#3FA9F5"/><rect x="2" y="30" width="28" height="1" fill="#BDE6FF"/>',sensor_issue:'<rect x="28" y="1" width="3" height="1" fill="#8A8F98"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="27" y="2" width="1" height="1" fill="#8A8F98"/><rect x="31" y="2" width="1" height="1" fill="#8A8F98"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="31" y="3" width="1" height="1" fill="#8A8F98"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="30" y="4" width="1" height="1" fill="#8A8F98"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="29" y="5" width="1" height="1" fill="#8A8F98"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="29" y="7" width="1" height="1" fill="#8A8F98"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="2" height="1" fill="#E8845A"/><rect x="10" y="17" width="1" height="1" fill="#2B2D42"/><rect x="11" y="17" width="1" height="1" fill="#E8845A"/><rect x="12" y="17" width="1" height="1" fill="#2B2D42"/><rect x="13" y="17" width="6" height="1" fill="#E8845A"/><rect x="19" y="17" width="1" height="1" fill="#2B2D42"/><rect x="20" y="17" width="1" height="1" fill="#E8845A"/><rect x="21" y="17" width="1" height="1" fill="#2B2D42"/><rect x="22" y="17" width="1" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="1" height="1" fill="#2B2D42"/><rect x="12" y="18" width="8" height="1" fill="#E8845A"/><rect x="20" y="18" width="1" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="1" height="1" fill="#2B2D42"/><rect x="11" y="19" width="1" height="1" fill="#E8845A"/><rect x="12" y="19" width="1" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="1" height="1" fill="#2B2D42"/><rect x="20" y="19" width="1" height="1" fill="#E8845A"/><rect x="21" y="19" width="1" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="13" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#2B2D42"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="25" y="26" width="2" height="1" fill="#5C616B"/><rect x="27" y="26" width="2" height="1" fill="#8A8F98"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="24" y="27" width="3" height="1" fill="#5C616B"/><rect x="27" y="27" width="2" height="1" fill="#8A8F98"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="23" y="28" width="1" height="1" fill="#5C616B"/><rect x="20" y="29" width="3" height="1" fill="#5C616B"/>',no_sensors:'<rect x="24" y="2" width="1" height="1" fill="#5FD28A"/><rect x="25" y="2" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="5" height="1" fill="#5FD28A"/><rect x="27" y="3" width="1" height="1" fill="#B7A6FF"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="6" height="1" fill="#5FD28A"/><rect x="26" y="4" width="1" height="1" fill="#B7A6FF"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="6" height="1" fill="#5FD28A"/><rect x="25" y="5" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="28" y="8" width="3" height="1" fill="#B7A6FF"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="29" y="9" width="1" height="1" fill="#B7A6FF"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="28" y="10" width="3" height="1" fill="#B7A6FF"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="15" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="3" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="3" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="1" height="1" fill="#2B2D42"/><rect x="14" y="22" width="4" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="4" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>'};var k={soil_moisture:"Soil moisture",soil_temperature:"Soil temperature",soil_conductivity:"Fertility",soil_ph:"Soil pH",illuminance:"Light",air_temperature:"Room temperature",air_humidity:"Air humidity",co2:"CO\u2082"},dt={ok:"OK",needs_water:"Needs water",needs_care:"Needs care",attention:"Needs attention",sensor_issue:"Sensor issue",no_sensors:"No sensors",unknown:"Waiting for readings",unavailable:"Unavailable"},ct={small:"Small (about 0.5 L)",medium:"Medium (about 1.5 L)",large:"Large (about 4 L)",xl:"Extra large (about 10 L)"},ft={sensor_or_interval:"Sensor, or the interval when there is no reading",sensor:"Only the moisture sensor",interval:"Only the interval"},u={name_required:"Give the plant a name.",area_required:"Choose the room the plant is in.",area_not_found:"That room no longer exists. Choose another one.",sensor_in_use:"That soil sensor is already used by another plant.",own_entity:"That is one of Plantsistant's own sensors. Pick the original sensor.",preset_not_found:"That plant type no longer exists.",plant_not_found:"That plant no longer exists.",not_set_up:"Plantsistant is not set up yet (Settings \u2192 Devices & services)."},zt={name:"Name",area_id:"Room",preset:"Preset",show_all:"Show all sensors",pot_size:"Pot size",trigger:"When to water",every_days:"Water every",amount_ml:"Water amount (empty = estimate from the pot)",...Object.fromEntries(Object.entries(k).flatMap(([s,e])=>[[`${s}_min`,`${e}: minimum`],[`${s}_max`,`${e}: maximum`]])),...k};var se=Object.keys(k),Nt="__none__",le=["snake_plant","monstera","pothos","peace_lily","spider_plant","zz_plant","fiddle_leaf_fig","basil"],x=class extends A{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._entitySignature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_add",selector:{boolean:{}}}],computeLabel:t=>({title:"Title",area:"Only show this room",show_add:"Show the Add plant buttons"})[t.name]}}setConfig(t){this._config={show_add:!0,...t}}getCardSize(){return 2+Math.ceil(this._visiblePlants().length/2)*3}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let i=Object.values(t.entities??{}).filter(r=>r.platform==="plantsistant").map(r=>r.entity_id).sort().join(",");i!==this._entitySignature&&(this._entitySignature=i,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await this._hass.callWS({type:"plantsistant/plants/list"}),this._error=void 0}catch(t){this._error=u[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_visiblePlants(){let t=this._config?.area;return t?this._plants.filter(i=>i.area_id===t):this._plants}_groups(){let t=this._hass?.areas??{},i=new Map;for(let r of this._visiblePlants()){let h=r.area_id??Nt;i.has(h)||i.set(h,{areaId:h,name:t[h]?.name??"No room",plants:[]}),i.get(h).plants.push(r)}for(let r of i.values())r.plants.sort((h,l)=>h.name.localeCompare(l.name));return[...i.values()].sort((r,h)=>r.name.localeCompare(h.name))}render(){if(!this._config||!this._hass)return d;let t=this._groups(),i=this._config.show_add!==!1;return f`
      <ha-card>
        <div class="header">
          <div class="heading">
            <div class="title">${this._config.title??"Plants"}</div>
            ${t.length?f`<div class="summary">${this._summary()}</div>`:d}
          </div>
          ${i?f`<button class="primary" @click=${()=>this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`:d}
        </div>
        ${this._error?f`<div class="error">${this._error}</div>`:d}
        ${!this._error&&t.length===0?f`<div class="empty">
              ${Lt("no_sensors","big")}
              <div>No plants yet.${i?" Add your first one!":""}</div>
            </div>`:d}
        ${t.map(r=>f`
            <section class="area">
              <div class="area-head">
                <span>${r.name}</span>
                ${i&&r.areaId!==Nt?f`<button
                      class="text small"
                      title="Add a plant to ${r.name}"
                      @click=${()=>this._openWizard(r.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`:d}
              </div>
              <div class="grid">${r.plants.map(h=>this._renderPlant(h))}</div>
            </section>
          `)}
        ${this._wizard?this._renderWizard():d}
      </ha-card>
    `}_summary(){let t=this._visiblePlants(),i={};for(let l of t){let o=this._mood(l).mood;i[o]=(i[o]??0)+1}let r=[`${t.length} plant${t.length===1?"":"s"}`];i.thirsty&&r.push(`${i.thirsty} thirsty`);let h=(i.too_hot??0)+(i.too_cold??0)+(i.too_wet??0);return h&&r.push(`${h} need${h===1?"s":""} attention`),i.sensor_issue&&r.push(`${i.sensor_issue} sensor issue`),r.length===1&&i.happy===t.length&&r.push("all happy"),r.join(" \xB7 ")}_mood(t){let i=this._hass,r=t.entities,h=r.status?i.states[r.status]:void 0,l=h?.state??"unavailable",o=h?.attributes.problems??[],n=(g,c)=>o.some(y=>y.metric===g&&y.status===c),a=g=>g[ae(t.plant_id)%g.length];switch(l){case"ok":return{mood:"happy",say:a(["Feeling great!","Living my best life.","All good here!","Thriving!"])};case"needs_water":return{mood:"thirsty",say:`Thirsty! ${de(this._amountText(t))}, please.`};case"attention":case"needs_care":return n("soil_moisture","high")?{mood:"too_wet",say:"Glug\u2026 too much water!"}:n("air_temperature","low")||n("soil_temperature","low")?{mood:"too_cold",say:"Brrr, it's cold in here."}:n("illuminance","high")?{mood:"too_hot",say:"Too much sun!"}:n("air_humidity","low")?{mood:"too_hot",say:"The air is so dry\u2026"}:{mood:"too_hot",say:"Phew, it's hot in here."};case"sensor_issue":return{mood:"sensor_issue",say:"I can't feel my sensor."};case"no_sensors":return{mood:"no_sensors",say:"Napping. I'll tell you when I'm thirsty."};default:return{mood:"no_sensors",say:"Waking up\u2026"}}}_renderPlant(t){let i=this._hass,r=t.entities,h=r.status&&i.states[r.status]?.state||"unavailable",l=se.filter(c=>r[c]&&i.states[r[c]]),o=this._watered.has(t.plant_id),{mood:n,say:a}=this._mood(t),g=!!t.plant_type?.update_available;return f`
      <div class="plant mood-${n}">
        <button
          class="face"
          title=${dt[h]??h}
          aria-label="${t.name}: ${dt[h]??h}"
          @click=${()=>r.status&&this._moreInfo(r.status)}
        >
          ${Lt(n)}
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
            ${this._config.show_add!==!1?f`<button
                  class="icon ${g?"has-update":""}"
                  title=${g?`Edit ${t.name} (new values available)`:`Edit ${t.name}`}
                  aria-label="Edit ${t.name}"
                  @click=${()=>this._openWizard(t.area_id??void 0,t)}
                >
                  <ha-icon icon="mdi:pencil"></ha-icon>
                </button>`:d}
          </div>
          <div class="say">${a}</div>
        </div>
        ${l.length?f`<div class="metrics">
              ${l.map(c=>this._renderMetric(t,c))}
            </div>`:d}
        <div class="footer">
          <span class="when">${this._wateringText(t,h)}</span>
          ${r.mark_watered?f`<button
                class="water ${o?"done":""}"
                ?disabled=${o}
                @click=${()=>this._markWatered(t)}
              >
                <ha-icon icon=${o?"mdi:check":"mdi:watering-can"}></ha-icon>
                ${o?"Thanks!":"Watered"}
              </button>`:d}
        </div>
      </div>
    `}_renderMetric(t,i){let r=this._hass,h=t.entities[i],l=r.states[h],o=Number(l.state),n=l.attributes.unit_of_measurement??"",a=ne(t.limits[i]??{},i,n),g=l.state!=="unknown"&&l.state!=="unavailable"&&!isNaN(o),c=l.attributes.status??"unknown",y=n==="%"?100:Math.max(a.max??0,(a.min??0)*2,g?o*1.2:0,1),p=Ht=>Math.min(100,Math.max(0,Ht/y*100)),F=p(a.min??0),Mt=p(a.max??y),Ut=a.min!==void 0||a.max!==void 0?`Good range: ${gt(`${Y(a.min)}\u2013${Y(a.max)}`,n)}`:"No limits set";return f`
      <button class="metric" title=${Ut} @click=${()=>this._moreInfo(h)}>
        <ha-icon class="metric-icon" icon=${oe[i]??"mdi:gauge"}></ha-icon>
        <span class="label">${k[i]}</span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${F}%;width:${Math.max(Mt-F,0)}%"></span>
          ${g?f`<span class="dot m-${c}" style="left:${p(o)}%"></span>`:d}
        </span>
        <span class="value m-${c}">${g?gt(Y(o),n):"\u2013"}</span>
      </button>
    `}_amountText(t){let i=t.entities.water_amount?this._hass.states[t.entities.water_amount]:void 0;return i&&!isNaN(Number(i.state))?`about ${gt(Y(Number(i.state)),i.attributes.unit_of_measurement??"")}`:"until it drains"}_wateringText(t,i){let r=this._hass,h=t.entities,l=h.last_watered?r.states[h.last_watered]?.state:void 0,o=l&&!["unknown","unavailable"].includes(l)?`Watered ${Ot(l,r.language)}`:"";if(i==="needs_water")return o||"Not watered yet";let n=h.next_watering?r.states[h.next_watering]?.state:void 0;return n&&!["unknown","unavailable"].includes(n)?`Next watering ${Ot(n,r.language)}`:o||(t.sources.soil_moisture?.length?"The sensor decides when":"")}async _markWatered(t){let i=t.entities.mark_watered;!i||!this._hass||(await this._hass.callService("button","press",{entity_id:i}),this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(t.plant_id),this._watered=r},3e3))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async _openWizard(t,i){if(!this._hass)return;await ye();let r=[];try{r=await this._hass.callWS({type:"plantsistant/presets/list"})}catch(l){this._error=u[l?.code]??l?.message??String(l);return}let h=i?{name:i.name,area_id:i.area_id??"",preset:i.preset_ref?.key??"",show_all:!1,sources:{...i.sources},pot_size:i.pot.size??"medium",trigger:i.watering.trigger??"sensor_or_interval",every_days:i.watering.every_days??7,amount_ml:i.watering.amount_ml??void 0,limits:structuredClone(i.limits??{})}:{name:"",area_id:t??"",preset:"",show_all:!1,sources:{}};this._wizard={mode:i?"edit":"add",plant:i,step:1,presets:r,busy:!1,data:h,query:"",typeChosen:!!i,nameTouched:!!i,confirmDelete:!1}}_closeWizard(){this._wizard=void 0}updated(){let t=this.renderRoot.querySelector("dialog#wizard");t&&!t.open&&t.showModal()}_patch(t){this._wizard&&(this._wizard={...this._wizard,...t})}_type(){let t=this._wizard;return t.presets.find(i=>i.key===t.data.preset)}_matches(){let t=this._wizard,i=t.query.trim().toLocaleLowerCase();if(!i){let h=le.map(o=>t.presets.find(n=>n.key===`builtin:${o}`));return[...t.presets.filter(o=>o.source==="household"),...h.filter(o=>!!o)].slice(0,8)}return t.presets.map(h=>{let l=[h.name,...h.aliases??[]].map(n=>n.toLocaleLowerCase()),o=l.some(n=>n.startsWith(i))?0:l.some(n=>n.split(/[\s(-]+/).some(a=>a.startsWith(i)))?1:l.some(n=>n.includes(i))?2:-1;return{p:h,score:o}}).filter(h=>h.score>=0).sort((h,l)=>h.score-l.score||h.p.name.localeCompare(l.p.name)).slice(0,8).map(h=>h.p)}_chooseType(t){let i=this._wizard,r=t?.routines?.[0],h={...i.data,preset:t?.key??""};(!i.nameTouched||!String(i.data.name??"").trim())&&(h.name=t?.name??""),t&&(h.trigger=r?.trigger??"sensor_or_interval",h.every_days=r?.every_days??7),h.limits=structuredClone(t?.limits??{}),this._patch({data:h,typeChosen:!0,query:"",error:void 0})}_renderTypePicker(){let t=this._wizard,i=this._type();if(t.typeChosen)return f`
        <div class="field-label">Plant type</div>
        <div class="type-chosen">
          <ha-icon icon=${i?.icon??"mdi:sprout"}></ha-icon>
          <span>${i?i.label??i.name:"Other / not sure"}</span>
          <button class="text" @click=${()=>this._patch({typeChosen:!1})}>Change</button>
        </div>
      `;let r=this._matches();return f`
      <label class="field-label" for="type-search">Plant type</label>
      <input
        id="type-search"
        class="search"
        type="search"
        autocomplete="off"
        placeholder="Search, e.g. snake plant"
        .value=${t.query}
        @input=${h=>this._patch({query:h.target.value})}
        @keydown=${h=>{h.key==="Enter"&&r.length&&(h.preventDefault(),this._chooseType(r[0]))}}
      />
      <div class="results" role="listbox" aria-label="Plant types">
        ${t.query.trim()?d:f`<div class="results-hint">Popular</div>`}
        ${r.map(h=>f`<button role="option" class="result" @click=${()=>this._chooseType(h)}>
            <ha-icon icon=${h.icon??"mdi:sprout"}></ha-icon>${h.label??h.name}
          </button>`)}
        ${t.query.trim()&&!r.length?f`<div class="results-hint">No match. Pick "Other / not sure" and set the
              watering yourself.</div>`:d}
        <button role="option" class="result other" @click=${()=>this._chooseType(void 0)}>
          <ha-icon icon="mdi:help-circle-outline"></ha-icon>Other / not sure
        </button>
      </div>
    `}_schema(){let t=this._wizard;if(t.step===1)return[{name:"name",required:!0,selector:{text:{}}},{name:"area_id",required:!0,selector:{area:{}}}];if(t.step===2){let r=a=>({name:a.key,selector:{entity:{multiple:!0,exclude_entities:a.exclude,filter:t.data.show_all?{domain:"sensor"}:{domain:"sensor",device_class:a.device_class}}}}),h=t.form?.metrics??[],l=h.filter(a=>a.key==="soil_moisture"),o=h.filter(a=>a.key!=="soil_moisture"),n=o.some(a=>(t.data.sources?.[a.key]??[]).length);return[...l.map(r),{type:"expandable",name:"more",title:"More sensors",expanded:n||t.data.show_all,flatten:!0,schema:[...o.map(r),{name:"show_all",selector:{boolean:{}}}]}]}return[{name:"pot_size",required:!0,selector:{select:{mode:"dropdown",options:Object.keys(t.form?.pot_sizes??ct).map(r=>({value:r,label:ct[r]??r}))}}},{type:"expandable",name:"advanced",title:"Watering (advanced)",expanded:!1,flatten:!0,schema:[{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:(t.form?.triggers??Object.keys(ft)).map(r=>({value:r,label:ft[r]??r}))}}},{name:"every_days",required:!0,selector:{number:{min:1,max:365,step:1,mode:"box",unit_of_measurement:"days"}}},{name:"amount_ml",selector:{number:{min:1,max:1e5,step:10,mode:"box",unit_of_measurement:"ml"}}}]},...this._limitsSchema()]}_limitsSchema(){let t=this._wizard,i=(t.form?.metrics??[]).filter(h=>(t.data.sources?.[h.key]??[]).length>0);return i.length?[{type:"expandable",name:"limits",title:"Limits (advanced)",expanded:!1,flatten:!0,schema:i.flatMap(h=>(h.key==="co2"?["max"]:["min","max"]).map(l=>({name:`${h.key}_${l}`,selector:{number:{mode:"box",step:h.key.includes("temperature")||h.key==="soil_ph"?.5:1,unit_of_measurement:ge(h.key,h.unit,this._tempUnit())}}})))}]:[]}_tempUnit(){return this._hass?.config?.unit_system?.temperature??"\xB0C"}_formData(){let t=this._wizard;if(t.step===2)return{show_all:t.data.show_all,...t.data.sources};if(t.step===3){let i={...t.data};for(let[r,h]of Object.entries(t.data.limits??{}))for(let l of["min","max"])h[l]!==void 0&&(i[`${r}_${l}`]=ce(r,h[l],this._tempUnit()));return i}return t.data}_valueChanged(t){let i=this._wizard;if(!i)return;let r={...t.detail.value};if(i.step===2){let{show_all:o,...n}=r;this._patch({data:{...i.data,show_all:!!o,sources:n},error:void 0});return}let h=i.nameTouched||i.step===1&&r.name!==i.data.name,l={...i.data};if(i.step===3){let o=structuredClone(i.data.limits??{});for(let[n,a]of Object.entries(r)){let g=/^(.+)_(min|max)$/.exec(n);if(!g||!(g[1]in k))continue;delete r[n];let[,c,y]=g,p={...o[c]??{}};a==null||a===""?delete p[y]:p[y]=fe(c,Number(a),this._tempUnit()),o[c]=p}l.limits=o}this._patch({data:{...l,...r},nameTouched:h,error:void 0})}async _next(){let t=this._wizard;t&&(t.step<3?await this._goto(t.step+1):await this._save())}async _goto(t){let i=this._wizard;if(!(!i||!this._hass||t===i.step)){if(t===1)return this._patch({step:t,error:void 0});if(!String(i.data.name??"").trim())return this._patch({step:1,error:u.name_required});if(!i.data.area_id)return this._patch({step:1,error:u.area_required});if(i.form&&i.formArea===i.data.area_id)return this._patch({step:t,error:void 0});this._patch({busy:!0});try{let r=await this._hass.callWS({type:"plantsistant/plant/form",area_id:i.data.area_id,...i.plant?{plant_id:i.plant.plant_id}:{}});this._patch({step:t,form:r,formArea:i.data.area_id,busy:!1,error:void 0,data:{...i.data,sources:this._sourcesFor(r),...this._wateringDefaults()}})}catch(r){this._patch({busy:!1,error:u[r?.code]??r?.message??String(r)})}}}_sourcesFor(t){let i=this._wizard;if(!i.plant)return{...t.suggested};if(i.data.area_id===i.plant.area_id)return{...i.data.sources};let r={};for(let h of t.metrics){let l=i.data.sources?.[h.key]??[],o=h.group==="soil"?l:t.suggested[h.key]??[];o.length&&(r[h.key]=o)}return r}_wateringDefaults(){let t=this._wizard,i=this._type()?.routines?.[0];return{pot_size:t.data.pot_size??"medium",trigger:t.data.trigger??i?.trigger??"sensor_or_interval",every_days:t.data.every_days??i?.every_days??7}}_back(){let t=this._wizard;t&&(t.step===1?this._closeWizard():this._patch({step:t.step-1,error:void 0}))}async _save(){let t=this._wizard;if(!String(t.data.name??"").trim())return this._patch({step:1,error:u.name_required});this._patch({busy:!0,error:void 0});let i=Object.fromEntries(Object.entries(t.data.sources??{}).filter(([,h])=>Array.isArray(h)&&h.length)),r={name:String(t.data.name).trim(),area_id:t.data.area_id,preset:t.data.preset||null,...this._wateringDefaults(),every_days:Number(this._wateringDefaults().every_days),amount_ml:t.data.amount_ml?Number(t.data.amount_ml):null,limits:t.data.limits??{}};try{t.plant?await this._hass.callWS({type:"plantsistant/plant/update",plant_id:t.plant.plant_id,...r,...t.form?{sources:i}:{}}):await this._hass.callWS({type:"plantsistant/plant/create",...r,sources:i}),this._closeWizard(),this._load()}catch(h){let l=h?.code==="sensor_in_use"||h?.code==="own_entity"?2:t.step;this._patch({busy:!1,step:l,error:u[h?.code]??h?.message??String(h)})}}_renderReloadNotice(t){let i=this._wizard;return i.confirmReload?f`<div class="notice" role="alert">
        <ha-icon icon="mdi:restore"></ha-icon>
        <p>
          Replace this plant's limits and watering with the latest ${t.name} values? Its
          sensors, room, name and pot size stay. Your own changes to limits, watering interval
          and water amount are replaced.
        </p>
        <div class="notice-actions">
          <button class="text" @click=${()=>this._patch({confirmReload:!1})}>Keep</button>
          <button class="primary" ?disabled=${i.busy} @click=${this._reloadType}>
            Reload config
          </button>
        </div>
      </div>`:f`<div class="notice ${t.update_available?"":"quiet"}">
      <ha-icon icon=${t.update_available?"mdi:new-box":"mdi:information-outline"}></ha-icon>
      <p>
        ${t.update_available?f`<strong>New ${t.name} values are available.</strong> `:d}
        Plantsistant never changes your plants by itself: when new plant values are released,
        you choose whether to load them, so your own adjustments are never wiped.
        <strong>Reload config</strong> loads the latest ${t.name} values into this plant.
      </p>
      <div class="notice-actions">
        <button class="text" @click=${()=>this._patch({confirmReload:!0})}>
          Reload config
        </button>
      </div>
    </div>`}async _reloadType(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/reload_type",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(i){this._patch({busy:!1,error:u[i?.code]??i?.message??String(i)})}}}async _delete(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/delete",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(i){this._patch({busy:!1,error:u[i?.code]??i?.message??String(i)})}}}_hint(){let t=this._wizard;if(t.step===1)return t.plant?"Change anything on these tabs, then Save. Sensors are on the Sensors tab.":"Pick the kind of plant: it fills in how much and how often to water.";if(t.step===2){let l=!t.plant&&Object.values(t.form?.suggested??{}).some(n=>n.length),o=this._hass?.areas?.[t.data.area_id]?.name??"this room";return l?`Sensors found in ${o} were filled in. No sensor? Leave it empty: the plant still gets reminders.`:"Pick the soil sensor in this plant's pot. No sensor? Leave it empty: the plant still gets reminders."}let i=this._type(),r=Number(this._wateringDefaults().every_days),h=`Without a moisture reading, it is watered about every ${r} day${r===1?"":"s"}.`;return i?.notes?`${i.name}: ${i.notes} ${h}`:h}_renderWizard(){let t=this._wizard,i=t.mode==="edit",r=i?{1:`Edit ${t.plant.name}`,2:`Edit ${t.plant.name}`,3:`Edit ${t.plant.name}`}:{1:"Add a plant",2:"Sensors",3:"Pot and watering"};return f`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${h=>{h.preventDefault(),this._closeWizard()}}
        @click=${h=>h.target===h.currentTarget&&this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${r[t.step]}</h2>
            ${i?d:f`<span class="step">Step ${t.step} of 3</span>`}
          </div>
          ${i&&t.plant?.plant_type?this._renderReloadNotice(t.plant.plant_type):d}
          ${i?f`<div class="tabs" role="tablist">
                ${[[1,"Plant"],[2,"Sensors"],[3,"Pot & watering"]].map(([h,l])=>f`<button
                      role="tab"
                      class="tab ${t.step===h?"active":""}"
                      aria-selected=${t.step===h}
                      ?disabled=${t.busy}
                      @click=${()=>this._goto(h)}
                    >
                      ${l}
                    </button>`)}
              </div>`:d}
          <p class="hint">${this._hint()}</p>
          ${t.error?f`<div class="error" role="alert">${t.error}</div>`:d}
          ${t.step===1?this._renderTypePicker():d}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${h=>h.title??zt[h.name]??h.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          ${t.confirmDelete?f`<div class="confirm" role="alert">
                <span>Delete ${t.plant.name}? Its history and reminders go too.</span>
                <button class="text" @click=${()=>this._patch({confirmDelete:!1})}>
                  Keep
                </button>
                <button class="danger" ?disabled=${t.busy} @click=${this._delete}>Delete</button>
              </div>`:f`<div class="actions">
                ${i&&t.step===1?f`<button
                      class="text danger-text"
                      @click=${()=>this._patch({confirmDelete:!0})}
                    >
                      Delete plant
                    </button>`:d}
                <span class="spacer"></span>
                ${i?f`<button class="text" @click=${this._closeWizard}>Cancel</button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._save}>Save</button>`:f`<button class="text" @click=${this._back}>
                        ${t.step===1?"Cancel":"Back"}
                      </button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._next}>
                        ${t.step<3?"Next":"Add plant"}
                      </button>`}
              </div>`}
        </div>
      </dialog>
    `}};x.styles=Z`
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
    }
    .plant {
      --ps-mood: var(--ps-ok);
      display: grid;
      grid-template-columns: 76px 1fr;
      grid-template-areas: "face body" "metrics metrics" "footer footer";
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
  `,b([B()],x.prototype,"_config",2),b([B()],x.prototype,"_plants",2),b([B()],x.prototype,"_error",2),b([B()],x.prototype,"_wizard",2),b([B()],x.prototype,"_watered",2),x=b([kt("plantsistant-card")],x);function Y(s){if(s===void 0||isNaN(s))return"";let e=Math.abs(s)>=100?0:1;return new Intl.NumberFormat(void 0,{maximumFractionDigits:e}).format(s)}function gt(s,e){return e?e==="%"?`${s}%`:`${s} ${e}`:s}function ne(s,e,t){if(!e.includes("temperature")||t!=="\xB0F")return s;let i=r=>r===void 0?void 0:r*9/5+32;return{min:i(s.min),max:i(s.max)}}function Lt(s,e=""){return f`<svg
    class=${e}
    viewBox="0 0 32 32"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    ${Rt(at[s]??at.happy)}
  </svg>`}var oe={soil_moisture:"mdi:water-percent",soil_temperature:"mdi:thermometer",soil_conductivity:"mdi:flash",soil_ph:"mdi:ph",illuminance:"mdi:white-balance-sunny",air_temperature:"mdi:home-thermometer",air_humidity:"mdi:water",co2:"mdi:molecule-co2"};function ae(s){let e=0;for(let t of s)e=e*31+t.charCodeAt(0)>>>0;return e}function de(s){return s.charAt(0).toUpperCase()+s.slice(1)}function ce(s,e,t){let i=s.includes("temperature")&&t==="\xB0F"?e*9/5+32:e;return Math.round(i*10)/10}function fe(s,e,t){let i=s.includes("temperature")&&t==="\xB0F"?(e-32)*5/9:e;return Math.round(i*100)/100}function ge(s,e,t){return s.includes("temperature")?t:e??""}function Ot(s,e){let t=new Date(s).getTime()-Date.now(),i=new Intl.RelativeTimeFormat(e||"en",{numeric:"auto"}),r=Math.round(t/6e4);if(Math.abs(r)<60)return i.format(r,"minute");let h=Math.round(r/60);return Math.abs(h)<36?i.format(h,"hour"):i.format(Math.round(h/24),"day")}async function ye(){if(!customElements.get("ha-form")){try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(s=>window.setTimeout(s,3e3))])}}window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-card",name:"Plantsistant",description:"Your plants by room: readings, watering and an Add plant button.",preview:!0});console.info("%c PLANTSISTANT-CARD ","background:#2f9e5f;color:#fff");export{x as PlantsistantCard};
