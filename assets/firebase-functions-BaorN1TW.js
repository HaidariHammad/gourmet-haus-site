import{g as E,a as _,w as R,d as L,i as P,p as x,F as U,s as $,C as F,t as b,_ as M}from"./firebase-public-BnYJg5RF.js";/**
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
 */const q="type.googleapis.com/google.protobuf.Int64Value",j="type.googleapis.com/google.protobuf.UInt64Value";function S(e,t){const r={};for(const n in e)e.hasOwnProperty(n)&&(r[n]=t(e[n]));return r}function k(e){if(e==null)return null;if(e instanceof Number&&(e=e.valueOf()),typeof e=="number"&&isFinite(e)||e===!0||e===!1||Object.prototype.toString.call(e)==="[object String]")return e;if(e instanceof Date)return e.toISOString();if(Array.isArray(e))return e.map(t=>k(t));if(typeof e=="function"||typeof e=="object")return S(e,t=>k(t));throw new Error("Data cannot be encoded in JSON: "+e)}function w(e){if(e==null)return e;if(e["@type"])switch(e["@type"]){case q:case j:{const t=Number(e.value);if(isNaN(t))throw new Error("Data cannot be decoded from JSON: "+e);return t}default:throw new Error("Data cannot be decoded from JSON: "+e)}return Array.isArray(e)?e.map(t=>w(t)):typeof e=="function"||typeof e=="object"?S(e,t=>w(t)):e}/**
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
 */const N="functions";/**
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
 */const v={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class p extends U{constructor(t,r,n,i,a){super(`${N}/${t}`,r||"",i!=null?{url:i}:void 0),this.details=n,this.cause=a,Object.setPrototypeOf(this,p.prototype)}}function G(e){if(e>=200&&e<300)return"ok";switch(e){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function y(e,t,r,n){let i=G(e),a=i,u;try{const s=t&&t.error;if(s){const o=s.status;if(typeof o=="string"){if(!v[o])return new p("internal",`Unknown backend error status: ${o} [${e}]`,void 0,r,n);i=v[o],a=`Backend error status: ${o}`}const c=s.message;typeof c=="string"&&(a=c),u=s.details,u!==void 0&&(u=w(u))}}catch{}return i==="ok"?null:new p(i,`${a} [${e}]`,u,r,n)}/**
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
 */class H{constructor(t,r,n,i){this.app=t,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,M(t)&&t.settings.appCheckToken&&(this.serverAppAppCheckToken=t.settings.appCheckToken),this.auth=r.getImmediate({optional:!0}),this.messaging=n.getImmediate({optional:!0}),this.auth||r.get().then(a=>this.auth=a,()=>{}),this.messaging||n.get().then(a=>this.messaging=a,()=>{}),this.appCheck||i?.get().then(a=>this.appCheck=a,()=>{})}async getAuthToken(){if(this.auth)try{return(await this.auth.getToken())?.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(t){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const r=t?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return r.error?null:r.token}return null}async getContext(t){const r=await this.getAuthToken(),n=await this.getMessagingToken(),i=await this.getAppCheckToken(t);return{authToken:r,messagingToken:n,appCheckToken:i}}}/**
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
 */const A="us-central1",J=/^data: (.*?)(?:\n|$)/;function B(e){let t=null;return{promise:new Promise((r,n)=>{t=setTimeout(()=>{n(new p("deadline-exceeded","deadline-exceeded"))},e)}),cancel:()=>{t&&clearTimeout(t)}}}class V{constructor(t,r,n,i,a=A,u=(...s)=>fetch(...s)){this.app=t,this.fetchImpl=u,this.emulatorOrigin=null,this.contextProvider=new H(t,r,n,i),this.cancelAllRequests=new Promise(s=>{this.deleteService=()=>Promise.resolve(s())});try{const s=new URL(a);this.customDomain=s.origin+(s.pathname==="/"?"":s.pathname),this.region=A}catch{this.customDomain=null,this.region=a}}_delete(){return this.deleteService()}_url(t){const r=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${r}/${this.region}/${t}`:this.customDomain!==null?`${this.customDomain}/${t}`:`https://${this.region}-${r}.cloudfunctions.net/${t}`}}function X(e,t,r){const n=P(t);e.emulatorOrigin=`http${n?"s":""}://${t}:${r}`,n&&x(e.emulatorOrigin+"/backends")}function Y(e,t,r){const n=i=>W(e,t,i,{});return n.stream=(i,a)=>Q(e,t,i,a),n}function D(e){return e.emulatorOrigin&&P(e.emulatorOrigin)?"include":void 0}function T(e,t){return e!=null&&typeof e=="object"&&"name"in e&&e.name==="AbortError"||!!t?.aborted}async function K(e,t,r,n,i,a){r["Content-Type"]="application/json";let u;try{u=await n(e,{method:"POST",body:JSON.stringify(t),headers:r,signal:a,credentials:D(i)})}catch(c){if(T(c,a))throw new p("cancelled","Request was cancelled.",void 0,e,c);return{status:0,json:null,error:c}}let s=null,o;try{s=await u.json()}catch(c){if(T(c,a))throw new p("cancelled","Request was cancelled.",void 0,e,c);o=c}return{status:u.status,json:s,error:o}}async function I(e,t){const r={},n=await e.contextProvider.getContext(t.limitedUseAppCheckTokens);return n.authToken&&(r.Authorization="Bearer "+n.authToken),n.messagingToken&&(r["Firebase-Instance-ID-Token"]=n.messagingToken),n.appCheckToken!==null&&(r["X-Firebase-AppCheck"]=n.appCheckToken),r}function W(e,t,r,n){const i=e._url(t);return z(e,i,r,n)}async function z(e,t,r,n){r=k(r);const i={data:r},a=await I(e,n),u=n.timeout||7e4,s=B(u);let o;try{o=await Promise.race([K(t,i,a,e.fetchImpl,e,n.signal),s.promise,e.cancelAllRequests])}finally{s.cancel()}if(!o)throw new p("cancelled","Firebase Functions instance was deleted.");const c=y(o.status,o.json,t,o.error);if(c)throw c;if(!o.json)throw new p("internal","Response is not valid JSON object.",void 0,t,o.error);let d=o.json.data;if(typeof d>"u"&&(d=o.json.result),typeof d>"u")throw new p("internal","Response is missing data field.",void 0,t);return{data:w(d)}}function Q(e,t,r,n){const i=e._url(t);return Z(e,i,r,n||{})}async function Z(e,t,r,n){r=k(r);const i={data:r},a=await I(e,n);a["Content-Type"]="application/json",a.Accept="text/event-stream";let u;try{u=await e.fetchImpl(t,{method:"POST",body:JSON.stringify(i),headers:a,signal:n?.signal,credentials:D(e)})}catch(f){if(T(f,n?.signal)){const h=new p("cancelled","Request was cancelled.",void 0,t,f);return{data:Promise.reject(h),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(h)}}}}}}const g=y(0,null,t,f);return{data:Promise.reject(g),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(g)}}}}}}let s,o;const c=()=>{const f=new p("cancelled","Request was cancelled.",void 0,t,n?.signal?.reason);o(f)},d=new Promise((f,g)=>{s=h=>{n?.signal?.removeEventListener("abort",c),f(h)},o=h=>{n?.signal?.removeEventListener("abort",c),g(h)}});n?.signal?.addEventListener("abort",c,{once:!0});const l=u.body.getReader(),m=ee(l,s,o,n?.signal,t);return{stream:{[Symbol.asyncIterator](){const f=m.getReader();return{async next(){const{value:g,done:h}=await f.read();return{value:g,done:h}},async return(){return await f.cancel(),{done:!0,value:void 0}}}}},data:d}}function ee(e,t,r,n,i){const a=(s,o)=>{const c=s.match(J);if(!c)return;const d=c[1];try{const l=JSON.parse(d);if("result"in l){t(w(l.result));return}if("message"in l){o.enqueue(w(l.message));return}if("error"in l){const m=y(0,l,i);o.error(m),r(m);return}}catch(l){if(l instanceof p){o.error(l),r(l);return}}},u=new TextDecoder;return new ReadableStream({start(s){let o="";return c();async function c(){if(n?.aborted){const d=new p("cancelled","Request was cancelled",void 0,i,n.reason);return s.error(d),r(d),Promise.resolve()}try{const{value:d,done:l}=await e.read();if(l){o.trim()&&a(o.trim(),s),s.close();return}if(n?.aborted){const f=new p("cancelled","Request was cancelled",void 0,i,n.reason);s.error(f),r(f),await e.cancel();return}o+=u.decode(d,{stream:!0});const m=o.split(`
`);o=m.pop()||"";for(const f of m)f.trim()&&a(f.trim(),s);return c()}catch(d){const l=d instanceof p?d:y(0,null,i,d);s.error(l),r(l)}}},cancel(){return e.cancel()}})}const C="@firebase/functions",O="0.15.0";/**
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
 */const te="auth-internal",ne="app-check-internal",re="messaging-internal";function ie(e){const t=(r,{instanceIdentifier:n})=>{const i=r.getProvider("app").getImmediate(),a=r.getProvider(te),u=r.getProvider(re),s=r.getProvider(ne);return new V(i,a,u,s,n)};$(new F(N,t,"PUBLIC").setMultipleInstances(!0)),b(C,O,e),b(C,O,"esm2020")}/**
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
 */function ae(e=L(),t=A){const n=_(E(e),N).getImmediate({identifier:t}),i=R("functions");return i&&se(n,...i),n}function se(e,t,r){X(E(e),t,r)}function ce(e,t,r){return Y(E(e),t)}/**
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
 */ie();export{ae as g,ce as h};
