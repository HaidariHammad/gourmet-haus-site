const Yr=()=>{};var pn={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qn=function(n){const t=[];let e=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?t[e++]=s:s<2048?(t[e++]=s>>6|192,t[e++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),t[e++]=s>>18|240,t[e++]=s>>12&63|128,t[e++]=s>>6&63|128,t[e++]=s&63|128):(t[e++]=s>>12|224,t[e++]=s>>6&63|128,t[e++]=s&63|128)}return t},Xr=function(n){const t=[];let e=0,r=0;for(;e<n.length;){const s=n[e++];if(s<128)t[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[e++];t[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[e++],o=n[e++],f=n[e++],p=((s&7)<<18|(i&63)<<12|(o&63)<<6|f&63)-65536;t[r++]=String.fromCharCode(55296+(p>>10)),t[r++]=String.fromCharCode(56320+(p&1023))}else{const i=n[e++],o=n[e++];t[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return t.join("")},tr={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,f=o?n[s+1]:0,p=s+2<n.length,g=p?n[s+2]:0,b=i>>2,w=(i&3)<<4|f>>4;let v=(f&15)<<2|g>>6,B=g&63;p||(B=64,o||(v=64)),r.push(e[b],e[w],e[v],e[B])}return r.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(Qn(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):Xr(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();const e=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=e[n.charAt(s++)],f=s<n.length?e[n.charAt(s)]:0;++s;const g=s<n.length?e[n.charAt(s)]:64;++s;const w=s<n.length?e[n.charAt(s)]:64;if(++s,i==null||f==null||g==null||w==null)throw new Zr;const v=i<<2|f>>4;if(r.push(v),g!==64){const B=f<<4&240|g>>2;if(r.push(B),w!==64){const C=g<<6&192|w;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Zr extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Qr=function(n){const t=Qn(n);return tr.encodeByteArray(t,!0)},Qt=function(n){return Qr(n).replace(/\./g,"")},ts=function(n){try{return tr.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function es(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ns=()=>es().__FIREBASE_DEFAULTS__,rs=()=>{if(typeof process>"u"||typeof pn>"u")return;const n=pn.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},ss=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,is=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,mn=new Set;function ve(n){mn.has(n)||(mn.add(n),console.warn(`[@firebase/util] ${n}`))}function os(n){if(typeof n!="string")return!1;const t=is.exec(n);if(!t)return!1;const e=Number(t[1]);return e>=1&&e<=65535}function as(n){if(!n||typeof n!="object"||Array.isArray(n))return;const t=n;if("forceEnvironment"in t&&(ve("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){const e=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!e||!ss.test(e))ve(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(const r of Object.keys(t.emulatorHosts)){const s=t.emulatorHosts[r];os(s)||(ve(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[r])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}const cs=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=n&&ts(n[1]);return t?as(JSON.parse(t)):void 0},ye=()=>{try{return Yr()||ns()||rs()||cs()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ls=n=>ye()?.emulatorHosts?.[n],us=n=>{const t=ls(n);if(!t)return;const e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),r]:[t.substring(0,e),r]},er=()=>ye()?.config,Ko=n=>ye()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,r)=>{e?this.reject(e):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fs(n,t){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const e={alg:"none",type:"JWT"},r=t||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Qt(JSON.stringify(e)),Qt(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nr(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Jo(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(nr())}function ds(){const n=ye()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Yo(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Xo(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Zo(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Qo(){const n=nr();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function ta(){return!ds()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ps(){try{return typeof indexedDB=="object"}catch{return!1}}function ms(){return new Promise((n,t)=>{try{let e=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),e||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{e=!1},s.onerror=()=>{t(s.error?.message||"")}}catch(e){t(e)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gs="FirebaseError";class wt extends Error{constructor(t,e,r){super(e),this.code=t,this.customData=r,this.name=gs,Object.setPrototypeOf(this,wt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,rr.prototype.create)}}class rr{constructor(t,e,r){this.service=t,this.serviceName=e,this.errors=r}create(t,...e){const r=e[0]||{},s=`${this.service}/${t}`,i=this.errors[t],o=i?ys(i,r):"Error",f=`${this.serviceName}: ${o} (${s}).`;return new wt(s,f,r)}}function ys(n,t){try{let e=0,r="";for(;e<n.length;){const s=n.indexOf("{$",e);if(s===-1){r+=n.substring(e);break}const i=n.indexOf("}",s+2);if(i===-1){r+=n.substring(e);break}const o=n.substring(s+2,i),f=t[o];r+=n.substring(e,s)+(f!=null?String(f):`<${o}?>`),e=i+1}return r}catch{return n}}function ea(n){for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}function te(n,t){if(n===t)return!0;const e=Object.keys(n),r=Object.keys(t);for(const s of e){if(!r.includes(s))return!1;const i=n[s],o=t[s];if(gn(i)&&gn(o)){if(!te(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!e.includes(s))return!1;return!0}function gn(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function na(n){const t=[];for(const[e,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{t.push(encodeURIComponent(e)+"="+encodeURIComponent(s))}):t.push(encodeURIComponent(e)+"="+encodeURIComponent(r));return t.length?"&"+t.join("&"):""}function ra(n,t){const e=new bs(n,t);return e.subscribe.bind(e)}class bs{constructor(t,e){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=e,this.task.then(()=>{t(this)}).catch(r=>{this.error(r)})}next(t){this.forEachObserver(e=>{e.next(t)})}error(t){this.forEachObserver(e=>{e.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,e,r){let s;if(t===void 0&&e===void 0&&r===void 0)throw new Error("Missing Observer.");_s(t,["next","error","complete"])?s=t:s={next:t,error:e,complete:r},s.next===void 0&&(s.next=Te),s.error===void 0&&(s.error=Te),s.complete===void 0&&(s.complete=Te);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let e=0;e<this.observers.length;e++)this.sendOne(e,t)}sendOne(t,e){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{e(this.observers[t])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function _s(n,t){if(typeof n!="object"||n===null)return!1;for(const e of t)if(e in n&&typeof n[e]=="function")return!0;return!1}function Te(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _t(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Es(n){return(await fetch(n,{credentials:"include"})).ok}class Rt{constructor(t,e,r){this.name=t,this.instanceFactory=e,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ct="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Is{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){const r=new hs;if(this.instancesDeferred.set(e,r),this.isInitialized(e)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:e});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){const e=this.normalizeInstanceIdentifier(t?.identifier),r=t?.optional??!1;if(this.isInitialized(e)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:e})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(As(t))try{this.getOrInitializeService({instanceIdentifier:ct})}catch{}for(const[e,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(e);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(t=ct){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=ct){return this.instances.has(t)}getOptions(t=ct){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:e={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:e});for(const[i,o]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(i);r===f&&o.resolve(s)}return s}onInit(t,e){const r=this.normalizeInstanceIdentifier(e),s=this.onInitCallbacks.get(r)??new Set;s.add(t),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&t(i,r),()=>{s.delete(t)}}invokeOnInitCallbacks(t,e){const r=this.onInitCallbacks.get(e);if(r)for(const s of r)try{s(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ws(t),options:e}),this.instances.set(t,r),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=ct){return this.component?this.component.multipleInstances?t:ct:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ws(n){return n===ct?void 0:n}function As(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const e=this.getProvider(t.name);if(e.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const e=new Is(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yn;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(yn||(yn={}));var bn;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(bn||(bn={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var T;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(T||(T={}));const Ts={debug:T.DEBUG,verbose:T.VERBOSE,info:T.INFO,warn:T.WARN,error:T.ERROR,silent:T.SILENT},Vs=T.INFO,Ns={[T.DEBUG]:"log",[T.VERBOSE]:"log",[T.INFO]:"info",[T.WARN]:"warn",[T.ERROR]:"error"},Ss=(n,t,...e)=>{if(t<n.logLevel)return;const r=new Date().toISOString(),s=Ns[t];if(s)console[s](`[${r}]  ${n.name}:`,...e);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class ir{constructor(t){this.name=t,this._logLevel=Vs,this._logHandler=Ss,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in T))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Ts[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,T.DEBUG,...t),this._logHandler(this,T.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,T.VERBOSE,...t),this._logHandler(this,T.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,T.INFO,...t),this._logHandler(this,T.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,T.WARN,...t),this._logHandler(this,T.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,T.ERROR,...t),this._logHandler(this,T.ERROR,...t)}}const xs=(n,t)=>t.some(e=>n instanceof e);let _n,En;function Rs(){return _n||(_n=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ds(){return En||(En=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const or=new WeakMap,Oe=new WeakMap,ar=new WeakMap,Ve=new WeakMap,Ge=new WeakMap;function Ps(n){const t=new Promise((e,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{e(it(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return t.then(e=>{e instanceof IDBCursor&&or.set(e,n)}).catch(()=>{}),Ge.set(t,n),t}function Cs(n){if(Oe.has(n))return;const t=new Promise((e,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{e(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Oe.set(n,t)}let ke={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return Oe.get(n);if(t==="objectStoreNames")return n.objectStoreNames||ar.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return it(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function Os(n){ke=n(ke)}function ks(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){const r=n.call(Ne(this),t,...e);return ar.set(r,t.sort?t.sort():[t]),it(r)}:Ds().includes(n)?function(...t){return n.apply(Ne(this),t),it(or.get(this))}:function(...t){return it(n.apply(Ne(this),t))}}function Fs(n){return typeof n=="function"?ks(n):(n instanceof IDBTransaction&&Cs(n),xs(n,Rs())?new Proxy(n,ke):n)}function it(n){if(n instanceof IDBRequest)return Ps(n);if(Ve.has(n))return Ve.get(n);const t=Fs(n);return t!==n&&(Ve.set(n,t),Ge.set(t,n)),t}const Ne=n=>Ge.get(n);function Ls(n,t,{blocked:e,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,t),f=it(o);return r&&o.addEventListener("upgradeneeded",p=>{r(it(o.result),p.oldVersion,p.newVersion,it(o.transaction),p)}),e&&o.addEventListener("blocked",p=>e(p.oldVersion,p.newVersion,p)),f.then(p=>{i&&p.addEventListener("close",()=>i()),s&&p.addEventListener("versionchange",g=>s(g.oldVersion,g.newVersion,g))}).catch(()=>{}),f}const Us=["get","getKey","getAll","getAllKeys","count"],Ms=["put","add","delete","clear"],Se=new Map;function In(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if(Se.get(t))return Se.get(t);const e=t.replace(/FromIndex$/,""),r=t!==e,s=Ms.includes(e);if(!(e in(r?IDBIndex:IDBObjectStore).prototype)||!(s||Us.includes(e)))return;const i=async function(o,...f){const p=this.transaction(o,s?"readwrite":"readonly");let g=p.store;return r&&(g=g.index(f.shift())),(await Promise.all([g[e](...f),s&&p.done]))[0]};return Se.set(t,i),i}Os(n=>({...n,get:(t,e,r)=>In(t,e)||n.get(t,e,r),has:(t,e)=>!!In(t,e)||n.has(t,e)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(Bs(e)){const r=e.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(e=>e).join(" ")}}function Bs(n){return n.getComponent()?.type==="VERSION"}const Fe="@firebase/app",wn="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tt=new ir("@firebase/app"),js="@firebase/app-compat",zs="@firebase/analytics-compat",Hs="@firebase/analytics",qs="@firebase/app-check-compat",Gs="@firebase/app-check",Ws="@firebase/auth",Ks="@firebase/auth-compat",Js="@firebase/crashlytics",Ys="@firebase/database",Xs="@firebase/data-connect",Zs="@firebase/database-compat",Qs="@firebase/functions",ti="@firebase/functions-compat",ei="@firebase/installations",ni="@firebase/installations-compat",ri="@firebase/messaging",si="@firebase/messaging-compat",ii="@firebase/performance",oi="@firebase/performance-compat",ai="@firebase/remote-config",ci="@firebase/remote-config-compat",li="@firebase/storage",ui="@firebase/storage-compat",hi="@firebase/firestore",fi="@firebase/ai",di="@firebase/firestore-compat",pi="firebase",mi="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Le="[DEFAULT]",gi={[Fe]:"fire-core",[js]:"fire-core-compat",[Hs]:"fire-analytics",[zs]:"fire-analytics-compat",[Gs]:"fire-app-check",[qs]:"fire-app-check-compat",[Ws]:"fire-auth",[Ks]:"fire-auth-compat",[Js]:"fire-cls",[Ys]:"fire-rtdb",[Xs]:"fire-data-connect",[Zs]:"fire-rtdb-compat",[Qs]:"fire-fn",[ti]:"fire-fn-compat",[ei]:"fire-iid",[ni]:"fire-iid-compat",[ri]:"fire-fcm",[si]:"fire-fcm-compat",[ii]:"fire-perf",[oi]:"fire-perf-compat",[ai]:"fire-rc",[ci]:"fire-rc-compat",[li]:"fire-gcs",[ui]:"fire-gcs-compat",[hi]:"fire-fst",[di]:"fire-fst-compat",[fi]:"fire-vertex","fire-js":"fire-js",[pi]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dt=new Map,yi=new Map,Ue=new Map;function An(n,t){try{n.container.addComponent(t)}catch(e){tt.debug(`Component ${t.name} failed to register with FirebaseApp ${n.name}`,e)}}function ee(n){const t=n.name;if(Ue.has(t))return tt.debug(`There were multiple attempts to register component ${t}.`),!1;Ue.set(t,n);for(const e of Dt.values())An(e,n);for(const e of yi.values())An(e,n);return!0}function bi(n,t){const e=n.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),n.container.getProvider(t)}function _i(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ei={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},et=new rr("app","Firebase",Ei);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ii{constructor(t,e,r){this._isDeleted=!1,this._options={...t},this._config={...e},this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Rt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw et.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wi=mi;function Ai(n,t={}){let e=n;typeof t!="object"&&(t={name:t});const r={name:Le,automaticDataCollectionEnabled:!0,...t},s=r.name;if(typeof s!="string"||!s)throw et.create("bad-app-name",{appName:String(s)});if(e||(e=er()),!e)throw et.create("no-options");const i=Dt.get(s);if(i)if(te(e,i.options)){if(te(r,i.config))return i;throw et.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(r)})}else throw et.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(e)});const o=new vs(s);for(const p of Ue.values())o.addComponent(p);const f=new Ii(e,r,o);return Dt.set(s,f),f}function vi(n=Le){const t=Dt.get(n);if(!t&&n===Le&&er())return Ai();if(!t)throw et.create("no-app",{appName:n});return t}function sa(){return Array.from(Dt.values())}function Vt(n,t,e){let r=gi[n]??n;e&&(r+=`-${e}`);const s=r.match(/\s|\//),i=t.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${t}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${t}" contains illegal characters (whitespace or "/")`),tt.warn(o.join(" "));return}ee(new Rt(`${r}-version`,()=>({library:r,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ti="firebase-heartbeat-database",Vi=1,Pt="firebase-heartbeat-store";let xe=null;function cr(){return xe||(xe=Ls(Ti,Vi,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(Pt)}catch(e){console.warn(e)}}}}).catch(n=>{throw et.create("idb-open",{originalErrorMessage:n.message})})),xe}async function Ni(n){try{const e=(await cr()).transaction(Pt),r=await e.objectStore(Pt).get(lr(n));return await e.done,r}catch(t){if(t instanceof wt)tt.warn(t.message);else{const e=et.create("idb-get",{originalErrorMessage:t?.message});tt.warn(e.message)}}}async function vn(n,t){try{const r=(await cr()).transaction(Pt,"readwrite");await r.objectStore(Pt).put(t,lr(n)),await r.done}catch(e){if(e instanceof wt)tt.warn(e.message);else{const r=et.create("idb-set",{originalErrorMessage:e?.message});tt.warn(r.message)}}}function lr(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Si=1024,xi=30;class Ri{constructor(t){this.container=t,this._heartbeatsCache=null;const e=this.container.getProvider("app").getImmediate();this._storage=new Pi(e),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{const e=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Tn();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:e}),this._heartbeatsCache.heartbeats.length>xi){const s=Ci(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(t){tt.warn(t)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Tn(),{heartbeatsToSend:e,unsentEntries:r}=Di(this._heartbeatsCache.heartbeats),s=Qt(JSON.stringify({version:2,heartbeats:e}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return tt.warn(t),""}}}function Tn(){return new Date().toISOString().substring(0,10)}function Di(n,t=Si){const e=[];let r=n.slice();for(const s of n){const i=e.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Vn(e)>t){i.dates.pop();break}}else if(e.push({agent:s.agent,dates:[s.date]}),Vn(e)>t){e.pop();break}r=r.slice(1)}return{heartbeatsToSend:e,unsentEntries:r}}class Pi{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ps()?ms().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const e=await Ni(this.app);return e?.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){const r=await this.read();return vn(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){const r=await this.read();return vn(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...t.heartbeats]})}else return}}function Vn(n){return Qt(JSON.stringify({version:2,heartbeats:n})).length}function Ci(n){if(n.length===0)return-1;let t=0,e=n[0].date;for(let r=1;r<n.length;r++)n[r].date<e&&(e=n[r].date,t=r);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oi(n){ee(new Rt("platform-logger",t=>new $s(t),"PRIVATE")),ee(new Rt("heartbeat",t=>new Ri(t),"PRIVATE")),Vt(Fe,wn,n),Vt(Fe,wn,"esm2020"),Vt("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Me="firebase-js-sdk-policy",ki=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Gt,ur=!1;function hr(n){if(!ki.some(e=>n.startsWith(e)&&(n.length===e.length||n.charAt(e.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function Fi(){if(Gt===void 0){Gt=null;const n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{Gt=n.createPolicy(Me,{createScriptURL:hr})}catch{ur=!0}}return Gt}function ia(n,t){hr(t);const e=Fi();if(e){n.src=e.createScriptURL(t);return}try{n.src=t}catch(r){throw ur&&tt.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${Me}" Trusted Types policy. To fix this, add "${Me}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Oi("");var Nn=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var fr,Li;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(u,a){function l(){}l.prototype=a.prototype,u.F=a.prototype,u.prototype=new l,u.prototype.constructor=u,u.D=function(d,h,m){for(var c=Array(arguments.length-2),at=2;at<arguments.length;at++)c[at-2]=arguments[at];return a.prototype[h].apply(d,c)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}t(r,e),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(u,a,l){l||(l=0);const d=Array(16);if(typeof a=="string")for(var h=0;h<16;++h)d[h]=a.charCodeAt(l++)|a.charCodeAt(l++)<<8|a.charCodeAt(l++)<<16|a.charCodeAt(l++)<<24;else for(h=0;h<16;++h)d[h]=a[l++]|a[l++]<<8|a[l++]<<16|a[l++]<<24;a=u.g[0],l=u.g[1],h=u.g[2];let m=u.g[3],c;c=a+(m^l&(h^m))+d[0]+3614090360&4294967295,a=l+(c<<7&4294967295|c>>>25),c=m+(h^a&(l^h))+d[1]+3905402710&4294967295,m=a+(c<<12&4294967295|c>>>20),c=h+(l^m&(a^l))+d[2]+606105819&4294967295,h=m+(c<<17&4294967295|c>>>15),c=l+(a^h&(m^a))+d[3]+3250441966&4294967295,l=h+(c<<22&4294967295|c>>>10),c=a+(m^l&(h^m))+d[4]+4118548399&4294967295,a=l+(c<<7&4294967295|c>>>25),c=m+(h^a&(l^h))+d[5]+1200080426&4294967295,m=a+(c<<12&4294967295|c>>>20),c=h+(l^m&(a^l))+d[6]+2821735955&4294967295,h=m+(c<<17&4294967295|c>>>15),c=l+(a^h&(m^a))+d[7]+4249261313&4294967295,l=h+(c<<22&4294967295|c>>>10),c=a+(m^l&(h^m))+d[8]+1770035416&4294967295,a=l+(c<<7&4294967295|c>>>25),c=m+(h^a&(l^h))+d[9]+2336552879&4294967295,m=a+(c<<12&4294967295|c>>>20),c=h+(l^m&(a^l))+d[10]+4294925233&4294967295,h=m+(c<<17&4294967295|c>>>15),c=l+(a^h&(m^a))+d[11]+2304563134&4294967295,l=h+(c<<22&4294967295|c>>>10),c=a+(m^l&(h^m))+d[12]+1804603682&4294967295,a=l+(c<<7&4294967295|c>>>25),c=m+(h^a&(l^h))+d[13]+4254626195&4294967295,m=a+(c<<12&4294967295|c>>>20),c=h+(l^m&(a^l))+d[14]+2792965006&4294967295,h=m+(c<<17&4294967295|c>>>15),c=l+(a^h&(m^a))+d[15]+1236535329&4294967295,l=h+(c<<22&4294967295|c>>>10),c=a+(h^m&(l^h))+d[1]+4129170786&4294967295,a=l+(c<<5&4294967295|c>>>27),c=m+(l^h&(a^l))+d[6]+3225465664&4294967295,m=a+(c<<9&4294967295|c>>>23),c=h+(a^l&(m^a))+d[11]+643717713&4294967295,h=m+(c<<14&4294967295|c>>>18),c=l+(m^a&(h^m))+d[0]+3921069994&4294967295,l=h+(c<<20&4294967295|c>>>12),c=a+(h^m&(l^h))+d[5]+3593408605&4294967295,a=l+(c<<5&4294967295|c>>>27),c=m+(l^h&(a^l))+d[10]+38016083&4294967295,m=a+(c<<9&4294967295|c>>>23),c=h+(a^l&(m^a))+d[15]+3634488961&4294967295,h=m+(c<<14&4294967295|c>>>18),c=l+(m^a&(h^m))+d[4]+3889429448&4294967295,l=h+(c<<20&4294967295|c>>>12),c=a+(h^m&(l^h))+d[9]+568446438&4294967295,a=l+(c<<5&4294967295|c>>>27),c=m+(l^h&(a^l))+d[14]+3275163606&4294967295,m=a+(c<<9&4294967295|c>>>23),c=h+(a^l&(m^a))+d[3]+4107603335&4294967295,h=m+(c<<14&4294967295|c>>>18),c=l+(m^a&(h^m))+d[8]+1163531501&4294967295,l=h+(c<<20&4294967295|c>>>12),c=a+(h^m&(l^h))+d[13]+2850285829&4294967295,a=l+(c<<5&4294967295|c>>>27),c=m+(l^h&(a^l))+d[2]+4243563512&4294967295,m=a+(c<<9&4294967295|c>>>23),c=h+(a^l&(m^a))+d[7]+1735328473&4294967295,h=m+(c<<14&4294967295|c>>>18),c=l+(m^a&(h^m))+d[12]+2368359562&4294967295,l=h+(c<<20&4294967295|c>>>12),c=a+(l^h^m)+d[5]+4294588738&4294967295,a=l+(c<<4&4294967295|c>>>28),c=m+(a^l^h)+d[8]+2272392833&4294967295,m=a+(c<<11&4294967295|c>>>21),c=h+(m^a^l)+d[11]+1839030562&4294967295,h=m+(c<<16&4294967295|c>>>16),c=l+(h^m^a)+d[14]+4259657740&4294967295,l=h+(c<<23&4294967295|c>>>9),c=a+(l^h^m)+d[1]+2763975236&4294967295,a=l+(c<<4&4294967295|c>>>28),c=m+(a^l^h)+d[4]+1272893353&4294967295,m=a+(c<<11&4294967295|c>>>21),c=h+(m^a^l)+d[7]+4139469664&4294967295,h=m+(c<<16&4294967295|c>>>16),c=l+(h^m^a)+d[10]+3200236656&4294967295,l=h+(c<<23&4294967295|c>>>9),c=a+(l^h^m)+d[13]+681279174&4294967295,a=l+(c<<4&4294967295|c>>>28),c=m+(a^l^h)+d[0]+3936430074&4294967295,m=a+(c<<11&4294967295|c>>>21),c=h+(m^a^l)+d[3]+3572445317&4294967295,h=m+(c<<16&4294967295|c>>>16),c=l+(h^m^a)+d[6]+76029189&4294967295,l=h+(c<<23&4294967295|c>>>9),c=a+(l^h^m)+d[9]+3654602809&4294967295,a=l+(c<<4&4294967295|c>>>28),c=m+(a^l^h)+d[12]+3873151461&4294967295,m=a+(c<<11&4294967295|c>>>21),c=h+(m^a^l)+d[15]+530742520&4294967295,h=m+(c<<16&4294967295|c>>>16),c=l+(h^m^a)+d[2]+3299628645&4294967295,l=h+(c<<23&4294967295|c>>>9),c=a+(h^(l|~m))+d[0]+4096336452&4294967295,a=l+(c<<6&4294967295|c>>>26),c=m+(l^(a|~h))+d[7]+1126891415&4294967295,m=a+(c<<10&4294967295|c>>>22),c=h+(a^(m|~l))+d[14]+2878612391&4294967295,h=m+(c<<15&4294967295|c>>>17),c=l+(m^(h|~a))+d[5]+4237533241&4294967295,l=h+(c<<21&4294967295|c>>>11),c=a+(h^(l|~m))+d[12]+1700485571&4294967295,a=l+(c<<6&4294967295|c>>>26),c=m+(l^(a|~h))+d[3]+2399980690&4294967295,m=a+(c<<10&4294967295|c>>>22),c=h+(a^(m|~l))+d[10]+4293915773&4294967295,h=m+(c<<15&4294967295|c>>>17),c=l+(m^(h|~a))+d[1]+2240044497&4294967295,l=h+(c<<21&4294967295|c>>>11),c=a+(h^(l|~m))+d[8]+1873313359&4294967295,a=l+(c<<6&4294967295|c>>>26),c=m+(l^(a|~h))+d[15]+4264355552&4294967295,m=a+(c<<10&4294967295|c>>>22),c=h+(a^(m|~l))+d[6]+2734768916&4294967295,h=m+(c<<15&4294967295|c>>>17),c=l+(m^(h|~a))+d[13]+1309151649&4294967295,l=h+(c<<21&4294967295|c>>>11),c=a+(h^(l|~m))+d[4]+4149444226&4294967295,a=l+(c<<6&4294967295|c>>>26),c=m+(l^(a|~h))+d[11]+3174756917&4294967295,m=a+(c<<10&4294967295|c>>>22),c=h+(a^(m|~l))+d[2]+718787259&4294967295,h=m+(c<<15&4294967295|c>>>17),c=l+(m^(h|~a))+d[9]+3951481745&4294967295,u.g[0]=u.g[0]+a&4294967295,u.g[1]=u.g[1]+(h+(c<<21&4294967295|c>>>11))&4294967295,u.g[2]=u.g[2]+h&4294967295,u.g[3]=u.g[3]+m&4294967295}r.prototype.v=function(u,a){a===void 0&&(a=u.length);const l=a-this.blockSize,d=this.C;let h=this.h,m=0;for(;m<a;){if(h==0)for(;m<=l;)s(this,u,m),m+=this.blockSize;if(typeof u=="string"){for(;m<a;)if(d[h++]=u.charCodeAt(m++),h==this.blockSize){s(this,d),h=0;break}}else for(;m<a;)if(d[h++]=u[m++],h==this.blockSize){s(this,d),h=0;break}}this.h=h,this.o+=a},r.prototype.A=function(){var u=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);u[0]=128;for(var a=1;a<u.length-8;++a)u[a]=0;a=this.o*8;for(var l=u.length-8;l<u.length;++l)u[l]=a&255,a/=256;for(this.v(u),u=Array(16),a=0,l=0;l<4;++l)for(let d=0;d<32;d+=8)u[a++]=this.g[l]>>>d&255;return u};function i(u,a){var l=f;return Object.prototype.hasOwnProperty.call(l,u)?l[u]:l[u]=a(u)}function o(u,a){this.h=a;const l=[];let d=!0;for(let h=u.length-1;h>=0;h--){const m=u[h]|0;d&&m==a||(l[h]=m,d=!1)}this.g=l}var f={};function p(u){return-128<=u&&u<128?i(u,function(a){return new o([a|0],a<0?-1:0)}):new o([u|0],u<0?-1:0)}function g(u){if(isNaN(u)||!isFinite(u))return w;if(u<0)return N(g(-u));const a=[];let l=1;for(let d=0;u>=l;d++)a[d]=u/l|0,l*=4294967296;return new o(a,0)}function b(u,a){if(u.length==0)throw Error("number format error: empty string");if(a=a||10,a<2||36<a)throw Error("radix out of range: "+a);if(u.charAt(0)=="-")return N(b(u.substring(1),a));if(u.indexOf("-")>=0)throw Error('number format error: interior "-" character');const l=g(Math.pow(a,8));let d=w;for(let m=0;m<u.length;m+=8){var h=Math.min(8,u.length-m);const c=parseInt(u.substring(m,m+h),a);h<8?(h=g(Math.pow(a,h)),d=d.j(h).add(g(c))):(d=d.j(l),d=d.add(g(c)))}return d}var w=p(0),v=p(1),B=p(16777216);n=o.prototype,n.m=function(){if(O(this))return-N(this).m();let u=0,a=1;for(let l=0;l<this.g.length;l++){const d=this.i(l);u+=(d>=0?d:4294967296+d)*a,a*=4294967296}return u},n.toString=function(u){if(u=u||10,u<2||36<u)throw Error("radix out of range: "+u);if(C(this))return"0";if(O(this))return"-"+N(this).toString(u);const a=g(Math.pow(u,6));var l=this;let d="";for(;;){const h=qt(l,a).g;l=zt(l,h.j(a));let m=((l.g.length>0?l.g[0]:l.h)>>>0).toString(u);if(l=h,C(l))return m+d;for(;m.length<6;)m="0"+m;d=m+d}},n.i=function(u){return u<0?0:u<this.g.length?this.g[u]:this.h};function C(u){if(u.h!=0)return!1;for(let a=0;a<u.g.length;a++)if(u.g[a]!=0)return!1;return!0}function O(u){return u.h==-1}n.l=function(u){return u=zt(this,u),O(u)?-1:C(u)?0:1};function N(u){const a=u.g.length,l=[];for(let d=0;d<a;d++)l[d]=~u.g[d];return new o(l,~u.h).add(v)}n.abs=function(){return O(this)?N(this):this},n.add=function(u){const a=Math.max(this.g.length,u.g.length),l=[];let d=0;for(let h=0;h<=a;h++){let m=d+(this.i(h)&65535)+(u.i(h)&65535),c=(m>>>16)+(this.i(h)>>>16)+(u.i(h)>>>16);d=c>>>16,m&=65535,c&=65535,l[h]=c<<16|m}return new o(l,l[l.length-1]&-2147483648?-1:0)};function zt(u,a){return u.add(N(a))}n.j=function(u){if(C(this)||C(u))return w;if(O(this))return O(u)?N(this).j(N(u)):N(N(this).j(u));if(O(u))return N(this.j(N(u)));if(this.l(B)<0&&u.l(B)<0)return g(this.m()*u.m());const a=this.g.length+u.g.length,l=[];for(var d=0;d<2*a;d++)l[d]=0;for(d=0;d<this.g.length;d++)for(let h=0;h<u.g.length;h++){const m=this.i(d)>>>16,c=this.i(d)&65535,at=u.i(h)>>>16,dn=u.i(h)&65535;l[2*d+2*h]+=c*dn,Ht(l,2*d+2*h),l[2*d+2*h+1]+=m*dn,Ht(l,2*d+2*h+1),l[2*d+2*h+1]+=c*at,Ht(l,2*d+2*h+1),l[2*d+2*h+2]+=m*at,Ht(l,2*d+2*h+2)}for(u=0;u<a;u++)l[u]=l[2*u+1]<<16|l[2*u];for(u=a;u<2*a;u++)l[u]=0;return new o(l,0)};function Ht(u,a){for(;(u[a]&65535)!=u[a];)u[a+1]+=u[a]>>>16,u[a]&=65535,a++}function vt(u,a){this.g=u,this.h=a}function qt(u,a){if(C(a))throw Error("division by zero");if(C(u))return new vt(w,w);if(O(u))return a=qt(N(u),a),new vt(N(a.g),N(a.h));if(O(a))return a=qt(u,N(a)),new vt(N(a.g),a.h);if(u.g.length>30){if(O(u)||O(a))throw Error("slowDivide_ only works with positive integers.");for(var l=v,d=a;d.l(u)<=0;)l=fn(l),d=fn(d);var h=pt(l,1),m=pt(d,1);for(d=pt(d,2),l=pt(l,2);!C(d);){var c=m.add(d);c.l(u)<=0&&(h=h.add(l),m=c),d=pt(d,1),l=pt(l,1)}return a=zt(u,h.j(a)),new vt(h,a)}for(h=w;u.l(a)>=0;){for(l=Math.max(1,Math.floor(u.m()/a.m())),d=Math.ceil(Math.log(l)/Math.LN2),d=d<=48?1:Math.pow(2,d-48),m=g(l),c=m.j(a);O(c)||c.l(u)>0;)l-=d,m=g(l),c=m.j(a);C(m)&&(m=v),h=h.add(m),u=zt(u,c)}return new vt(h,u)}n.B=function(u){return qt(this,u).h},n.and=function(u){const a=Math.max(this.g.length,u.g.length),l=[];for(let d=0;d<a;d++)l[d]=this.i(d)&u.i(d);return new o(l,this.h&u.h)},n.or=function(u){const a=Math.max(this.g.length,u.g.length),l=[];for(let d=0;d<a;d++)l[d]=this.i(d)|u.i(d);return new o(l,this.h|u.h)},n.xor=function(u){const a=Math.max(this.g.length,u.g.length),l=[];for(let d=0;d<a;d++)l[d]=this.i(d)^u.i(d);return new o(l,this.h^u.h)};function fn(u){const a=u.g.length+1,l=[];for(let d=0;d<a;d++)l[d]=u.i(d)<<1|u.i(d-1)>>>31;return new o(l,u.h)}function pt(u,a){const l=a>>5;a%=32;const d=u.g.length-l,h=[];for(let m=0;m<d;m++)h[m]=a>0?u.i(m+l)>>>a|u.i(m+l+1)<<32-a:u.i(m+l);return new o(h,u.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Li=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=g,o.fromString=b,fr=o}).apply(typeof Nn<"u"?Nn:typeof self<"u"?self:typeof window<"u"?window:{});function L(n,t,e,r){if(e==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof t=="function"?n!==t||!r:!t.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return e==="m"?r:e==="a"?r.call(n):r?r.value:t.get(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}j.UNAUTHENTICATED=new j(null),j.GOOGLE_CREDENTIALS=new j("google-credentials-uid"),j.FIRST_PARTY=new j("first-party-uid"),j.MOCK_USER=new j("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let At="13.5.0";function Ui(n){At=n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Et=new ir("@firebase/firestore");function ne(n,...t){if(Et.logLevel<=T.DEBUG){const e=t.map(Ke);Et.debug(`Firestore (${At}): ${n}`,...e)}}function We(n,...t){if(Et.logLevel<=T.ERROR){const e=t.map(Ke);Et.error(`Firestore (${At}): ${n}`,...e)}}function dr(n,...t){if(Et.logLevel<=T.WARN){const e=t.map(Ke);Et.warn(`Firestore (${At}): ${n}`,...e)}}function Ke(n){if(typeof n=="string")return n;try{return(function(e){return JSON.stringify(e)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D(n,t,e){let r="Unexpected state";typeof t=="string"?r=t:e=t,pr(n,r,e)}function pr(n,t,e){let r=`FIRESTORE (${At}) INTERNAL ASSERTION FAILED: ${t} (ID: ${n.toString(16)})`;if(e!==void 0)try{r+=" CONTEXT: "+JSON.stringify(e)}catch{r+=" CONTEXT: "+e}throw We(r),new Error(r)}function H(n,t,e,r){let s="Unexpected state";typeof e=="string"?s=e:r=e,n||pr(t,s,r)}function be(n,t){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable"};class _ extends wt{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mr{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Mi{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(j.UNAUTHENTICATED))}shutdown(){}}class $i{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}}class Bi{constructor(t){this.auth=null,t.onInit(e=>{this.auth=e})}getToken(){return this.auth?this.auth.getToken().then(t=>t?(H(typeof t.accessToken=="string",42297,{fe:t}),new mr(t.accessToken,new j(this.auth.getUid()))):null):Promise.resolve(null)}invalidateToken(){}start(t,e){}shutdown(){}}class ji{constructor(t,e,r){this.he=t,this.de=e,this.me=r,this.type="FirstParty",this.user=j.FIRST_PARTY,this.Ee=new Map}Ve(){return this.me?this.me():null}get headers(){this.Ee.set("X-Goog-AuthUser",this.he);const t=this.Ve();return t&&this.Ee.set("Authorization",t),this.de&&this.Ee.set("X-Goog-Iam-Authorization-Token",this.de),this.Ee}}class zi{constructor(t,e,r){this.he=t,this.de=e,this.me=r}getToken(){return Promise.resolve(new ji(this.he,this.de,this.me))}start(t,e){t.enqueueRetryable(()=>e(j.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Sn{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Hi{constructor(t,e){this.Te=e,this.appCheck=null,this.Ie=null,_i(t)&&t.settings.appCheckToken&&(this.Ie=t.settings.appCheckToken),e.onInit(r=>{this.appCheck=r})}getToken(){return this.Ie?Promise.resolve(new Sn(this.Ie)):this.appCheck?this.appCheck.getToken().then(t=>t?(H(typeof t.token=="string",3470,{tokenResult:t}),new Sn(t.token)):null):Promise.resolve(null)}invalidateToken(){}start(t,e){}shutdown(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qi{constructor(t,e,r,s,i,o,f,p,g,b,w,v,B){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=f,this.longPollingOptions=p,this.useFetchStreams=g,this.isUsingEmulator=b,this.apiKey=w,this._customHeaders=v,this.grpcFlowControlWindow=B}}const $e="(default)";class Ct{constructor(t,e){this.projectId=t,this.database=e||$e}static empty(){return new Ct("","")}get isDefaultDatabase(){return this.database===$e}isEqual(t){return t instanceof Ct&&t.projectId===this.projectId&&t.database===this.database}}function Gi(n,t){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new _(y.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ct(n.options.projectId,t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wi(n){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ki{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=Wi(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<e&&(r+=t.charAt(s[i]%62))}return r}}function x(n,t){return n<t?-1:n>t?1:0}function Ot(n,t){const e=Math.min(n.length,t.length);for(let r=0;r<e;r++){const s=n.charAt(r),i=t.charAt(r);if(s!==i)return Re(s)===Re(i)?x(s,i):Re(s)?1:-1}return x(n.length,t.length)}const Ji=55296,Yi=57343;function Re(n){const t=n.charCodeAt(0);return t>=Ji&&t<=Yi}function Xi(n,t,e){return n.length===t.length&&n.every((r,s)=>e(r,t[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xn="__name__";class Y{constructor(t,e,r){e===void 0?e=0:e>t.length&&D(637,{offset:e,range:t.length}),r===void 0?r=t.length-e:r>t.length-e&&D(1746,{length:r,range:t.length-e}),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return Y.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof Y?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const r=Math.min(t.length,e.length);for(let s=0;s<r;s++){const i=Y.compareSegments(t.get(s),e.get(s));if(i!==0)return i}return x(t.length,e.length)}static compareSegments(t,e){const r=Y.isNumericId(t),s=Y.isNumericId(e);return r&&!s?-1:!r&&s?1:r&&s?Y.extractNumericId(t).compare(Y.extractNumericId(e)):Ot(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return fr.fromString(t.substring(4,t.length-2))}}class R extends Y{construct(t,e,r){return new R(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const r of t){if(r.indexOf("//")>=0)throw new _(y.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);e.push(...r.split("/").filter(s=>s.length>0))}return new R(e)}static emptyPath(){return new R([])}}const Zi=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let bt=class mt extends Y{construct(t,e,r){return new mt(t,e,r)}static isValidIdentifier(t){return Zi.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),mt.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xn}static keyField(){return new mt([xn])}static fromServerFormat(t){const e=[];let r="",s=0;const i=()=>{if(r.length===0)throw new _(y.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(r),r=""};let o=!1;for(;s<t.length;){const f=t[s];if(f==="\\"){if(s+1===t.length)throw new _(y.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const p=t[s+1];if(p!=="\\"&&p!=="."&&p!=="`")throw new _(y.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=p,s+=2}else f==="`"?(o=!o,s++):f!=="."||o?(r+=f,s++):(i(),s++)}if(i(),o)throw new _(y.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new mt(e)}static emptyPath(){return new mt([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F{constructor(t){this.path=t}static fromPath(t){return new F(R.fromString(t))}static fromName(t){return new F(R.fromString(t).popFirst(5))}static empty(){return new F(R.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&R.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return R.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new F(new R(t.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gr(n,t,e){if(!e)throw new _(y.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${t}.`)}function Rn(n){if(!F.isDocumentKey(n))throw new _(y.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Dn(n){if(F.isDocumentKey(n))throw new _(y.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function yr(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function _e(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const t=(function(r){return r.constructor?r.constructor.name:null})(n);return t?`a custom ${t} object`:"an object"}}return typeof n=="function"?"a function":D(12329,{type:typeof n})}function Je(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new _(y.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=_e(n);throw new _(y.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function br(n){const t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Wt=null;function Qi(){return Wt===null?Wt=(function(){return 268435456+Math.round(2147483648*Math.random())})():Wt++,"0x"+Wt.toString(16)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function to(n){return n==null}function re(n){return n===0&&1/n==-1/0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const De="RestConnection",eo={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class no{get Ae(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const e=t.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Re=e+"://"+t.host,this.Pe=`projects/${r}/databases/${s}`,this.ye=this.databaseId.database===$e?`project_id=${r}`:`project_id=${r}&database_id=${s}`}be(t,e,r,s,i){const o=Qi(),f=this.we(t,e.toUriEncodedString());ne(De,`Sending RPC '${t}' ${o}:`,f,r);const p={"google-cloud-resource-prefix":this.Pe,"x-goog-request-params":this.ye};this.ge(p,s,i);const{host:g}=new URL(f),b=sr(g);return this.Fe(t,f,p,r,b).then(w=>(ne(De,`Received RPC '${t}' ${o}: `,w),w),w=>{throw dr(De,`RPC '${t}' ${o} failed with error: `,w,"url: ",f,"request:",r),w})}ve(t,e,r,s,i,o){return this.be(t,e,r,s,i)}ge(t,e,r){if(t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+At})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach((s,i)=>t[i]=s),r&&r.headers.forEach((s,i)=>t[i]=s),this.databaseInfo._customHeaders)for(const s of Object.keys(this.databaseInfo._customHeaders))t[s]=this.databaseInfo._customHeaders[s]}we(t,e){const r=eo[t];let s=`${this.Re}/v1/${e}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pn,A,k,yt,Be,Yt,Xt,Tt;function Cn(n){if(n===void 0)return We("RPC_ERROR","HTTP error has no status"),y.UNKNOWN;switch(n){case 200:return y.OK;case 400:return y.FAILED_PRECONDITION;case 401:return y.UNAUTHENTICATED;case 403:return y.PERMISSION_DENIED;case 404:return y.NOT_FOUND;case 409:return y.ABORTED;case 416:return y.OUT_OF_RANGE;case 429:return y.RESOURCE_EXHAUSTED;case 499:return y.CANCELLED;case 500:return y.UNKNOWN;case 501:return y.UNIMPLEMENTED;case 503:return y.UNAVAILABLE;case 504:return y.DEADLINE_EXCEEDED;default:return n>=200&&n<300?y.OK:n>=400&&n<500?y.FAILED_PRECONDITION:n>=500&&n<600?y.INTERNAL:y.UNKNOWN}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(A=Pn||(Pn={}))[A.OK=0]="OK",A[A.CANCELLED=1]="CANCELLED",A[A.UNKNOWN=2]="UNKNOWN",A[A.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",A[A.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",A[A.NOT_FOUND=5]="NOT_FOUND",A[A.ALREADY_EXISTS=6]="ALREADY_EXISTS",A[A.PERMISSION_DENIED=7]="PERMISSION_DENIED",A[A.UNAUTHENTICATED=16]="UNAUTHENTICATED",A[A.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",A[A.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",A[A.ABORTED=10]="ABORTED",A[A.OUT_OF_RANGE=11]="OUT_OF_RANGE",A[A.UNIMPLEMENTED=12]="UNIMPLEMENTED",A[A.INTERNAL=13]="INTERNAL",A[A.UNAVAILABLE=14]="UNAVAILABLE",A[A.DATA_LOSS=15]="DATA_LOSS";class ro extends no{xe(t,e){throw new Error("Not supported by FetchConnection")}async Fe(t,e,r,s,i){const o=JSON.stringify(s);let f;try{const p={method:"POST",headers:r,body:o};i&&(p.credentials="include"),f=await fetch(e,p)}catch(p){const g=p,b=g?.message,w=g?.cause?String(g.cause):void 0,v=(b&&w?`${b} (${w})`:b??w)??g?.statusText??String(p);throw new _(Cn(g?.status),`Request failed with error: ${v}`)}if(!f.ok){let p=await f.json();Array.isArray(p)&&(p=p[0]);const g=p?.error?.message;throw new _(Cn(f.status),`Request failed with error: ${g??f.statusText}`)}return f.json()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class so extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W{constructor(t){this.binaryString=t}static fromBase64String(t){const e=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new so("Invalid base64 string: "+i):i}})(t);return new W(e)}static fromUint8Array(t){const e=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(t);return new W(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(e){return btoa(e)})(this.binaryString)}toUint8Array(){return(function(e){const r=new Uint8Array(e.length);for(let s=0;s<e.length;s++)r[s]=e.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return x(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}function kt(n){let t=0;for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function Ee(n,t){for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}W.EMPTY_BYTE_STRING=new W("");/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I{constructor(){this.exponent=0,this.De=0n,this.Ne=0n,this.Se=new Array(4).fill(0n),this.Ce=new Array(6).fill(0n),this.Be=new Array(6).fill(0n),this.Qe=new Array(6).fill(0n),this.Oe=new Array(12).fill(0n)}static Me(t,e){let r=new I;return r.parse(t,e),r}parse(t,e){e+=t.length-1,this.exponent=0,this.De=0n,this.Ne=0n;let r=this.Qe,s=this.qe(t,r);if(s==0&&this.isEmpty(r)||(e+=s)<I.Le)return;if(e>I.Ue)return void(this.exponent=Number(I.$e));let i=this.ke(e,r);this.je(e,i,r)}qe(t,e){for(let i=0;i<6;i++)e[i]=0n;let r=0;for(;r<t.length&&t[r]==0;)r+=1;if(r==t.length)return 0;let s=-r;if(t.length-r>I.Ke){let i=t[I.Ke]>=5,o=new Array(I.Ke).fill(0);for(let f=0;f<I.Ke;f++)o[f]=t[f+r];i&&(s+=this.ze(o)),t=o,r=0}for(let i=t.length-1;i>=r;i--)e[0]|=BigInt(t[i])<<32n,this.We(e);return s}We(t){let e=t.length;for(let r=0;r<e;r++){let s=t[r]%10n;t[r]=t[r]/10n,r+1<e&&(t[r+1]+=s<<32n)}}isEmpty(t){for(let e=0;e<t.length;e++)if(t[e]!=0n)return!1;return!0}ze(t){for(let e=t.length-1;e>=0;e--){if(t[e]!=9)return t[e]=t[e]+1,0;t[e]=0}return t[0]=1,1}ke(t,e){let r=e[0]<<31n|e[1]>>1n,s=Number(r)/I.Ge;return Math.floor(Number(t)*I.Je+this.log2(s))}log2(t){return I.He*Math.log(t)}je(t,e,r){let s=this.Se;this.Ye(-e,s);let i=this.Oe;this.Xe(r,s,i),this.Ze(i),BigInt(s[0])!=BigInt(-t)&&this.Ze(i),e+=this.et(i),(e+=I.tt)<=0||(e+=this.rt(i),BigInt(e)>=I.$e?this.exponent=Number(I.$e):(this.exponent=Number(e),this.De=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.Ne=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}Ye(t,e){if(t==0)return void this.nt(I.it[0],e);let r=I.it;t<0&&(t=-t,r=I.st);let s=I.ot,i=32,o=!0;for(;t>0;)t>=s&&(o?(this.nt(r[i],e),o=!1):this.ut(e,r[i],e),t-=s),i-=1,s*=.5}nt(t,e){for(let r=0;r<e.length;r++)e[r]=t[r]}ut(t,e,r){this._t(t,e,this.Oe);let s=this.ct(this.Oe);this.lt(this.Oe,r),r[0]=t[0]+e[0]+BigInt(s)}_t(t,e,r){for(let s=0;s<r.length;s++)r[s]=0n;this.ft(t,this.Ce),this.ft(e,this.Be);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.Ce[s]*this.Be[i];r[i+s+1]=r[i+s+1]+(o&I.ht)&0xffffffffffffffffn,r[i+s]=r[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)r[s-1]=r[s-1]+(r[s]>>32n)&0xffffffffffffffffn,r[s]&=I.ht}ct(t){let e=0;for(;this.dt(t);)this.Ze(t),e-=1;return e}dt(t){if(t[0]<0x19999999n)return!0;if(t[0]>0x19999999n)return!1;for(let e=1;e<t.length;e++){if(t[e]<0x99999999n)return!0;if(t[e]>0x99999999n)return!1}return!1}Xe(t,e,r){for(let o=0;o<r.length;o++)r[o]=0n;let s=this.Be;this.ft(e,s);let i=t.length;for(let o=i-1;o>=0;o--)for(let f=i-1;f>=0;f--){let p=t[o]*s[f];r[f+o+1]=r[f+o+1]+(p&I.ht)&0xffffffffffffffffn,r[f+o]=r[f+o]+(p>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=I.ht}Ze(t){let e=t.length-1;t[0]&=I.ht,t[e]*=10n;for(let r=e-1;r>=0;r--)t[r]=10n*t[r]+(t[r+1]>>32n)&0xffffffffffffffffn,t[r+1]&=I.ht}et(t){let e=31-I.Et(t[0]);return e!=0&&this.Vt(t,e),e}rt(t){return this.Tt(t,5,100n),this.Tt(t,4,0x80000000n),(t[0]&I.It<<1n)!=0n?(this.Vt(t,1),1):0}lt(t,e){e[1]=(t[0]<<32n)+t[1],e[2]=(t[2]<<32n)+t[3],e[3]=(t[4]<<32n)+t[5]}ft(t,e){e[0]=t[1]>>32n,e[1]=t[1]&I.ht,e[2]=t[2]>>32n,e[3]=t[2]&I.ht,e[4]=t[3]>>32n,e[5]=t[3]&I.ht}Vt(t,e){let r=t.length-1,s=BigInt(32-Math.abs(e));if(e>0){let i=BigInt(e);for(let o=r+1-1;o>=1;o--)t[o]=t[o]>>i|t[o-1]<<s&I.ht;t[0]=t[0]>>i}else if(e<0){let i=BigInt(-e);t[0]=0xffffffffffffffffn&(t[0]<<i|t[1]>>s);for(let o=1;o<r;o++)t[o]=0xffffffffffffffffn&(t[o]<<i&I.ht|t[o+1]>>s);t[r]=t[r]<<i&I.ht}}Tt(t,e,r){let s=e;t[s]=t[s]+r&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(t[i]&I.It)!=0n;i--)t[i]&=I.ht,t[i-1]+=1n}static Et(t){let e=Number(t>>32n);return e==0?32+Math.clz32(Number(BigInt.asUintN(32,t))):Math.clz32(e)}}I.Ke=59,I.Ue=646456993,I.Le=-646457032,I.Ge=0xccccccccccccd00,I.At=0x8000000000000000n,I.ot=2147483648,I.ht=0x00000000ffffffffn,I.It=0xffffffff00000000n,I.Je=Math.log(10)/Math.log(2),I.He=1/Math.log(2),I.tt=2147483647,I.$e=0xffffffffn,I.it=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],I.st=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];class E{constructor(t,e,r,s){this.negative=t,this.Rt=e,this.De=r,this.Ne=s}exponent(){return this.Rt-I.tt}Pt(){return this.Rt===0&&this.De===0n&&this.Ne===0n}yt(){return this.Rt===L(E,k,"f",yt)&&this.De===0n&&this.Ne===0n}isNaN(){return this.Rt===L(E,k,"f",yt)&&!(this.De===0n&&this.Ne===0n)}compareTo(t){if(this.isNaN())return t.isNaN()?0:1;if(t.isNaN())return-1;let e,r;if(this.negative){if(!t.negative)return-1;e=1,r=-1}else{if(t.negative)return 1;e=-1,r=1}return this.Rt<t.Rt?e:this.Rt>t.Rt?r:this.De<t.De?e:this.De>t.De?r:this.Ne<t.Ne?e:this.Ne>t.Ne?r:0}debug(){return(this.negative?"+":"-")+L(E,k,"m",Be).call(E,this.De)+L(E,k,"m",Be).call(E,this.Ne)+"*2^"+this.exponent()}static fromNumber(t){if(isNaN(t))return E.NaN;if(!isFinite(t))return t<0?E.bt:E.wt;if(t===0)return Math.sign(1/t)>0?E.gt:E.Ft;const e=new DataView(new ArrayBuffer(8));e.setFloat64(0,t);const r=e.getBigUint64(0);let s=BigInt.asUintN(64,r<<12n),i=2047&Number(r>>52n);if(i===0){const o=I.Et(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new E(t<0,L(E,k,"m",Tt).call(E,i-1023),s,0n)}static fromString(t){if(t==="NaN")return E.NaN;if(t==="-Infinity")return E.bt;if(t==="Infinity"||t==="+Infinity")return E.wt;const e=new Array(t.length).fill(0);let r=0,s=0,i=0,o=!1;for(t[r]==="-"?(o=!0,r++):t[r]==="+"&&r++;L(E,k,"m",Yt).call(E,t,r);)e[s++]=L(E,k,"m",Xt).call(E,t,r++);if(t[r]==="."){const p=++r;for(;L(E,k,"m",Yt).call(E,t,r);)e[s++]=L(E,k,"m",Xt).call(E,t,r++);i=p-r}if(t[r]==="e"||t[r]==="E"){let p=0;r++;let g=1;t[r]==="-"?(g=-1,r++):t[r]==="+"&&r++;const b=r;for(;L(E,k,"m",Yt).call(E,t,r);)if(p=10*p+L(E,k,"m",Xt).call(E,t,r++),r-b>9)throw new Error("Exponent too large "+t);if(r===b)throw new Error("Invalid number "+t);i+=p*g}if(s===0||r!==t.length)throw new Error("Invalid number "+t);const f=I.Me(e.slice(0,s),i);return new E(o,f.exponent,f.De,f.Ne)}}k=E,Be=function(t){return t.toString(16).padStart(16,"0")},Yt=function(t,e){const r=t.codePointAt(e);return r!==void 0&&r>=48&&r<=57},Xt=function(t,e){return t.codePointAt(e)-48},Tt=function(t){return t+I.tt},yt={value:Number(I.$e)},E.gt=new E(!1,0,0n,0n),E.Ft=new E(!0,0,0n,0n),E.NaN=new E(!1,L(E,k,"f",yt),1n<<63n,0n),E.bt=new E(!0,L(E,k,"f",yt),0n,0n),E.wt=new E(!1,L(E,k,"f",yt),0n,0n),new E(!0,L(E,k,"m",Tt).call(E,63),0n,0n),new E(!1,L(E,k,"m",Tt).call(E,0),0n,0n),new E(!0,L(E,k,"m",Tt).call(E,0),0n,0n);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const io=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ut(n){if(H(!!n,39018),typeof n=="string"){let t=0;const e=io.exec(n);if(H(!!e,46558,{timestamp:n}),e[1]){let s=e[1];s=(s+"000000000").substr(0,9),t=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:$(n.seconds),nanos:$(n.nanos)}}function $(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function se(n){return typeof n=="string"?W.fromBase64String(n):W.fromUint8Array(n)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q(n,t){const e={typeString:n};return t&&(e.value=t),e}function $t(n,t){if(!yr(n))throw new _(y.INVALID_ARGUMENT,"JSON must be an object");let e;for(const r in t)if(t[r]){const s=t[r].typeString,i="value"in t[r]?{value:t[r].value}:void 0,o=t[r].optional;if(!(r in n)){if(o)continue;e=`JSON missing required field: '${r}'`;break}const f=n[r];if(s&&typeof f!==s){e=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&f!==i.value){e=`Expected '${r}' field to equal '${i.value}'`;break}}if(e)throw new _(y.INVALID_ARGUMENT,e);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const On=-62135596800,kn=1e6;class S{static now(){return S.fromMillis(Date.now())}static fromDate(t){return S.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),r=Math.floor((t-1e3*e)*kn);return new S(e,r)}static fromInstant(t){if(!t||typeof t.vt!="bigint")throw new _(y.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return S._fromEpochNanoseconds(t.vt)}static _fromEpochNanoseconds(t){let e,r;if(t>=0n)e=Number(t/1000000000n),r=Number(t%1000000000n);else{const s=t%1000000000n;s===0n?(e=Number(t/1000000000n),r=0):(e=Number(t/1000000000n-1n),r=Number(s+1000000000n))}return new S(e,r)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new _(y.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new _(y.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<On)throw new _(y.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new _(y.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/kn}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new _(y.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const t=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(t)}_compareTo(t){return this.seconds===t.seconds?x(this.nanoseconds,t.nanoseconds):x(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:S._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if($t(t,S._jsonSchema))return new S(t.seconds,t.nanoseconds)}valueOf(){const t=this.seconds-On;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}S._jsonSchemaVersion="firestore/timestamp/1.0",S._jsonSchema={type:q("string",S._jsonSchemaVersion),seconds:q("number"),nanoseconds:q("number")};function oo(n){return(n?.mapValue?.fields||{}).__type__?.stringValue==="server_timestamp"}function _r(n){const t=n.mapValue.fields.__previous_value__;return oo(t)?_r(t):t}function Ft(n){const t=ut(n.mapValue.fields.__local_write_time__.timestampValue);return new S(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Er="__type__",Ir="__vector__",ie="value",ao="server_timestamp",wr="__min__",Ye="__max__",st="__regex__",oe="pattern",ae="options",Lt="__oid__",Bt="__int__",It="__decimal128__",lt="__request_timestamp__",ce="seconds",le="increment",Ie="__binary__",Kt={};var V,G;(G=V||(V={})).xt="regexValue",G.Dt="bsonObjectIdValue",G.Nt="int32Value",G.St="decimal128Value",G.Ct="bsonTimestampValue",G.Bt="bsonBinaryValue",G.Qt="minKeyValue",G.Ot="maxKeyValue",G.Mt="maxValue",G.qt="vectorValue",G.Lt="serverTimestampValue",G.Ut="regularMapValue";const Fn={[Ir]:V.qt,[Ye]:V.Mt,[ao]:V.Lt},Ar={[st]:V.xt,[Lt]:V.Dt,[Bt]:V.Nt,[It]:V.St,[lt]:V.Ct,[Ie]:V.Bt,[wr]:V.Qt,[Ye]:V.Ot};function ht(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return D(28295,{value:n});switch((function(r){if(!r.mapValue?.fields)return V.Ut;const s=r.mapValue.fields,i=s[Er]?.stringValue;if(i&&Fn[i])return Fn[i];if(kt(s)===1){const o=Object.keys(s);return Ar[o[0]]??V.Ut}return V.Ut})(n)){case V.Lt:return 6;case V.Mt:return 9007199254740991;case V.qt:return 14;case V.xt:return 12;case V.Dt:return 10;case V.Nt:case V.St:return 3;case V.Ct:return 5;case V.Bt:return 8;case V.Qt:return 1;case V.Ot:return 16;default:return 15}}function ue(n,t,e){if(n===t)return!0;const r=ht(n);if(r!==ht(t))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===t.booleanValue;case 6:return Ft(n).isEqual(Ft(t));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;const f=ut(i.timestampValue),p=ut(o.timestampValue);return f.seconds===p.seconds&&f.nanos===p.nanos})(n,t);case 7:return n.stringValue===t.stringValue;case 8:return(function(i,o){return Nr(i,o)===0})(n,t);case 9:return n.referenceValue===t.referenceValue;case 11:return(function(i,o){return $(i.geoPointValue.latitude)===$(o.geoPointValue.latitude)&&$(i.geoPointValue.longitude)===$(o.geoPointValue.longitude)})(n,t);case 3:return(function(i,o,f){if(ft(i)&&ft(o))return Tr(i,o)===0;if("integerValue"in i&&"integerValue"in o||fe(i)&&fe(o))return Mt(i)===Mt(o);let p,g;return!("doubleValue"in i)||!("doubleValue"in o)?!1:(p=$(i.doubleValue),g=$(o.doubleValue),p===g?re(p)===re(g):!!(f===void 0||f.kt)&&isNaN(p)&&isNaN(g))})(n,t,e);case 13:return Xi(n.arrayValue.values||[],t.arrayValue.values||[],(s,i)=>ue(s,i,e));case 14:case 15:return(function(i,o,f){const p=i.mapValue.fields||{},g=o.mapValue.fields||{};if(kt(p)!==kt(g))return!1;for(const b in p)if(p.hasOwnProperty(b)&&(g[b]===void 0||!ue(p[b],g[b],f)))return!1;return!0})(n,t,e);case 5:return Vr(n,t)===0;case 12:return Sr(n,t)===0;case 10:return xr(n,t)===0;default:return D(52216,{left:n})}}function Ut(n,t){return(n.values||[]).find(e=>ue(e,t))!==void 0}function he(n,t){if(n===t)return 0;const e=ht(n),r=ht(t);if(e!==r)return x(e,r);switch(e){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return x(n.booleanValue,t.booleanValue);case 3:return je(n,t);case 4:return Un(n.timestampValue,t.timestampValue);case 6:return Un(Ft(n),Ft(t));case 7:return Ot(n.stringValue,t.stringValue);case 8:return Nr(n,t);case 9:return(function(i,o){const f=i.split("/"),p=o.split("/");for(let g=0;g<f.length&&g<p.length;g++){const b=x(f[g],p[g]);if(b!==0)return b}return x(f.length,p.length)})(n.referenceValue,t.referenceValue);case 11:return(function(i,o){const f=x($(i.latitude),$(o.latitude));return f!==0?f:x($(i.longitude),$(o.longitude))})(n.geoPointValue,t.geoPointValue);case 13:return Mn(n.arrayValue,t.arrayValue);case 14:return(function(i,o){const f=i.fields||{},p=o.fields||{},g=f[ie]?.arrayValue,b=p[ie]?.arrayValue,w=x(g?.values?.length||0,b?.values?.length||0);return w!==0?w:Mn(g,b)})(n.mapValue,t.mapValue);case 15:return(function(i,o){if(i===Kt&&o===Kt)return 0;if(i===Kt)return 1;if(o===Kt)return-1;const f=i.fields||{},p=Object.keys(f),g=o.fields||{},b=Object.keys(g);p.sort(),b.sort();for(let w=0;w<p.length&&w<b.length;++w){const v=Ot(p[w],b[w]);if(v!==0)return v;const B=he(f[p[w]],g[b[w]]);if(B!==0)return B}return x(p.length,b.length)})(n.mapValue,t.mapValue);case 5:return Vr(n,t);case 12:return Sr(n,t);case 10:return xr(n,t);default:throw D(23264,{jt:e})}}function Mt(n){let t;return t=fe(n)?n.mapValue.fields[Bt].integerValue:n.integerValue||n.doubleValue,$(t)}function vr(n){return n.mapValue.fields[It].stringValue}function je(n,t){if(ft(n)||ft(t))return Tr(n,t);const e=Mt(n),r=Mt(t);return isNaN(e)?isNaN(r)?0:-1:isNaN(r)?1:x(e,r)}function Tr(n,t){const e=Ln(n),r=Ln(t);return e.Pt()&&r.Pt()?0:e.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:e.compareTo(r)}function Ln(n){return ft(n)?E.fromString(vr(n)):E.fromNumber(Mt(n))}function Un(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return x(n,t);const e=ut(n),r=ut(t),s=x(e.seconds,r.seconds);return s!==0?s:x(e.nanos,r.nanos)}function Mn(n,t){const e=n.values||[],r=t.values||[];for(let s=0;s<e.length&&s<r.length;++s){const i=he(e[s],r[s]);if(i!==void 0&&i!==0)return i}return x(e.length,r.length)}function Vr(n,t){const e=n.mapValue.fields?.[lt].mapValue?.fields?.[ce],r=t.mapValue.fields?.[lt].mapValue?.fields?.[ce],s=n.mapValue.fields?.[lt].mapValue?.fields?.[le],i=t.mapValue.fields?.[lt].mapValue?.fields?.[le],o=je(e,r);return o!==0?o:je(s,i)}function $n(n){if("bytesValue"in n)return{subtype:0,bytes:se(n.bytesValue)};const t=n.mapValue?.fields,e=t?.[Ie],r=e?.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");const s=se(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");const i=s[0],o=s.slice(1);return{subtype:i,bytes:W.fromUint8Array(o)}}function Nr(n,t){const e=$n(n),r=$n(t);return e.subtype!==r.subtype?e.subtype<r.subtype?-1:1:e.bytes.compareTo(r.bytes)}function Sr(n,t){const e=n.mapValue.fields,r=e?.[st]?.mapValue?.fields?.[oe]?.stringValue??"",s=e?.[st]?.mapValue?.fields?.[ae]?.stringValue??"",i=t.mapValue.fields,o=i?.[st]?.mapValue?.fields?.[oe]?.stringValue??"",f=i?.[st]?.mapValue?.fields?.[ae]?.stringValue??"",p=Ot(r,o);return p!==0?p:x(s,f)}function xr(n,t){return Ot(n.mapValue.fields?.[Lt]?.stringValue??"",t.mapValue.fields?.[Lt]?.stringValue??"")}function Bn(n,t){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${t.path.canonicalString()}`}}function ft(n){if(!n.mapValue?.fields)return!1;const t=n.mapValue.fields;return kt(t)===1&&t[It]&&!!t[It].stringValue}function fe(n){if(!n.mapValue?.fields)return!1;const t=n.mapValue.fields;return kt(t)===1&&t[Bt]?.integerValue!==void 0}function Rr(n){return!!n&&"arrayValue"in n}function jn(n){return!!n&&"nullValue"in n}function zn(n){return!(!(function(e){return!!e&&"doubleValue"in e})(n)||!isNaN(Number(n.doubleValue)))||!(!ft(n)||vr(n)!=="NaN")}function Pe(n){return!!n&&"mapValue"in n}function Nt(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const t={mapValue:{fields:{}}};return Ee(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=Nt(r)),t}if(n.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=Nt(n.arrayValue.values[e]);return t}return{...n}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Set(Object.values(Ar));class Hn{constructor(t,e){this.position=t,this.inclusive=e}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dr{}class J extends Dr{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new co(t,e,r):e==="array-contains"?new ho(t,r):e==="in"?new fo(t,r):e==="not-in"?new po(t,r):e==="array-contains-any"?new mo(t,r):new J(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new lo(t,r):new uo(t,r)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(he(e,this.value)):e!==null&&ht(this.value)===ht(e)&&this.matchesComparison(he(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return D(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class jt extends Dr{constructor(t,e){super(),this.filters=t,this.op=e,this.Kt=null}static create(t,e){return new jt(t,e)}matches(t){return(function(r){return r.op==="and"})(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.Kt!==null||(this.Kt=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.Kt}getFilters(){return Object.assign([],this.filters)}}class co extends J{constructor(t,e,r){super(t,e,r),this.key=F.fromName(r.referenceValue)}matches(t){const e=F.comparator(t.key,this.key);return this.matchesComparison(e)}}class lo extends J{constructor(t,e){super(t,"in",e),this.keys=Pr("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}}class uo extends J{constructor(t,e){super(t,"not-in",e),this.keys=Pr("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}}function Pr(n,t){return(t.arrayValue?.values||[]).map(e=>F.fromName(e.referenceValue))}class ho extends J{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return Rr(e)&&Ut(e.arrayValue,this.value)}}class fo extends J{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&Ut(this.value.arrayValue,e)}}class po extends J{constructor(t,e){super(t,"not-in",e)}matches(t){if(Ut(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!Ut(this.value.arrayValue,e)}}class mo extends J{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!Rr(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>Ut(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class de{constructor(t,e="asc"){this.field=t,this.dir=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{static fromTimestamp(t){return new U(t)}static min(){return new U(new S(0,0))}static max(){return new U(new S(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pe{constructor(t,e){this.comparator=t,this.root=e||M.EMPTY}insert(t,e){return new pe(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,M.BLACK,null,null))}remove(t){return new pe(this.comparator,this.root.remove(t,this.comparator).copy(null,null,M.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(t,r.key);if(s===0)return e+r.left.size;s<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){const t=[];return this.inorderTraversal((e,r)=>(t.push(`${e}:${r}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new Jt(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new Jt(this.root,t,this.comparator,!1)}getReverseIterator(){return new Jt(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new Jt(this.root,t,this.comparator,!0)}}class Jt{constructor(t,e,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!t.isEmpty();)if(i=e?r(t.key,e):1,e&&s&&(i*=-1),i<0)t=this.isReverse?t.left:t.right;else{if(i===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class M{constructor(t,e,r,s,i){this.key=t,this.value=e,this.color=r??M.RED,this.left=s??M.EMPTY,this.right=i??M.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,s,i){return new M(t??this.key,e??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let s=this;const i=r(t,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(t,e,r),null):i===0?s.copy(null,e,null,null,null):s.copy(null,null,null,null,s.right.insert(t,e,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return M.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,s=this;if(e(t,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(t,e),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),e(t,s.key)===0){if(s.right.isEmpty())return M.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(t,e))}return s.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,M.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,M.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw D(43730,{key:this.key,value:this.value});if(this.right.isRed())throw D(14113,{key:this.key,value:this.value});const t=this.left.check();if(t!==this.right.check())throw D(27949);return t+(this.isRed()?0:1)}}M.EMPTY=null,M.RED=!0,M.BLACK=!1;M.EMPTY=new class{constructor(){this.size=0}get key(){throw D(57766)}get value(){throw D(16141)}get color(){throw D(16727)}get left(){throw D(29726)}get right(){throw D(36894)}copy(t,e,r,s,i){return this}insert(t,e,r){return new M(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class me{constructor(t){this.comparator=t,this.data=new pe(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){const r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,t[1])>=0)return;e(s.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new qn(this.data.getIterator())}getIteratorFrom(t){return new qn(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof me)||this.size!==t.size)return!1;const e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){const s=e.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(e=>{t.push(e)}),t}toString(){const t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){const e=new me(this.comparator);return e.data=t,e}}class qn{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(t){this.value=t}static empty(){return new Z({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Pe(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=Nt(e)}setAll(t){let e=bt.emptyPath(),r={},s=[];t.forEach((o,f)=>{if(!e.isImmediateParentOf(f)){const p=this.getFieldsMap(e);this.applyChanges(p,r,s),r={},s=[],e=f.popLast()}o?r[f.lastSegment()]=Nt(o):s.push(f.lastSegment())});const i=this.getFieldsMap(e);this.applyChanges(i,r,s)}delete(t){const e=this.field(t.popLast());Pe(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return ue(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let s=e.mapValue.fields[t.get(r)];Pe(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=s),e=s}return e.mapValue.fields}applyChanges(t,e,r){Ee(e,(s,i)=>t[s]=i);for(const s of r)delete t[s]}clone(){return new Z(Nt(this.value))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X{constructor(t,e,r,s,i,o,f){this.key=t,this.documentType=e,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=f}static newInvalidDocument(t){return new X(t,0,U.min(),U.min(),U.min(),Z.empty(),0)}static newFoundDocument(t,e,r,s){return new X(t,1,e,U.min(),r,s,0)}static newNoDocument(t,e){return new X(t,2,e,U.min(),U.min(),Z.empty(),0)}static newUnknownDocument(t,e){return new X(t,3,e,U.min(),U.min(),Z.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(U.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Z.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Z.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=U.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof X&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new X(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class go{constructor(t,e=null,r=[],s=[],i=null,o=null,f=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=f,this.zt=null}}function Gn(n,t=null,e=[],r=[],s=null,i=null,o=null){return new go(n,t,e,r,s,i,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xe{constructor(t,e=null,r=[],s=[],i=null,o="F",f=null,p=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=f,this.endAt=p,this.Wt=null,this.Gt=null,this.Jt=null,this.startAt,this.endAt}}function yo(n){return n.collectionGroup!==null}function bo(n){const t=be(n);if(t.Wt===null){t.Wt=[];const e=new Set;for(const i of t.explicitOrderBy)t.Wt.push(i),e.add(i.field.canonicalString());const r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(o){let f=new me(bt.comparator);return o.filters.forEach(p=>{p.getFlattenedFilters().forEach(g=>{g.isInequality()&&(f=f.add(g.field))})}),f})(t).forEach(i=>{e.has(i.canonicalString())||i.isKeyField()||t.Wt.push(new de(i,r))}),e.has(bt.keyField().canonicalString())||t.Wt.push(new de(bt.keyField(),r))}return t.Wt}function _o(n){const t=be(n);return t.Gt||(t.Gt=Eo(t,bo(n))),t.Gt}function Eo(n,t){if(n.limitType==="F")return Gn(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new de(s.field,i)});const e=n.endAt?new Hn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Hn(n.startAt.position,n.startAt.inclusive):null;return Gn(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}function ze(n,t){const e=n.filters.concat([t]);return new Xe(n.path,n.collectionGroup,n.explicitOrderBy.slice(),e,n.limit,n.limitType,n.startAt,n.endAt)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cr(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:re(t)?"-0":t}}function Zt(n){return{integerValue:""+n}}function Io(n,t,e){return(function(s){return typeof s=="number"&&Number.isInteger(s)&&!re(s)&&s<=Number.MAX_SAFE_INTEGER&&s>=Number.MIN_SAFE_INTEGER})(t)?Zt(t):Cr(n,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wo={asc:"ASCENDING",desc:"DESCENDING"},Ao={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},vo={and:"AND",or:"OR"};class To{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function Ce(n,t){return n.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Wn(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function St(n){return H(!!n,49232),U.fromTimestamp((function(e){const r=ut(e);return new S(r.seconds,r.nanos)})(n))}function Ze(n,t){return He(n,t).canonicalString()}function He(n,t){const e=(function(s){return new R(["projects",s.projectId,"databases",s.database])})(n).child("documents");return t===void 0?e:e.child(t)}function Vo(n,t){return Ze(n.databaseId,t.path)}function qe(n,t){const e=(function(s){const i=R.fromString(s);return H(kr(i),10190,{key:i.toString()}),i})(t);if(e.get(1)!==n.databaseId.projectId)throw new _(y.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+n.databaseId.projectId);if(e.get(3)!==n.databaseId.database)throw new _(y.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+n.databaseId.database);return new F((function(s){return H(s.length>4&&s.get(4)==="documents",29091,{key:s.toString()}),s.popFirst(5)})(e))}function No(n,t){return"found"in t?(function(r,s){H(!!s.found,43571),s.found.name,s.found.updateTime;const i=qe(r,s.found.name),o=St(s.found.updateTime),f=s.found.createTime?St(s.found.createTime):U.min(),p=new Z({mapValue:{fields:s.found.fields}});return X.newFoundDocument(i,o,f,p)})(n,t):"missing"in t?(function(r,s){H(!!s.missing,3894),H(!!s.readTime,22933);const i=qe(r,s.missing),o=St(s.readTime);return X.newNoDocument(i,o)})(n,t):D(7234,{result:t})}function So(n,t){const e={structuredQuery:{}},r=t.path;let s;t.collectionGroup!==null?(s=r,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(s=r.popLast(),e.structuredQuery.from=[{collectionId:r.lastSegment()}]),e.parent=(function(g,b){return Ze(g.databaseId,b)})(n,s);const i=(function(g){if(g.length!==0)return Or(jt.create(g,"and"))})(t.filters);i&&(e.structuredQuery.where=i);const o=(function(g){if(g.length!==0)return g.map(b=>(function(v){return{field:gt(v.field),direction:xo(v.dir)}})(b))})(t.orderBy);o&&(e.structuredQuery.orderBy=o);const f=(function(g,b){return g.useProto3Json||to(b)?b:{value:b}})(n,t.limit);return f!==null&&(e.structuredQuery.limit=f),t.startAt&&(e.structuredQuery.startAt=(function(g){return{before:g.inclusive,values:g.position}})(t.startAt)),t.endAt&&(e.structuredQuery.endAt=(function(g){return{before:!g.inclusive,values:g.position}})(t.endAt)),{Xt:e,parent:s}}function xo(n){return wo[n]}function Ro(n){return Ao[n]}function Do(n){return vo[n]}function gt(n){return{fieldPath:n.canonicalString()}}function Or(n){return n instanceof J?(function(e){if(e.op==="=="){if(zn(e.value))return{unaryFilter:{field:gt(e.field),op:"IS_NAN"}};if(jn(e.value))return{unaryFilter:{field:gt(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(zn(e.value))return{unaryFilter:{field:gt(e.field),op:"IS_NOT_NAN"}};if(jn(e.value))return{unaryFilter:{field:gt(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:gt(e.field),op:Ro(e.op),value:e.value}}})(n):n instanceof jt?(function(e){const r=e.getFilters().map(s=>Or(s));return r.length===1?r[0]:{compositeFilter:{op:Do(e.op),filters:r}}})(n):D(54877,{filter:n})}function kr(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function Fr(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qe(n){return new To(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Po{}class Co extends Po{constructor(t,e,r,s){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=s,this.Zt=!1}er(){if(this.Zt)throw new _(y.FAILED_PRECONDITION,"The client has already been terminated.")}be(t,e,r,s){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.be(t,He(e,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===y.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new _(y.UNKNOWN,i.toString())})}ve(t,e,r,s,i){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,f])=>this.connection.ve(t,He(e,r),s,o,f,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===y.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new _(y.UNKNOWN,o.toString())})}terminate(){this.Zt=!0,this.connection.terminate()}}async function Oo(n,t){const e=be(n),r={documents:t.map(f=>Vo(e.serializer,f))},s=await e.ve("BatchGetDocuments",e.serializer.databaseId,R.emptyPath(),r,t.length),i=new Map;s.forEach(f=>{const p=No(e.serializer,f);i.set(p.key.toString(),p)});const o=[];return t.forEach(f=>{const p=i.get(f.toString());H(!!p,55234,{key:f}),o.push(p)}),o}async function ko(n,t){const e=be(n),{Xt:r,parent:s}=So(e.serializer,_o(t));return(await e.ve("RunQuery",e.serializer.databaseId,s,{structuredQuery:r.structuredQuery})).filter(i=>!!i.document).map(i=>(function(f,p,g){const b=qe(f,p.name),w=St(p.updateTime),v=p.createTime?St(p.createTime):U.min(),B=new Z({mapValue:{fields:p.fields}}),C=X.newFoundDocument(b,w,v,B);return g?C.setHasCommittedMutations():C})(e.serializer,i.document,void 0))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lr="ComponentProvider",xt=new Map;function Ur(n){if(n._terminated)throw new _(y.FAILED_PRECONDITION,"The client has already been terminated.");if(!xt.has(n)){ne(Lr,"Initializing Datastore");const t=(function(i){return new ro(i)})((function(i,o,f,p,g){return new qi(i,o,f,g.host,g.ssl,g.experimentalForceLongPolling,g.experimentalAutoDetectLongPolling,br(g.experimentalLongPollingOptions),g.useFetchStreams,g.isUsingEmulator,p,g._customHeaders,g.grpcFlowControlWindow)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n.app.options.apiKey,n._freezeSettings())),e=Qe(n._databaseId),r=(function(i,o,f,p){return new Co(i,o,f,p)})(n._authCredentials,n._appCheckCredentials,t,e);xt.set(n,r)}return xt.get(n)}const Fo=1048576,Mr="firestore.googleapis.com",Kn=!0;class Jn{constructor(t){if(t.host===void 0){if(t.ssl!==void 0)throw new _(y.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Mr,this.ssl=Kn}else this.host=t.host,this.ssl=t.ssl??Kn;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t._customHeaders&&(this._customHeaders={...t._customHeaders}),t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<Fo)throw new _(y.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}if((function(r,s,i,o){if(s===!0&&o===!0)throw new _(y.INVALID_ARGUMENT,`${r} and ${i} cannot be used together.`)})("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=br(t.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new _(y.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new _(y.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new _(y.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams,t.grpcFlowControlWindow!==void 0){if(typeof t.grpcFlowControlWindow!="number"||t.grpcFlowControlWindow<=0||t.grpcFlowControlWindow>2147483647||!Number.isInteger(t.grpcFlowControlWindow))throw new _(y.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=t.grpcFlowControlWindow}}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams&&this.grpcFlowControlWindow===t.grpcFlowControlWindow&&(function(r,s){if(r===s)return!0;if(!r||!s)return!1;const i=Object.keys(r),o=Object.keys(s);if(i.length!==o.length)return!1;for(const f of i)if(r[f]!==s[f])return!1;return!0})(this._customHeaders,t._customHeaders)}}class we{constructor(t,e,r,s){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Jn({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new _(y.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new _(y.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Jn(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Mi;switch(r.type){case"firstParty":return new zi(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new _(y.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const r=xt.get(e);r&&(ne(Lr,"Removing Datastore"),xt.delete(e),r.terminate())})(this),Promise.resolve()}}function aa(n,t){const e=typeof n=="object"?n:vi(),r=typeof n=="string"?n:"(default)",s=bi(e,"firestore/lite").getImmediate({identifier:r});if(!s._initialized){const i=us("firestore");i&&Lo(s,...i)}return s}function Lo(n,t,e,r={}){n=Je(n,we);const s=sr(t),i=n._getSettings(),o={...i,emulatorOptions:n._getEmulatorOptions()},f=`${t}:${e}`;s&&Es(`https://${f}`),i.host!==Mr&&i.host!==f&&dr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const p={...i,host:f,ssl:s,emulatorOptions:r};if(!te(p,o)&&(n._setSettings(p),r.mockUserToken)){let g,b;if(typeof r.mockUserToken=="string")g=r.mockUserToken,b=j.MOCK_USER;else{g=fs(r.mockUserToken,n._app?.options.projectId);const w=r.mockUserToken.sub||r.mockUserToken.user_id;if(!w)throw new _(y.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");b=new j(w)}n._authCredentials=new $i(new mr(g,b))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dt{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new dt(this.firestore,t,this._query)}}class P{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ot(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new P(this.firestore,t,this._key)}toJSON(){return{type:P._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,r){if($t(e,P._jsonSchema))return new P(t,r||null,new F(R.fromString(e.referencePath)))}}P._jsonSchemaVersion="firestore/documentReference/1.0",P._jsonSchema={type:q("string",P._jsonSchemaVersion),referencePath:q("string")};class ot extends dt{constructor(t,e,r){super(t,e,(function(i){return new Xe(i)})(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new P(this.firestore,null,new F(t))}withConverter(t){return new ot(this.firestore,t,this._path)}}function ca(n,t,...e){if(n=_t(n),gr("collection","path",t),n instanceof we){const r=R.fromString(t,...e);return Dn(r),new ot(n,null,r)}{if(!(n instanceof P||n instanceof ot))throw new _(y.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(R.fromString(t,...e));return Dn(r),new ot(n.firestore,null,r)}}function la(n,t,...e){if(n=_t(n),arguments.length===1&&(t=Ki.newId()),gr("doc","path",t),n instanceof we){const r=R.fromString(t,...e);return Rn(r),new P(n,null,new F(r))}{if(!(n instanceof P||n instanceof ot))throw new _(y.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(R.fromString(t,...e));return Rn(r),new P(n.firestore,n instanceof ot?n.converter:null,new F(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z{constructor(t,e=0){if(this.subtype=e,!Number.isInteger(e)||e<0||e>255)throw new _(y.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=t}static fromBase64String(t,e=0){try{return new z(W.fromBase64String(t),e)}catch(r){throw new _(y.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(t,e=0){return new z(W.fromUint8Array(t),e)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(t){return this.subtype===t.subtype&&this._byteString.isEqual(t._byteString)}toJSON(){const t={type:z._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(t.subtype=this.subtype),t}static fromJSON(t){if($t(t,z._jsonSchema)){const e=t.subtype??0;return z.fromBase64String(t.bytes,e)}}}z._jsonSchemaVersion="firestore/bytes/1.0",z._jsonSchema={type:q("string",z._jsonSchemaVersion),bytes:q("string"),subtype:{...q("number"),optional:!0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $r{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new _(y.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new bt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tn{constructor(t){this.value=t}isEqual(t){return this.value===t.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(t,e){if(this.seconds=t,this.increment=e,!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(t){return this.seconds===t.seconds&&this.increment===t.increment}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nn{constructor(t){this.stringValue=t,this.value=E.fromString(t)}isEqual(t){return!(!this.value.Pt()||!t.value.Pt())||this.value.compareTo(t.value)===0}toJSON(){return{rr:{stringValue:this.stringValue}}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(t){this._methodName=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new _(y.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new _(y.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return x(this._lat,t._lat)||x(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Q._jsonSchemaVersion}}static fromJSON(t){if($t(t,Q._jsonSchema))return new Q(t.latitude,t.longitude)}}Q._jsonSchemaVersion="firestore/geoPoint/1.0",Q._jsonSchema={type:q("string",Q._jsonSchemaVersion),latitude:q("number"),longitude:q("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rn{constructor(t){this.value=t}isEqual(t){return this.value===t.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(){this.type="MaxKey"}static instance(){return nt.MAX_KEY_VALUE_INSTANCE||(nt.MAX_KEY_VALUE_INSTANCE=new nt),nt.MAX_KEY_VALUE_INSTANCE}}nt.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(){this.type="MinKey"}static instance(){return rt.MIN_KEY_VALUE_INSTANCE||(rt.MIN_KEY_VALUE_INSTANCE=new rt),rt.MIN_KEY_VALUE_INSTANCE}}rt.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn{constructor(t,e){this.pattern=t,this.options=e}isEqual(t){return this.pattern===t.pattern&&this.options===t.options}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,t._values)}toJSON(){return{type:K._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if($t(t,K._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every(e=>typeof e=="number"))return new K(t.vectorValues);throw new _(y.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}K._jsonSchemaVersion="firestore/vectorValue/1.0",K._jsonSchema={type:q("string",K._jsonSchemaVersion),vectorValues:q("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uo=/^__.*__$/;function jr(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw D(40011,{dataSource:n})}}class on{constructor(t,e,r,s,i,o){this.settings=t,this.databaseId=e,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(t){return new on({...this.settings,...t},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(t){const e=this.path?.child(t),r=this.contextWith({path:e,arrayElement:!1});return r.validatePathSegment(t),r}childContextForFieldPath(t){const e=this.path?.child(t),r=this.contextWith({path:e,arrayElement:!1});return r.validatePath(),r}childContextForArray(t){return this.contextWith({path:void 0,arrayElement:!0})}createError(t){return ge(t,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(t){return this.fieldMask.find(e=>t.isPrefixOf(e))!==void 0||this.fieldTransforms.find(e=>t.isPrefixOf(e.field))!==void 0}validatePath(){if(this.path)for(let t=0;t<this.path.length;t++)this.validatePathSegment(this.path.get(t))}validatePathSegment(t){if(t.length===0)throw this.createError("Document fields must not be empty");if(jr(this.dataSource)&&Uo.test(t))throw this.createError('Document fields cannot begin and end with "__"')}}class Mo{constructor(t,e,r){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=r||Qe(t)}createContext(t,e,r,s=!1){return new on({dataSource:t,methodName:e,targetDoc:r,path:bt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function $o(n){const t=n._freezeSettings(),e=Qe(n._databaseId);return new Mo(n._databaseId,!!t.ignoreUndefinedProperties,e)}function Bo(n,t,e,r=!1){return an(e,n.createContext(r?4:3,t))}function an(n,t,e){if(Hr(n=_t(n)))return zo("Unsupported field value:",t,n),jo(n,t);if(n instanceof Br)return(function(s,i){if(!jr(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);const o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(n,t),null;if(n===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),n instanceof Array){if(t.settings.arrayElement&&t.dataSource!==4)throw t.createError("Nested arrays are not supported");return(function(s,i){const o=[];let f=0;for(const p of s){let g=an(p,i.childContextForArray(f));g==null&&(g={nullValue:"NULL_VALUE"}),o.push(g),f++}return{arrayValue:{values:o}}})(n,t)}return(function(s,i,o){if((s=_t(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Io(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const f=S.fromDate(s);return{timestampValue:Ce(i.serializer,f)}}if(s instanceof S){const f=new S(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ce(i.serializer,f)}}if(zr(s)){const f=S.fromInstant(s),p=new S(f.seconds,1e3*Math.floor(f.nanoseconds/1e3));return{timestampValue:Ce(i.serializer,p)}}if(s instanceof Q)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof z)return s.subtype===0?{bytesValue:Wn(i.serializer,s._byteString)}:(function(p,g){const b=g.toUint8Array(),w=new Uint8Array(b.length+1);return w[0]=g.subtype,w.set(b,1),{mapValue:{fields:{[Ie]:{bytesValue:Wn(p,W.fromUint8Array(w))}}}}})(i.serializer,s);if(s instanceof P){const f=i.databaseId,p=s.firestore._databaseId;if(!p.isEqual(f))throw i.createError(`Document reference is for database ${p.projectId}/${p.database} but should be for database ${f.projectId}/${f.database}`);return{referenceValue:Ze(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof K)return(function(p,g){const b=p instanceof K?p.toArray():p;return{mapValue:{fields:{[Er]:{stringValue:Ir},[ie]:{arrayValue:{values:b.map(v=>{if(typeof v!="number")throw g.createError("VectorValues must only contain numeric values.");return Cr(g.serializer,v)})}}}}}})(s,i);if(s instanceof sn)return(function(p){return{mapValue:{fields:{[st]:{mapValue:{fields:{[oe]:{stringValue:p.pattern},[ae]:{stringValue:p.options}}}}}}}})(s);if(s instanceof tn)return(function(p){return{mapValue:{fields:{[Lt]:{stringValue:p.value}}}}})(s);if(s instanceof rn)return(function(p){return{mapValue:{fields:{[Bt]:Zt(p.value)}}}})(s);if(s instanceof nn)return(function(p){return{mapValue:{fields:{[It]:{stringValue:p.stringValue}}}}})(s);if(s instanceof en)return(function(p){return{mapValue:{fields:{[lt]:{mapValue:{fields:{[ce]:Zt(p.seconds),[le]:Zt(p.increment)}}}}}}})(s);if(s instanceof rt)return(function(){return{mapValue:{fields:{[wr]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof nt)return(function(){return{mapValue:{fields:{[Ye]:{nullValue:"NULL_VALUE"}}}}})();if(Fr(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${_e(s)}`)})(n,t)}function jo(n,t){const e={};return(function(s){for(const i in s)if(Object.prototype.hasOwnProperty.call(s,i))return!1;return!0})(n)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Ee(n,(r,s)=>{const i=an(s,t.childContextForField(r));i!=null&&(e[r]=i)}),{mapValue:{fields:e}}}function zr(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;const t=n;return t[Symbol.toStringTag]==="Temporal.Instant"&&typeof t.vt=="bigint"}function Hr(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof S||n instanceof Q||n instanceof z||n instanceof P||n instanceof Br||n instanceof K||n instanceof rt||n instanceof nt||n instanceof rn||n instanceof nn||n instanceof sn||n instanceof tn||n instanceof en||zr(n)||Fr(n))}function zo(n,t,e){if(!Hr(e)||!yr(e)){const r=_e(e);throw r==="an object"?t.createError(n+" a custom object"):t.createError(n+" "+r)}}function cn(n,t,e){if((t=_t(t))instanceof $r)return t._internalPath;if(typeof t=="string")return qo(n,t);throw ge("Field path arguments must be of type string or ",n,!1,void 0,e)}const Ho=new RegExp("[~\\*/\\[\\]]");function qo(n,t,e){if(t.search(Ho)>=0)throw ge(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,e);try{return new $r(...t.split("."))._internalPath}catch{throw ge(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,e)}}function ge(n,t,e,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let f=`Function ${t}() called with invalid data`;e&&(f+=" (via `toFirestore()`)"),f+=". ";let p="";return(i||o)&&(p+=" (found",i&&(p+=` in field ${r}`),o&&(p+=` in document ${s}`),p+=")"),new _(y.INVALID_ARGUMENT,f+n+p)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qr{constructor(t,e,r,s,i){this._firestore=t,this._userDataWriter=e,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new P(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const t=new Gr(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(t){if(this._document){const e=this._document.data.field(cn("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}}class Gr extends qr{data(){return super.data()}}class Go{constructor(t,e){this._docs=e,this.query=t}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(t,e){this._docs.forEach(t,e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ln{}class Wr extends ln{}function ua(n,t,...e){let r=[];t instanceof ln&&r.push(t),r=r.concat(e),(function(i){const o=i.filter(p=>p instanceof un).length,f=i.filter(p=>p instanceof Ae).length;if(o>1||o>0&&f>0)throw new _(y.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class Ae extends Wr{constructor(t,e,r){super(),this._field=t,this._op=e,this._value=r,this.type="where"}static _create(t,e,r){return new Ae(t,e,r)}_apply(t){const e=this._parse(t);return Kr(t._query,e),new dt(t.firestore,t.converter,ze(t._query,e))}_parse(t){const e=$o(t.firestore);return(function(i,o,f,p,g,b,w){let v;if((function(O,N){if(typeof O=="number"&&isNaN(O)&&N!=="=="&&N!=="!="&&N!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(O===null&&N!=="=="&&N!=="!="&&N!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(w,b),g.isKeyField()){if(b==="array-contains"||b==="array-contains-any")throw new _(y.INVALID_ARGUMENT,`Invalid Query. You can't perform '${b}' queries on documentId().`);if(b==="in"||b==="not-in"){Xn(w,b);const C=[];for(const O of w)C.push(Yn(p,i,O));v={arrayValue:{values:C}}}else v=Yn(p,i,w)}else b!=="in"&&b!=="not-in"&&b!=="array-contains-any"||Xn(w,b),v=Bo(f,o,w,b==="in"||b==="not-in");return J.create(g,b,v)})(t._query,"where",e,t.firestore._databaseId,this._field,this._op,this._value)}}function ha(n,t,e){const r=t,s=cn("where",n);return Ae._create(s,r,e)}class un extends ln{constructor(t,e){super(),this.type=t,this._queryConstraints=e}static _create(t,e){return new un(t,e)}_parse(t){const e=this._queryConstraints.map(r=>r._parse(t)).filter(r=>r.getFilters().length>0);return e.length===1?e[0]:jt.create(e,this._getOperator())}_apply(t){const e=this._parse(t);return e.getFilters().length===0?t:((function(s,i){let o=s;const f=i.getFlattenedFilters();for(const p of f)Kr(o,p),o=ze(o,p)})(t._query,e),new dt(t.firestore,t.converter,ze(t._query,e)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class hn extends Wr{constructor(t,e){super(),this._field=t,this._direction=e,this.type="orderBy"}static _create(t,e){return new hn(t,e)}_apply(t){const e=(function(s,i,o){if(s.startAt!==null)throw new _(y.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new _(y.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new de(i,o)})(t._query,this._field,this._direction);return new dt(t.firestore,t.converter,(function(s,i){const o=s.explicitOrderBy.concat([i]);return new Xe(s.path,s.collectionGroup,o,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)})(t._query,e))}}function fa(n,t="asc"){const e=t,r=cn("orderBy",n);return hn._create(r,e)}function Yn(n,t,e){if(typeof(e=_t(e))=="string"){if(e==="")throw new _(y.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!yo(t)&&e.indexOf("/")!==-1)throw new _(y.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${e}' contains a '/' character.`);const r=t.path.child(R.fromString(e));if(!F.isDocumentKey(r))throw new _(y.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Bn(n,new F(r))}if(e instanceof P)return Bn(n,e._key);throw new _(y.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${_e(e)}.`)}function Xn(n,t){if(!Array.isArray(n)||n.length===0)throw new _(y.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${t.toString()}' filters.`)}function Kr(n,t){const e=(function(s,i){for(const o of s)for(const f of o.getFlattenedFilters())if(i.indexOf(f.op)>=0)return f.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(t.op));if(e!==null)throw e===t.op?new _(y.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${t.op.toString()}' filter.`):new _(y.INVALID_ARGUMENT,`Invalid query. You cannot use '${t.op.toString()}' filters with '${e.toString()}' filters.`)}class Wo{convertValue(t,e="none"){switch(ht(t)){case 0:return null;case 2:return t.booleanValue;case 3:if("mapValue"in t){if(fe(t))return this.convertToInt32Value(t.mapValue);if(ft(t))return this.convertToDecimal128Value(t.mapValue)}return $(t.integerValue||t.doubleValue);case 4:return this.convertTimestamp(t.timestampValue);case 6:return this.convertServerTimestamp(t,e);case 7:return t.stringValue;case 8:return"bytesValue"in t?this.convertBytes(se(t.bytesValue)):this.convertToBytesWithSubtype(t.mapValue);case 9:return this.convertReference(t.referenceValue);case 11:return this.convertGeoPoint(t.geoPointValue);case 13:return this.convertArray(t.arrayValue,e);case 15:return this.convertObject(t.mapValue,e);case 14:return this.convertVectorValue(t.mapValue);case 12:return this.convertToRegexValue(t.mapValue);case 10:return this.convertToBsonObjectId(t.mapValue);case 5:return this.convertToBsonTimestamp(t.mapValue);case 16:return nt.instance();case 1:return rt.instance();default:throw D(62114,{value:t})}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){const r={};return Ee(t,(s,i)=>{r[s]=this.convertValue(i,e)}),r}convertVectorValue(t){const e=t.fields?.[ie].arrayValue?.values?.map(r=>$(r.doubleValue));return new K(e)}convertToBsonObjectId(t){const e=t.fields?.[Lt]?.stringValue??"";return new tn(e)}convertToBytesWithSubtype(t){const e=t.fields?.[Ie],r=e?.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");const s=se(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");const i=s[0],o=s.slice(1);return new z(W.fromUint8Array(o),i)}convertToBsonTimestamp(t){const e=t.fields?.[lt],r=Number(e?.mapValue?.fields?.[ce]?.integerValue),s=Number(e?.mapValue?.fields?.[le]?.integerValue);return new en(r,s)}convertToRegexValue(t){const e=t.fields?.[st]?.mapValue?.fields?.[oe]?.stringValue??"",r=t.fields?.[st]?.mapValue?.fields?.[ae]?.stringValue??"";return new sn(e,r)}convertToInt32Value(t){const e=Number(t.fields?.[Bt]?.integerValue);return new rn(e)}convertToDecimal128Value(t){const e=t.fields?.[It]?.stringValue??"";return new nn(e)}convertGeoPoint(t){return new Q($(t.latitude),$(t.longitude))}convertArray(t,e){return(t.values||[]).map(r=>this.convertValue(r,e))}convertServerTimestamp(t,e){switch(e){case"previous":const r=_r(t);return r==null?null:this.convertValue(r,e);case"estimate":return this.convertTimestamp(Ft(t));default:return null}}convertTimestamp(t){const e=ut(t);return new S(e.seconds,e.nanos)}convertDocumentKey(t,e){const r=R.fromString(t);H(kr(r),9688,{name:t});const s=new Ct(r.get(1),r.get(3)),i=new F(r.popFirst(5));return s.isEqual(e)||We(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${e.projectId}/${e.database}) instead.`),i}}class Jr extends Wo{constructor(t){super(),this.firestore=t}convertBytes(t){return new z(t)}convertReference(t){const e=this.convertDocumentKey(t,this.firestore._databaseId);return new P(this.firestore,null,e)}}function da(n){const t=Ur((n=Je(n,P)).firestore),e=new Jr(n.firestore);return Oo(t,[n._key]).then(r=>{H(r.length===1,15618);const s=r[0];return new qr(n.firestore,e,n._key,s.isFoundDocument()?s:null,n.converter)})}function pa(n){(function(s){if(s.limitType==="L"&&s.explicitOrderBy.length===0)throw new _(y.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")})((n=Je(n,dt))._query);const t=Ur(n.firestore),e=new Jr(n.firestore);return ko(t,n._query).then(r=>{const s=r.map(i=>new Gr(n.firestore,e,i.key,i,n.converter));return n._query.limitType==="L"&&s.reverse(),new Go(n,s)})}const Zn="4.21.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(function(){Ui(`${wi}_lite`),ee(new Rt("firestore/lite",(t,{instanceIdentifier:e,options:r})=>{const s=t.getProvider("app").getImmediate(),i=new we(new Bi(t.getProvider("auth-internal")),new Hi(s,t.getProvider("app-check-internal")),Gi(s,e),s);return r&&i._setSettings(r),i},"PUBLIC").setMultipleInstances(!0)),Vt("firestore-lite",Zn,""),Vt("firestore-lite",Zn,"esm2020")})();export{sa as A,Ai as B,Rt as C,aa as D,rr as E,wt as F,pa as G,ua as H,fr as I,fa as J,ha as K,ir as L,Li as M,ca as N,da as O,la as P,wi as S,_i as _,bi as a,Ko as b,ls as c,vi as d,te as e,Jo as f,_t as g,Zo as h,sr as i,T as j,nr as k,Qo as l,ea as m,Xo as n,ts as o,Es as p,na as q,Yo as r,ee as s,Vt as t,ra as u,ia as v,us as w,fs as x,L as y,ta as z};
