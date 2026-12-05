var Xt=Object.defineProperty;var te=Object.getOwnPropertyDescriptor;var y=(h,i,t,e)=>{for(var r=e>1?void 0:e?te(i,t):i,s=h.length-1,l;s>=0;s--)(l=h[s])&&(r=(e?l(i,t,r):l(r))||r);return e&&r&&Xt(i,t,r),r};var G=globalThis,V=G.ShadowRoot&&(G.ShadyCSS===void 0||G.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,lt=Symbol(),bt=new WeakMap,P=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==lt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(V&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=bt.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&bt.set(t,i))}return i}toString(){return this.cssText}},Ft=h=>new P(typeof h=="string"?h:h+"",void 0,lt),z=(h,...i)=>{let t=h.length===1?h[0]:i.reduce((e,r,s)=>e+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+h[s+1],h[0]);return new P(t,h,lt)},Et=(h,i)=>{if(V)h.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),r=G.litNonce;r!==void 0&&e.setAttribute("nonce",r),e.textContent=t.cssText,h.appendChild(e)}},ot=V?h=>h:h=>h instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Ft(t)})(h):h;var{is:ee,defineProperty:ie,getOwnPropertyDescriptor:re,getOwnPropertyNames:se,getOwnPropertySymbols:he,getPrototypeOf:le}=Object,Y=globalThis,$t=Y.trustedTypes,oe=$t?$t.emptyScript:"",ne=Y.reactiveElementPolyfillSupport,O=(h,i)=>h,N={toAttribute(h,i){switch(i){case Boolean:h=h?oe:null;break;case Object:case Array:h=h==null?h:JSON.stringify(h)}return h},fromAttribute(h,i){let t=h;switch(i){case Boolean:t=h!==null;break;case Number:t=h===null?null:Number(h);break;case Object:case Array:try{t=JSON.parse(h)}catch{t=null}}return t}},K=(h,i)=>!ee(h,i),Ct={attribute:!0,type:String,converter:N,reflect:!1,useDefault:!1,hasChanged:K};Symbol.metadata??=Symbol("metadata"),Y.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Ct){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),r=this.getPropertyDescriptor(i,e,t);r!==void 0&&ie(this.prototype,i,r)}}static getPropertyDescriptor(i,t,e){let{get:r,set:s}=re(this.prototype,i)??{get(){return this[t]},set(l){this[t]=l}};return{get:r,set(l){let o=r?.call(this);s?.call(this,l),this.requestUpdate(i,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ct}static _$Ei(){if(this.hasOwnProperty(O("elementProperties")))return;let i=le(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(O("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O("properties"))){let t=this.properties,e=[...se(t),...he(t)];for(let r of e)this.createProperty(r,t[r])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,r]of t)this.elementProperties.set(e,r)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let r=this._$Eu(t,e);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let r of e)t.unshift(ot(r))}else i!==void 0&&t.push(ot(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Et(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,e);if(r!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:N).toAttribute(t,e.type);this._$Em=i,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(i,t){let e=this.constructor,r=e._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let s=e.getPropertyOptions(r),l=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:N;this._$Em=r;let o=l.fromAttribute(t,s.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(i,t,e,r=!1,s){if(i!==void 0){let l=this.constructor;if(r===!1&&(s=this[i]),e??=l.getPropertyOptions(i),!((e.hasChanged??K)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(i)&&!this.hasAttribute(l._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:r,wrapped:s},l){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,l??t??this[i]),s!==!0||l!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[r,s]of e){let{wrapped:l}=s,o=this[r];l!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,s,o)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[O("elementProperties")]=new Map,A[O("finalized")]=new Map,ne?.({ReactiveElement:A}),(Y.reactiveElementVersions??=[]).push("2.1.2");var ft=globalThis,Dt=h=>h,J=ft.trustedTypes,St=J?J.createPolicy("lit-html",{createHTML:h=>h}):void 0,zt="$lit$",F=`lit$${Math.random().toFixed(9).slice(2)}$`,Ot="?"+F,ae=`<${Ot}>`,S=document,L=()=>S.createComment(""),U=h=>h===null||typeof h!="object"&&typeof h!="function",ut=Array.isArray,de=h=>ut(h)||typeof h?.[Symbol.iterator]=="function",nt=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,kt=/-->/g,Bt=/>/g,C=RegExp(`>|${nt}(?:([^\\s"'>=/]+)(${nt}*=${nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Tt=/'/g,Rt=/"/g,Nt=/^(?:script|style|textarea|title)$/i,yt=h=>(i,...t)=>({_$litType$:h,strings:i,values:t}),d=yt(1),De=yt(2),Se=yt(3),v=Symbol.for("lit-noChange"),a=Symbol.for("lit-nothing"),Pt=new WeakMap,D=S.createTreeWalker(S,129);function Mt(h,i){if(!ut(h)||!h.hasOwnProperty("raw"))throw Error("invalid template strings array");return St!==void 0?St.createHTML(i):i}var ce=(h,i)=>{let t=h.length-1,e=[],r,s=i===2?"<svg>":i===3?"<math>":"",l=M;for(let o=0;o<t;o++){let n=h[o],c,p,g=-1,u=0;for(;u<n.length&&(l.lastIndex=u,p=l.exec(n),p!==null);)u=l.lastIndex,l===M?p[1]==="!--"?l=kt:p[1]!==void 0?l=Bt:p[2]!==void 0?(Nt.test(p[2])&&(r=RegExp("</"+p[2],"g")),l=C):p[3]!==void 0&&(l=C):l===C?p[0]===">"?(l=r??M,g=-1):p[1]===void 0?g=-2:(g=l.lastIndex-p[2].length,c=p[1],l=p[3]===void 0?C:p[3]==='"'?Rt:Tt):l===Rt||l===Tt?l=C:l===kt||l===Bt?l=M:(l=C,r=void 0);let f=l===C&&h[o+1].startsWith("/>")?" ":"";s+=l===M?n+ae:g>=0?(e.push(c),n.slice(0,g)+zt+n.slice(g)+F+f):n+F+(g===-2?o:f)}return[Mt(h,s+(h[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},H=class h{constructor({strings:i,_$litType$:t},e){let r;this.parts=[];let s=0,l=0,o=i.length-1,n=this.parts,[c,p]=ce(i,t);if(this.el=h.createElement(c,e),D.currentNode=this.el.content,t===2||t===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(r=D.nextNode())!==null&&n.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let g of r.getAttributeNames())if(g.endsWith(zt)){let u=p[l++],f=r.getAttribute(g).split(F),$=/([.?@])?(.*)/.exec(u);n.push({type:1,index:s,name:$[2],strings:f,ctor:$[1]==="."?dt:$[1]==="?"?ct:$[1]==="@"?gt:T}),r.removeAttribute(g)}else g.startsWith(F)&&(n.push({type:6,index:s}),r.removeAttribute(g));if(Nt.test(r.tagName)){let g=r.textContent.split(F),u=g.length-1;if(u>0){r.textContent=J?J.emptyScript:"";for(let f=0;f<u;f++)r.append(g[f],L()),D.nextNode(),n.push({type:2,index:++s});r.append(g[u],L())}}}else if(r.nodeType===8)if(r.data===Ot)n.push({type:2,index:s});else{let g=-1;for(;(g=r.data.indexOf(F,g+1))!==-1;)n.push({type:7,index:s}),g+=F.length-1}s++}}static createElement(i,t){let e=S.createElement("template");return e.innerHTML=i,e}};function B(h,i,t=h,e){if(i===v)return i;let r=e!==void 0?t._$Co?.[e]:t._$Cl,s=U(i)?void 0:i._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(h),r._$AT(h,t,e)),e!==void 0?(t._$Co??=[])[e]=r:t._$Cl=r),r!==void 0&&(i=B(h,r._$AS(h,i.values),r,e)),i}var at=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,r=(i?.creationScope??S).importNode(t,!0);D.currentNode=r;let s=D.nextNode(),l=0,o=0,n=e[0];for(;n!==void 0;){if(l===n.index){let c;n.type===2?c=new I(s,s.nextSibling,this,i):n.type===1?c=new n.ctor(s,n.name,n.strings,this,i):n.type===6&&(c=new pt(s,this,i)),this._$AV.push(c),n=e[++o]}l!==n?.index&&(s=D.nextNode(),l++)}return D.currentNode=S,r}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},I=class h{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,r){this.type=2,this._$AH=a,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=B(this,i,t),U(i)?i===a||i==null||i===""?(this._$AH!==a&&this._$AR(),this._$AH=a):i!==this._$AH&&i!==v&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):de(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==a&&U(this._$AH)?this._$AA.nextSibling.data=i:this.T(S.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,r=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=H.createElement(Mt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new at(r,this),l=s.u(this.options);s.p(t),this.T(l),this._$AH=s}}_$AC(i){let t=Pt.get(i.strings);return t===void 0&&Pt.set(i.strings,t=new H(i)),t}k(i){ut(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,r=0;for(let s of i)r===t.length?t.push(e=new h(this.O(L()),this.O(L()),this,this.options)):e=t[r],e._$AI(s),r++;r<t.length&&(this._$AR(e&&e._$AB.nextSibling,r),t.length=r)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Dt(i).nextSibling;Dt(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,r,s){this.type=1,this._$AH=a,this._$AN=void 0,this.element=i,this.name=t,this._$AM=r,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=a}_$AI(i,t=this,e,r){let s=this.strings,l=!1;if(s===void 0)i=B(this,i,t,0),l=!U(i)||i!==this._$AH&&i!==v,l&&(this._$AH=i);else{let o=i,n,c;for(i=s[0],n=0;n<s.length-1;n++)c=B(this,o[e+n],t,n),c===v&&(c=this._$AH[n]),l||=!U(c)||c!==this._$AH[n],c===a?i=a:i!==a&&(i+=(c??"")+s[n+1]),this._$AH[n]=c}l&&!r&&this.j(i)}j(i){i===a?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},dt=class extends T{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===a?void 0:i}},ct=class extends T{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==a)}},gt=class extends T{constructor(i,t,e,r,s){super(i,t,e,r,s),this.type=5}_$AI(i,t=this){if((i=B(this,i,t,0)??a)===v)return;let e=this._$AH,r=i===a&&e!==a||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,s=i!==a&&(e===a||r);r&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},pt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){B(this,i)}};var ge=ft.litHtmlPolyfillSupport;ge?.(H,I),(ft.litHtmlVersions??=[]).push("3.3.3");var Lt=(h,i,t)=>{let e=t?.renderBefore??i,r=e._$litPart$;if(r===void 0){let s=t?.renderBefore??null;e._$litPart$=r=new I(i.insertBefore(L(),s),s,void 0,t??{})}return r._$AI(h),r};var mt=globalThis,w=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Lt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return v}};w._$litElement$=!0,w.finalized=!0,mt.litElementHydrateSupport?.({LitElement:w});var pe=mt.litElementPolyfillSupport;pe?.({LitElement:w});(mt.litElementVersions??=[]).push("4.2.2");var Z=h=>(i,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(h,i)}):customElements.define(h,i)};var fe={attribute:!0,type:String,converter:N,reflect:!1,hasChanged:K},ue=(h=fe,i,t)=>{let{kind:e,metadata:r}=t,s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),e==="setter"&&((h=Object.create(h)).wrapped=!0),s.set(t.name,h),e==="accessor"){let{name:l}=t;return{set(o){let n=i.get.call(this);i.set.call(this,o),this.requestUpdate(l,n,h,!0,o)},init(o){return o!==void 0&&this.C(l,void 0,h,o),o}}}if(e==="setter"){let{name:l}=t;return function(o){let n=this[l];i.call(this,o),this.requestUpdate(l,n,h,!0,o)}}throw Error("Unsupported decorator location: "+e)};function Ut(h){return(i,t)=>typeof t=="object"?ue(h,i,t):((e,r,s)=>{let l=r.hasOwnProperty(s);return r.constructor.createProperty(s,e),l?Object.getOwnPropertyDescriptor(r,s):void 0})(h,i,t)}function x(h){return Ut({...h,state:!0,attribute:!1})}var Ht={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},tt=h=>(...i)=>({_$litDirective$:h,values:i}),X=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var k=class extends X{constructor(i){if(super(i),this.it=a,i.type!==Ht.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(i){if(i===a||i==null)return this._t=void 0,this.it=i;if(i===v)return i;if(typeof i!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(i===this.it)return this._t;this.it=i;let t=[i];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};k.directiveName="unsafeHTML",k.resultType=1;var xi=tt(k);var W=class extends k{};W.directiveName="unsafeSVG",W.resultType=2;var It=tt(W);var xt={happy:'<rect x="29" y="1" width="1" height="1" fill="#FFE066"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="28" y="2" width="1" height="1" fill="#FFE066"/><rect x="30" y="2" width="1" height="1" fill="#FFE066"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="29" y="3" width="1" height="1" fill="#FFE066"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="3" y="15" width="1" height="1" fill="#FFE066"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="2" y="16" width="3" height="1" fill="#FFE066"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="3" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="28" y="17" width="1" height="1" fill="#FFE066"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="27" y="18" width="3" height="1" fill="#FFE066"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="13" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="28" y="19" width="1" height="1" fill="#FFE066"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="10" y="21" width="12" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#F7A1A1"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="6" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#FF7A9A"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="4" height="1" fill="#2B2D42"/><rect x="18" y="24" width="3" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',thirsty:'<rect x="29" y="2" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="30" y="3" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="4" width="1" height="1" fill="#3FA9F5"/><rect x="27" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="31" y="5" width="1" height="1" fill="#3FA9F5"/><rect x="28" y="6" width="3" height="1" fill="#3FA9F5"/><rect x="9" y="8" width="5" height="1" fill="#C9C26A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#C9C26A"/><rect x="7" y="9" width="7" height="1" fill="#C9C26A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#C9C26A"/><rect x="5" y="10" width="4" height="1" fill="#C9C26A"/><rect x="9" y="10" width="2" height="1" fill="#9C9440"/><rect x="11" y="10" width="2" height="1" fill="#C9C26A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#C9C26A"/><rect x="21" y="10" width="2" height="1" fill="#9C9440"/><rect x="23" y="10" width="4" height="1" fill="#C9C26A"/><rect x="4" y="11" width="3" height="1" fill="#C9C26A"/><rect x="7" y="11" width="2" height="1" fill="#9C9440"/><rect x="9" y="11" width="2" height="1" fill="#C9C26A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#C9C26A"/><rect x="23" y="11" width="2" height="1" fill="#9C9440"/><rect x="25" y="11" width="3" height="1" fill="#C9C26A"/><rect x="4" y="12" width="3" height="1" fill="#9C9440"/><rect x="7" y="12" width="2" height="1" fill="#C9C26A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#C9C26A"/><rect x="25" y="12" width="3" height="1" fill="#9C9440"/><rect x="3" y="13" width="3" height="1" fill="#C9C26A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#C9C26A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="4" height="1" fill="#E8845A"/><rect x="13" y="21" width="4" height="1" fill="#2B2D42"/><rect x="17" y="21" width="5" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="3" height="1" fill="#E8845A"/><rect x="12" y="22" width="6" height="1" fill="#2B2D42"/><rect x="18" y="22" width="4" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="4" height="1" fill="#FF7A9A"/><rect x="17" y="23" width="4" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="5" height="1" fill="#E8845A"/><rect x="14" y="24" width="11" height="1" fill="#FF7A9A"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="5" height="1" fill="#FF7A9A"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="23" y="26" width="3" height="1" fill="#E0567A"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_hot:'<rect x="25" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="31" y="0" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="1" width="3" height="1" fill="#FFC83D"/><rect x="25" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="2" width="5" height="1" fill="#FFC83D"/><rect x="31" y="2" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="3" width="5" height="1" fill="#FFC83D"/><rect x="25" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="27" y="4" width="3" height="1" fill="#FFC83D"/><rect x="31" y="4" width="1" height="1" fill="#FF9F1C"/><rect x="28" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="9" y="8" width="5" height="1" fill="#5FD28A"/><rect x="14" y="8" width="4" height="1" fill="#2A8550"/><rect x="18" y="8" width="5" height="1" fill="#5FD28A"/><rect x="7" y="9" width="7" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="18" y="9" width="7" height="1" fill="#5FD28A"/><rect x="5" y="10" width="4" height="1" fill="#5FD28A"/><rect x="9" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="10" width="2" height="1" fill="#5FD28A"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="19" y="10" width="2" height="1" fill="#5FD28A"/><rect x="21" y="10" width="2" height="1" fill="#2F9E5F"/><rect x="23" y="10" width="4" height="1" fill="#5FD28A"/><rect x="4" y="11" width="3" height="1" fill="#5FD28A"/><rect x="7" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="9" y="11" width="2" height="1" fill="#5FD28A"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="21" y="11" width="2" height="1" fill="#5FD28A"/><rect x="23" y="11" width="2" height="1" fill="#2F9E5F"/><rect x="25" y="11" width="3" height="1" fill="#5FD28A"/><rect x="4" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="7" y="12" width="2" height="1" fill="#5FD28A"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="23" y="12" width="2" height="1" fill="#5FD28A"/><rect x="25" y="12" width="3" height="1" fill="#2F9E5F"/><rect x="3" y="13" width="3" height="1" fill="#5FD28A"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="26" y="13" width="3" height="1" fill="#5FD28A"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="25" y="16" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="1" height="1" fill="#C9653C"/><rect x="24" y="17" width="1" height="1" fill="#BDE6FF"/><rect x="25" y="17" width="1" height="1" fill="#3FA9F5"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="3" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="3" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="1" height="1" fill="#C9653C"/><rect x="24" y="18" width="3" height="1" fill="#3FA9F5"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="25" y="19" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>',too_cold:'<rect x="27" y="1" width="1" height="1" fill="#9ED8FF"/><rect x="24" y="2" width="5" height="1" fill="#9ED8FF"/><rect x="5" y="3" width="3" height="1" fill="#9ED8FF"/><rect x="22" y="3" width="6" height="1" fill="#9ED8FF"/><rect x="4" y="4" width="6" height="1" fill="#9ED8FF"/><rect x="20" y="4" width="7" height="1" fill="#9ED8FF"/><rect x="27" y="4" width="1" height="1" fill="#5BB8F0"/><rect x="4" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="19" y="5" width="7" height="1" fill="#9ED8FF"/><rect x="26" y="5" width="1" height="1" fill="#5BB8F0"/><rect x="5" y="6" width="1" height="1" fill="#5BB8F0"/><rect x="6" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="17" y="6" width="7" height="1" fill="#9ED8FF"/><rect x="24" y="6" width="2" height="1" fill="#5BB8F0"/><rect x="6" y="7" width="2" height="1" fill="#5BB8F0"/><rect x="8" y="7" width="6" height="1" fill="#9ED8FF"/><rect x="17" y="7" width="4" height="1" fill="#9ED8FF"/><rect x="21" y="7" width="3" height="1" fill="#5BB8F0"/><rect x="8" y="8" width="3" height="1" fill="#5BB8F0"/><rect x="11" y="8" width="4" height="1" fill="#9ED8FF"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#9ED8FF"/><rect x="19" y="8" width="2" height="1" fill="#5BB8F0"/><rect x="11" y="9" width="2" height="1" fill="#5BB8F0"/><rect x="13" y="9" width="2" height="1" fill="#9ED8FF"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="2" y="13" width="1" height="1" fill="#9ED8FF"/><rect x="6" y="13" width="20" height="1" fill="#5BB8F0"/><rect x="1" y="14" width="3" height="1" fill="#9ED8FF"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="2" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="5" y="15" width="6" height="1" fill="#B9542E"/><rect x="11" y="15" width="1" height="1" fill="#2B2D42"/><rect x="12" y="15" width="8" height="1" fill="#B9542E"/><rect x="20" y="15" width="1" height="1" fill="#2B2D42"/><rect x="21" y="15" width="6" height="1" fill="#B9542E"/><rect x="29" y="15" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="2" height="1" fill="#E8845A"/><rect x="10" y="16" width="1" height="1" fill="#2B2D42"/><rect x="11" y="16" width="10" height="1" fill="#E8845A"/><rect x="21" y="16" width="1" height="1" fill="#2B2D42"/><rect x="22" y="16" width="1" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="28" y="16" width="3" height="1" fill="#9ED8FF"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="29" y="17" width="1" height="1" fill="#9ED8FF"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="2" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="2" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="2" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="2" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="5" height="1" fill="#E8845A"/><rect x="14" y="22" width="1" height="1" fill="#2B2D42"/><rect x="15" y="22" width="1" height="1" fill="#E8845A"/><rect x="16" y="22" width="1" height="1" fill="#2B2D42"/><rect x="17" y="22" width="1" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="1" height="1" fill="#2B2D42"/><rect x="14" y="23" width="1" height="1" fill="#E8845A"/><rect x="15" y="23" width="1" height="1" fill="#2B2D42"/><rect x="16" y="23" width="1" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="8" y="24" width="16" height="1" fill="#5BB8F0"/><rect x="9" y="25" width="14" height="1" fill="#9ED8FF"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#9ED8FF"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#9ED8FF"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="21" y="28" width="1" height="1" fill="#9ED8FF"/>',too_wet:'<rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="27" y="5" width="1" height="1" fill="#FF9F1C"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="25" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="26" y="6" width="1" height="1" fill="#FFC83D"/><rect x="27" y="6" width="1" height="1" fill="#FF9F1C"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="26" y="7" width="1" height="1" fill="#FFC83D"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="26" y="8" width="1" height="1" fill="#FFC83D"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="26" y="9" width="1" height="1" fill="#FFC83D"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="26" y="10" width="1" height="1" fill="#FFC83D"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="26" y="11" width="1" height="1" fill="#FFC83D"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="26" y="12" width="1" height="1" fill="#FFC83D"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="3" height="1" fill="#E8845A"/><rect x="11" y="17" width="1" height="1" fill="#2B2D42"/><rect x="12" y="17" width="8" height="1" fill="#E8845A"/><rect x="20" y="17" width="1" height="1" fill="#2B2D42"/><rect x="21" y="17" width="2" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="2" height="1" fill="#E8845A"/><rect x="10" y="18" width="1" height="1" fill="#2B2D42"/><rect x="11" y="18" width="1" height="1" fill="#E8845A"/><rect x="12" y="18" width="1" height="1" fill="#2B2D42"/><rect x="13" y="18" width="6" height="1" fill="#E8845A"/><rect x="19" y="18" width="1" height="1" fill="#2B2D42"/><rect x="20" y="18" width="1" height="1" fill="#E8845A"/><rect x="21" y="18" width="1" height="1" fill="#2B2D42"/><rect x="22" y="18" width="1" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="2" height="1" fill="#E8845A"/><rect x="11" y="19" width="1" height="1" fill="#2B2D42"/><rect x="12" y="19" width="8" height="1" fill="#E8845A"/><rect x="20" y="19" width="1" height="1" fill="#2B2D42"/><rect x="21" y="19" width="1" height="1" fill="#E8845A"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="4" y="20" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="4" y="21" width="1" height="1" fill="#3FA9F5"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="6" height="1" fill="#E8845A"/><rect x="15" y="22" width="2" height="1" fill="#2B2D42"/><rect x="17" y="22" width="5" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="27" y="22" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="1" height="1" fill="#2B2D42"/><rect x="15" y="23" width="2" height="1" fill="#E8845A"/><rect x="17" y="23" width="1" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="27" y="23" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="24" width="6" height="1" fill="#E8845A"/><rect x="15" y="24" width="2" height="1" fill="#2B2D42"/><rect x="17" y="24" width="4" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="3" y="25" width="1" height="1" fill="#3FA9F5"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="3" y="26" width="1" height="1" fill="#3FA9F5"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="4" y="29" width="24" height="1" fill="#3FA9F5"/><rect x="2" y="30" width="28" height="1" fill="#BDE6FF"/>',sensor_issue:'<rect x="28" y="1" width="3" height="1" fill="#8A8F98"/><rect x="24" y="2" width="3" height="1" fill="#5FD28A"/><rect x="27" y="2" width="1" height="1" fill="#8A8F98"/><rect x="31" y="2" width="1" height="1" fill="#8A8F98"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="6" height="1" fill="#5FD28A"/><rect x="31" y="3" width="1" height="1" fill="#8A8F98"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="7" height="1" fill="#5FD28A"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="30" y="4" width="1" height="1" fill="#8A8F98"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="7" height="1" fill="#5FD28A"/><rect x="26" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="29" y="5" width="1" height="1" fill="#8A8F98"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="29" y="7" width="1" height="1" fill="#8A8F98"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="2" height="1" fill="#E8845A"/><rect x="10" y="17" width="1" height="1" fill="#2B2D42"/><rect x="11" y="17" width="1" height="1" fill="#E8845A"/><rect x="12" y="17" width="1" height="1" fill="#2B2D42"/><rect x="13" y="17" width="6" height="1" fill="#E8845A"/><rect x="19" y="17" width="1" height="1" fill="#2B2D42"/><rect x="20" y="17" width="1" height="1" fill="#E8845A"/><rect x="21" y="17" width="1" height="1" fill="#2B2D42"/><rect x="22" y="17" width="1" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="3" height="1" fill="#E8845A"/><rect x="11" y="18" width="1" height="1" fill="#2B2D42"/><rect x="12" y="18" width="8" height="1" fill="#E8845A"/><rect x="20" y="18" width="1" height="1" fill="#2B2D42"/><rect x="21" y="18" width="2" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="1" height="1" fill="#2B2D42"/><rect x="11" y="19" width="1" height="1" fill="#E8845A"/><rect x="12" y="19" width="1" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="1" height="1" fill="#2B2D42"/><rect x="20" y="19" width="1" height="1" fill="#E8845A"/><rect x="21" y="19" width="1" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="13" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="3" height="1" fill="#E8845A"/><rect x="13" y="23" width="6" height="1" fill="#2B2D42"/><rect x="19" y="23" width="2" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="25" y="26" width="2" height="1" fill="#5C616B"/><rect x="27" y="26" width="2" height="1" fill="#8A8F98"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="24" y="27" width="3" height="1" fill="#5C616B"/><rect x="27" y="27" width="2" height="1" fill="#8A8F98"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/><rect x="23" y="28" width="1" height="1" fill="#5C616B"/><rect x="20" y="29" width="3" height="1" fill="#5C616B"/>',no_sensors:'<rect x="24" y="2" width="1" height="1" fill="#5FD28A"/><rect x="25" y="2" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="3" width="3" height="1" fill="#5FD28A"/><rect x="22" y="3" width="5" height="1" fill="#5FD28A"/><rect x="27" y="3" width="1" height="1" fill="#B7A6FF"/><rect x="4" y="4" width="6" height="1" fill="#5FD28A"/><rect x="20" y="4" width="6" height="1" fill="#5FD28A"/><rect x="26" y="4" width="1" height="1" fill="#B7A6FF"/><rect x="27" y="4" width="1" height="1" fill="#2F9E5F"/><rect x="4" y="5" width="1" height="1" fill="#2F9E5F"/><rect x="5" y="5" width="7" height="1" fill="#5FD28A"/><rect x="19" y="5" width="6" height="1" fill="#5FD28A"/><rect x="25" y="5" width="4" height="1" fill="#B7A6FF"/><rect x="5" y="6" width="1" height="1" fill="#2F9E5F"/><rect x="6" y="6" width="7" height="1" fill="#5FD28A"/><rect x="17" y="6" width="7" height="1" fill="#5FD28A"/><rect x="24" y="6" width="2" height="1" fill="#2F9E5F"/><rect x="6" y="7" width="2" height="1" fill="#2F9E5F"/><rect x="8" y="7" width="6" height="1" fill="#5FD28A"/><rect x="17" y="7" width="4" height="1" fill="#5FD28A"/><rect x="21" y="7" width="3" height="1" fill="#2F9E5F"/><rect x="8" y="8" width="3" height="1" fill="#2F9E5F"/><rect x="11" y="8" width="4" height="1" fill="#5FD28A"/><rect x="15" y="8" width="2" height="1" fill="#2A8550"/><rect x="17" y="8" width="2" height="1" fill="#5FD28A"/><rect x="19" y="8" width="2" height="1" fill="#2F9E5F"/><rect x="28" y="8" width="3" height="1" fill="#B7A6FF"/><rect x="11" y="9" width="2" height="1" fill="#2F9E5F"/><rect x="13" y="9" width="2" height="1" fill="#5FD28A"/><rect x="15" y="9" width="2" height="1" fill="#2A8550"/><rect x="29" y="9" width="1" height="1" fill="#B7A6FF"/><rect x="15" y="10" width="2" height="1" fill="#2A8550"/><rect x="28" y="10" width="3" height="1" fill="#B7A6FF"/><rect x="15" y="11" width="2" height="1" fill="#2A8550"/><rect x="15" y="12" width="2" height="1" fill="#2A8550"/><rect x="6" y="13" width="20" height="1" fill="#D9683C"/><rect x="5" y="14" width="22" height="1" fill="#B9542E"/><rect x="5" y="15" width="22" height="1" fill="#B9542E"/><rect x="7" y="16" width="1" height="1" fill="#F6A882"/><rect x="8" y="16" width="15" height="1" fill="#E8845A"/><rect x="23" y="16" width="2" height="1" fill="#C9653C"/><rect x="7" y="17" width="1" height="1" fill="#F6A882"/><rect x="8" y="17" width="15" height="1" fill="#E8845A"/><rect x="23" y="17" width="2" height="1" fill="#C9653C"/><rect x="7" y="18" width="1" height="1" fill="#F6A882"/><rect x="8" y="18" width="15" height="1" fill="#E8845A"/><rect x="23" y="18" width="2" height="1" fill="#C9653C"/><rect x="8" y="19" width="1" height="1" fill="#F6A882"/><rect x="9" y="19" width="1" height="1" fill="#E8845A"/><rect x="10" y="19" width="3" height="1" fill="#2B2D42"/><rect x="13" y="19" width="6" height="1" fill="#E8845A"/><rect x="19" y="19" width="3" height="1" fill="#2B2D42"/><rect x="22" y="19" width="2" height="1" fill="#C9653C"/><rect x="8" y="20" width="1" height="1" fill="#F6A882"/><rect x="9" y="20" width="13" height="1" fill="#E8845A"/><rect x="22" y="20" width="2" height="1" fill="#C9653C"/><rect x="8" y="21" width="1" height="1" fill="#F6A882"/><rect x="9" y="21" width="13" height="1" fill="#E8845A"/><rect x="22" y="21" width="2" height="1" fill="#C9653C"/><rect x="8" y="22" width="1" height="1" fill="#F6A882"/><rect x="9" y="22" width="4" height="1" fill="#E8845A"/><rect x="13" y="22" width="1" height="1" fill="#2B2D42"/><rect x="14" y="22" width="4" height="1" fill="#E8845A"/><rect x="18" y="22" width="1" height="1" fill="#2B2D42"/><rect x="19" y="22" width="3" height="1" fill="#E8845A"/><rect x="22" y="22" width="2" height="1" fill="#C9653C"/><rect x="9" y="23" width="1" height="1" fill="#F6A882"/><rect x="10" y="23" width="4" height="1" fill="#E8845A"/><rect x="14" y="23" width="4" height="1" fill="#2B2D42"/><rect x="18" y="23" width="3" height="1" fill="#E8845A"/><rect x="21" y="23" width="2" height="1" fill="#C9653C"/><rect x="9" y="24" width="12" height="1" fill="#E8845A"/><rect x="21" y="24" width="2" height="1" fill="#C9653C"/><rect x="9" y="25" width="12" height="1" fill="#E8845A"/><rect x="21" y="25" width="2" height="1" fill="#C9653C"/><rect x="10" y="26" width="10" height="1" fill="#E8845A"/><rect x="20" y="26" width="2" height="1" fill="#C9653C"/><rect x="10" y="27" width="10" height="1" fill="#E8845A"/><rect x="20" y="27" width="2" height="1" fill="#C9653C"/><rect x="11" y="28" width="8" height="1" fill="#E8845A"/><rect x="19" y="28" width="2" height="1" fill="#C9653C"/>'};function q(h){if(h===void 0||isNaN(h))return"";let i=Math.abs(h)>=100?0:1;return new Intl.NumberFormat(void 0,{maximumFractionDigits:i}).format(h)}function et(h,i){return i?i==="%"?`${h}%`:`${h} ${i}`:h}function Wt(h,i,t){if(!i.includes("temperature")||t!=="\xB0F")return h;let e=r=>r===void 0?void 0:r*9/5+32;return{min:e(h.min),max:e(h.max)}}function E(h,i=""){return d`<svg
    class=${i}
    viewBox="0 0 32 32"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    ${It(xt[h]??xt.happy)}
  </svg>`}var qt={soil_moisture:"mdi:water-percent",soil_temperature:"mdi:thermometer",soil_conductivity:"mdi:flash",soil_ph:"mdi:ph",illuminance:"mdi:white-balance-sunny",air_temperature:"mdi:home-thermometer",air_humidity:"mdi:water",co2:"mdi:molecule-co2"};function ye(h){let i=0;for(let t of h)i=i*31+t.charCodeAt(0)>>>0;return i}function me(h){return h.charAt(0).toUpperCase()+h.slice(1)}function jt(h,i,t){let e=h.includes("temperature")&&t==="\xB0F"?i*9/5+32:i;return Math.round(e*10)/10}function Gt(h,i,t){let e=h.includes("temperature")&&t==="\xB0F"?(i-32)*5/9:i;return Math.round(e*100)/100}function Vt(h,i,t){return h.includes("temperature")?t:i??""}function j(h,i){let t=new Date(h).getTime()-Date.now(),e=new Intl.RelativeTimeFormat(i||"en",{numeric:"auto"}),r=Math.round(t/6e4);if(Math.abs(r)<60)return e.format(r,"minute");let s=Math.round(r/60);return Math.abs(s)<36?e.format(s,"hour"):e.format(Math.round(s/24),"day")}function it(h,i){let t=i.entities,e=t.status?h.states[t.status]:void 0,r=e?.state??"unavailable",s=e?.attributes.problems??[],l=(n,c)=>s.some(p=>p.metric===n&&p.status===c),o=n=>n[ye(i.plant_id)%n.length];switch(r){case"ok":return{mood:"happy",say:o(["Feeling great!","Living my best life.","All good here!","Thriving!"])};case"needs_water":return{mood:"thirsty",say:`Thirsty! ${me(xe(h,i))}, please.`};case"attention":case"needs_care":return l("soil_moisture","high")?{mood:"too_wet",say:"Glug\u2026 too much water!"}:l("air_temperature","low")||l("soil_temperature","low")?{mood:"too_cold",say:"Brrr, it's cold in here."}:l("illuminance","high")?{mood:"too_hot",say:"Too much sun!"}:l("air_humidity","low")?{mood:"too_hot",say:"The air is so dry\u2026"}:{mood:"too_hot",say:"Phew, it's hot in here."};case"sensor_issue":return{mood:"sensor_issue",say:"I can't feel my sensor."};case"no_sensors":return{mood:"no_sensors",say:"Napping. I'll tell you when I'm thirsty."};default:return{mood:"no_sensors",say:"Waking up\u2026"}}}function xe(h,i){let t=i.entities.water_amount?h.states[i.entities.water_amount]:void 0;return t&&!isNaN(Number(t.state))?`about ${et(q(Number(t.state)),t.attributes.unit_of_measurement??"")}`:"until it drains"}var rt=["thirsty","too_hot","too_cold","too_wet","sensor_issue","no_sensors","happy"];async function st(h){return h.callWS({type:"plantsistant/plants/list"})}function ht(h){return Object.values(h.entities??{}).filter(i=>i.platform==="plantsistant").map(i=>i.entity_id).sort().join(",")}var R={soil_moisture:"Soil moisture",soil_temperature:"Soil temperature",soil_conductivity:"Fertility",soil_ph:"Soil pH",illuminance:"Light",air_temperature:"Room temperature",air_humidity:"Air humidity",co2:"CO\u2082"},wt={ok:"OK",needs_water:"Needs water",needs_care:"Needs care",attention:"Needs attention",sensor_issue:"Sensor issue",no_sensors:"No sensors",unknown:"Waiting for readings",unavailable:"Unavailable"},_t={small:"Small (about 0.5 L)",medium:"Medium (about 1.5 L)",large:"Large (about 4 L)",xl:"Extra large (about 10 L)"},At={sensor_or_interval:"Sensor, or the interval when there is no reading",sensor:"Only the moisture sensor",interval:"Only the interval"},m={name_required:"Give the plant a name.",area_required:"Choose the room the plant is in.",area_not_found:"That room no longer exists. Choose another one.",sensor_in_use:"That soil sensor is already used by another plant.",own_entity:"That is one of Plantsistant's own sensors. Pick the original sensor.",preset_not_found:"That plant type no longer exists.",plant_not_found:"That plant no longer exists.",not_set_up:"Plantsistant is not set up yet (Settings \u2192 Devices & services)."},Yt={name:"Name",area_id:"Room",preset:"Preset",show_all:"Show all sensors",pot_size:"Pot size",trigger:"When to water",every_days:"Water every",amount_ml:"Water amount (empty = estimate from the pot)",...Object.fromEntries(Object.entries(R).flatMap(([h,i])=>[[`${h}_min`,`${i}: minimum`],[`${h}_max`,`${i}: maximum`]])),...R};var we={happy:["happy","happy"],thirsty:["thirsty","thirsty"],too_hot:["too hot","too hot"],too_cold:["too cold","too cold"],too_wet:["too wet","too wet"],sensor_issue:["sensor issue","sensor issues"],no_sensors:["napping","napping"]},vt=new Set(["thirsty","too_hot","too_cold","too_wet","sensor_issue"]),b=class extends w{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._signature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_upcoming",selector:{boolean:{}}}],computeLabel:t=>({title:"Title",area:"Only show this room",show_upcoming:"Show the next waterings"})[t.name]}}setConfig(t){this._config={show_upcoming:!0,...t}}getCardSize(){return 4+Math.ceil(this._plants.length/4)}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let e=ht(t);e!==this._signature&&(this._signature=e,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await st(this._hass),this._error=void 0}catch(t){this._error=m[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_rows(){let t=this._hass,e=this._config.area;return this._plants.filter(r=>!e||r.area_id===e).map(r=>({plant:r,...it(t,r),room:r.area_id&&t.areas?.[r.area_id]?.name||""})).sort((r,s)=>rt.indexOf(r.mood)-rt.indexOf(s.mood)||r.plant.name.localeCompare(s.plant.name))}_upcoming(t){let e=this._hass;return t.filter(r=>!vt.has(r.mood)).map(r=>{let s=r.plant.entities.next_watering,l=s?e.states[s]?.state:void 0,o=l&&!["unknown","unavailable"].includes(l)?new Date(l):null;return{row:r,when:o}}).filter(r=>!!r.when&&!isNaN(r.when.getTime())).sort((r,s)=>r.when.getTime()-s.when.getTime()).slice(0,3)}render(){if(!this._config||!this._hass)return a;let t=this._rows(),e=t.filter(o=>vt.has(o.mood)),r=t.filter(o=>!vt.has(o.mood)),s=e[0]?.mood??(t.some(o=>o.mood==="happy")?"happy":"no_sensors"),l=this._config.show_upcoming!==!1?this._upcoming(t):[];return d`
      <ha-card class="mood-${s}">
        <div class="hero">
          <div class="hero-face">${E(s)}</div>
          <div class="hero-text">
            <div class="eyebrow">${this._config.title??"Our plants"}</div>
            <div class="headline">${this._headline(t,e)}</div>
            ${t.length?d`<div class="chips">${this._chips(t)}</div>`:a}
          </div>
        </div>

        ${this._error?d`<div class="error">${this._error}</div>`:a}

        ${e.length?d`<section>
              <h3>Needs you</h3>
              <div class="needs">${e.map(o=>this._renderNeed(o))}</div>
            </section>`:a}

        ${r.length?d`<section>
              <h3>${e.length?"Doing fine":"Everyone"}</h3>
              <div class="faces">${r.map(o=>this._renderFace(o))}</div>
            </section>`:a}

        ${l.length?d`<section>
              <h3>Coming up</h3>
              <div class="upcoming">
                ${l.map(({row:o,when:n})=>d`<button
                    class="up"
                    @click=${()=>this._moreInfo(o.plant.entities.next_watering)}
                  >
                    <ha-icon icon="mdi:watering-can-outline"></ha-icon>
                    <span class="up-name">${o.plant.name}</span>
                    <span class="up-room">${o.room}</span>
                    <span class="up-when">${j(n.toISOString(),this._hass.language)}</span>
                  </button>`)}
              </div>
            </section>`:a}
      </ha-card>
    `}_headline(t,e){return t.length?e.length===1?`${e[0].plant.name} needs you`:e.length>1?`${e.length} plants need you`:t.length===1?`${t[0].plant.name} is doing fine`:t.every(r=>r.mood==="happy")?`All ${t.length} plants are happy`:`All ${t.length} plants are fine`:"No plants yet"}_chips(t){let e=new Map;for(let r of t)e.set(r.mood,(e.get(r.mood)??0)+1);return rt.filter(r=>e.has(r)).map(r=>{let s=e.get(r),[l,o]=we[r]??[r,r];return d`<span class="chip chip-${r}">
        ${E(r,"mini")}<strong>${s}</strong> ${s===1?l:o}
      </span>`})}_renderNeed(t){let e=this._watered.has(t.plant.plant_id),r=t.mood==="thirsty"&&!!t.plant.entities.mark_watered;return d`<div class="need mood-${t.mood}">
      <button class="need-face" @click=${()=>this._moreInfo(t.plant.entities.status)}>
        ${E(t.mood)}
      </button>
      <button class="need-text" @click=${()=>this._moreInfo(t.plant.entities.status)}>
        <span class="need-name">${t.plant.name}${t.room?d`<span class="room"> · ${t.room}</span>`:a}</span>
        <span class="need-say">${t.say}</span>
      </button>
      ${r?d`<button
            class="water ${e?"done":""}"
            ?disabled=${e}
            @click=${()=>this._markWatered(t.plant)}
          >
            <ha-icon icon=${e?"mdi:check":"mdi:watering-can"}></ha-icon>
            ${e?"Thanks!":"Watered"}
          </button>`:d`<ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>`}
    </div>`}_renderFace(t){return d`<button
      class="face-tile mood-${t.mood}"
      title="${t.plant.name}: ${t.say}"
      @click=${()=>this._moreInfo(t.plant.entities.status)}
    >
      <span class="face">${E(t.mood)}</span>
      <span class="face-name">${t.plant.name}</span>
      ${t.room?d`<span class="face-room">${t.room}</span>`:a}
    </button>`}async _markWatered(t){let e=t.entities.mark_watered;!e||!this._hass||(await this._hass.callService("button","press",{entity_id:e}),this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(t.plant_id),this._watered=r},3e3))}_moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};b.styles=z`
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
      color: var(--primary-text-color);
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
      grid-template-columns: 22px auto 1fr auto;
      align-items: center;
      gap: 8px;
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
    .up-name {
      font-weight: 600;
    }
    .up-room {
      color: var(--ps-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .up-when {
      color: var(--ps-muted);
      white-space: nowrap;
    }
  `,y([x()],b.prototype,"_config",2),y([x()],b.prototype,"_plants",2),y([x()],b.prototype,"_error",2),y([x()],b.prototype,"_watered",2),b=y([Z("plantsistant-summary-card")],b);window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-summary-card",name:"Plantsistant summary",description:"All your plants at a glance: their moods, who needs you, and what's coming up.",preview:!0});var _e=Object.keys(R),Kt="__none__",Ae=["snake_plant","monstera","pothos","peace_lily","spider_plant","zz_plant","fiddle_leaf_fig","basil"],_=class extends w{constructor(){super(...arguments);this._plants=[];this._watered=new Set;this._entitySignature="";this._loading=!1}static getStubConfig(){return{}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"area",selector:{area:{}}},{name:"show_add",selector:{boolean:{}}}],computeLabel:t=>({title:"Title",area:"Only show this room",show_add:"Show the Add plant buttons"})[t.name]}}setConfig(t){this._config={show_add:!0,...t}}getCardSize(){return 2+Math.ceil(this._visiblePlants().length/2)*3}getGridOptions(){return{columns:12,min_columns:6}}set hass(t){this._hass=t;let e=ht(t);e!==this._entitySignature&&(this._entitySignature=e,this._load()),this.requestUpdate()}get hass(){return this._hass}async _load(){if(!(!this._hass||this._loading)){this._loading=!0;try{this._plants=await st(this._hass),this._error=void 0}catch(t){this._error=m[t?.code]??t?.message??String(t)}finally{this._loading=!1}}}_visiblePlants(){let t=this._config?.area;return t?this._plants.filter(e=>e.area_id===t):this._plants}_groups(){let t=this._hass?.areas??{},e=new Map;for(let r of this._visiblePlants()){let s=r.area_id??Kt;e.has(s)||e.set(s,{areaId:s,name:t[s]?.name??"No room",plants:[]}),e.get(s).plants.push(r)}for(let r of e.values())r.plants.sort((s,l)=>s.name.localeCompare(l.name));return[...e.values()].sort((r,s)=>r.name.localeCompare(s.name))}render(){if(!this._config||!this._hass)return a;let t=this._groups(),e=this._config.show_add!==!1;return d`
      <ha-card>
        <div class="header">
          <div class="heading">
            <div class="title">${this._config.title??"Plants"}</div>
            ${t.length?d`<div class="summary">${this._summary()}</div>`:a}
          </div>
          ${e?d`<button class="primary" @click=${()=>this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`:a}
        </div>
        ${this._error?d`<div class="error">${this._error}</div>`:a}
        ${!this._error&&t.length===0?d`<div class="empty">
              ${E("no_sensors","big")}
              <div>No plants yet.${e?" Add your first one!":""}</div>
            </div>`:a}
        ${t.map(r=>d`
            <section class="area">
              <div class="area-head">
                <span>${r.name}</span>
                ${e&&r.areaId!==Kt?d`<button
                      class="text small"
                      title="Add a plant to ${r.name}"
                      @click=${()=>this._openWizard(r.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`:a}
              </div>
              <div class="grid">${r.plants.map(s=>this._renderPlant(s))}</div>
            </section>
          `)}
        ${this._wizard?this._renderWizard():a}
      </ha-card>
    `}_summary(){let t=this._visiblePlants(),e={};for(let l of t){let o=this._mood(l).mood;e[o]=(e[o]??0)+1}let r=[`${t.length} plant${t.length===1?"":"s"}`];e.thirsty&&r.push(`${e.thirsty} thirsty`);let s=(e.too_hot??0)+(e.too_cold??0)+(e.too_wet??0);return s&&r.push(`${s} need${s===1?"s":""} attention`),e.sensor_issue&&r.push(`${e.sensor_issue} sensor issue`),r.length===1&&e.happy===t.length&&r.push("all happy"),r.join(" \xB7 ")}_mood(t){return it(this._hass,t)}_renderPlant(t){let e=this._hass,r=t.entities,s=r.status&&e.states[r.status]?.state||"unavailable",l=_e.filter(g=>r[g]&&e.states[r[g]]),o=this._watered.has(t.plant_id),{mood:n,say:c}=this._mood(t),p=!!t.plant_type?.update_available;return d`
      <div class="plant mood-${n}">
        <button
          class="face"
          title=${wt[s]??s}
          aria-label="${t.name}: ${wt[s]??s}"
          @click=${()=>r.status&&this._moreInfo(r.status)}
        >
          ${E(n)}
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
            ${this._config.show_add!==!1?d`<button
                  class="icon ${p?"has-update":""}"
                  title=${p?`Edit ${t.name} (new values available)`:`Edit ${t.name}`}
                  aria-label="Edit ${t.name}"
                  @click=${()=>this._openWizard(t.area_id??void 0,t)}
                >
                  <ha-icon icon="mdi:pencil"></ha-icon>
                </button>`:a}
          </div>
          <div class="say">${c}</div>
        </div>
        ${l.length?d`<div class="metrics">
              ${l.map(g=>this._renderMetric(t,g))}
            </div>`:a}
        <div class="footer">
          <span class="when">${this._wateringText(t,s)}</span>
          ${r.mark_watered?d`<button
                class="water ${o?"done":""}"
                ?disabled=${o}
                @click=${()=>this._markWatered(t)}
              >
                <ha-icon icon=${o?"mdi:check":"mdi:watering-can"}></ha-icon>
                ${o?"Thanks!":"Watered"}
              </button>`:a}
        </div>
      </div>
    `}_renderMetric(t,e){let r=this._hass,s=t.entities[e],l=r.states[s],o=Number(l.state),n=l.attributes.unit_of_measurement??"",c=Wt(t.limits[e]??{},e,n),p=l.state!=="unknown"&&l.state!=="unavailable"&&!isNaN(o),g=l.attributes.status??"unknown",u=n==="%"?100:Math.max(c.max??0,(c.min??0)*2,p?o*1.2:0,1),f=Qt=>Math.min(100,Math.max(0,Qt/u*100)),$=f(c.min??0),Jt=f(c.max??u),Zt=c.min!==void 0||c.max!==void 0?`Good range: ${et(`${q(c.min)}\u2013${q(c.max)}`,n)}`:"No limits set";return d`
      <button class="metric" title=${Zt} @click=${()=>this._moreInfo(s)}>
        <ha-icon class="metric-icon" icon=${qt[e]??"mdi:gauge"}></ha-icon>
        <span class="label">${R[e]}</span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${$}%;width:${Math.max(Jt-$,0)}%"></span>
          ${p?d`<span class="dot m-${g}" style="left:${f(o)}%"></span>`:a}
        </span>
        <span class="value m-${g}">${p?et(q(o),n):"\u2013"}</span>
      </button>
    `}_wateringText(t,e){let r=this._hass,s=t.entities,l=s.last_watered?r.states[s.last_watered]?.state:void 0,o=l&&!["unknown","unavailable"].includes(l)?`Watered ${j(l,r.language)}`:"";if(e==="needs_water")return o||"Not watered yet";let n=s.next_watering?r.states[s.next_watering]?.state:void 0;return n&&!["unknown","unavailable"].includes(n)?`Next watering ${j(n,r.language)}`:o||(t.sources.soil_moisture?.length?"The sensor decides when":"")}async _markWatered(t){let e=t.entities.mark_watered;!e||!this._hass||(await this._hass.callService("button","press",{entity_id:e}),this._watered=new Set([...this._watered,t.plant_id]),window.setTimeout(()=>{let r=new Set(this._watered);r.delete(t.plant_id),this._watered=r},3e3))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async _openWizard(t,e){if(!this._hass)return;await ve();let r=[];try{r=await this._hass.callWS({type:"plantsistant/presets/list"})}catch(l){this._error=m[l?.code]??l?.message??String(l);return}let s=e?{name:e.name,area_id:e.area_id??"",preset:e.preset_ref?.key??"",show_all:!1,sources:{...e.sources},pot_size:e.pot.size??"medium",trigger:e.watering.trigger??"sensor_or_interval",every_days:e.watering.every_days??7,amount_ml:e.watering.amount_ml??void 0,limits:structuredClone(e.limits??{})}:{name:"",area_id:t??"",preset:"",show_all:!1,sources:{}};this._wizard={mode:e?"edit":"add",plant:e,step:1,presets:r,busy:!1,data:s,query:"",typeChosen:!!e,nameTouched:!!e,confirmDelete:!1}}_closeWizard(){this._wizard=void 0}updated(){let t=this.renderRoot.querySelector("dialog#wizard");t&&!t.open&&t.showModal()}_patch(t){this._wizard&&(this._wizard={...this._wizard,...t})}_type(){let t=this._wizard;return t.presets.find(e=>e.key===t.data.preset)}_matches(){let t=this._wizard,e=t.query.trim().toLocaleLowerCase();if(!e){let s=Ae.map(o=>t.presets.find(n=>n.key===`builtin:${o}`));return[...t.presets.filter(o=>o.source==="household"),...s.filter(o=>!!o)].slice(0,8)}return t.presets.map(s=>{let l=[s.name,...s.aliases??[]].map(n=>n.toLocaleLowerCase()),o=l.some(n=>n.startsWith(e))?0:l.some(n=>n.split(/[\s(-]+/).some(c=>c.startsWith(e)))?1:l.some(n=>n.includes(e))?2:-1;return{p:s,score:o}}).filter(s=>s.score>=0).sort((s,l)=>s.score-l.score||s.p.name.localeCompare(l.p.name)).slice(0,8).map(s=>s.p)}_chooseType(t){let e=this._wizard,r=t?.routines?.[0],s={...e.data,preset:t?.key??""};(!e.nameTouched||!String(e.data.name??"").trim())&&(s.name=t?.name??""),t&&(s.trigger=r?.trigger??"sensor_or_interval",s.every_days=r?.every_days??7),s.limits=structuredClone(t?.limits??{}),this._patch({data:s,typeChosen:!0,query:"",error:void 0})}_renderTypePicker(){let t=this._wizard,e=this._type();if(t.typeChosen)return d`
        <div class="field-label">Plant type</div>
        <div class="type-chosen">
          <ha-icon icon=${e?.icon??"mdi:sprout"}></ha-icon>
          <span>${e?e.label??e.name:"Other / not sure"}</span>
          <button class="text" @click=${()=>this._patch({typeChosen:!1})}>Change</button>
        </div>
      `;let r=this._matches();return d`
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
        ${t.query.trim()?a:d`<div class="results-hint">Popular</div>`}
        ${r.map(s=>d`<button role="option" class="result" @click=${()=>this._chooseType(s)}>
            <ha-icon icon=${s.icon??"mdi:sprout"}></ha-icon>${s.label??s.name}
          </button>`)}
        ${t.query.trim()&&!r.length?d`<div class="results-hint">No match. Pick "Other / not sure" and set the
              watering yourself.</div>`:a}
        <button role="option" class="result other" @click=${()=>this._chooseType(void 0)}>
          <ha-icon icon="mdi:help-circle-outline"></ha-icon>Other / not sure
        </button>
      </div>
    `}_schema(){let t=this._wizard;if(t.step===1)return[{name:"name",required:!0,selector:{text:{}}},{name:"area_id",required:!0,selector:{area:{}}}];if(t.step===2){let r=c=>({name:c.key,selector:{entity:{multiple:!0,exclude_entities:c.exclude,filter:t.data.show_all?{domain:"sensor"}:{domain:"sensor",device_class:c.device_class}}}}),s=t.form?.metrics??[],l=s.filter(c=>c.key==="soil_moisture"),o=s.filter(c=>c.key!=="soil_moisture"),n=o.some(c=>(t.data.sources?.[c.key]??[]).length);return[...l.map(r),{type:"expandable",name:"more",title:"More sensors",expanded:n||t.data.show_all,flatten:!0,schema:[...o.map(r),{name:"show_all",selector:{boolean:{}}}]}]}return[{name:"pot_size",required:!0,selector:{select:{mode:"dropdown",options:Object.keys(t.form?.pot_sizes??_t).map(r=>({value:r,label:_t[r]??r}))}}},{type:"expandable",name:"advanced",title:"Watering (advanced)",expanded:!1,flatten:!0,schema:[{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:(t.form?.triggers??Object.keys(At)).map(r=>({value:r,label:At[r]??r}))}}},{name:"every_days",required:!0,selector:{number:{min:1,max:365,step:1,mode:"box",unit_of_measurement:"days"}}},{name:"amount_ml",selector:{number:{min:1,max:1e5,step:10,mode:"box",unit_of_measurement:"ml"}}}]},...this._limitsSchema()]}_limitsSchema(){let t=this._wizard,e=(t.form?.metrics??[]).filter(s=>(t.data.sources?.[s.key]??[]).length>0);return e.length?[{type:"expandable",name:"limits",title:"Limits (advanced)",expanded:!1,flatten:!0,schema:e.flatMap(s=>(s.key==="co2"?["max"]:["min","max"]).map(l=>({name:`${s.key}_${l}`,selector:{number:{mode:"box",step:s.key.includes("temperature")||s.key==="soil_ph"?.5:1,unit_of_measurement:Vt(s.key,s.unit,this._tempUnit())}}})))}]:[]}_tempUnit(){return this._hass?.config?.unit_system?.temperature??"\xB0C"}_formData(){let t=this._wizard;if(t.step===2)return{show_all:t.data.show_all,...t.data.sources};if(t.step===3){let e={...t.data};for(let[r,s]of Object.entries(t.data.limits??{}))for(let l of["min","max"])s[l]!==void 0&&(e[`${r}_${l}`]=jt(r,s[l],this._tempUnit()));return e}return t.data}_valueChanged(t){let e=this._wizard;if(!e)return;let r={...t.detail.value};if(e.step===2){let{show_all:o,...n}=r;this._patch({data:{...e.data,show_all:!!o,sources:n},error:void 0});return}let s=e.nameTouched||e.step===1&&r.name!==e.data.name,l={...e.data};if(e.step===3){let o=structuredClone(e.data.limits??{});for(let[n,c]of Object.entries(r)){let p=/^(.+)_(min|max)$/.exec(n);if(!p||!(p[1]in R))continue;delete r[n];let[,g,u]=p,f={...o[g]??{}};c==null||c===""?delete f[u]:f[u]=Gt(g,Number(c),this._tempUnit()),o[g]=f}l.limits=o}this._patch({data:{...l,...r},nameTouched:s,error:void 0})}async _next(){let t=this._wizard;t&&(t.step<3?await this._goto(t.step+1):await this._save())}async _goto(t){let e=this._wizard;if(!(!e||!this._hass||t===e.step)){if(t===1)return this._patch({step:t,error:void 0});if(!String(e.data.name??"").trim())return this._patch({step:1,error:m.name_required});if(!e.data.area_id)return this._patch({step:1,error:m.area_required});if(e.form&&e.formArea===e.data.area_id)return this._patch({step:t,error:void 0});this._patch({busy:!0});try{let r=await this._hass.callWS({type:"plantsistant/plant/form",area_id:e.data.area_id,...e.plant?{plant_id:e.plant.plant_id}:{}});this._patch({step:t,form:r,formArea:e.data.area_id,busy:!1,error:void 0,data:{...e.data,sources:this._sourcesFor(r),...this._wateringDefaults()}})}catch(r){this._patch({busy:!1,error:m[r?.code]??r?.message??String(r)})}}}_sourcesFor(t){let e=this._wizard;if(!e.plant)return{...t.suggested};if(e.data.area_id===e.plant.area_id)return{...e.data.sources};let r={};for(let s of t.metrics){let l=e.data.sources?.[s.key]??[],o=s.group==="soil"?l:t.suggested[s.key]??[];o.length&&(r[s.key]=o)}return r}_wateringDefaults(){let t=this._wizard,e=this._type()?.routines?.[0];return{pot_size:t.data.pot_size??"medium",trigger:t.data.trigger??e?.trigger??"sensor_or_interval",every_days:t.data.every_days??e?.every_days??7}}_back(){let t=this._wizard;t&&(t.step===1?this._closeWizard():this._patch({step:t.step-1,error:void 0}))}async _save(){let t=this._wizard;if(!String(t.data.name??"").trim())return this._patch({step:1,error:m.name_required});this._patch({busy:!0,error:void 0});let e=Object.fromEntries(Object.entries(t.data.sources??{}).filter(([,s])=>Array.isArray(s)&&s.length)),r={name:String(t.data.name).trim(),area_id:t.data.area_id,preset:t.data.preset||null,...this._wateringDefaults(),every_days:Number(this._wateringDefaults().every_days),amount_ml:t.data.amount_ml?Number(t.data.amount_ml):null,limits:t.data.limits??{}};try{t.plant?await this._hass.callWS({type:"plantsistant/plant/update",plant_id:t.plant.plant_id,...r,...t.form?{sources:e}:{}}):await this._hass.callWS({type:"plantsistant/plant/create",...r,sources:e}),this._closeWizard(),this._load()}catch(s){let l=s?.code==="sensor_in_use"||s?.code==="own_entity"?2:t.step;this._patch({busy:!1,step:l,error:m[s?.code]??s?.message??String(s)})}}_renderReloadNotice(t){let e=this._wizard;return e.confirmReload?d`<div class="notice" role="alert">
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
      </div>`:d`<div class="notice ${t.update_available?"":"quiet"}">
      <ha-icon icon=${t.update_available?"mdi:new-box":"mdi:information-outline"}></ha-icon>
      <p>
        ${t.update_available?d`<strong>New ${t.name} values are available.</strong> `:a}
        Plantsistant never changes your plants by itself: when new plant values are released,
        you choose whether to load them, so your own adjustments are never wiped.
        <strong>Reload config</strong> loads the latest ${t.name} values into this plant.
      </p>
      <div class="notice-actions">
        <button class="text" @click=${()=>this._patch({confirmReload:!0})}>
          Reload config
        </button>
      </div>
    </div>`}async _reloadType(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/reload_type",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(e){this._patch({busy:!1,error:m[e?.code]??e?.message??String(e)})}}}async _delete(){let t=this._wizard;if(t.plant){this._patch({busy:!0,error:void 0});try{await this._hass.callWS({type:"plantsistant/plant/delete",plant_id:t.plant.plant_id}),this._closeWizard(),this._load()}catch(e){this._patch({busy:!1,error:m[e?.code]??e?.message??String(e)})}}}_hint(){let t=this._wizard;if(t.step===1)return t.plant?"Change anything on these tabs, then Save. Sensors are on the Sensors tab.":"Pick the kind of plant: it fills in how much and how often to water.";if(t.step===2){let l=!t.plant&&Object.values(t.form?.suggested??{}).some(n=>n.length),o=this._hass?.areas?.[t.data.area_id]?.name??"this room";return l?`Sensors found in ${o} were filled in. No sensor? Leave it empty: the plant still gets reminders.`:"Pick the soil sensor in this plant's pot. No sensor? Leave it empty: the plant still gets reminders."}let e=this._type(),r=Number(this._wateringDefaults().every_days),s=`Without a moisture reading, it is watered about every ${r} day${r===1?"":"s"}.`;return e?.notes?`${e.name}: ${e.notes} ${s}`:s}_renderWizard(){let t=this._wizard,e=t.mode==="edit",r=e?{1:`Edit ${t.plant.name}`,2:`Edit ${t.plant.name}`,3:`Edit ${t.plant.name}`}:{1:"Add a plant",2:"Sensors",3:"Pot and watering"};return d`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${s=>{s.preventDefault(),this._closeWizard()}}
        @click=${s=>s.target===s.currentTarget&&this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${r[t.step]}</h2>
            ${e?a:d`<span class="step">Step ${t.step} of 3</span>`}
          </div>
          ${e&&t.plant?.plant_type?this._renderReloadNotice(t.plant.plant_type):a}
          ${e?d`<div class="tabs" role="tablist">
                ${[[1,"Plant"],[2,"Sensors"],[3,"Pot & watering"]].map(([s,l])=>d`<button
                      role="tab"
                      class="tab ${t.step===s?"active":""}"
                      aria-selected=${t.step===s}
                      ?disabled=${t.busy}
                      @click=${()=>this._goto(s)}
                    >
                      ${l}
                    </button>`)}
              </div>`:a}
          <p class="hint">${this._hint()}</p>
          ${t.error?d`<div class="error" role="alert">${t.error}</div>`:a}
          ${t.step===1?this._renderTypePicker():a}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${s=>s.title??Yt[s.name]??s.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          ${t.confirmDelete?d`<div class="confirm" role="alert">
                <span>Delete ${t.plant.name}? Its history and reminders go too.</span>
                <button class="text" @click=${()=>this._patch({confirmDelete:!1})}>
                  Keep
                </button>
                <button class="danger" ?disabled=${t.busy} @click=${this._delete}>Delete</button>
              </div>`:d`<div class="actions">
                ${e&&t.step===1?d`<button
                      class="text danger-text"
                      @click=${()=>this._patch({confirmDelete:!0})}
                    >
                      Delete plant
                    </button>`:a}
                <span class="spacer"></span>
                ${e?d`<button class="text" @click=${this._closeWizard}>Cancel</button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._save}>Save</button>`:d`<button class="text" @click=${this._back}>
                        ${t.step===1?"Cancel":"Back"}
                      </button>
                      <button class="primary" ?disabled=${t.busy} @click=${this._next}>
                        ${t.step<3?"Next":"Add plant"}
                      </button>`}
              </div>`}
        </div>
      </dialog>
    `}};_.styles=z`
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
  `,y([x()],_.prototype,"_config",2),y([x()],_.prototype,"_plants",2),y([x()],_.prototype,"_error",2),y([x()],_.prototype,"_wizard",2),y([x()],_.prototype,"_watered",2),_=y([Z("plantsistant-card")],_);async function ve(){if(!customElements.get("ha-form")){try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(h=>window.setTimeout(h,3e3))])}}window.customCards=window.customCards??[];window.customCards.push({type:"plantsistant-card",name:"Plantsistant",description:"Your plants by room: readings, watering and an Add plant button.",preview:!0});console.info("%c PLANTSISTANT-CARD ","background:#2f9e5f;color:#fff");export{_ as PlantsistantCard};
