/*
The MIT License (MIT)

Copyright (c) 2012 Ryan Day

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
var QRCode=(()=>{var g=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var _t=g((Sn,Lt)=>{Lt.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var I=g(P=>{var st,Le=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];P.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};P.getSymbolTotalCodewords=function(t){return Le[t]};P.getBCHDigit=function(n){let t=0;for(;n!==0;)t++,n>>>=1;return t};P.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');st=t};P.isKanjiModeEnabled=function(){return typeof st<"u"};P.toSJIS=function(t){return st(t)}});var j=g(m=>{m.L={bit:1};m.M={bit:0};m.Q={bit:3};m.H={bit:2};function _e(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return m.L;case"m":case"medium":return m.M;case"q":case"quartile":return m.Q;case"h":case"high":return m.H;default:throw new Error("Unknown EC Level: "+n)}}m.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4};m.from=function(t,e){if(m.isValid(t))return t;try{return _e(t)}catch{return e}}});var qt=g((Rn,Ut)=>{function xt(){this.buffer=[],this.length=0}xt.prototype={get:function(n){let t=Math.floor(n/8);return(this.buffer[t]>>>7-n%8&1)===1},put:function(n,t){for(let e=0;e<t;e++)this.putBit((n>>>t-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(n){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),n&&(this.buffer[t]|=128>>>this.length%8),this.length++}};Ut.exports=xt});var Ft=g((Ln,Dt)=>{function k(n){if(!n||n<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=n,this.data=new Uint8Array(n*n),this.reservedBit=new Uint8Array(n*n)}k.prototype.set=function(n,t,e,r){let o=n*this.size+t;this.data[o]=e,r&&(this.reservedBit[o]=!0)};k.prototype.get=function(n,t){return this.data[n*this.size+t]};k.prototype.xor=function(n,t,e){this.data[n*this.size+t]^=e};k.prototype.isReserved=function(n,t){return this.reservedBit[n*this.size+t]};Dt.exports=k});var kt=g(G=>{var xe=I().getSymbolSize;G.getRowColCoords=function(t){if(t===1)return[];let e=Math.floor(t/7)+2,r=xe(t),o=r===145?26:Math.ceil((r-13)/(2*e-2))*2,i=[r-7];for(let s=1;s<e-1;s++)i[s]=i[s-1]-o;return i.push(6),i.reverse()};G.getPositions=function(t){let e=[],r=G.getRowColCoords(t),o=r.length;for(let i=0;i<o;i++)for(let s=0;s<o;s++)i===0&&s===0||i===0&&s===o-1||i===o-1&&s===0||e.push([r[i],r[s]]);return e}});var Ht=g(Vt=>{var Ue=I().getSymbolSize,zt=7;Vt.getPositions=function(t){let e=Ue(t);return[[0,0],[e-zt,0],[0,e-zt]]}});var Kt=g(d=>{d.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var b={N1:3,N2:3,N3:40,N4:10};d.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7};d.from=function(t){return d.isValid(t)?parseInt(t,10):void 0};d.getPenaltyN1=function(t){let e=t.size,r=0,o=0,i=0,s=null,u=null;for(let c=0;c<e;c++){o=i=0,s=u=null;for(let l=0;l<e;l++){let a=t.get(c,l);a===s?o++:(o>=5&&(r+=b.N1+(o-5)),s=a,o=1),a=t.get(l,c),a===u?i++:(i>=5&&(r+=b.N1+(i-5)),u=a,i=1)}o>=5&&(r+=b.N1+(o-5)),i>=5&&(r+=b.N1+(i-5))}return r};d.getPenaltyN2=function(t){let e=t.size,r=0;for(let o=0;o<e-1;o++)for(let i=0;i<e-1;i++){let s=t.get(o,i)+t.get(o,i+1)+t.get(o+1,i)+t.get(o+1,i+1);(s===4||s===0)&&r++}return r*b.N2};d.getPenaltyN3=function(t){let e=t.size,r=0,o=0,i=0;for(let s=0;s<e;s++){o=i=0;for(let u=0;u<e;u++)o=o<<1&2047|t.get(s,u),u>=10&&(o===1488||o===93)&&r++,i=i<<1&2047|t.get(u,s),u>=10&&(i===1488||i===93)&&r++}return r*b.N3};d.getPenaltyN4=function(t){let e=0,r=t.data.length;for(let i=0;i<r;i++)e+=t.data[i];return Math.abs(Math.ceil(e*100/r/5)-10)*b.N4};function qe(n,t,e){switch(n){case d.Patterns.PATTERN000:return(t+e)%2===0;case d.Patterns.PATTERN001:return t%2===0;case d.Patterns.PATTERN010:return e%3===0;case d.Patterns.PATTERN011:return(t+e)%3===0;case d.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case d.Patterns.PATTERN101:return t*e%2+t*e%3===0;case d.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case d.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}d.applyMask=function(t,e){let r=e.size;for(let o=0;o<r;o++)for(let i=0;i<r;i++)e.isReserved(i,o)||e.xor(i,o,qe(t,i,o))};d.getBestMask=function(t,e){let r=Object.keys(d.Patterns).length,o=0,i=1/0;for(let s=0;s<r;s++){e(s),d.applyMask(s,t);let u=d.getPenaltyN1(t)+d.getPenaltyN2(t)+d.getPenaltyN3(t)+d.getPenaltyN4(t);d.applyMask(s,t),u<i&&(i=u,o=s)}return o}});var ct=g(ut=>{var N=j(),Q=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],$=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];ut.getBlocksCount=function(t,e){switch(e){case N.L:return Q[(t-1)*4+0];case N.M:return Q[(t-1)*4+1];case N.Q:return Q[(t-1)*4+2];case N.H:return Q[(t-1)*4+3];default:return}};ut.getTotalCodewordsCount=function(t,e){switch(e){case N.L:return $[(t-1)*4+0];case N.M:return $[(t-1)*4+1];case N.Q:return $[(t-1)*4+2];case N.H:return $[(t-1)*4+3];default:return}}});var Jt=g(Z=>{var z=new Uint8Array(512),W=new Uint8Array(256);(function(){let t=1;for(let e=0;e<255;e++)z[e]=t,W[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)z[e]=z[e-255]})();Z.log=function(t){if(t<1)throw new Error("log("+t+")");return W[t]};Z.exp=function(t){return z[t]};Z.mul=function(t,e){return t===0||e===0?0:z[W[t]+W[e]]}});var Yt=g(V=>{var lt=Jt();V.mul=function(t,e){let r=new Uint8Array(t.length+e.length-1);for(let o=0;o<t.length;o++)for(let i=0;i<e.length;i++)r[o+i]^=lt.mul(t[o],e[i]);return r};V.mod=function(t,e){let r=new Uint8Array(t);for(;r.length-e.length>=0;){let o=r[0];for(let s=0;s<e.length;s++)r[s]^=lt.mul(e[s],o);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r};V.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let r=0;r<t;r++)e=V.mul(e,new Uint8Array([1,lt.exp(r)]));return e}});var Gt=g((kn,jt)=>{var Ot=Yt();function at(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}at.prototype.initialize=function(t){this.degree=t,this.genPoly=Ot.generateECPolynomial(this.degree)};at.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");let e=new Uint8Array(t.length+this.degree);e.set(t);let r=Ot.mod(e,this.genPoly),o=this.degree-r.length;if(o>0){let i=new Uint8Array(this.degree);return i.set(r,o),i}return r};jt.exports=at});var ft=g(Qt=>{Qt.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}});var gt=g(B=>{var $t="[0-9]+",De="[A-Z $%*+\\-./:]+",H="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";H=H.replace(/u/g,"\\u");var Fe="(?:(?![A-Z0-9 $%*+\\-./:]|"+H+`)(?:.|[\r
]))+`;B.KANJI=new RegExp(H,"g");B.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");B.BYTE=new RegExp(Fe,"g");B.NUMERIC=new RegExp($t,"g");B.ALPHANUMERIC=new RegExp(De,"g");var ke=new RegExp("^"+H+"$"),ze=new RegExp("^"+$t+"$"),Ve=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");B.testKanji=function(t){return ke.test(t)};B.testNumeric=function(t){return ze.test(t)};B.testAlphanumeric=function(t){return Ve.test(t)}});var M=g(p=>{var He=ft(),dt=gt();p.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};p.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};p.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};p.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};p.MIXED={bit:-1};p.getCharCountIndicator=function(t,e){if(!t.ccBits)throw new Error("Invalid mode: "+t);if(!He.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?t.ccBits[0]:e<27?t.ccBits[1]:t.ccBits[2]};p.getBestModeForData=function(t){return dt.testNumeric(t)?p.NUMERIC:dt.testAlphanumeric(t)?p.ALPHANUMERIC:dt.testKanji(t)?p.KANJI:p.BYTE};p.toString=function(t){if(t&&t.id)return t.id;throw new Error("Invalid mode")};p.isValid=function(t){return t&&t.bit&&t.ccBits};function Ke(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"numeric":return p.NUMERIC;case"alphanumeric":return p.ALPHANUMERIC;case"kanji":return p.KANJI;case"byte":return p.BYTE;default:throw new Error("Unknown mode: "+n)}}p.from=function(t,e){if(p.isValid(t))return t;try{return Ke(t)}catch{return e}}});var te=g(R=>{var X=I(),Je=ct(),Wt=j(),S=M(),ht=ft(),Xt=7973,Zt=X.getBCHDigit(Xt);function Ye(n,t,e){for(let r=1;r<=40;r++)if(t<=R.getCapacity(r,e,n))return r}function vt(n,t){return S.getCharCountIndicator(n,t)+4}function Oe(n,t){let e=0;return n.forEach(function(r){let o=vt(r.mode,t);e+=o+r.getBitsLength()}),e}function je(n,t){for(let e=1;e<=40;e++)if(Oe(n,e)<=R.getCapacity(e,t,S.MIXED))return e}R.from=function(t,e){return ht.isValid(t)?parseInt(t,10):e};R.getCapacity=function(t,e,r){if(!ht.isValid(t))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=S.BYTE);let o=X.getSymbolTotalCodewords(t),i=Je.getTotalCodewordsCount(t,e),s=(o-i)*8;if(r===S.MIXED)return s;let u=s-vt(r,t);switch(r){case S.NUMERIC:return Math.floor(u/10*3);case S.ALPHANUMERIC:return Math.floor(u/11*2);case S.KANJI:return Math.floor(u/13);case S.BYTE:default:return Math.floor(u/8)}};R.getBestVersionForData=function(t,e){let r,o=Wt.from(e,Wt.M);if(Array.isArray(t)){if(t.length>1)return je(t,o);if(t.length===0)return 1;r=t[0]}else r=t;return Ye(r.mode,r.getLength(),o)};R.getEncodedBits=function(t){if(!ht.isValid(t)||t<7)throw new Error("Invalid QR Code version");let e=t<<12;for(;X.getBCHDigit(e)-Zt>=0;)e^=Xt<<X.getBCHDigit(e)-Zt;return t<<12|e}});var oe=g(re=>{var pt=I(),ne=1335,Ge=21522,ee=pt.getBCHDigit(ne);re.getEncodedBits=function(t,e){let r=t.bit<<3|e,o=r<<10;for(;pt.getBCHDigit(o)-ee>=0;)o^=ne<<pt.getBCHDigit(o)-ee;return(r<<10|o)^Ge}});var se=g((Yn,ie)=>{var Qe=M();function x(n){this.mode=Qe.NUMERIC,this.data=n.toString()}x.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};x.prototype.getLength=function(){return this.data.length};x.prototype.getBitsLength=function(){return x.getBitsLength(this.data.length)};x.prototype.write=function(t){let e,r,o;for(e=0;e+3<=this.data.length;e+=3)r=this.data.substr(e,3),o=parseInt(r,10),t.put(o,10);let i=this.data.length-e;i>0&&(r=this.data.substr(e),o=parseInt(r,10),t.put(o,i*3+1))};ie.exports=x});var ce=g((On,ue)=>{var $e=M(),wt=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function U(n){this.mode=$e.ALPHANUMERIC,this.data=n}U.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};U.prototype.getLength=function(){return this.data.length};U.prototype.getBitsLength=function(){return U.getBitsLength(this.data.length)};U.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let r=wt.indexOf(this.data[e])*45;r+=wt.indexOf(this.data[e+1]),t.put(r,11)}this.data.length%2&&t.put(wt.indexOf(this.data[e]),6)};ue.exports=U});var ae=g((jn,le)=>{var We=M();function q(n){this.mode=We.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}q.getBitsLength=function(t){return t*8};q.prototype.getLength=function(){return this.data.length};q.prototype.getBitsLength=function(){return q.getBitsLength(this.data.length)};q.prototype.write=function(n){for(let t=0,e=this.data.length;t<e;t++)n.put(this.data[t],8)};le.exports=q});var ge=g((Gn,fe)=>{var Ze=M(),Xe=I();function D(n){this.mode=Ze.KANJI,this.data=n}D.getBitsLength=function(t){return t*13};D.prototype.getLength=function(){return this.data.length};D.prototype.getBitsLength=function(){return D.getBitsLength(this.data.length)};D.prototype.write=function(n){let t;for(t=0;t<this.data.length;t++){let e=Xe.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),n.put(e,13)}};fe.exports=D});var de=g((Qn,mt)=>{"use strict";var K={single_source_shortest_paths:function(n,t,e){var r={},o={};o[t]=0;var i=K.PriorityQueue.make();i.push(t,0);for(var s,u,c,l,a,w,h,y,A;!i.empty();){s=i.pop(),u=s.value,l=s.cost,a=n[u]||{};for(c in a)a.hasOwnProperty(c)&&(w=a[c],h=l+w,y=o[c],A=typeof o[c]>"u",(A||y>h)&&(o[c]=h,i.push(c,h),r[c]=u))}if(typeof e<"u"&&typeof o[e]>"u"){var T=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(T)}return r},extract_shortest_path_from_predecessor_list:function(n,t){for(var e=[],r=t,o;r;)e.push(r),o=n[r],r=n[r];return e.reverse(),e},find_path:function(n,t,e){var r=K.single_source_shortest_paths(n,t,e);return K.extract_shortest_path_from_predecessor_list(r,e)},PriorityQueue:{make:function(n){var t=K.PriorityQueue,e={},r;n=n||{};for(r in t)t.hasOwnProperty(r)&&(e[r]=t[r]);return e.queue=[],e.sorter=n.sorter||t.default_sorter,e},default_sorter:function(n,t){return n.cost-t.cost},push:function(n,t){var e={value:n,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof mt<"u"&&(mt.exports=K)});var Be=g(F=>{var f=M(),we=se(),me=ce(),ye=ae(),Ee=ge(),J=gt(),v=I(),ve=de();function he(n){return unescape(encodeURIComponent(n)).length}function Y(n,t,e){let r=[],o;for(;(o=n.exec(e))!==null;)r.push({data:o[0],index:o.index,mode:t,length:o[0].length});return r}function Ce(n){let t=Y(J.NUMERIC,f.NUMERIC,n),e=Y(J.ALPHANUMERIC,f.ALPHANUMERIC,n),r,o;return v.isKanjiModeEnabled()?(r=Y(J.BYTE,f.BYTE,n),o=Y(J.KANJI,f.KANJI,n)):(r=Y(J.BYTE_KANJI,f.BYTE,n),o=[]),t.concat(e,r,o).sort(function(s,u){return s.index-u.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function yt(n,t){switch(t){case f.NUMERIC:return we.getBitsLength(n);case f.ALPHANUMERIC:return me.getBitsLength(n);case f.KANJI:return Ee.getBitsLength(n);case f.BYTE:return ye.getBitsLength(n)}}function tn(n){return n.reduce(function(t,e){let r=t.length-1>=0?t[t.length-1]:null;return r&&r.mode===e.mode?(t[t.length-1].data+=e.data,t):(t.push(e),t)},[])}function en(n){let t=[];for(let e=0;e<n.length;e++){let r=n[e];switch(r.mode){case f.NUMERIC:t.push([r,{data:r.data,mode:f.ALPHANUMERIC,length:r.length},{data:r.data,mode:f.BYTE,length:r.length}]);break;case f.ALPHANUMERIC:t.push([r,{data:r.data,mode:f.BYTE,length:r.length}]);break;case f.KANJI:t.push([r,{data:r.data,mode:f.BYTE,length:he(r.data)}]);break;case f.BYTE:t.push([{data:r.data,mode:f.BYTE,length:he(r.data)}])}}return t}function nn(n,t){let e={},r={start:{}},o=["start"];for(let i=0;i<n.length;i++){let s=n[i],u=[];for(let c=0;c<s.length;c++){let l=s[c],a=""+i+c;u.push(a),e[a]={node:l,lastCount:0},r[a]={};for(let w=0;w<o.length;w++){let h=o[w];e[h]&&e[h].node.mode===l.mode?(r[h][a]=yt(e[h].lastCount+l.length,l.mode)-yt(e[h].lastCount,l.mode),e[h].lastCount+=l.length):(e[h]&&(e[h].lastCount=l.length),r[h][a]=yt(l.length,l.mode)+4+f.getCharCountIndicator(l.mode,t))}}o=u}for(let i=0;i<o.length;i++)r[o[i]].end=0;return{map:r,table:e}}function pe(n,t){let e,r=f.getBestModeForData(n);if(e=f.from(t,r),e!==f.BYTE&&e.bit<r.bit)throw new Error('"'+n+'" cannot be encoded with mode '+f.toString(e)+`.
 Suggested mode is: `+f.toString(r));switch(e===f.KANJI&&!v.isKanjiModeEnabled()&&(e=f.BYTE),e){case f.NUMERIC:return new we(n);case f.ALPHANUMERIC:return new me(n);case f.KANJI:return new Ee(n);case f.BYTE:return new ye(n)}}F.fromArray=function(t){return t.reduce(function(e,r){return typeof r=="string"?e.push(pe(r,null)):r.data&&e.push(pe(r.data,r.mode)),e},[])};F.fromString=function(t,e){let r=Ce(t,v.isKanjiModeEnabled()),o=en(r),i=nn(o,e),s=ve.find_path(i.map,"start","end"),u=[];for(let c=1;c<s.length-1;c++)u.push(i.table[s[c]].node);return F.fromArray(tn(u))};F.rawSplit=function(t){return F.fromArray(Ce(t,v.isKanjiModeEnabled()))}});var Te=g(Ae=>{var et=I(),Et=j(),rn=qt(),on=Ft(),sn=kt(),un=Ht(),At=Kt(),Tt=ct(),cn=Gt(),tt=te(),ln=oe(),an=M(),Ct=Be();function fn(n,t){let e=n.size,r=un.getPositions(t);for(let o=0;o<r.length;o++){let i=r[o][0],s=r[o][1];for(let u=-1;u<=7;u++)if(!(i+u<=-1||e<=i+u))for(let c=-1;c<=7;c++)s+c<=-1||e<=s+c||(u>=0&&u<=6&&(c===0||c===6)||c>=0&&c<=6&&(u===0||u===6)||u>=2&&u<=4&&c>=2&&c<=4?n.set(i+u,s+c,!0,!0):n.set(i+u,s+c,!1,!0))}}function gn(n){let t=n.size;for(let e=8;e<t-8;e++){let r=e%2===0;n.set(e,6,r,!0),n.set(6,e,r,!0)}}function dn(n,t){let e=sn.getPositions(t);for(let r=0;r<e.length;r++){let o=e[r][0],i=e[r][1];for(let s=-2;s<=2;s++)for(let u=-2;u<=2;u++)s===-2||s===2||u===-2||u===2||s===0&&u===0?n.set(o+s,i+u,!0,!0):n.set(o+s,i+u,!1,!0)}}function hn(n,t){let e=n.size,r=tt.getEncodedBits(t),o,i,s;for(let u=0;u<18;u++)o=Math.floor(u/3),i=u%3+e-8-3,s=(r>>u&1)===1,n.set(o,i,s,!0),n.set(i,o,s,!0)}function Bt(n,t,e){let r=n.size,o=ln.getEncodedBits(t,e),i,s;for(i=0;i<15;i++)s=(o>>i&1)===1,i<6?n.set(i,8,s,!0):i<8?n.set(i+1,8,s,!0):n.set(r-15+i,8,s,!0),i<8?n.set(8,r-i-1,s,!0):i<9?n.set(8,15-i-1+1,s,!0):n.set(8,15-i-1,s,!0);n.set(r-8,8,1,!0)}function pn(n,t){let e=n.size,r=-1,o=e-1,i=7,s=0;for(let u=e-1;u>0;u-=2)for(u===6&&u--;;){for(let c=0;c<2;c++)if(!n.isReserved(o,u-c)){let l=!1;s<t.length&&(l=(t[s]>>>i&1)===1),n.set(o,u-c,l),i--,i===-1&&(s++,i=7)}if(o+=r,o<0||e<=o){o-=r,r=-r;break}}}function wn(n,t,e){let r=new rn;e.forEach(function(c){r.put(c.mode.bit,4),r.put(c.getLength(),an.getCharCountIndicator(c.mode,n)),c.write(r)});let o=et.getSymbolTotalCodewords(n),i=Tt.getTotalCodewordsCount(n,t),s=(o-i)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let u=(s-r.getLengthInBits())/8;for(let c=0;c<u;c++)r.put(c%2?17:236,8);return mn(r,n,t)}function mn(n,t,e){let r=et.getSymbolTotalCodewords(t),o=Tt.getTotalCodewordsCount(t,e),i=r-o,s=Tt.getBlocksCount(t,e),u=r%s,c=s-u,l=Math.floor(r/s),a=Math.floor(i/s),w=a+1,h=l-a,y=new cn(h),A=0,T=new Array(s),bt=new Array(s),rt=0,Re=new Uint8Array(n.buffer);for(let _=0;_<s;_++){let it=_<c?a:w;T[_]=Re.slice(A,A+it),bt[_]=y.encode(T[_]),A+=it,rt=Math.max(rt,it)}let ot=new Uint8Array(r),Rt=0,E,C;for(E=0;E<rt;E++)for(C=0;C<s;C++)E<T[C].length&&(ot[Rt++]=T[C][E]);for(E=0;E<h;E++)for(C=0;C<s;C++)ot[Rt++]=bt[C][E];return ot}function yn(n,t,e,r){let o;if(Array.isArray(n))o=Ct.fromArray(n);else if(typeof n=="string"){let l=t;if(!l){let a=Ct.rawSplit(n);l=tt.getBestVersionForData(a,e)}o=Ct.fromString(n,l||40)}else throw new Error("Invalid data");let i=tt.getBestVersionForData(o,e);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=i;else if(t<i)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+i+`.
`);let s=wn(t,e,o),u=et.getSymbolSize(t),c=new on(u);return fn(c,t),gn(c),dn(c,t),Bt(c,e,0),t>=7&&hn(c,t),pn(c,s),isNaN(r)&&(r=At.getBestMask(c,Bt.bind(null,c,e))),At.applyMask(r,c),Bt(c,e,r),{modules:c,version:t,errorCorrectionLevel:e,maskPattern:r,segments:o}}Ae.create=function(t,e){if(typeof t>"u"||t==="")throw new Error("No input text");let r=Et.M,o,i;return typeof e<"u"&&(r=Et.from(e.errorCorrectionLevel,Et.M),o=tt.from(e.version),i=At.from(e.maskPattern),e.toSJISFunc&&et.setToSJISFunction(e.toSJISFunc)),yn(t,o,r,i)}});var It=g(L=>{function Ie(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let t=n.slice().replace("#","").split("");if(t.length<3||t.length===5||t.length>8)throw new Error("Invalid hex color: "+n);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(r){return[r,r]}))),t.length===6&&t.push("F","F");let e=parseInt(t.join(""),16);return{r:e>>24&255,g:e>>16&255,b:e>>8&255,a:e&255,hex:"#"+t.slice(0,6).join("")}}L.getOptions=function(t){t||(t={}),t.color||(t.color={});let e=typeof t.margin>"u"||t.margin===null||t.margin<0?4:t.margin,r=t.width&&t.width>=21?t.width:void 0,o=t.scale||4;return{width:r,scale:r?4:o,margin:e,color:{dark:Ie(t.color.dark||"#000000ff"),light:Ie(t.color.light||"#ffffffff")},type:t.type,rendererOpts:t.rendererOpts||{}}};L.getScale=function(t,e){return e.width&&e.width>=t+e.margin*2?e.width/(t+e.margin*2):e.scale};L.getImageWidth=function(t,e){let r=L.getScale(t,e);return Math.floor((t+e.margin*2)*r)};L.qrToImageData=function(t,e,r){let o=e.modules.size,i=e.modules.data,s=L.getScale(o,r),u=Math.floor((o+r.margin*2)*s),c=r.margin*s,l=[r.color.light,r.color.dark];for(let a=0;a<u;a++)for(let w=0;w<u;w++){let h=(a*u+w)*4,y=r.color.light;if(a>=c&&w>=c&&a<u-c&&w<u-c){let A=Math.floor((a-c)/s),T=Math.floor((w-c)/s);y=l[i[A*o+T]?1:0]}t[h++]=y.r,t[h++]=y.g,t[h++]=y.b,t[h]=y.a}}});var Ne=g(nt=>{var Nt=It();function En(n,t,e){n.clearRect(0,0,t.width,t.height),t.style||(t.style={}),t.height=e,t.width=e,t.style.height=e+"px",t.style.width=e+"px"}function Cn(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}nt.render=function(t,e,r){let o=r,i=e;typeof o>"u"&&(!e||!e.getContext)&&(o=e,e=void 0),e||(i=Cn()),o=Nt.getOptions(o);let s=Nt.getImageWidth(t.modules.size,o),u=i.getContext("2d"),c=u.createImageData(s,s);return Nt.qrToImageData(c.data,t,o),En(u,i,s),u.putImageData(c,0,0),i};nt.renderToDataURL=function(t,e,r){let o=r;typeof o>"u"&&(!e||!e.getContext)&&(o=e,e=void 0),o||(o={});let i=nt.render(t,e,o),s=o.type||"image/png",u=o.rendererOpts||{};return i.toDataURL(s,u.quality)}});var Pe=g(Se=>{var Bn=It();function Me(n,t){let e=n.a/255,r=t+'="'+n.hex+'"';return e<1?r+" "+t+'-opacity="'+e.toFixed(2).slice(1)+'"':r}function Mt(n,t,e){let r=n+t;return typeof e<"u"&&(r+=" "+e),r}function An(n,t,e){let r="",o=0,i=!1,s=0;for(let u=0;u<n.length;u++){let c=Math.floor(u%t),l=Math.floor(u/t);!c&&!i&&(i=!0),n[u]?(s++,u>0&&c>0&&n[u-1]||(r+=i?Mt("M",c+e,.5+l+e):Mt("m",o,0),o=0,i=!1),c+1<t&&n[u+1]||(r+=Mt("h",s),s=0)):o++}return r}Se.render=function(t,e,r){let o=Bn.getOptions(e),i=t.modules.size,s=t.modules.data,u=i+o.margin*2,c=o.color.light.a?"<path "+Me(o.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",l="<path "+Me(o.color.dark,"stroke")+' d="'+An(s,i,o.margin)+'"/>',a='viewBox="0 0 '+u+" "+u+'"',h='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+a+' shape-rendering="crispEdges">'+c+l+`</svg>
`;return typeof r=="function"&&r(null,h),h}});var Nn=g(O=>{var Tn=_t(),St=Te(),be=Ne(),In=Pe();function Pt(n,t,e,r,o){let i=[].slice.call(arguments,1),s=i.length,u=typeof i[s-1]=="function";if(!u&&!Tn())throw new Error("Callback required as last argument");if(u){if(s<2)throw new Error("Too few arguments provided");s===2?(o=e,e=t,t=r=void 0):s===3&&(t.getContext&&typeof o>"u"?(o=r,r=void 0):(o=r,r=e,e=t,t=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(e=t,t=r=void 0):s===2&&!t.getContext&&(r=e,e=t,t=void 0),new Promise(function(c,l){try{let a=St.create(e,r);c(n(a,t,r))}catch(a){l(a)}})}try{let c=St.create(e,r);o(null,n(c,t,r))}catch(c){o(c)}}O.create=St.create;O.toCanvas=Pt.bind(null,be.render);O.toDataURL=Pt.bind(null,be.renderToDataURL);O.toString=Pt.bind(null,function(n,t,e){return In.render(n,e)})});return Nn();})();

;
'use strict'
const lessons=[
 {id:'x8bf1528ef',key:'mosaic',stamp:'嵌',place:'广东 · 汕头',name:'嵌瓷',title:'碎瓷片，怎么开成一朵花？',alt:'粉白色弧形瓷片叠成一朵荷花，旁边是由绿色碎瓷拼出的叶子。',lead:'屋脊上的花要隔着一条街看。现在凑近一点，顺着荷叶的边缘走。',spots:[[24,58,'一条叶脉','两块绿瓷之间露出一线灰，几条细缝往同一处汇拢，就有了叶脉。'],[51,37,'一瓣弧光','花瓣边缘露出瓷片的白胎。原本向内弯的瓷面，正好接住一小片光。']],ask:'荷叶上放射状的细线，是怎么来的？',answers:['在釉面画出细线','让不同的瓷片在这里相接'],right:1,end:'接缝也参与了造型。下次看嵌瓷，试着找出哪一条线其实是两片瓷的边。'},
 {id:'x42763e2cb',key:'loop',stamp:'钩',place:'湖南 · 衡阳',name:'针编',title:'同是棉线，花瓣怎么站起来？',alt:'蓝色手钩方格上，白花紧贴织物，黄色菊花向上舒展。',lead:'先看小白花，再看旁边的大黄花。这里最有意思的是花瓣下面那一小片暗处。',spots:[[19,50,'贴着布面','白花的几片花瓣并排展开，一圈圈线环紧挨着，能看清下面的蓝色方格。'],[68,69,'叠出花影','金黄的花瓣一圈盖一圈。上一层边缘翘起，投在下一层的影子把厚度画了出来。']],ask:'哪一处最能看出花瓣离开了底面？',answers:['花瓣下方的影子','花心的颜色'],right:0,end:'侧光把高度的差别照了出来。去看肖跃莲老师怎样把一朵朵花拼成一只包。'},
 {id:'x19893daf3',key:'bamboo',stamp:'编',place:'广西 · 环江',name:'竹编',title:'一根竹篾，怎样走成一张面？',alt:'细长的深浅两色篾条交错，左上有几根还未收紧。',lead:'盯住一根浅色篾条，看它从哪一根上面跨过，又从哪一根下面钻出来。',spots:[[25,18,'先找线头','左边还有几根没有收紧的篾条。一根根分开看，才知道这一片面是怎样开始的。'],[70,53,'交错的路','顺着浅色篾往下看，深色篾压住它一截，接着它又露出来。深浅错落，斜纹跟着出现。']],ask:'有些浅色篾条看起来断开了，为什么？',answers:['被交叉的深色篾条遮住了','每段都被剪断了'],right:0,end:'编织的纹路来自交错。谭素娟老师做的花竹帽还有另一面，帽底的图案也值得翻过来看。'},
 {id:'x290e27aec',key:'fish',stamp:'印',place:'天津 · 杨柳青',name:'年画',title:'这尾鱼，捎来哪句祝福？',alt:'一尾朱红鲤鱼摆动长尾，画面下方盛开着粉色莲花。',lead:'这张年画里没有写一个字。试着把两样东西的名字念出声来。',spots:[[71,75,'念出花名','粉色花瓣里藏着莲蓬。“莲”和“连”读起来是同一个音。'],[62,36,'尾尾有余','一层层红鳞衬着鲤鱼的肚子。把“鱼”换成同音的“余”，一句祝福就快齐了。']],ask:'把莲花与鲤鱼放在一起，最贴切的祝愿是？',answers:['节节高升','连年有余'],right:1,end:'画里有莲、有鱼，过日子盼着年年有余。再去看看石彦敏老师笔下那个抱鱼的娃娃。'},
 {id:'x3ba1233cf',key:'clay',stamp:'陶',place:'江西 · 景德镇',name:'拉坯',title:'一只瓶子，哪里是它的肩？',alt:'陶轮上的白瓷泥坯，瓶口往下收细，再慢慢向外鼓起。',lead:'先别看手。用目光沿着瓶子外侧，从口沿滑到瓶底，像画一条不停笔的线。',spots:[[55,23,'瓶颈','口沿微微张开，下面这一段窄而直。它把瓶口和宽阔的瓶身接起来。'],[72,48,'转折的地方','窄颈往外放，在这里舒展开来。沿着这道坡再往下，才是最饱满的瓶腹。']],ask:'瓶肩在这条轮廓线的哪一段？',answers:['紧靠陶轮的底部','从细颈向瓶腹展开的地方'],right:1,end:'颈、肩、腹、足，沿着轮廓读一遍，就记住了一件器物的模样。占绍林老师的杯子也可以这样看。'}
]


window.cardMasks={"x1cacf1369": 0, "xdf88e2f65": 0, "xfad76e2d0": 0, "x1af78c189": 0, "x5579331f9": 0, "x8169ce15b": 0, "x42d245027": 0, "x4b62f11ad": 0, "x2a34ad6d3": 0, "x58ac174a1": 0, "x47af2bf8e": 0, "x190ef1244": 0, "xb9e89af08": 0, "x42763e2cb": 0, "x16148dd8d": 0, "x5657e8bd1": 3, "xb7a80a79d": 0, "x805650aeb": 0, "x9136260cb": 0, "x3c11f2408": 0, "xf99020c00": 0, "xe90234296": 0, "x55cc508de": 0, "xb52c238b3": 0, "x703cc5492": 0, "x834c1fd6d": 0, "x4f39913bd": 0, "xb81a9f072": 0, "x488f3ca47": 0, "x6eb880586": 6, "x5f7809ed7": 3, "x58575fa1d": 0, "xbefb9bbd5": 0, "x47bfd102c": 0, "xe7d93c174": 0, "x038731f69": 0, "xeea6af172": 0, "x516402976": 0, "xfbf2431f2": 0, "x59ead565a": 2, "xded44d6af": 0, "x303f29ca1": 0, "xce010f766": 0, "x70e923b92": 0, "x4f2fcb921": 0, "xb765ebbb1": 0, "xbfe85d7f5": 0, "xc9cd31d20": 0, "x4f75963bf": 0, "xa9f618161": 0, "xe8b484719": 0, "xc7c564254": 0, "x6a6f7669f": 0, "xe33efe2cd": 0, "x4f1a9174c": 0, "x631bd5875": 0, "xfe9ff047b": 0, "xe92e0951f": 0, "xa1a833e14": 0, "xf5f270e6c": 0, "x2259855e7": 0};

// Small line drawings denote a field of work, never an invented portrait.
const artsIndex=[
 ['编织扎制','M13 33Q19 74 51 77Q83 74 87 33M13 33Q50 41 87 33Q50 22 13 33M20 45Q50 56 80 45M24 57Q50 66 76 57M32 68Q50 74 68 68M26 36L40 74M40 37L46 76M60 37L54 76M74 36L60 74M37 30Q50 3 63 30','先找一处交叉，再顺着同一根材料往下看。'],
 ['雕刻彩绘','M21 79H79M29 73V64L64 16L80 28L43 73ZM29 64L43 73M57 25L73 37M52 73Q79 60 69 49Q64 43 60 50Q57 58 65 60','看光落在哪里，再看光照不到的凹处。'],
 ['陶瓷烧造','M37 16Q50 13 63 16L62 21H38ZM41 22C42 45 21 40 24 60Q26 74 37 79H63Q74 74 76 60C79 40 58 45 59 22M34 82H66M26 48Q50 54 74 48M28 69Q50 74 72 69M34 58Q44 52 51 61T67 59','沿着器物的轮廓，从最窄处慢慢看到最宽处。'],
 ['食品制作','M13 48Q50 42 87 48Q50 56 13 48Q19 73 40 76H60Q81 73 87 48M35 81H65M31 37C44 29 22 27 34 18M49 36C62 27 38 24 52 12M65 38C77 30 55 25 68 18','想一想，哪一道工序决定了入口时的口感？'],
 ['金属锻铸','M24 41L57 13L74 32L42 58ZM33 34L50 51M50 19L67 38M50 45L76 75L68 83L40 51M16 56L25 59M23 68L30 62M18 43L13 40','找一找金属表面细微的起伏，想象它是怎样成形的。'],
 ['传统建筑','M10 44Q34 40 50 19Q66 40 90 44L84 51H16ZM21 52V74M79 52V74M36 53V74M64 53V74M11 76H89M17 82H83M27 38H73M43 59H57V75M41 19H59M15 43V38M85 43V38','先看屋顶和屋檐，再看它们如何落在柱子上。'],
 ['刺绣印染','M50 21A30 30 0 1 0 50.1 21M43 21V15H57V21M32 62Q44 42 64 49Q61 65 32 62L66 33M66 33Q80 14 81 23Q86 27 66 33M65 19Q93 20 84 56Q79 78 57 70','看看同一种色彩，是怎样随着花纹和光线变化的。'],
 ['纺织服饰','M22 14L39 13Q50 34 61 13L78 14L91 43L77 52L68 39L71 82H29L32 39L23 52L9 43ZM39 13L60 34L40 54V81M61 13L50 24M31 66H69M31 74H69M51 42H62M47 51H58','顺着纹样的走向，看看它在哪里重复、在哪里转弯。'],
 ['器具制作','M32 26Q50 19 68 26V73Q50 80 32 73ZM32 26Q50 33 68 26M32 37Q50 44 68 37M32 62Q50 69 68 62M41 41V64M50 41V64M59 41V64M32 36C22 6 81 4 68 36','想象把它放到手里，哪处最贴合手掌？'],
 ['剪纸刻绘','M31 77A11 11 0 1 1 32 77M69 77A11 11 0 1 1 70 77M40 59L73 14Q75 29 62 42L45 56M60 59L27 14Q25 29 38 42L55 56M50 48L50 49','试着只看被剪掉的空白，那里还藏着什么形状？'],
 ['文房制作','M33 50L65 14L77 24L45 60ZM39 43L51 53M33 50Q19 54 21 71Q21 79 15 83Q43 81 45 60M30 67Q29 74 18 82M54 73Q69 67 83 73M52 79Q70 74 84 79','看一看，手握住它时，力会落在哪一处？'],
 ['中药炮制','M14 46Q50 42 86 46Q84 70 61 76H39Q16 70 14 46M34 81H66M41 45L62 17Q76 9 78 22L57 45M32 36Q12 31 17 15Q35 15 32 36L40 45M22 21L32 36','留意原料经过不同工序之后，形态发生了什么变化。'],
 ['印刷装裱','M26 19H74V75H26ZM20 13H80V19H20ZM20 75H80V81H20ZM36 29H64V63H36ZM44 35V48M51 35V55M57 35V44M56 56H59','把目光从画心移向边沿，看看留白和接缝。'],
 ['漆器髹饰','M15 46Q50 35 85 46V68Q49 80 15 68L15 46Q50 56 85 46M16 46Q23 30 44 29M84 46Q77 30 56 29M44 29L40 20H60L56 29ZM15 60Q50 70 85 60M31 73V78H69V73','换个角度看漆面，留意光泽和纹理的层次。']
]
function artInfo(p){return artsIndex.find(a=>a[0]===p.category)||artsIndex[8]}
function emblem(p){return '<svg class="emblem" aria-hidden="true" viewBox="0 0 100 100"><path d="'+artInfo(p)[1]+'" fill="none" stroke="currentColor" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function shortcuts(p){return [p.province+(p.city||''),p.province+p.name,p.province+p.category,p.province+(p.craft||''),p.city+(p.craft||''),p.category==='陶瓷烧造'?'制瓷 瓷器':p.category==='纺织服饰'?'纺织 服装':'',p.craft?.includes('编织')?'编织':''].join('|')}
@@INCLUDE:lookup.js@@

function literalQuery(q){
 let out=[]
 for(let word of q.toLowerCase().trim().split(/\s+/)){
  word=word.replace(/^(广西壮族自治区|宁夏回族自治区|新疆维吾尔自治区|内蒙古自治区|西藏自治区)/,a=>a.startsWith('内蒙古')?'内蒙古':a.slice(0,2))
  const region=Array.from(new Set(P.map(p=>p.province))).find(x=>word.startsWith(x))
  if(region&&word!==region&&!P.some(p=>word===p.name)){
    out.push(region)
    word=word.slice(region.length).replace(/^[省市]/,'')
  }
  if(word)out.push(word)
 }
 return out
}

const $=q=>document.querySelector(q), M=window.MAPS, dialog=$('#detail')
let P=@@FEATURED@@
let painted=[]
let namesOn=false
const imprint='<footer class="imprint">焕青计划·寻匠中国</footer>'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>'
const group=(ps,k)=>ps.reduce((a,p)=>(p[k]&&(a[p[k]]=(a[p[k]]||0)+1),a),Object.create(null))
const labels=(ps,k)=>Object.keys(group(ps,k))
const sorted=(ps,k)=>Object.entries(group(ps,k)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh'))
const isSmall=()=>matchMedia('(max-width:840px)').matches
let fav=[]
const levels24=['国家级','省级','市级']
const groups24=['据公示','培育相关']
const tierOptions=()=>'<select aria-label="乡村工匠认定层级与收录状态" data-key="tier" class="'+(s.tier?'chosen':'')+'">'+option('','全部层级',s.tier)+'<optgroup label="认定层级">'+levels24.map(v=>option(v,v,s.tier)).join('')+'</optgroup><optgroup label="其他收录依据">'+groups24.map(v=>option(v,v,s.tier)).join('')+'</optgroup></select>'
const fileLevel=p=>p.batch==='第一批'?(p.label==='第一批名师'?'国家级':'据公示'):'培育相关'
const fileLabel=p=>fileLevel(p)==='国家级'?'国家级 · 首批名师':p.label
const defaults={view:'map',chapter:'',object:'',tier:'',work:'',pick:'',author:'',b:'全部',step:1,p:'',c:'',d:'',cat:'',q:'',n:1,slide:0,person:'',about:''}
let s={...defaults},zoom=1,dx=0,dy=0,active='',model=null,frame,loading=0,toastTimer,boardCache,selected=''
const fields={province:'p',city:'c',county:'d'}
let pictures={},ready
const imgs={}
function tell(msg){
 clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').classList.add('show')
 toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2100)
}
function resetZoom(){zoom=1;dx=dy=0}
function parse(){
 const params=new URLSearchParams(location.hash.slice(1));s={...defaults}
 for(const k in defaults)if(params.has(k))s[k]=typeof defaults[k]==='number'?Math.abs(parseInt(params.get(k),10)||0):params.get(k).slice(0,100)
 if(!['map','book','saved','guide','plan','lens','works'].includes(s.view))s.view='map'
 if(!Guide.valid(s.view,s.chapter))s.chapter=''
 if(s.view!=='guide'||!['1','2'].includes(s.object))s.object=''
 if(s.view!=='book'||![...levels24,...groups24].includes(s.tier))s.tier=''
 if(s.author&&!P.some(p=>p.id===s.author))s.author=''
 if(!['saved','named','source','photo','press','process','onsite','site'].includes(s.pick))s.pick=''
 if(s.p&&(!Object.hasOwn(M,s.p)||s.p==='全国'||s.p.includes('/')))s.p=''
 if(s.step<1||s.step>5||!Number.isSafeInteger(s.step))s.step=1
 if(!Number.isSafeInteger(s.slide))s.slide=0
 if(s.p&&!P.some(a=>a.province===s.p))s.p=''
 if(!s.p||!P.some(a=>a.province===s.p&&a.city===s.c))s.c=''
 if(!P.some(a=>a.province===s.p&&a.city===s.c&&a.county===s.d))s.d=''
 if(!P.some(a=>a.category===s.cat))s.cat=''
 const linked=P.find(a=>a.id===s.person);if(linked&&!params.has('b'))s.b=linked.batch
 if(!s.c)s.d=''
 if(!['全部',...labels(P,'batch')].includes(s.b))s.b=defaults.b
}
function url(){
 const u=new URLSearchParams()
 for(const k in defaults)if(s[k]!==defaults[k])u.set(k,s[k])
 return '#'+u.toString()
}
function go(data,replace=false,scroll=false){
 if(!Works){
  if(first27)return
  queued29=null
  if((data.view??s.view)!=='lens'||data.person||data.about){
   tell('正在加载图鉴，稍后自动打开…')
   queued29=()=>go(data,replace,scroll)
   return
  }
 }
 if(card.open)card.close()
 if(!replace){phoneReader.record();history.replaceState({...history.state,returnY26:scrollY},'')}
 const before={...s};Object.assign(s,data);if(s.view!=='book')s.tier=''
 if(!('n' in data)&&!('slide' in data)&&!('person' in data)&&!('about' in data))s.n=1
 if(before.p!==s.p||before.c!==s.c||s.view!==before.view||data.b||'q' in data)resetZoom()
 const modal=!!(s.person||s.about)&&(!replace||!!history.state?.modal)
 const fromResults26=before.view==='works'&&!before.work&&!before.person&&s.view==='works'&&!!s.work
 history[replace?'replaceState':'pushState']({modal,fromResults26},'',url())
 if(s.person||s.about){popup();return}
 render()
 if(Guide.valid(s.view,s.chapter))Guide.align()
 else if(scroll||s.view!==before.view||s.p!==before.p||s.c!==before.c)window.scrollTo(0,0)
}
const simplify=t=>t.toLowerCase().replace(/[·•・.．\s]/g,'')
// Each item points back to a single roster ID. Image labels and formal titles stay distinct.
let Works=null
const searchable=p=>[Works.keywords(p),shortcuts(p),MasterPage.keywords(p.id),p.name,p.province,p.city,p.county,p.category,p.craft,p.paint?.craft,p.paint?.place,...p.tags,...(p.paint?.words||[]),p.name==='黄红缨'?'黄红樱':'',p.name==='陈银付'?'大丰瓷刻':'',p.name==='吴水根'?'苗族银饰锻制':''].join('|').toLowerCase()
const label=b=>b==='第一批'?'首批相关档案':b==='全部'?'全部档案':b
function filter(ignore=[]){
 const q=splitQuery(s.q)
 return P.filter(p=>(s.view!=='book'||!s.tier||ignore.includes('tier')||fileLevel(p)===s.tier)&&(s.view!=='saved'||fav.includes(p.id))&&
  (s.b==='全部'||s.b===p.batch||ignore.includes('b'))&&(!s.cat||p.category===s.cat||ignore.includes('cat'))&&
  (!s.p||p.province===s.p||ignore.includes('p'))&&(!s.c||p.city===s.c||ignore.includes('c'))&&
  (!s.d||p.county===s.d||ignore.includes('d'))&&acceptsQuery(p)&&q.every(w=>p.index.includes(simplify(w))))
}
function option(v,t,cur){return '<option value="'+esc(v)+'" '+(cur===v?'selected':'')+'>'+esc(t)+'</option>'}
function select(k,title,values,blank=''){
 return '<select aria-label="'+title+'" data-key="'+k+'" class="'+(s[k]&&s[k]!==defaults[k]?'chosen':'')+'">'+(blank?option('',blank,s[k]):'')+values.map(v=>option(v,k==='b'?label(v):v,s[k])).join('')+'</select>'
}
function count(ps){
 const a=labels(ps,'province').length,c=labels(ps,'category').length,city=labels(ps,'city').length
 return '<div class="stats"><strong>'+ps.length+'</strong> 份档案　'+(s.p&&!city?'':('<strong>'+(s.p?city:a)+'</strong> '+(s.p?'个市区':'个省级地区')+'　'))+'<strong>'+c+'</strong> 个技艺门类</div>'
}
function row(p,full=false){
 const face=p.id==='xb228a37a4'?'zhou':''
 const profilePic=face?'<img class="pocket-portrait-image" loading="lazy" src="people28/'+face+'-hero-s.webp" alt="人物插画">':''
 return '<button class="row '+(p.paint?'water':'')+'" data-person="'+p.id+'"><span class="pic'+(profilePic?' pocket-portrait':'')+'">'+(profilePic|| (p.art?'<img loading="lazy" src="'+esc(p.avatar||p.art)+'" alt="AI 插画">':p.photo?'<img loading="lazy" src="'+esc(p.photo.src)+'" alt="'+esc(p.name)+'资料照">':emblem(p)))+'</span><span class="txt"><strong>'+esc(p.name)+'</strong>'+(full?'<small>'+esc(p.craft||p.category)+'</small><small>'+esc([p.province,p.city,fileLabel(p)].filter(Boolean).join(' · '))+'</small>':'<small>'+esc(p.province+' · '+(p.craft||p.category)+(p.batch==='第一批'?'':' · '+p.label))+'</small>')+'</span>'+icon(fav.includes(p.id)?'save':'next')+'</button>'
}
function empty(){
 return '<div class="empty">'+(s.view==='saved'&&!fav.length?'<p>打开人物档案，点击收藏，<br>就能在这里找到这位老师。</p><button class="action" data-view="map">去看地图</button>':'<p>'+(s.tier?'原名录暂未收录符合条件的档案。':'当前范围没有匹配档案')+'</p>'+(s.tier?'<a href="https://soulmap.games/gongjiang/">补充工匠资料 ↗</a>':'')+'<button class="soft" data-act="all">在全部档案中查找</button> <button class="link" data-act="reset">清空筛选</button>')+'</div>'
}
function tags(k,items,all,force=false){
 if(!items.length&&!force)return ''
 return '<div class="selector"><button class="tag '+(!s[k]?'active':'')+'" data-tag="'+k+'" data-val="">'+all+'</button>'+items.map(([v,n])=>'<button class="tag '+(s[k]===v?'active':'')+'" data-tag="'+k+'" data-val="'+esc(v)+'">'+esc(v)+' <em>'+n+'</em></button>').join('')+'</div>'
}
function controls(book=true){
 const ps=filter(['p','c','d','cat','tier'])
 return '<div class="filter">'+select('b','名单范围',[...labels(P,'batch'),'全部'])+(book&&s.view==='book'?tierOptions():'')+select('cat','技艺门类',labels(P.filter(p=>p.batch===s.b||s.b==='全部'||p.category===s.cat),'category').sort((a,b)=>a.localeCompare(b,'zh')),'全部门类')+(book?select('p','省级地区',Array.from(new Set([...labels(ps,'province'),s.p].filter(Boolean))),'全国地区'):'')+((s.p&&book&&filter(['c','d']).some(p=>p.city))?select('c','市区',labels(filter(['c','d']),'city'),'全部市区'):'')+((s.c&&book&&filter(['d']).some(p=>p.county))?select('d','区县',labels(filter(['d']),'county'),'全部区县'):'')+((s.tier||s.cat||s.q||s.p||s.b!==defaults.b)&&s.view!=='saved'?'<button data-act="reset" class="link">重置</button>':'')+'</div>'
}
function abbreviate(p){
 if(p.name==='谭素娟')return ['广西 · 环江','看花竹帽编织']
 const here=[p.province,Thread.shortName(p.city||'')].filter(Boolean).join(' · ')
 const craft=(p.craft||p.category||'').replace(/(制作技艺|技艺)$/,'')
 return [here,craft.length<=8?'看'+craft:'查看人物档案']
}
function spotlight(ps){
 const gallery=painted.filter(p=>ps.includes(p))
 return gallery.concat(ps.filter(p=>p.art&&!p.paint))
}
function featured(p){
 const [place,subject]=abbreviate(p)
 const name=esc(p.name)
 const where=p.paint?[...new Set([p.province,p.paint.place].filter(Boolean))].join(' · '):place
 const craft=p.paint?.craft||p.craft||p.category
 return '<button class="feature '+(p.paint?'new-paint':'')+'" data-person="'+p.id+'" aria-label="查看'+name+'的档案"><span class="portrait"><span class="inside">'+(p.art?'<img src="'+esc(spotCover[p.id]||p.art)+'" alt="'+name+'的 AI 漫画样稿">':esc(p.name[0]))+'</span><img class="knot" src="'+(pictures.knot||'weave/knot.png')+'" alt=""></span><span class="caption '+(p.name.length>4?'wide-name':'')+'"><strong>'+name+'</strong><span class="skill">'+esc(craft)+'</span><span class="where">'+icon('pin')+esc(where)+'</span><span class="go">'+(MasterPage.has(p.id)?'看主页':'看档案')+' '+icon('arrow')+'</span></span></button>'
}
function picker(deck,idx){

 if(deck.length<2)return ''
 const prev=(idx-1+deck.length)%deck.length,next=(idx+1)%deck.length
 const offset=deck.length<=5?0:Math.max(0,Math.min(idx-2,deck.length-5))
 const subset=deck.slice(offset,offset+5)
 return '<div class="picker" role="group" aria-label="切换首页名师"><button class="turn" aria-label="上一位名师" data-slide="'+prev+'">'+icon('previous')+'</button>'+subset.map((p,i)=>'<button class="bead" data-slide="'+(offset+i)+'" aria-pressed="'+(offset+i===idx)+'" title="'+esc(p.name+' · '+(p.paint?.craft||p.craft||p.category))+'" aria-label="切换至'+esc(p.name)+'"><img src="'+esc(spotThumbs[p.id]||p.avatar||p.art)+'" alt=""></button>').join('')+'<button class="turn" aria-label="下一位名师" data-slide="'+next+'">'+icon('next')+'</button></div>'
}
function flip(i){
 if(!model?.country||!model.deck?.length)return
 const deck=model.deck
 s.slide=(i+deck.length)%deck.length
 history.replaceState({},'',url())
 const p=deck[s.slide]
 selected=active=p.province
 resetZoom()
 $('.feature').outerHTML=featured(p)
 const old=document.activeElement?.closest('.picker button')
 const idx=old?old.classList.contains('bead')?'current':[...$('.picker').children].indexOf(old):-1
 if($('.picker'))$('.picker').outerHTML=picker(deck,s.slide)
 if(idx==='current')$('.bead[aria-pressed="true"]').focus({preventScroll:true})
 else if(idx>=0)$('.picker').children[idx].focus({preventScroll:true})
 $('.now').textContent=p.name+'，'+p.province+'，'+(p.paint?.craft||p.craft)
 draw()
}
function crumb(k,title){return '<button data-tag="'+k+'" data-val="">'+esc(title)+'</button>'}
function panel(ps){
 const list=ps.slice().sort((a,b)=>Number(!!b.paint)-Number(!!a.paint)).slice(0,50),cities=sorted(filter(['c','d']),'city'), counties=s.c?sorted(filter(['d']),'county'):[]
 const here=s.d||s.c||s.p
 return '<section class="panel"><div class="trail">'+crumb('p','全国')+icon('next')+(s.c?crumb('c',s.p)+icon('next'):'')+(s.d?crumb('d',s.c)+icon('next'):'')+'<span>'+esc(here)+'</span></div><div class="localhead"><h1 class="'+(here.length>5?'long':'')+'">'+esc(here)+'</h1><span>'+ps.length+' 位</span></div>'+
 (!s.c?tags('c',cities,'全部市区'):!s.d?tags('d',counties,'全部区县'):'')+
 (!s.c&&ps.some(p=>!p.city)?'<div class="note">有些档案仅记录到省级，可在下方浏览。</div>':'')+
 '<div class="between jump"><span>当地手艺人</span><button data-view="book">完整名录 '+icon('arrow')+'</button></div>'+
 (ps.length?list.map(p=>row(p)).join(''):empty())+'<p class="note">市县仅作技艺相关地区线索。</p></section>'
}
function showPlaces(){
 dialog.setAttribute('aria-label','选择地区与批次')
 const {field}=model.layer,k=fields[field]
 const all=sorted(model.base,field)
 dialog.innerHTML='<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button><div class="read choose"><h2>'+({p:'选择省份',c:'选择市区',d:'选择区县'})[k]+'</h2>'+controls(false)+'<p class="note">472 份档案包括首批名师 272 位，2025 年、2026 年培育相关档案各 100 份。点开人物可看具体依据。</p>'+
 '<div class="place-list">'+all.map(([v,n])=>'<button data-tag="'+k+'" data-val="'+esc(v)+'">'+esc(v)+' <em>'+n+'</em></button>').join('')+'</div>'+
 (!all.length?'<p class="note">没有更细一级的地区记录，名录中仍可查看人物。</p>':'')+
 '<div class="between"><button class="link" data-act="about">资料与地图说明</button><button class="link" data-view="saved">我的收藏 '+icon('save')+'</button></div></div>'+imprint
 dialog.showModal()
}
function atlas(ps){
 const layer=Thread.layer(M,s.p,s.c),base=filter(layer.field==='province'?['p','c','d']:layer.field==='city'?['c','d']:['d'])
 const country=!s.p,counts=group(base,layer.field)
 const deck=spotlight(ps),idx=s.slide%(deck.length||1),pick=deck[country?idx:0]||ps[0]
 selected=s[fields[layer.field]]||(pick&&pick[layer.field])||''
 const geo=Thread.unpack(M,layer.key)
 if(!geo.list.some(a=>a.name===selected))selected=''
 model={geo,counts,base,layer,labels:[],country,deck}
 active=selected
 const menu={province:'选择省份',city:'选择市区',county:'选择区县'}[layer.field]
 const summary=esc(s.b==='全部'?'收录':s.b)+' <b>'+ps.length+'</b> 位'+icon('down')
 const home=country?'<div class="headline"><h1>乡村工匠<br><span>名师地图</span></h1><div class="metrics"><button class="edition" data-act="places">'+summary+'</button><i aria-hidden="true"></i><button class="categories" data-act="categories"><b>'+labels(ps,'category').length+'</b> 个门类 '+icon('down')+'</button></div>'+
 (s.q||s.cat||s.b!==defaults.b?'<button class="refine" data-act="reset">'+esc([s.q,s.cat].filter(Boolean).join(' · ')||'全部批次')+' '+icon('close')+'</button>':'')+'</div>'+(pick?featured(pick)+picker(deck,idx)+'<span class="now" aria-live="polite"></span>':empty()):panel(ps)
 return '<div class="scene '+(country?'nation':'deeper')+'">'+home+'<div class="mapbox"><canvas id="atlas" aria-label="'+esc(s.c||s.p||'全国')+'乡村工匠地图"></canvas><div class="accessible">'+Object.entries(counts).map(([n,count])=>'<button class="district" data-map="'+esc(n)+'" aria-label="'+esc(n)+' '+count+'位">'+esc(n)+'</button>').join('')+'</div><div class="tip" hidden></div></div><canvas class="thread" aria-hidden="true"></canvas><div class="tools">'+(country?'<button class="name-toggle" data-act="names" aria-pressed="'+namesOn+'" title="显示或隐藏省级地名">'+icon('tagname')+'地名</button>':'')+'<button data-zoom="1" aria-label="放大">'+icon('plus')+'</button><button data-zoom="-1" aria-label="缩小">'+icon('minus')+'</button><button data-zoom="0" aria-label="复位" hidden>'+icon('reset')+'</button><button data-act="places">'+menu+icon('down')+'</button></div></div>'
}
function nav(){
 const tab=(v,ic,title)=>'<button data-view="'+v+'" '+(v===s.view?'aria-current="page"':'')+'>'+icon(ic)+'<span>'+title+'</span></button>'
 $('#nav').innerHTML=tab('map','map','名师地图')+tab('guide','compass','认识乡村工匠')+tab('book','book','人物名录')+tab('works','tagname','代表作')+tab('plan','knotIcon','焕青计划')+tab('saved','save','我的收藏')+'<button data-act="search" aria-label="搜索">'+icon('search')+'<span>搜索</span></button>'
}
function categories(){
 dialog.setAttribute('aria-label','按手艺找老师')
 const list=sorted(filter(['cat','p','c','d']),'category')
 dialog.innerHTML='<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button><div class="read choose categories-menu"><div class="eyebrow">按手艺找老师</div><h2>技艺门类</h2><div class="place-list"><button data-tag="cat" data-val="">全部门类 <em>'+list.reduce((n,a)=>n+a[1],0)+'</em></button>'+list.map(([v,n])=>'<button data-tag="cat" data-val="'+esc(v)+'">'+esc(v)+' <em>'+n+'</em></button>').join('')+'</div></div>'+imprint
 dialog.showModal()
}
function catalogue(ps){
 const chosen=painted.filter(p=>ps.includes(p))
 const order=chosen.concat(ps.filter(p=>!p.paint)).slice((s.n-1)*30,s.n*30)
 const works=[]
 return '<div class="grid">'+(works.length?'<div class="folio">'+works.map(p=>row(p,true)).join('')+'</div>':'')+order.map(p=>row(p,true)).join('')+'</div>'
}
const regionQueue=new Map()
async function loadRegion(province){
 if(M[province])return
 if(!Object.hasOwn(districtFiles,province))throw Error('unknown area')
 if(!regionQueue.has(province)){
  regionQueue.set(province,(async()=>{
   const ctrl=new AbortController(),tid=setTimeout(()=>ctrl.abort(),15000)
   try{
    const req=await fetch(districtFiles[province],{signal:ctrl.signal})
    if(!req.ok)throw Error('load')
    const data=await req.json()
    if(!Array.isArray(data[province]))throw Error('region format')
    Object.assign(M,data)
   }finally{clearTimeout(tid);regionQueue.delete(province)}
  })())
 }
 return regionQueue.get(province)
}
function render(){
 document.querySelector('#print29[open]')?.close()
 if(card.open)card.close()
 MasterPage.reset()
 if(dialog.open)dialog.close()
 nav();const ps=filter(),map=s.view==='map'
 document.body.classList.toggle('has-shelf',map&&!s.p)
 document.body.classList.toggle('mapping',map);model=null;boardCache=null
 const sid=++loading
 const guide=Guide.active(s.view)
 document.body.classList.toggle('reading-guide',guide)
 document.title=guide?Guide.title(s.view):Guide.homeTitle
 if(s.view==='works'){Works.render()}
 else if(s.view==='lens'){renderLens()}
 else if(guide){
  if($('#guide-page')?.dataset.mode!==s.view)Guide.mount($('#app'))
  else if(s.view==='guide')Guide.selectObject()
 }else if(map){
  if(s.p&&Object.hasOwn(districtFiles,s.p)&&!M[s.p]){
   const province=s.p
   $('#app').innerHTML='<section class="region-status" role="status"><p>正在展开'+esc(province)+'地图…</p><button data-act="home">回全国</button></section>'
   loadRegion(province).then(()=>{if(sid===loading&&s.p===province)render()}).catch(()=>{
    if(sid!==loading)return
    $('#app').innerHTML='<section class="region-status" role="status"><p>地图还没加载好，请检查网络。</p><button id="retryArea">再试一次</button><button data-view="book">浏览当地名录</button></section>'
    $('#retryArea').onclick=render
   })
   return
  }
  $('#app').innerHTML=atlas(ps)+(!s.p?shelf():'')
  layout();bindMap()
  ready.then(()=>{if(sid===loading&&model){boardCache=null;layout()}})
 }else{
  const pages=Math.ceil(ps.length/30);s.n=Math.max(1,Math.min(pages,Math.floor(s.n)))
  const title=s.view==='saved'?'我的收藏':'人物名录'
  $('#app').innerHTML='<section class="book"><div class="head"><div><h1>'+title+'</h1>'+count(ps)+'</div><label class="query">'+icon('search')+'<input id="q" type="search" maxlength="80" autocomplete="off" value="'+esc(s.q)+'" placeholder="搜姓名、作品、手艺或地区" aria-label="搜姓名、作品、手艺或地区"></label></div>'+controls()+'<div class="between booknote"><p class="note">'+(s.view==='saved'?'收藏保存在本机浏览器。':'国家级按现有首批名师标注筛选。公示与培育资料另列，点开人物可查依据。')+'</p><button class="link" data-act="about">关于图鉴 '+icon('info')+'</button></div>'+'<div id="matches26">'+listHTML26(ps,pages)+'</div>'+'</section>'
 }
 enhanceView()
 refine26()
 phoneReader.setup()
 if(s.person||s.about)popup()
}
function sizeCanvas(el,w,h,ratio){
 el.width=Math.round(w*ratio);el.height=Math.round(h*ratio)
 const c=el.getContext('2d');c.scale(ratio,ratio)
 return c
}
function layout(){
 if(!model||!$('#atlas'))return
 const el=$('#atlas'),r=el.getBoundingClientRect(),w=r.width,h=r.height,ratio=Math.min(2.5,Math.max(1.6,devicePixelRatio))
 const ctx=sizeCanvas(el,w,h,ratio)
 const unit=Math.min(w/1000,h/780)
 Object.assign(model,{w,h,unit,ctx,ratio})
 draw()
}
function draw(){
 if(!model||!model.ctx)return
 const {geo,w,h,unit,ctx:c,counts,country,ratio}=model
 $('#atlas').style.touchAction=zoom>1?'none':'pan-y'
 const scale=unit*zoom
 dx=Math.min(w*(zoom-1)/2,Math.max(-w*(zoom-1)/2,dx))
 dy=Math.min(h*(zoom-1)/2,Math.max(-h*(zoom-1)/2,dy))
 const x=(w-1000*scale)/2+dx,y=(h-780*scale)/2+dy
 Object.assign(model,{scale,x,y})
 const small=isSmall()&&zoom<1.4
 const pix=Math.round(Math.min(3000,Math.max(800,1000*ratio*scale)))
 if(!boardCache||boardCache.pix!==pix||boardCache.small!==small){
  const base=document.createElement('canvas'),b=sizeCanvas(base,1000,780,pix/1000)
  Thread.drawBase(b,geo,imgs,counts,small)
  boardCache={base,pix,small}
 }
 c.clearRect(0,0,w,h);c.save();c.translate(x,y);c.scale(scale,scale)
 c.drawImage(boardCache.base,0,0,1000,780)
 model.labels=Thread.paint(c,geo,imgs,counts,active,small)
 c.restore()
 $('.tools [data-zoom="0"]').hidden=zoom===1
 $('.tools [data-zoom="-1"]').disabled=zoom<=1
 $('.tools [data-zoom="1"]').disabled=zoom>=4
 const scene=$('.scene').getBoundingClientRect(),canvas=$('.thread'),portrait=$('.portrait')
 if(!country)return
 const ct=sizeCanvas(canvas,scene.width,scene.height,ratio)
 const r=$('#atlas').getBoundingClientRect()
 const drawLabels=()=>{
  ct.save();ct.translate(r.left-scene.left+x,r.top-scene.top+y);ct.scale(scale,scale)
  // Leave the selected province's name clear and lay the other labels over the thread.
  const mark=model.labels.find(l=>l.name===selected)
  if(mark){
   ct.globalCompositeOperation='destination-out'
   ct.fillRect(mark.x-mark.w/2,mark.y-mark.h/2,mark.w,mark.h)
   ct.globalCompositeOperation='source-over'
  }
  if(namesOn)drawNames(ct,model)
  ct.restore()
 }
 if(!portrait){drawLabels();return}
 const p=portrait.getBoundingClientRect(),a=geo.list.find(a=>a.name===selected)
 const cx=p.left-scene.left+p.width/2,cy=p.top-scene.top+p.height/2
 const vwidth=Math.max(2.6,Math.min(4.7,scene.width/360))
 if(a&&active===selected&&zoom===1){
  let end=a.x;const step=isSmall()?0:1
  if(step)while(end>a.l&&Thread.contains(a,end-1,a.y))end--
  const u=r.left-scene.left+x+scale*(end+2),v=r.top-scene.top+y+scale*(a.y+1)
  if(isSmall())Thread.connection(ct,cx,cy-p.height/2,u,v,2.5,true)
  else Thread.connection(ct,cx,cy+p.height/2,u,v,vwidth,false)
 }
 drawLabels()
 ct.beginPath();ct.ellipse(cx,cy,p.width/2,p.height/2,0,0,Math.PI*2);Thread.stitch(ct,vwidth,true)
}
function drawNames(c,m){
 const boxes=m.labels.slice(),sz=Math.max(16,Math.min(32,14/m.scale))
 const areas=m.geo.list.filter(a=>a.name&&a.name!==active&&m.counts[a.name]).sort((a,b)=>m.counts[b.name]-m.counts[a.name])
 c.font='600 '+sz+'px "Songti SC",serif';c.lineJoin='round';c.textAlign='center';c.textBaseline='middle'
 for(const a of areas){
  const w=c.measureText(a.name).width+10,h=sz*1.28
  const acceptable=(x,y)=>x>w/2&&x<1000-w/2&&y>h/2&&y<780-h/2&&!boxes.some(l=>Math.abs(l.x-x)<(l.w+w)/2+2&&Math.abs(l.y-y)<(l.h+h)/2+1)&&!areas.some(r=>r!==a&&Math.abs(r.x-x)<w/2+5&&Math.abs(r.y-y)<h/2+4)
  for(const [dx,dy] of [[0,-h*.8],[0,h*.82],[w*.5+9,0],[-w*.5-9,0],[w*.5,-h*.8],[-w*.5,h*.8]]){
   const x=a.x+dx,y=a.y+dy
   if(!acceptable(x,y))continue
   c.lineWidth=5;c.strokeStyle='#061930';c.strokeText(a.name,x,y);c.fillStyle='#fff6dd';c.fillText(a.name,x,y)
   const l={name:a.name,x,y,w,h};boxes.push(l);m.labels.push(l);break
  }
 }
}
function requestDraw(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
function bindMap(){
 const el=$('#atlas'),tip=$('.tip')
 const areaAt=e=>{
  const r=el.getBoundingClientRect(),m=model
  return Thread.hit(m.geo,m.labels,(e.clientX-r.left-m.x)/m.scale,(e.clientY-r.top-m.y)/m.scale,(isSmall()?7:3)/m.scale,m.counts)
 }
 let drag=null
 const over=e=>{
  if(drag&&e.pointerId===drag.id){
   const px=e.clientX-drag.x,py=e.clientY-drag.y
   if(Math.hypot(px,py)>5)drag.moved=true
   if(drag.moved&&zoom>1){dx=drag.dx+px;dy=drag.dy+py;tip.hidden=true;requestDraw()}
   return
  }
  if(e.pointerType==='touch')return
  const a=areaAt(e),r=el.getBoundingClientRect()
  const name=a&&a.name,n=model.counts[name]
  el.style.cursor=zoom>1?'grab':a?'pointer':'default'
  tip.hidden=!a
  if(a){
   tip.textContent=name+' · '+(n?n+' 位':'暂无收录')
   tip.style.left=Math.max(3,Math.min(r.width-tip.offsetWidth-3,e.clientX-r.left+14))+'px'
   tip.style.top=Math.max(0,e.clientY-r.top-42)+'px'
  }
  const next=n?name:selected
  if(next!==active){active=next;requestDraw()}
 }
 el.onpointermove=over
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,dx,dy};el.setPointerCapture(e.pointerId)
 }
 el.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const skip=drag.moved;drag=null
  if(skip)return
  const a=areaAt(e)
  if(a)chooseArea(a.name)
 }
 el.onpointercancel=()=>{drag=null}
 el.onpointerleave=()=>{tip.hidden=true;if(!drag&&active!==selected){active=selected;requestDraw()}}
}
function chooseArea(name){
 if(!model.counts[name])return tell(name+' · 当前范围暂无收录')
 let k=fields[model.layer.field]
 if(k==='d'&&s.d===name&&filter().length===1)return go({person:filter()[0].id})
 change(k,name)
 if(isSmall()&&(k==='d'||k==='c'&&!M[s.p+'/'+s.c]))$('.panel')?.scrollIntoView({behavior:'smooth',block:'start'})
}

function about(){
 return '<div class="read"><div class="eyebrow">焕青计划·寻匠中国</div><h2>关于寻匠中国</h2><p>从地图上选一处家乡，或在名录里搜一门手艺，就能读到匠人的故事。打开人物页，可以读人物小传，或收藏这位老师。</p><h3>图鉴收录了谁</h3><p>项目收录 472 份档案。首批全国公布 273 位，本项目收录其中 272 位。另收录 2025、2026 年培育相关档案各 100 份。拟认定公示、正式通知和报道分别标注，培育对象不等于已认定名师。图鉴由项目组整理，最终身份以正式公布为准。</p><p><a target="_blank" rel="noopener noreferrer" href="https://chinajob.mohrss.gov.cn/h5/c/2024-05-06/404779.shtml">第一批名师人数</a><a target="_blank" rel="noopener noreferrer" href="https://movement.gzstv.com/news/detail/Zy8V8/">首批拟认定公示</a><a href="https://www.abeedata.com/home/article/detail/id/29309" target="_blank" rel="noopener noreferrer">2025 年拟认定公示</a><a href="https://soulmap.games/gongjiang/">补充或更正人物资料</a></p><h3>人物与作品</h3><p>小传与作品导读由焕青计划根据项目材料、公开名录和报道整理。水彩肖像与漫画由 AI 辅助绘制，尚未逐一经本人确认，画面中的姿态、器物和纹样为艺术示意。名师身份与技艺信息以正式公布资料为准。</p><h3>怎样读这张地图</h3><p>地图根据 <a href="https://datav.aliyun.com/portal/school/atlas/area_selector" target="_blank" rel="noopener noreferrer">DataV GeoAtlas</a> 区域数据绘制。橙色绣片表示当前选区，米白色圆点表示有档案的地区。标记只表示地区汇总，不能用作地址导航。部分地区请通过名录查找。</p><p>收藏只保存在当前设备的浏览器中。</p></div>'
}
function portraitPage(p){
 const visible=new Set(filter());const deck=painted.filter(x=>visible.has(x))
 const i=deck.indexOf(p)
 const other=(n,title,ic)=>'<button aria-label="'+title+'" data-person="'+deck[(i+n+deck.length)%deck.length].id+'">'+icon(ic)+'</button>'
 return '<button class="print-large" data-act="art" aria-label="放大'+esc(p.name)+'的水彩肖像"><img src="'+esc(p.art)+'" alt="'+p.name+'的水彩肖像"><span>'+icon('expand')+'</span></button><div class="print-switch">'+(i>=0&&deck.length>1?other(-1,'上一位名师','previous')+'<span>水彩肖像　'+(i+1)+' / '+deck.length+'</span>'+other(1,'下一位名师','next'):'<span>水彩肖像</span>')+'</div><p class="annotation">AI 绘制，形象待本人确认。'+p.paint.note+'</p>'
}
function popup(){
 const p=P.find(p=>p.id===s.person)
 MasterPage.reset()
 dialog.setAttribute('aria-label',p ? p.name+'的个人主页' : '图鉴说明')
 if(!s.about&&p&&MasterPage.has(p.id)){MasterPage.open(p);actionLine(p);linkProfile(p);return}
 if(p&&!s.about)document.title=p.name+' · '+(p.craft||p.category)+'｜寻匠中国'
 const close='<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button>'
 let body=''
 if(s.about)body=about()
 else if(!p)body='<div class="read">未找到这份人物档案。</div>'
 else{
 const facts=[['名录归属',p.province],['技艺相关地区',[p.city,p.county].filter(Boolean).join(' · ')],['技艺门类',p.category],['具体项目',p.craft||'待补充'],]
 const peers=P.filter(x=>x.id!==p.id&&x.category===p.category&&x.batch===p.batch).slice(0,3)
 body='<article class="profile '+(p.paint?'painted ':'')+(p.art||p.photo?'':'noart')+'"><div class="illustration">'+(p.paint?portraitPage(p):p.art?'<img src="'+esc(p.art)+'" alt="'+esc(p.name)+'的 AI 插画"><small>AI 插画 · 待本人确认</small>':p.photo?'<img class="record-photo" src="'+esc(p.photo.src)+'" alt="'+esc(p.name+' · '+p.photo.caption)+'"><small>'+esc(p.photo.kind==='场景'?'报道现场':'资料照片')+' · 资料来源</small>':emblem(p)+'<em>'+esc(p.category)+'</em>')+'</div><div class="bio"><div class="eyebrow">'+esc(p.label)+'　/　'+esc(p.province)+'</div><h1>'+esc(p.name)+'</h1><h3>'+esc(p.craft||p.category)+'</h3><p>'+esc(p.intro)+'</p>'+(p.question?'<div class="question"><small>想请教老师</small>'+esc(p.paint?.ask||p.question)+'</div>':'')+'<div class="facts">'+facts.filter(f=>f[1]).map(([k,v])=>'<div><span>'+k+'</span>'+esc(v)+'</div>').join('')+'</div><p class="note">'+esc(p.source)+'。'+(p.historic?'公示地仅作地域线索。':'')+''+p.links.map((url,i)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">资料 '+(i+1)+'</a>').join(' ')+'</p><div class="bar"><button class="soft" data-act="share"><span class="direct-url">复制链接</span><span class="just-text">复制简介</span></button><button class="soft" data-act="summary">复制简介</button><button class="action" data-act="save" aria-pressed="'+String(fav.includes(p.id))+'">'+icon('save')+(fav.includes(p.id)?'取消收藏':'收藏老师')+'</button><button class="soft" data-act="locate">'+icon('map')+' 地图查看</button>'+(p.strip&&p.paint?'<button class="link" data-act="strip">三格看手艺</button>':p.art&&!p.paint?'<button class="link" data-act="art">漫画图册</button>':'')+'</div>'+(peers.length?'<div class="note">同门类　'+peers.map(q=>'<button class="link" data-person="'+q.id+'">'+esc(q.name)+'</button>').join('　')+'</div>':'')+'</div></article>'
 }
 dialog.innerHTML=close+body+imprint
 const bar=$('dialog .bio .bar'),facts=$('dialog .facts')
 if(p&&facts){
  const note=$('dialog .bio .note'),fold=document.createElement('details')
  fold.className='fold'
  fold.innerHTML='<summary>档案资料与来源 '+icon('down')+'</summary>'
  facts.before(fold);fold.append(facts,note)
 }
 if(bar&&facts)(facts.closest('.fold')||facts).before(bar)
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
 if(p&&!s.about){actionLine(p);linkProfile(p)}
}
function close(){
 if(history.state?.modal){history.back()}else{Object.assign(s,{person:'',about:''});history.replaceState({},'',url());render()}
}
function change(key,value){
 const patch={[key]:value,slide:0,n:1}
 if(key==='b')Object.assign(patch,{p:'',c:'',d:'',cat:''})
 if(key==='p')Object.assign(patch,{c:'',d:''})
 if(key==='c')patch.d=''
 if(key==='cat'){patch.c='';patch.d=''}
 go(patch)
}
const usingPreview=false
const directoryURL=new URL('https://soulmap.games/xunjiang/')
function publicLink(p){return new URL('p/'+p.id+'/',directoryURL).href}
function bioText(p){
 const text=window.MASTERS.find(m=>m.id===p.id)?.intro||p.intro
 return [p.name+' · '+(p.craft||p.category),p.province+' · '+p.label,text,publicLink(p),'焕青计划·寻匠中国'].join('\n')
}
async function copyPerson(button,intro=false){
 const p=P.find(p=>p.id===s.person)
 if(!p)return
 const txt=intro?bioText(p):publicLink(p)
 try{
  await navigator.clipboard.writeText(txt)
  if(!button.dataset.idle)button.dataset.idle=button.innerHTML
  button.textContent='已复制';button.setAttribute('role','status')
  clearTimeout(button.restore)
  button.restore=setTimeout(()=>{button.innerHTML=button.dataset.idle;button.removeAttribute('role')},1750)
 }catch{window.prompt(intro?'请复制这位老师的简介':'请复制这位老师的主页链接',txt)}
}
const card=document.createElement('dialog')
card.id='share-slip';card.setAttribute('aria-label','分享老师主页');document.body.append(card)
card.addEventListener('click',e=>{if(e.target===card||e.target.closest('[data-dismiss]'))card.close()})
function legacyQR(){
 card.setAttribute('aria-label','分享个人主页二维码')
 const p=P.find(x=>x.id===s.person)
 if(!p)return
 const url=publicLink(p)
 card.innerHTML='<div class="slip-sheet"><button type="button" data-dismiss aria-label="关闭分享">'+icon('close')+'</button><div class="slip-top">寻匠中国　/　'+esc(p.province)+'</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.craft||p.category)+'</p><div class="slip-code"></div><p>扫码读这位老师的故事</p><div class="slip-ops"><button data-act="share">复制链接</button><a class="slip-download" download="'+esc(p.name)+'-寻匠中国.png">保存二维码</a></div><small>焕青计划·寻匠中国</small></div>'
 card.showModal()
 QRCode.toDataURL(url,{width:580,maskPattern:'xe053f1a6e,x8aa92ebde,x6f2630ab7,x9136260cb,xe90234296,x516402976,xce010f766,x70e923b92,x53ffdc476,xe92e0951f,xeb6f4a829'.split(',').includes(p.id)?0:undefined,margin:4,color:{dark:'#061c34',light:'#ffffff'},errorCorrectionLevel:'M'},(err,data)=>{
  if(err){card.querySelector('.slip-code').textContent='请使用下方链接分享';card.querySelector('a').hidden=true;return}
  const img=new Image();img.alt=p.name+'个人主页二维码';img.src=data
  card.querySelector('.slip-code').replaceChildren(img)
  card.querySelector('a').href=data
 })
}
function actionLine(p){
 lastViewed(p);
 const box=dialog.querySelector('.mp-actions,.bio .bar')
 if(!box)return
 const label=dialog.querySelector('.mp-sign h1,.bio h1')
 if(label){label.tabIndex=-1;label.focus({preventScroll:true})}
 box.insertAdjacentHTML('afterend','<div class="profile-links"><button type="button" data-act="qr">'+icon('expand')+' 分享二维码</button><a href="https://soulmap.games/gongjiang/">补充或更正资料 ↗</a></div>')
}

function click(e){
 if(first27)return
 if(extraClick(e)) return
 const el=e.target.closest('[data-map],button')
 if(!el)return
 if(el.dataset.lesson!==undefined){lensOpen(Number(el.dataset.lesson));return}
 if(el.dataset.act==='qr'){sharePerson();return}
 if(el.dataset.act==='summary'){copyPerson(el,true);return}
 if(el.dataset.act==='share'){copyPerson(el);return}
 if(MasterPage.handle(el))return
 const {act,view,person,map,slide,page,zoom:z,tag,val}=el.dataset
 if(person){if(Guide.active(s.view))Guide.pause();go({person,about:''},dialog.open);return}
 if(tag){change(tag,val);return}
 if(map){chooseArea(map);return}
 if(act==='search'){
  go({...defaults,view:'book',b:'全部'},false,true)
  if(!Works&&queued29){const run=queued29;queued29=()=>{run();$('#q')?.focus({preventScroll:true})};return}
  $('#q')?.focus({preventScroll:true});if($('#q'))phoneReader.reveal($('#q'));return
 }
 if(act==='places'){showPlaces();return}
 if(act==='categories'){categories();return}
 if(act==='names'){namesOn=!namesOn;el.setAttribute('aria-pressed',namesOn);draw();return}
 if(view){
  if(view==='lens'){Guide.pause();lensOpen(nextLesson());return}
  if(view==='works'||s.view==='works'||s.view==='lens'){Guide.pause();go({...defaults,view},false,true);return}
  if(view==='book'&&s.view!=='book'&&!s.p&&!s.q&&!s.cat&&s.b===defaults.b){
   if(Guide.active(s.view))Guide.pause()
   go({...defaults,view,b:'全部'},false,true);return
  }
  if(Guide.active(s.view)||Guide.active(view)){
   Guide.pause()
   go({...defaults,view,b:view==='saved'?'全部':defaults.b},false,true)
   return
  }
  if(s.view===view&&view==='map'){go({...defaults},false,true);return}
  if(view==='saved')go({...defaults,b:'全部',view})
  else if(s.view==='saved')go({...defaults,view})
  else go({view,n:1})
  return
 }
 if(page){
  go({n:s.n+Number(page)},false,true)
  if(narrow26.matches)$('#matches26')?.scrollIntoView({block:'start'})
  return
 }
 if(z){zoom=Number(z)?Math.max(1,Math.min(4,zoom+Number(z)*.55)):1;draw();return}
 if(slide!==undefined){flip(Number(slide));return}
 if(act==='home')go({...defaults},false,true)
 if(act==='reset')go({...defaults,view:s.view,b:'全部'})
 if(act==='all')go({...defaults,q:s.p||s.cat||s.b!=='全部'||s.tier||s.view==='saved'?s.q:'',view:'book'})
 if(act==='about')Guide.pause()
 if(act==='about')go({about:'1',person:''})
 if(act==='close'){if(s.person||s.about)close();else dialog.close()}
 if(act==='locate'){const p=P.find(p=>p.id===s.person);go({...defaults,b:p.batch,p:p.province,c:p.city||'',d:p.county||''},true,true)}
 if(act==='save'){
  fav=fav.includes(s.person)?fav.filter(id=>id!==s.person):[...fav,s.person]
  try{localStorage.setItem('xj:stars',JSON.stringify(fav))}catch{window.alert('当前浏览器没有开放存储权限，本次收藏仅在关闭页面前保留。')}
  el.innerHTML=icon('save')+(fav.includes(s.person)?'取消收藏':'收藏老师')
  el.setAttribute('aria-pressed',String(fav.includes(s.person)))
 }
 if(act==='strip')artBook({...P.find(p=>p.id===s.person),paint:null})
 if(act==='art')artBook(P.find(p=>p.id===s.person))
 if(act==='bio')popup()
}
function artBook(p){
 if(p.paint){
  dialog.innerHTML='<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button><div class="print-view"><button class="back" data-act="bio">'+icon('previous')+' 返回档案</button><img src="'+esc(p.art)+'" alt="'+p.name+'的水彩漫画"><h2>'+p.name+'　'+p.paint.craft+'</h2><p>AI 绘制，形象待本人确认。'+p.paint.note+'</p></div>'+imprint
  dialog.scrollTop=0;return
 }
 if(p.strip){
  dialog.innerHTML='<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button><div class="read collection"><button class="back" data-act="bio">'+icon('arrow')+' 返回档案</button><div class="flex"><img class="headshot" src="'+p.avatar+'" alt="单独绘制的漫画头像"><div><h2>'+esc(p.name)+' · 花竹帽</h2><p class="note">头像、场景与三格漫画均为 AI 生成样稿，待本人核对。</p></div></div><img class="strip" src="'+p.strip+'" alt="谭素娟展示花竹帽，指尖轻触帽沿的编纹"><details><summary>看完整工艺场景</summary><img class="strip" src="'+p.art+'" alt="工作场景"></details></div>'+imprint;dialog.scrollTop=0;return
 }
 
 dialog.innerHTML='<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button><div class="read"><button class="back" data-act="bio">'+icon('arrow')+' 返回档案</button><h2>'+esc(p.name)+'的漫画图册</h2><p class="note">同一张 AI 漫画的三种取景 · 待本人核对，不作实物照片</p><div class="triptych"><img alt="工艺场景" src="'+p.art+'"><img alt="头像" src="'+p.art+'"><img alt="工艺局部" src="'+p.art+'"></div></div>'+imprint;dialog.scrollTop=0
}
window.addEventListener('popstate',e=>{
 if(first27)return
 if(!Works){
  queued29=null
  if(!directGame29()){queued29=()=>{parse();resetZoom();render()};return}
 }
 sheet26.close()
 const last=s.view
 $('#wk-zoom[open]')?.close()
 parse();resetZoom()
 if(last!==s.view||s.person||s.about)Guide.pause()
 const pos=$('.panel')?.scrollTop
 render()
 if(pos&&$('.panel'))$('.panel').scrollTop=pos
 if(Number.isFinite(e.state?.returnY26)&&!s.person&&!s.about){
  const current=location.href
  requestAnimationFrame(()=>{if(location.href===current)window.scrollTo(0,e.state.returnY26)})
 }
 if(Guide.active(s.view)&&!s.person&&!s.about&&!e.state){
   if(s.chapter) Guide.align()
   else window.scrollTo(0,0)
 }
})
document.addEventListener('click',click)
document.addEventListener('change',e=>{if(e.target.dataset.key)change(e.target.dataset.key,e.target.value)})
function query(e){
 if(e.target.id!=='q'||e.isComposing)return
 if(s.q===e.target.value)return
 s.q=e.target.value;s.n=1;s.slide=0
 history.replaceState({},'',url())
 const ps=filter()
 $('#matches26').innerHTML=listHTML26(ps,Math.ceil(ps.length/30))
 emptyHints26($('.book'),ps)
 $('.book .stats').outerHTML=count(ps)
 const brief=$('.book .ed-brief')
 if(brief)brief.textContent=ps.length+' 位手艺人　·　'+labels(ps,'category').length+' 个门类'
 $('.book .filter').outerHTML=controls()
 $('.book .wk-bridge')?.remove()
 Works?.decorate()
 Editions.render()
 bookExtras26()
 updateFilter26()
}
document.addEventListener('input',query);document.addEventListener('compositionend',query)
document.addEventListener('keydown',e=>{
 if(first27||document.querySelector('#print29[open]')||sheet26.open||$('#wk-zoom[open]')||e.target.id==='wq'||card.open||e.defaultPrevented||e.target.tagName==='VIDEO')return
 if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&e.target.tagName!=='INPUT'&&e.target.tagName!=='SELECT'){
  const delta=e.key==='ArrowLeft'?-1:1
  if(dialog.open){const btn=$(delta<0?'.print-switch button:first-child':'.print-switch button:last-child');if(btn){e.preventDefault();btn.click()}}
  else if(model?.country&&model.deck.length>1){e.preventDefault();flip(s.slide+delta)}
 }
 if(e.key==='Enter'&&e.target.id==='q'&&!e.isComposing&&e.keyCode!==229)e.target.blur()
 if(e.key==='Escape'&&!dialog.open&&s.view==='works'&&s.work){go({work:'',n:s.n},false,true);return}
 if(e.key==='Escape'&&!dialog.open&&(s.view!=='map'||s.p)){
  if(s.view!=='map')go({...defaults})
  else change(s.d?'d':s.c?'c':'p','')
 }
 if(e.key==='/'&&!dialog.open&&e.target.id!=='q'){e.preventDefault();go({...defaults,view:'book',b:'全部'});$('#q')?.focus()}
})
dialog.oncancel=e=>{e.preventDefault();if(s.person||s.about)close();else dialog.close()}
dialog.onclick=e=>{if(e.target===dialog){if(s.person||s.about)close();else dialog.close()}}
const artURL=name=>(window.xjFiles||{})[name]||name
const lookImg=(l,small=false)=>artURL('look/'+l.key+(small?'-s':'')+'.webp')
const byID=id=>P.find(x=>x.id===id)
const grades=new Set()
try{JSON.parse(localStorage.getItem('xj:craft-1')||'[]').forEach(k=>{if(lessons.find(l=>l.key===k))grades.add(k)})}catch{}
const markCount=()=>grades.size?grades.size+' / 5 枚印记':'集五印'
const playNum=()=>Math.max(0,Math.min(4,Number.isInteger(s.step)?s.step-1:0))
const walkLink=i=>new URL('k/'+(i+1)+'/',directoryURL).href
const badgen=(l,on)=>'<span class="woodmark '+(on?'pressed':'')+'" aria-hidden="true">'+l.stamp+'</span>'
function lensOpen(i=0){
 go({...defaults,view:'lens',step:i+1},!!s.person,true)
}
const nextLesson=()=>Math.max(lessons.findIndex(l=>!grades.has(l.key)),0)
function lessonBanner(i,style=''){
 const l=lessons[i]
 return `<button class="go-study ${style}" data-lesson="${i}"><img alt="" src="${lookImg(l,true)}"><span><small>动手试试　·　${l.name}</small><strong>${Studio28.art[i][0]}</strong></span>${icon('arrow')}</button>`
}
function shelf(){
 return `<section class="shelf" aria-label="手艺小课"><div class="shelf-top"><div><small>寻匠中国　 /　 五堂手艺小课</small><h2>挑一门，试试手。</h2></div><button data-lesson="${nextLesson()}">${grades.size>0&&grades.size<5?'接着做':'动手试一试'} ${icon('arrow')}</button></div><div class="strip-look">${lessons.map((l,i)=>`<button data-lesson="${i}"><img src="${lookImg(l,true)}" loading="lazy" alt=""><span>0${i+1}　${l.place}</span><strong>${l.name} · ${Studio28.art[i][1]}</strong></button>`).join('')}</div><div class="shelf-end"><span>以上为 AI 技艺示意图</span><button data-view="guide">认识乡村工匠 ${icon('next')}</button></div></section>`
}
// Five interactive studies. All measurements describe this game, not trade standards.
const Studio28=(()=>{
 const art=[
 ['让碎瓷开花','嵌一朵莲','错瓣重莲','点三处虚线，给荷花补上弧形瓷片。','把内圈转到两瓣之间。让每瓣背后都透出一条缝。','一圈瓷片，尖朝外就像花。内外两圈错开，远看才有层次。','把两排纸片错开半格，再退两步看花影。实物瓷片锋利，用纸就好。','大寮嵌瓷 · 屋脊上的花','看看平面的瓷片怎样立起来。','BV1wE411A7Qo',['胭脂','月白','青莲']],
 ['一根线，钩成串','三针起步','松紧如一','在标尺上点一下，或拖动钩针松手。钩出三针，试试长短。','在金线附近连钩五针，尽量一样长。可以退回上一针。','一个线圈套过另一个，就连成了锁针。松紧一变，下一行的边也容易起伏。','用浅色粗线跟着视频练锁针。先钩五针，摊在桌上看看哪一针最松。','零基础钩织 · 锁针起针','盯住钩头，看新线怎样穿过旧圈。','BV14a411n7Rf',['栀黄','珊瑚','海青']],
 ['让竹篾走起来','一上一下','编出斜纹','点最下面一行的交叉处换上下。和上一行交错，编出一上一下。','点下面两行，把“两上两下”的纹样逐行向右移一格。','同一根横篾，一次跨一根是平纹的节奏。改成跨两根、压两根，再逐行错开，就有了斜纹。','用两色纸条代替竹篾。先编一上一下，下一行把顺序反过来。','压一挑一 · 竹编入门','看看第一根横条和第二根是怎样错开的。','BV18p4y1i7DG',['竹青','栗棕','黛蓝']],
 ['一尾鱼，印两回','对准墨线','一丝不差','拖动色版，让左右的十字对齐，再按「套印」。也能用方向键。','先对齐鱼身，再印鱼鳍。十字偏一小步，纸上就会露白。','色版一偏，鱼肚就露出白边。杨柳青年画讲究半印半绘，印出线条和色块，再用笔添细节。','在两张薄纸上分别画鱼的轮廓和色块。对着光叠起来，看看怎样做记号才容易对准。','《非遗里的中国》· 杨柳青年画','看勾、刻、印、绘、裱中，哪一步换成了笔。','BV1SoJPzbE6c',['朱砂','赭金','孔雀']],
 ['收一收，瓶肩就有了','收颈鼓腹','拉一只玉壶春','拖右边的两个圆点，让泥坯贴近虚线。也能选部位，再点收、放。','调好口、颈、肩、腹四处，直到轮廓贴住虚线。','指尖收放一点，转一圈就改变了整只瓶子的弧线。做真坯时，还要顾着转速、湿度和壁厚。','找一只瓶子，沿着它的影子描半条轮廓，试着认出口、颈、肩和腹。','粗陶花瓶 · 拉坯与修坯','看手指停在什么高度，瓶颈才慢慢收细。','BV1QU4y1m7Vz',['青瓷','玉白','赤陶']]
 ]
 const colors=[['#ffeada','#ed9079','#9b3941'],['#fff5df','#fff6da','#b3754c'],['#ccffec','#70b4ad','#286368']]
 const names=['花瓣','线圈','竹篾','色版','泥坯']
 const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 const clip=(x,l,h)=>Math.min(h,Math.max(l,x))
 const line=(d,c,w=1,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${a}/>`
 const grad=(id,c,x=0,y=1)=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${c.map((s,j)=>`<stop offset="${j/(c.length-1)}" stop-color="${s}"/>`).join('')}</linearGradient>`
 const circle=(x,y,r,c,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${a}/>`
 const point=(x,y,n,active)=>`<g transform="translate(${x} ${y})">${circle(0,0,10,active?'#fdd391':'#183b36','stroke="#fff0c9" stroke-width="1.4"')}<text text-anchor="middle" y="4" font-size="11" fill="${active?'#183b36':'#fff0c9'}">${n}</text></g>`
 const dot='#ffdc94',dash='stroke-dasharray="4 4"',ink='#3f2a23'
 const history={},stars={}
 try{const v=JSON.parse(localStorage.getItem('xj:hand-28'));lessons.forEach(l=>{if([1,2].includes(v?.[l.key]))stars[l.key]=v[l.key]})}catch{}
 // Remember only finished studies and their palette, never a profile or a photo.
 const pieces={}
 try{
  const saved=JSON.parse(localStorage.getItem('xj:samples-28'))
  for(const l of lessons){
   const item=saved?.[l.key]
   if(item&&[0,1,2].includes(item.hue)&&typeof item.hard==='boolean'&&stars[l.key]){
    const chain=Array.isArray(item.chain)?item.chain.slice(0,5).filter(x=>Number.isInteger(x)&&x>=48&&x<=312):[]
    const radii=Array.isArray(item.radii)&&item.radii.length===4&&item.radii.every(v=>Number.isInteger(v)&&v>=17&&v<=96)?item.radii:null
    const angle=Number.isInteger(item.angle)&&Math.abs(item.angle-18)<=2?item.angle:18
    pieces[l.key]={hard:item.hard,hue:item.hue,chain,radii,angle}
   }
  }
 }catch{}
 function collect(l,q){
  pieces[l.key]={hard:q.hard,hue:q.hue,chain:q.v.chain?.slice()||[],angle:q.v.angle??18,radii:q.v.r?.slice()||null}
  try{localStorage.setItem('xj:samples-28',JSON.stringify(pieces))}catch{}
 }
 function sample(i,l){
  const own=pieces[l.key]
  if(!own)return badgen(l,grades.has(l.key))
  const q=fresh(i,own.hue,own.hard)
  q.done=true
  if(i===0){q.v.left=[];q.v.angle=own.angle}
  if(i===1){q.v.chain=own.chain;q.v.x=own.chain[own.chain.length-1]??105}
  if(i===2){q.v.weft=q.v.weft.map((_,k)=>target((q.hard?2:3)+Math.floor(k/6),k%6,q.hard))}
  if(i===3){q.v.x=q.v.y=0}
  if(i===4)q.v.r=own.radii||clayGoal(q.hard)
  const graphic=paint[l.key](q).replace(/(id="|#)([a-zA-Z]+28)\b/g,'$1album'+i+'$2')
  return `<svg aria-hidden="true" class="hMini" viewBox="0 0 360 244">${graphic}</svg>`
 }
 function album(){
  const want=['喜欢配色，试试拼花','喜欢慢慢来，从一根线起步','喜欢找规律，两色纸就能试','喜欢画画，试着分色','喜欢器物，先看轮廓']
  return lessons.map((l,i)=>{
   const own=pieces[l.key],status=own?art[i][10][own.hue]+' · '+art[i][own.hard?2:1]:grades.has(l.key)?'已集印 · 试试新玩法':want[i]
   return `<div class="hAlbum"><button data-lesson="${i}">${sample(i,l)}<span>${l.name}<small>${status}</small></span></button><button data-person="${l.id}">${byID(l.id).name} ↗</button></div>`
  }).join('')
 }

 function fresh(i,hue=0,hard=false){
  return {hue,hard,done:false,tries:0,undo:[],note:'',v:[
   {left:hard?[]:[1,5,8],angle:hard?0:18},
   {chain:[],x:105},
   {weft:[false,false,false,false,false,false,false,false,false,false,false,false]},
   {x:hard?-15:24,y:hard?9:-18,layer:0},
   {r:hard?[65,51,37,57]:[40,61,62,49],sel:1}
  ][i]}
 }
 const target=(row,col,hard)=>hard?(col-row+12)%4<2:(col+row)%2===0
 const clayY=[37,82,130,180],clayGoal=h=>h?[42,24,54,76]:[40,32,62,79],parts=['口','颈','肩','腹']
 const claySteps=h=>h?[0,1,2,3]:[1,3]
 const drift=(q,k)=>q.v.r[k]-clayGoal(q.hard)[k]
 const gap=q=>q.hard?2:6
 const paint={
 mosaic({hue,v,hard,done}){
  const a=[colors[0],colors[1],['#eee2fa','#b597c5','#614066']][hue]
  const leaf='M0 0Q-34 -40 -15 -73 Q-10 -83 0 -94 Q35 -62 22 -38 Q17 -20 0 0Z'
  const petal='M-2 -13Q-48 -63 -5 -102L1 -109Q39 -71 20 -41Q12 -24 2 -12Z'
  return `<defs>${grad('glaze28',[a[2],a[1],a[0],a[1]],1,.1)}${grad('jade28',['#133932','#467653','#99bf84','#355743'],1,.2)}${grad('rim28',['#fff9d3','#d98435','#92552b'])}
   <g id="petal28"><path d="${petal}" fill="#071d1b" transform="translate(1 4)"/><path d="${petal}" fill="url(#glaze28)" stroke="#ffe3b4" stroke-width=".85"/>
   ${line('M1 -105Q26 -71 14 -47','#fffefa',2.2,'opacity=".78"')}${line('M0 -14Q-9 -51 0 -89',a[2],.65)}${line('M-4 -24Q-21 -55 -11 -76',a[0],.7)}
   ${many(5,k=>circle(-6+k*2,-85+k*4,1.1-k*.1,a[2],'opacity=".45"'))}</g></defs>
   <g transform="translate(180 122)">
   ${many(2,j=>`<g transform="rotate(${j*180+68}) scale(1.2 1.66)"><path d="${leaf}" fill="url(#jade28)" stroke="#c5b788"/>${line('M0 0L0 -92M0 -20L-17 -49M0 -35L21 -57M0 -55L-10 -76','#ddcb8b',.85)}</g>`)}
   ${many(10,k=>`<g transform="rotate(${k*36})">${v.left.includes(k)?`<g data-slot="${k}" style="cursor:pointer"><path d="${petal}" fill="#fee1ac20" stroke="#f9d6a3" stroke-width="1.6" ${dash}/>${circle(0,-82,11,dot)}${line(`M-5 -82h10 M0 -87v10`,'#214036',1.7,'transform="rotate('+(-k*36)+' 0 -82)"')}${circle(0,-84,25,'transparent')}</g>`:'<use href="#petal28"/>'}</g>`)}
   <g transform="rotate(${v.angle}) scale(.65)">${many(10,k=>`<use transform="rotate(${k*36})" href="#petal28"/>`)}</g>
   ${circle(0,0,19,'url(#rim28)','stroke="#c88a40"')}${many(14,k=>`<g transform="rotate(${k*360/14})">${circle(0,23,3.1,'url(#rim28)')}</g>`)}${many(7,k=>circle(Math.cos(k*1.04)*11,Math.sin(k*1.04)*11,3,'#784420','stroke="#ffdb87"'))}${circle(0,0,4,'#ffebaf')}
   ${hard&&!done?line('M-55 -97A112 112 0 0 1 55 -97M48 -102L55 -97L46 -96',dot,1.4):''}</g>`
 },
 loop({hue,v,hard,done}){
  const c=['#ffcd67','#ee8b74','#81c9c8'][hue],x=v.x
  const yarn=d=>line(d,'#775032',9)+line(d,c,7)+line(d,'#fff2d8',2.2,'stroke-dasharray="1 4" opacity=".65"')
  let length=38
  const loops=v.chain.map((n,k)=>{
   const w=25+(n-58)*.16,pos=length;length+=w
   return `<g transform="translate(${pos} 105) scale(${w/48} 1)">${yarn('M-4 0C8 -26 26 -23 52 0C26 23 7 26 -4 0')}${line('M6 -2Q20 9 40 3','#fff9cf',2)}<text x="23" y="49" text-anchor="middle" fill="#fbe5b5" font-size="14">${k+1}</text></g>`
  }).join('')
  return `<defs>${grad('steel28',['#5a817c','#f7f5dc','#819b99','#3d5d54'])}</defs>
   ${yarn('M5 71Q13 46 38 105') }${loops}
   <g transform="translate(${length} 105)">${yarn(`M-5 0 C17 -41 ${13+x*.14} -10 25 0 Q6 45 -5 0`)}</g>
   <g transform="translate(${length+21} 96) rotate(-17) scale(${Math.min(1,(344-length)/270)} 1)"><path d="M9 -5 Q-9 -15 -8 1Q-7 8 6 7L168 7V-6L18 -6L4 1Q-3 -1 9 -5Z" fill="url(#steel28)"/><rect x="89" y="-10" width="178" height="22" rx="10" fill="#ba7142"/>${line('M96 -5H250','#ffdda2',2)}</g>
   ${done?'':`<rect x="42" y="172" width="276" height="14" rx="7" fill="#0e2927"/><rect x="${180-(hard?13:39)}" y="172" width="${hard?26:78}" height="14" rx="6" fill="#d7a45a"/>
   ${many(21,k=>line(`M${48+13.2*k} 182v${k%5===0?10:5}`,'#f8edcd'))}
   ${line(`M${x} 164v29`,dot,3)}${circle(x,177,9,'#ee9459','stroke="#fff8df" stroke-width="2"')}
   <g fill="#fff3d8" font-size="12" text-anchor="middle"><text x="50" y="210">紧</text><text x="180" y="210">松紧标尺</text><text x="310" y="210">松</text></g>`}`
 },
 bamboo({hue,v,hard,done}){
  const h=['#81a57c','#c47c51','#528f99'][hue],start=hard?2:3
  const strip=(x,y,w,n,vertical)=>`<rect x="${x}" y="${y}" width="${w}" height="${n}" fill="url(#${vertical?'reed28':'reedH28'})" stroke="#15251cb5" stroke-width="1.3"/>${many(5,k=>line(vertical?`M${x+4+k*7} ${y}v${n}`:`M${x} ${y+4+k*7}h${w}`,k%2?'#ffe196':'#724922',.7,'opacity=".36"'))}`
  return `<defs>${grad('reed28',['#99623c','#f4d693','#deb66e','#ffe5aa','#a67a3d'],1,0)}${grad('reedH28',['#22483a',h,h,'#203f38'])}</defs>
   ${many(6,c=>strip(53+43*c,12+c%2*5,39,211,true))}
   ${many(4,r=>{let y=35+r*43;return strip(32+r%2*6,y,295,39,false)+many(6,c=>{
    const n=(r-start)*6+c,x=53+43*c,top=n<0?target(r,c,hard):v.weft[n]
    return `${top?'':strip(x,y-3,39,45,true)}${n>=0&&!done?`<rect tabindex="0" role="button" aria-pressed="${top}" aria-label="第${r+1}行第${c+1}列，${top?'横':'竖'}篾在上" data-weft="${n}" style="cursor:pointer" x="${x-2}" y="${y-2}" width="43" height="43" fill="transparent"/>`:''}`
   })})}
   ${done?'':line(`M19 ${35+start*43}h-6V203h6M341 ${35+start*43}h6V203h-6`,dot,2)}`
 },
 fish({hue,v,hard,done}){
  const c=['#df5430','#c88e19','#218375'][hue]
  const body='M68 122 Q121 39 226 112 Q243 122 221 132 Q125 194 68 128 Q60 126 68 122Z'
  const fins='M222 119Q249 73 290 61Q284 104 253 121Q286 123 300 164Q249 163 219 127ZM121 83Q146 52 196 61L178 89ZM139 160Q152 188 196 181L173 151Z'
  const cross=(x,y,cl,w)=>line(`M${x-10} ${y}h20M${x} ${y-10}v20`,cl,w)
  const shift=`translate(${v.x} ${v.y})`
  return `<defs>${grad('verm28',[c,c,'#fac576','#fff3cd'])}<clipPath id="scales28"><path d="${body}"/></clipPath></defs>
   <rect x="21" y="15" width="318" height="214" rx="2" fill="#f5e3bc"/>
   ${many(18,k=>line(`M25 ${k*12+20}q150 -7 309 0`,'#c99255',.65,'opacity=".18"'))}
   <g transform="${v.layer?'':shift}"><path d="${body}" fill="url(#verm28)"/></g>
   <path d="${fins}" fill="${c}" opacity="${hard&&!v.layer&&!done?.15:.88}" transform="${hard&&!v.layer?'':shift}"/>
   <g clip-path="url(#scales28)">${many(7,r=>many(7,k=>line(`M${124+16*k-r%2*8} ${69+r*16}q18 8 0 16`,'#7f3924',1.15)))}</g>
   ${line(body+fins,ink,2)}${line('M116 88Q144 137 102 151M115 125Q138 131 146 155Q113 152 115 125M82 137L98 134M75 119L66 116Q39 111 52 131Q59 140 58 130',ink,1.8)}
   ${circle(94,112,11,'#fff4d8','stroke="#3d281c" stroke-width="2"')}${circle(92,113,6,ink)}${circle(90,110,2,'white')}
   ${many(6,k=>line(`M229 121Q262 ${93+k*5} ${286-k*4} ${70+k*6} M230 125Q257 ${143+k*2} ${293-k*6} ${157-k*3}`,ink,.9))}
   ${done?`<g transform="translate(43 178)"><rect width="30" height="32" fill="#b73a24"/><text x="15" y="23" text-anchor="middle" font-family="serif" fill="#fff7da" font-size="19">余</text></g>`:many(2,j=>{const x=j?295:62,y=j?193:47;return cross(x,y,ink,3)+cross(x+v.x,y+v.y,c,1.7)})}`
 },
 clay(q){
  const {v,hard,hue,done}=q
  const side=(a,s)=>{let [m,n,w,b]=a.map(x=>180+s*x)
   return `M${m} 37 C${m} 42 ${n} 54 ${n} 82 C${n} 105 ${w-s*10} 115 ${w} 130 C${w+s*10} 145 ${b} 155 ${b} 180 Q${b} 202 ${180+42*s} 213`}
  let d
  const [m,n,w,b]=v.r
  d=side(v.r,1)+` Q180 229 138 213 Q${180-b} 202 ${180-b} 180 C${180-b} 155 ${170-w} 145 ${180-w} 130 C${190-w} 115 ${180-n} 105 ${180-n} 82 C${180-n} 54 ${180-m} 42 ${180-m} 37 Z`
  const shades=[['#1c5754','#87b6a4','#dfedd2','#80b5a4','#30685e','#91bfb8'],['#938772','#ffefd4','#fffdf1','#e6cfae','#a0907f','#ecdec9'],['#572d23','#c07050','#f9bd89','#cf7044','#813c2a','#d58159']][hue]
  const wheel=(y,r,h,c)=>`<ellipse cx="180" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`
  return `<defs>${grad('slip28',shades,1,.05)}<clipPath id="vase28"><path d="${d}"/></clipPath></defs>
   ${wheel(221,119,17,'#0d201e')}${wheel(216,119,16,'#7e6450')}${wheel(214,114,14,'#b18b60')}${wheel(214,100,12,'#574634')}${wheel(214,91,10,'#322b24')}
   <path d="${d}" fill="url(#slip28)" stroke="#f3ddaf" stroke-width=".65"/><g clip-path="url(#vase28)">${many(36,j=>line(`M75 ${36+j*5}q105 18 210 0`,j%3?'#fff6da':'#462811',j%3?.7:1.1,'opacity=".19"'))}</g>
   ${wheel(37,m,7,shades[2])}${wheel(37,m-4,4,shades[0])}
   ${done?'':line(side(clayGoal(hard),1)+side(clayGoal(hard),-1),'#352d22',3,dash)+line(side(clayGoal(hard),1)+side(clayGoal(hard),-1),'#ffdf91',1.8,dash)+claySteps(hard).map(j=>`<g data-knob="${j}">${point(180+v.r[j],clayY[j],parts[j],j===v.sel)}${circle(180+v.r[j],clayY[j],23,'transparent')}</g>`).join('')}`
 }}
 // The artwork is the same SVG the player made. Never send local progress to a server.
 const press29=(()=>{
  const root='https://soulmap.games/xunjiang/'
  const made=()=>lessons.map((l,i)=>pieces[l.key]?i:-1).filter(i=>i>=0)
  const route=i=>i===5?root+'k/1/#all':root+'k/'+(i+1)+'/'
  const name=i=>i===5?'五印合卷':lessons[i].name
  const title=i=>{
   if(i===5)return '五印手帖 · 五件合辑'
   const x=pieces[lessons[i].key]
   return [name(i),art[i][10][x.hue],x.hard?'进阶':'入门'].join(' · ')
  }
  const copyText=i=>{
   if(i===5)return '拼一朵莲，钩一串线，编一席竹，印一尾鱼，再拉一只瓶。五枚印，我集齐了。你会先挑哪一门？扫图里的码，一起来玩「寻匠中国」。'
   const p=pieces[lessons[i].key],t=art[i][10][p.hue]
   return [
    '把碎瓷片一瓣瓣拼起来，开出了一朵「'+t+'」。两层花瓣稍微错开，整朵花就有了深浅。',
    '我用「'+t+'」色的线钩了'+(p.hard?'五':'三')+'针。把线钩成串很容易，想让每一针都一样松紧，倒挺考验手感。',
    '一根篾条从上面走，另一根从下面穿。我选了「'+t+'」，编出了一片'+(p.hard?'斜纹':'平纹')+'。',
    '给这尾鱼套了个「'+t+'」色。把两道十字对齐，墨线和颜色才终于合上了。',
    '我在小小的陶轮上拉了一只「'+t+'」瓶。收一点瓶颈，放一点瓶腹，整只瓶子的神态就变了。'
   ][i]+'\n在「寻匠中国」试了一回'+lessons[i].name+'。扫图里的码，你也来试一手。'
  }
  const layout=[{"file": "brocade29.webp", "brand": [56, 836, 590], "qr": [846, 851, 259], "masks": [0, 7, 0, 0, 0, 0], "works": [[0, 512, 468, 1016], [1, 512, 440, 843], [2, 512, 420, 898], [3, 512, 423, 907], [4, 512, 366, 936]], "adjust": {"1": [830, 838, 296], "4": [830, 838, 296]}}, {"file": "lacquer29.webp", "brand": [56, 851, 577], "qr": [865, 857, 222], "masks": [0, 0, 0, 0, 0, 0], "works": [[3, 277, 186, 444], [2, 742, 192, 458], [0, 741, 499, 479], [4, 275, 483, 475], [1, 361, 760, 593]]}]
  function loadImg(href){
   return new Promise((resolve,reject)=>{
    const im=new Image(),wait=setTimeout(()=>reject(Error('timeout')),24000)
    im.onload=()=>{clearTimeout(wait);resolve(im)}
    im.onerror=()=>{clearTimeout(wait);reject(Error('image'))}
    if(!href.startsWith('data:'))im.fetchPriority='high'
    im.src=href
   })
  }
  const plateCache=[]
  const logoImage=()=>document.querySelector('.brand .craft-logo')
  async function logo30(){
   const el=logoImage()
   if(el.complete&&el.naturalWidth)return el
   return loadImg(el.src)
  }
  async function read30(k){
   try{
    const src=k?artURL('silk30-5.webp'):artURL('silk30-1.avif')
    if(!src)throw Error('no inline image')
    const im=await loadImg(src)
    if(im.naturalWidth!==1024||im.naturalHeight!==1024)throw Error('size')
    if(im.decode)await im.decode().catch(()=>{})
    return im
   }catch{return loadImg(artURL(layout[k].file))}
  }
  function plate(k){
   if(!plateCache[k])plateCache[k]=read30(k).catch(e=>{plateCache[k]=null;throw e})
   return plateCache[k]
  }
  function original(i){
   const svg=sample(i,lessons[i]).replace('<svg ','<svg width="1440" height="976" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ').replaceAll(' href="#',' xlink:href="#')
   return loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
  }
  async function compose(i){
   const k=Number(i===5),config=layout[k]

   const ids=k?config.works.map(w=>w[0]):[i]
   const [print,logo,...works]=await Promise.all([plate(k),logo30(),...ids.map(original)])
   const canvas=document.createElement('canvas')
   canvas.width=print.naturalWidth;canvas.height=print.naturalHeight
   const cx=canvas.getContext('2d',{alpha:false})
   cx.drawImage(print,0,0)
   works.forEach((im,j)=>{
    const id=ids[j], [_,x,y,w]=k?config.works[j]:config.works[id]
    const h=w*244/360
    cx.drawImage(im,x-w/2,y-h/2,w,h)
   })
   const [x,y,w]=config.brand
   cx.drawImage(logo,x,y,w,w*416/2096)
   const [qx,qy,span]=config.adjust?.[i]||config.qr
   const code=QRCode.create(route(i),{errorCorrectionLevel:'M',maskPattern:config.masks[i]})
   const n=code.modules.size,cell=Math.floor(span/(n+8)),side=cell*(n+8)
   const x0=Math.round(qx-side/2),y0=Math.round(qy-side/2)
   cx.fillStyle='#fff';cx.fillRect(x0,y0,side,side);cx.fillStyle='#0c211f'
   for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(code.modules.get(r,c))cx.fillRect(x0+(4+c)*cell,y0+(4+r)*cell,cell,cell)
   let blob=null,uri
   try{
    blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.96))
    if(!blob)throw Error('export')
    uri=await new Promise((ok,no)=>{
     const reader=new FileReader()
     reader.onload=()=>ok(reader.result);reader.onerror=reader.onabort=no;reader.readAsDataURL(blob)
    })
   }catch{uri=canvas.toDataURL('image/jpeg',.96);blob=null}
   canvas.width=canvas.height=1
   if(!uri.startsWith('data:image/jpeg;base64,'))throw Error('export')
   let file=null
   const download='寻匠中国-'+title(i).replaceAll(' · ','-')+'.jpg'
   if(blob&&navigator.share&&navigator.canShare&&typeof File!=='undefined'){
    try{
     const f=new File([blob],download,{type:'image/jpeg'})
     if(navigator.canShare({files:[f]}))file=f
    }catch{}
   }
   return {uri,file,download}
  }
  // Collapse duplicate draws, discard stale results on fast palette changes.
  const cache=new Map()
  function build(i){
   const key=i+':'+JSON.stringify(i===5?pieces:pieces[lessons[i].key])
   if(!cache.has(key)){
    if(cache.size>=2)cache.delete(cache.keys().next().value)
    const p=compose(i).catch(e=>{if(cache.get(key)===p)cache.delete(key);throw e})
    cache.set(key,p)
   }
   return cache.get(key)
  }
  const wx=/MicroMessenger/i.test(navigator.userAgent)
  let modal,seq=0,active=-1,ready=null
  const find=sel=>modal.querySelector(sel)
  function show(i){
   if(!made().length)return
   if(!modal){
    modal=document.createElement('dialog')
    modal.id='print29';modal.setAttribute('aria-label','我的手艺作品海报')
    document.body.append(modal)
    modal.onclose=()=>{seq++;ready=null;modal.replaceChildren();document.documentElement.classList.remove('printing29')}
    modal.onkeydown=e=>e.stopPropagation()
    modal.onclick=async e=>{
     e.stopPropagation()
     if(e.target===modal||e.target.closest('[data-stop29]'))return modal.close()
     const b=e.target.closest('button')
     if(!b)return
     if(b.dataset.pick29!=null)return select(+b.dataset.pick29)
     if(b.hasAttribute('data-retry29'))return select(active)
     const result=find('.result29')
     if(b.hasAttribute('data-share29')&&ready?.file){
      const n=seq
      try{
       await navigator.share({files:[ready.file]})
       if(n===seq)result.textContent=wx?'如未找到朋友圈，可长按海报保存后再发。':'没有朋友圈选项时，点「保存海报」，再到微信里选图。'
      }catch(err){
       if(n!==seq||!modal.open)return
       if(err.name==='AbortError'){result.textContent='已取消分享，海报还在。';return}
       result.textContent=wx?'当前环境不能直接分享图片。请长按海报保存，再到朋友圈选图。':'当前环境不能直接分享图片。请点「保存海报」，再到微信里选图。'
       b.hidden=true
       find(wx?'[data-copy29="caption"]':'.ops29 a').focus({preventScroll:true})
      }
     }
     if(b.hasAttribute('data-copy29')){
      const text=b.dataset.copy29==='link'?route(active):copyText(active),token=seq
      try{await navigator.clipboard.writeText(text);if(token===seq)result.textContent=b.dataset.copy29==='link'?'已复制试玩链接':'已复制配文，可粘贴到朋友圈。'}
      catch{if(token===seq)window.prompt('请长按复制',text)}
     }
    }
   }
   const list=made()
   if(list.length===5)list.unshift(5)
   if(!list.includes(i))i=list[0]
   modal.innerHTML=`<section class="leaf29">
    <div class="head29"><strong>我的作品海报</strong><button type="button" aria-label="关闭作品海报" data-stop29>×</button></div>
    <div class="tabs29" ${list.length===1?'hidden':''}>${list.map(n=>`<button data-pick29="${n}">${n===5?'合辑':name(n)}</button>`).join('')}</div>
    <div class="preview29"><img hidden draggable="true" alt=""><div class="wait29" role="status"></div></div>
    <div class="meta29"><strong></strong><span>扫码直接玩</span></div>
    <div class="ops29">
     <button data-share29 hidden>分享图片 ↗</button>
     <a hidden>保存海报 ↓</a>
     <button data-copy29="caption">复制配文</button>
     <button data-copy29="link">复制链接</button>
    </div>
    <div class="result29" role="status"></div>
   </section>`
   if(!modal.open){modal.showModal();document.documentElement.classList.add('printing29')}
   select(i)
  }
  async function select(i){
   active=i;ready=null
   const ticket=++seq
   modal.querySelectorAll('[data-pick29]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pick29===i)))
   const image=find('.preview29 img'),status=find('.wait29'),save=find('.ops29 a'),share=find('[data-share29]'),note=find('.result29')
   image.hidden=save.hidden=share.hidden=true
   image.removeAttribute('src');save.removeAttribute('href')
   find('.meta29 strong').textContent=title(i)
   note.textContent=wx?'长按海报保存图片，再到微信朋友圈从相册选择。':'保存图片后，打开微信朋友圈，从相册选择海报。'
   status.hidden=false;status.textContent='正在生成你的海报…'
   try{
    const item=await build(i)
    if(ticket!==seq||!modal.open)return
    ready=item
    image.alt=title(i)+'作品海报，带手艺小课二维码'
    image.src=item.uri;image.hidden=false;status.hidden=true
    save.href=item.uri;save.download=item.download;save.hidden=wx
    share.hidden=!item.file
    if(item.file)note.textContent=wx?'长按海报保存，再到朋友圈选图。也可以点「分享图片」查看可用选项。':'点「分享图片」查看可用选项。没有朋友圈时，先保存，再到微信选图。'
   }catch{
    if(ticket!==seq||!modal.open)return
    status.innerHTML='海报没加载好，作品仍在手帖里。<button data-retry29>重新生成 ↻</button>'
    note.textContent='可以先复制试玩链接。'
   }
  }
  function auto(i,done){
   const win=$('#hPrint29')
   if(!win)return
   win.hidden=!done
   if(!done){win.replaceChildren();return}
   const all=made().length===5,id=all?5:i
   win.innerHTML=`<button data-print29="${id}"><img alt="" hidden><span><b>${all?'五印集齐 · 我的合辑':'我的作品海报'}</b><small>正在装裱…</small></span><em>分享 ↗</em></button>`
   const pic=win.querySelector('img'),txt=win.querySelector('small')
   build(id).then(item=>{if(!pic.isConnected)return;pic.src=item.uri;pic.hidden=false;txt.textContent=all?'看合辑，或选单件分享':'带上二维码，邀朋友来试试'}).catch(()=>{txt.textContent='点此生成带二维码的海报'})
  }
  document.addEventListener('click',e=>{
   const b=e.target.closest('[data-print29]')
   if(b){e.stopPropagation();show(+b.dataset.print29)}
  },true)
  function albumLink(){
   const ids=made()
   if(!ids.length)return ''
   return `<button class="albumPrint29" data-print29="${ids.length===5?5:ids.includes(playNum())?playNum():ids[0]}">${ids.length===5?'分享五印合辑':'我的作品海报'}　↗</button>`
  }
  function warm(i){
   if(navigator.connection?.saveData&&true)return
   const ids=made()
   plate(Number(ids.length===5||(ids.length===4&&!ids.includes(i)))).catch(()=>{})
  }
  return {auto,albumLink,warm}
 })()

 function mount(i,l){
  press29.warm(i)
  let q=history[i]??=fresh(i)
  const a=art[i],board=$('#hBoard'),stage=$('#hGame'),actions=$('#hTools')
  let hold=null
  const button=(key,label,on,extra='')=>`<button type="button" data-do="${key}" ${on==null?'':'aria-pressed="'+on+'"'} ${extra}>${label}</button>`
  const primary=(key,label)=>button(key,label,null,'class="hPrimary"')
  function draw(){
   board.innerHTML=paint[l.key](q)
   board.classList.toggle('made28',q.done)
  }
  const turns=()=>q.hard?5:3
  function hints(){
   const {v,hard:h}=q
   if(i===0)return h?'内圈转了 '+v.angle+'°，试着让两圈花尖交错。':'还有 '+v.left.length+' 瓣。点花上发光的「＋」。'
   if(i===1)return '已钩 '+v.chain.length+' / '+turns()+' 针。'+(h?'越靠中间，针脚越匀。':'往右拉，线圈会变松。')
   if(i===2)return h?'倒数第二行从左到右，先竖、竖，再横、横。':'从左起，第二、四、六处让横篾在上面。'
   if(i===3)return (v.layer?'鱼鳍':'鱼身')+'色版　'+(v.x?'向'+(v.x>0?'左':'右')+'移 '+Math.abs(v.x)/3+' 步　':'左右已齐　')+(v.y?'向'+(v.y>0?'上':'下')+'移 '+Math.abs(v.y)/3+' 步':'上下已齐')
   const k=v.sel
   return '瓶'+parts[k]+(Math.abs(drift(q,k))<=gap(q)?'合适了。再看一处。':drift(q,k)>0?'偏宽，往里收一点。':'偏窄，向外放一点。')
  }
  function tools(){
   const {v,hard:h}=q
   if(q.done)return (h?'':primary('hard','再难一点 →'))+button('next','下一门 · '+lessons[(i+1)%5].name)+button('again','重做')
   if(i===0)return h?button('minus','↶ 左转')+primary('test','嵌好花瓣')+button('plus','右转 ↷'):primary('fit','嵌下一瓣　＋')
   if(i===1)return button('minus','收紧')+primary('test','钩一针')+button('plus','放松')
   if(i===2)return primary('test','收紧看纹路')+button('hint','看提示')
   if(i===3)return ['左','上','下','右'].map((n,k)=>button('f'+k,['←','↑','↓','→'][k],null,'aria-label="向'+n+'移动色版"')).join('')+primary('test','套印')
   return `<div class="hParts">${claySteps(h).map(k=>button('pt'+k,parts[k],v.sel===k)).join('')}</div>`+button('minus','收')+button('plus','放')+primary('test','看瓶形')
  }
  function ui(){
   const old=document.activeElement?.dataset.do
   draw()
   $('#hTitle').textContent=q.done?['莲花开了','锁针连成串','竹纹成了','年年有余','瓶子立住了'][i]:a[0]
   $('#hHow').textContent=q.done?a[5]:a[q.hard?4:3]
   $('#hTip').textContent=q.done?('收下「'+l.stamp+'」印　·　'+(q.hard?'进阶完成':'入门完成')):q.note||hints()
   $('#hModes').innerHTML=button('easy','入门 · '+a[1],!q.hard)+button('hard','进阶 · '+a[2],q.hard)
   $('#hColors').innerHTML=a[10].map((t,k)=>button('c'+k,t,k===q.hue)).join('')
   $('#hReset').innerHTML=q.done?'':button('undo','撤一步',null,q.undo.length?'':'disabled')+button('again','重来')
   actions.innerHTML=tools()
   if(old) (stage.querySelector('[data-do="'+old+'"]')||actions.querySelector('button'))?.focus({preventScroll:true})
   const expert=Object.values(stars).filter(x=>x===2).length
   $('#hStatus').textContent=expert?expert+' 门进阶':''
   $('#hAfterWin').hidden=!q.done
   press29.auto(i,q.done)
  }
  function remember(){q.undo.push(JSON.stringify(q.v));if(q.undo.length>80)q.undo.shift();q.note=''}
  function win(){
   if(q.done)return
   q.done=true;collect(l,q)
   grades.add(l.key);stars[l.key]=Math.max(stars[l.key]||0,q.hard?2:1)
   try{localStorage.setItem('xj:craft-1',JSON.stringify([...grades]));localStorage.setItem('xj:hand-28',JSON.stringify(stars))}catch{}
   $('.stamp-info').innerHTML=markCount()+icon('next')
   $('.classlist [aria-pressed=true]').classList.add('isMade')
   board.classList.add('bloom28')
   requestAnimationFrame(()=>{
    const button=stage.querySelector('#hPrint29 button')
    if(!button||!button.isConnected||!matchMedia('(max-width:840px)').matches||document.querySelector('#print29[open]'))return
    const delta=button.getBoundingClientRect().bottom-(window.visualViewport?.height||innerHeight)+18
    if(delta>0)window.scrollBy({top:delta,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
   })
   setTimeout(()=>board.classList.remove('bloom28'),780)
  }
  function miss(){
   const start=q.hard?2:3
   for(let j=0;j<(4-start)*6;j++){
    const r=start+Math.floor(j/6),c=j%6,want=target(r,c,q.hard)
    if(want!==q.v.weft[j])return (r===3?'末行':'倒数第二行')+'左起第 '+(c+1)+' 处，让'+(want?'横篾':'竖篾')+'在上面。'
   }
  }
  function test(){
   let {v,hard:h}=q
   q.tries++
   if(i===0){
    if(!h||Math.abs(v.angle-18)<=2)return win()
    q.note=v.angle<16?'两圈花尖靠得太近，再向右转。':'稍过了一点，往左退一退。'
   }
   if(i===1){
    if(h&&Math.abs(v.x-180)>13){q.note='这一针偏'+(v.x>180?'松，往左收':'紧，往右放')+'一点，再钩。';return}
    v.chain.push(v.x);if(v.chain.length===turns())return win()
    v.x=[105,240,122,225,90][v.chain.length];q.note=h?'这一针很匀，再来一针。':hints()
   }
   if(i===2){q.note=miss();if(!q.note)win()}
   if(i===3){
    if(Math.max(Math.abs(v.x),Math.abs(v.y))>(h?0:3)){q.note='还有重影。'+hints();return}
    if(h&&!v.layer){v.x=12;v.y=-15;v.layer=1;q.note='鱼身印好了，再把鱼鳍的十字对齐。';return}
    v.x=v.y=0;win()
   }
   if(i===4){
    const k=claySteps(h).find(k=>Math.abs(drift(q,k))>gap(q))
    if(k===undefined)return win()
    v.sel=k;q.note=hints()
   }
  }
  function place(j){
   const v=q.v
   if(v.left.includes(j)){remember();v.left=v.left.filter(k=>k!==j);if(!v.left.length)win();ui()}
  }
  function act(key){
   const {v,hard:h}=q
   if(/^c\d$/.test(key)){q.hue=Number(key[1]);if(q.done)collect(l,q)}
   else if(key==='album'){stampBook();return}
   else if(key==='next'){lensOpen((i+1)%5);return}
   else if(key==='again'||((key==='hard'||key==='easy')&&h!==(key==='hard'))){
    q=history[i]=fresh(i,q.hue,key==='again'?h:key==='hard')
   }else if(q.done||key==='easy'||key==='hard')return
   else if(key==='undo'){if(q.undo.length){q.v=JSON.parse(q.undo.pop());q.note=''}}
   else if(key==='fit')return place(v.left[0])
   else if(key==='hint')q.note=miss()||'纹路对上了，收紧试试。'
   else if(key.startsWith('pt')){v.sel=+key[2];q.note=''}
   else{
    remember()
    const d=key==='plus'?1:-1
    if(key==='test')test()
    else if(i===0)v.angle=(v.angle+d*3+36)%36
    else if(i===1)v.x=clip(v.x+d*12,48,312)
    else if(i===2)v.weft[+key.slice(1)]=!v.weft[+key.slice(1)]
    else if(i===3){v.x=clip(v.x+[-3,0,0,3][+key[1]],-30,30);v.y=clip(v.y+[0,-3,3,0][+key[1]],-30,30)}
    else if(i===4)v.r[v.sel]=clip(v.r[v.sel]+d*3,17,96)
   }
   ui()
  }
  stage.onclick=e=>{
   const key=e.target.closest('[data-do]')?.dataset.do
   if(!key)return
   e.stopPropagation();act(key)
  }
  function pos(e){let b=board.getBoundingClientRect();return [(e.clientX-b.x)*360/b.width,(e.clientY-b.y)*244/b.height]}
  function move(e){
   if(hold?.id!==e.pointerId)return
   const [x,y]=pos(e),[a,b]=hold.xy,v=q.v
   if(i===0)v.angle=(Math.round(hold.angle+(Math.atan2(y-122,x-180)-Math.atan2(b-122,a-180))*180/Math.PI)+720)%36
   if(i===1)v.x=clip(Math.round(y>142&&b>142?x:hold.x+x-a),48,312)
   if(i===3){v.x=clip(Math.round((hold.x+x-a)/3)*3,-30,30);v.y=clip(Math.round((hold.y+y-b)/3)*3,-30,30)}
   if(i===4)v.r[v.sel]=clip(Math.round(hold.w+x-a),17,96)
   draw();$('#hTip').textContent=hints()
  }
  board.onpointerdown=e=>{
   if(q.done||!e.isPrimary||e.button!==0||hold)return
   const t=e.target.closest('[data-slot],[data-weft],[data-knob]')?.dataset
   if(i===0&&!q.hard){if(t?.slot!=null)place(+t.slot);return}
   if(i===2){if(t?.weft!=null)act('w'+t.weft);return}
   let v=q.v
   if(i===4&&t?.knob==null)return
   remember()
   if(i===4)v.sel=+t.knob
   board.setPointerCapture(e.pointerId)
   hold={id:e.pointerId,xy:pos(e),x:v.x,y:v.y,angle:v.angle,w:v.r?.[v.sel]}
   move(e)
  }
  board.onpointermove=move
  board.onpointerup=e=>{if(hold?.id!==e.pointerId)return;move(e);hold=null;if(i===1)test();ui()}
  board.onpointercancel=()=>{if(hold){hold=null;act('undo')}}
  board.onkeydown=e=>{
   if(q.done)return
   if(i===2){
    const n=e.target.dataset.weft
    if(n!=null&&['Enter',' '].includes(e.key)){e.preventDefault();act('w'+n);board.querySelector('[data-weft="'+n+'"]')?.focus({preventScroll:true})}
    return
   }
   const k=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.key)
   if(k<0&&e.key!=='Enter'&&e.key!==' ')return
   e.preventDefault()
   if(!i&&!q.hard)act('fit')
   else if(k<0)act('test')
   else if(i===3)act('f'+k)
   else if(i===4&&(k===1||k===2)){
    const keys=claySteps(q.hard)
    act('pt'+keys[(keys.indexOf(q.v.sel)+(k===1?-1:1)+keys.length)%keys.length])
   }else act(k<2?'minus':'plus')
  }
  ui()
 }
 function html(i,l){
  const a=art[i]
  return `<div id="hGame" class="hGame h${i}">
    <div class="hPlate">
    <svg id="hBoard" viewBox="0 0 360 244" tabindex="0" aria-label="调整${names[i]}。${i===2?'用 Tab 逐个选择交叉处。':'可用下方按钮或方向键调整，回车确认。'}" role="group"></svg>
    <div class="hPalette"><div id="hColors" aria-label="试配色"></div><div id="hReset"></div></div>
    </div>
    <div class="hWriting">
    <div id="hModes" aria-label="难度"></div>
    <h1 id="hTitle"></h1><p id="hHow"></p>
    <p id="hTip" role="status"></p>
    <div id="hTools"></div>
    <div id="hPrint29" hidden></div><div id="hAfterWin" hidden><button data-person="${l.id}">认识${byID(l.id).name}老师 ↗</button><button data-do="album">翻我的手帖 ↗</button></div>
    <div class="hAfter"><span>${l.place}</span><a href="#hObserve" id="hDown">看细节与 B 站视频 ↓</a></div>
    </div></div>`
 }
 function video(i){
  const a=art[i]
  return `<p class="hDIY"><b>在家试试</b>${a[6]}</p>
   <div class="hFilm"><small>延伸观看　/　B 站原片</small>
   <a href="https://www.bilibili.com/video/${a[9]}/" target="_blank" rel="noreferrer noopener">▷　${a[7]} ↗</a>
   <div>${a[8]}</div><button id="hCopy">复制视频链接</button></div>`
 }
 return {html,mount,video,art,stars,album,albumLink:press29.albumLink}
})()

let observe30
 function renderLens(){
 if(observe30)observe30.disconnect()
 const i=playNum(),l=lessons[i],p=byID(l.id)
 document.title=l.title+'｜手艺小课 · 寻匠中国'
 $('#app').innerHTML=`<section class="study">
 <div class="studyline"><strong>手艺小课</strong><span id="hStatus"></span><span class="hairline"></span><button class="stamp-info" data-atlas="book">${markCount()} ${icon('next')}</button></div>
 <div class="classlist" aria-label="选择课程">${lessons.map((t,k)=>`<button data-lesson="${k}" aria-pressed="${i===k}"><span class="hNumber">${grades.has(t.key)?"✓":"0"+(k+1)}</span><span>${t.name}</span>${grades.has(t.key)?'<span class="a11y">已集印</span>':''}</button>`).join('')}</div>
 ${Studio28.html(i,l)}
 <div id="hObserve" class="folio-study">
 <div class="study-visual">
 <div class="lensphoto"><img class="sharp" data-src30="${lookImg(l)}" alt="${l.alt}" fetchpriority="low"><div class="loupe" aria-hidden="true"></div>
 ${l.spots.map(([x,y,n],j)=>`<button class="focusdot" data-spot="${j}" style="left:${x}%;top:${y}%" aria-pressed="false" aria-label="放大观察${n}"><span>${j+1}</span></button>`).join('')}
 <button data-atlas="zoom" class="view-all" hidden>看全图</button></div>
 <div class="picture-credit"><span>点击圆点放大 · 也可按住拖动</span><span>AI 技艺示意图</span></div>
 <div class="student-maker">${studentMaker(l,p)}</div>
 </div>
 <div class="lesson-copy">
 <div class="ey"><span>第${['一','二','三','四','五'][i]}课　 /　 ${l.place}</span><button data-atlas="share" class="little-copy">复制本课链接 ↗</button></div>
 <h2>${l.title}</h2>
 <div class="read-note" aria-live="polite"><p>${l.lead}</p></div>
 ${Studio28.video(i)}
 <div class="student-maker-mobile">${studentMaker(l,p)}</div>
 </div></div>
 </section>`
 const scene=$('.lensphoto'),lens=$('.loupe')
 const big=scene.querySelector('img')
 big.onerror=()=>{big.onerror=null;big.src=lookImg(l,true)}
 function reveal30(){
  observe30?.disconnect()
  document.querySelectorAll('#hObserve img[data-src30]').forEach(im=>{
   im.src=im.dataset.src30;im.removeAttribute('data-src30')
  })
 }
 if(typeof IntersectionObserver!=='undefined'){
  const observe=()=>{if(scene.isConnected&&big.dataset.src30){
   observe30=new IntersectionObserver(entries=>{
    if(!scene.isConnected||!big.dataset.src30)return
    if(entries.some(a=>a.intersectionRatio>=.4)){reveal30();return}
    if(entries.some(a=>a.isIntersecting)&&!big.hasAttribute('src'))big.src=lookImg(l,true)
   },{threshold:[0,.4]})
   observe30.observe(scene)
  }}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true})
  else observe()
 }else reveal30()
 function zoom(x,y){
  reveal30()
  lens.style.setProperty('--bx',x+'%');lens.style.setProperty('--by',y+'%')
  lens.style.backgroundImage='url("'+big.src+'")';scene.classList.add('magnify')
  $('.view-all').hidden=false
 }
 scene.querySelectorAll('.focusdot').forEach((dot,j)=>dot.onclick=()=>{
  const [x,y,name,desc]=l.spots[j]
  scene.querySelectorAll('.focusdot').forEach(b=>b.setAttribute('aria-pressed',String(b===dot)))
  zoom(x,y)
  $('.read-note').innerHTML='<p><b>'+name+'　</b>'+desc+'</p>'
 })
 $('.view-all').onclick=()=>{
  scene.classList.remove('magnify');$('.view-all').hidden=true
  scene.querySelectorAll('.focusdot').forEach(b=>b.setAttribute('aria-pressed','false'))
  $('.read-note').innerHTML='<p>'+l.lead+'</p>'
 }
 const move=e=>{let r=scene.getBoundingClientRect();zoom(Math.max(0,Math.min(100,100*(e.clientX-r.x)/r.width)),Math.max(0,Math.min(100,100*(e.clientY-r.y)/r.height)))}
 let started
 scene.onpointerdown=e=>{
  if(!e.isPrimary||e.target.closest('button'))return
  started=e.pointerId;scene.setPointerCapture(started);move(e)
 }
 scene.onpointermove=e=>{if(started===e.pointerId)move(e)}
 scene.onpointerup=scene.onpointercancel=()=>{started=null}
 $('[data-atlas=book]').onclick=stampBook
 $('.little-copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(walkLink(i));b.textContent='已复制本课链接'}catch{window.prompt('请复制本课链接',walkLink(i))}}
 Studio28.mount(i,l)
 $('#hDown').onclick=e=>{e.preventDefault();reveal30();$('#hObserve').scrollIntoView({block:'start'})}
 $('#hCopy').onclick=async e=>{
  const b=e.currentTarget,href=$('.hFilm a').href
  try{await navigator.clipboard.writeText(href);b.textContent='已复制视频链接'}catch{window.prompt('请复制视频链接',href)}
 }
}
function studentMaker(l,p){
 return `<button class="student" data-person="${p.id}"><img data-src30="${artURL(p.avatar||p.art)}" alt="" fetchpriority="low"><span><small>走近手艺人 · ${p.province}</small><b>${p.name}　${window.MASTERS.find(m=>m.id===p.id).craft}</b></span>${icon('arrow')}</button>`
}
function stampBook(){
 dialog.setAttribute('aria-label','五印手帖')
 dialog.innerHTML=`<div class="seal-page"><button class="close" data-act="close" aria-label="关闭">${icon('close')}</button>
 <small>寻匠中国　/　${grades.size} 枚印记</small><h2>我的五印手帖</h2>
 <p>${grades.size===5?'五枚印集齐了。点小作再玩，也可以点名字去认识老师。':'挑一门想学的手艺。做好后，你选的颜色和作品会留在这里。'}</p>
 ${Studio28.albumLink()}${Studio28.album()}\n <button data-view="book" class="inkbtn">再去名录逛逛 ${icon('next')}</button><p>入门与进阶仅为趣味模拟，印记保存在本机浏览器。</p></div>`
 dialog.showModal()
}


let seen=[]

const enrollment='https://soulmap.games/gongjiang/'
const personForm=p=>enrollment+'#id='+p.id
function lastViewed(p){
 seen=[p.id,...seen.filter(id=>id!==p.id)].slice(0,5)
 try{localStorage.setItem('xj:recent',JSON.stringify(seen))}catch{}
}
function linkProfile(p){
 Editions.profile(p)
 Works.profile(p)
 const top=dialog.querySelector('.profile-links')
 if(!top)return
 top.querySelector('a').href=personForm(p)
 top.querySelector('[data-act=qr]').innerHTML=icon('expand')+' 分享二维码'
 if(p.id==='xb228a37a4'||p.id==='x19893daf3'){
  const portraitPage=document.createElement('a')
  portraitPage.href=new URL('p/'+p.id+'/',location.href).href
  portraitPage.className='make-card'
  portraitPage.innerHTML=icon('images')+' 个人主页与插画名片 '+icon('arrow')
  const lead=dialog.querySelector('.wk-profile')||top
  portraitPage.classList.add('pocket-original')
  const paths=document.createElement('div')
  paths.className='pocket-direct'
  const full=portraitPage.cloneNode(false),cardLink=portraitPage.cloneNode(false)
  full.removeAttribute('class');cardLink.removeAttribute('class')
  full.innerHTML='看完整主页 '+icon('arrow')
  cardLink.href+='#card'
  cardLink.innerHTML=icon('images')+' 存名片'
  paths.append(full,cardLink)
  lead.before(paths,portraitPage)
 }
 top.insertAdjacentHTML('beforebegin','<button data-act="calling" class="make-card">'+icon('images')+' 制作个人名片 '+icon('arrow')+'</button>')
 const caller=dialog.querySelector('button[data-act=calling]')
 if(caller&&dialog.querySelector('.pocket-direct')){
  caller.classList.add('pocket-generic')
  caller.innerHTML=icon('images')+' 另做图鉴卡 '+icon('arrow')
 }
 const idx=lessons.findIndex(l=>l.id===p.id)
 if(idx>-1){
  const slot=dialog.querySelector('.mp-rule')||top
  slot.insertAdjacentHTML(slot===top?'afterend':'beforebegin',lessonBanner(idx,'profile-course'))
 }
 const peer=dialog.querySelector('.bio > .note:last-child')
 if(peer&&peer.querySelector('button[data-person]')){
  peer.classList.add('nearby')
  const matches=P.filter(t=>t.id!==p.id&&t.category===p.category)
  const nearby=matches.filter(t=>t.province===p.province)
  const other=matches.filter(t=>t.province!==p.province)
  const k=parseInt(p.id.slice(1),16)
  const around=[...nearby,...other.slice(k%Math.max(1,other.length)),...other.slice(0,k%Math.max(1,other.length))].slice(0,3)
  peer.innerHTML='<span>同门类手艺人</span>'+around.map(t=>'<button data-person="'+t.id+'">'+esc(t.name)+'<small>'+esc(t.province)+'</small></button>').join('')
 }
 const summary=dialog.querySelector('.bio>.eyebrow')
 if(summary)summary.textContent=[fileLabel(p),p.province,p.city&&Thread.shortName(p.city)].filter(Boolean).join('　/　')
}
function emptyHints26(book,items){
  if(items.length===0&&s.q){
   let close=P.filter(p=>[...simplify(s.q)].filter(c=>p.name.includes(c)).length>=Math.max(1,simplify(s.q).length-1)).slice(0,4)
   const all=filter(['b','cat','p','c','d','tier'])
   const space=book.querySelector('.empty')
   if(all.length&&s.view==='book')space.querySelector('[data-act=all]').textContent='在全国查看 '+all.length+' 份匹配档案'
   else if(s.view==='book'){
    space.querySelector('[data-act=all]').textContent='换一个关键词'
    space.querySelector('[data-act=all]').setAttribute('data-act','search')
   }
   if(close.length&&s.view==='book')space.insertAdjacentHTML('beforeend','<div class="tips">相近姓名　'+close.map(p=>'<button data-person="'+p.id+'">'+esc(p.name)+' · '+p.province+'</button>').join('')+'</div>')
  }
}
function enhanceView(){
 Editions.render()
 Works?.decorate()
 if(location.protocol==='file:')document.querySelectorAll('a[href="https://soulmap.games/gongjiang/"]').forEach(a=>a.href=enrollment)
 const title=$('.headline')
 if(title&&!title.querySelector('.refine'))title.insertAdjacentHTML('beforeend','<div class="craft-actions"><a href="./quiz/" class="craft-quiz"><svg aria-hidden="true"><use href="#knotIcon"/></svg>测手艺人格</a><button class="hint26 play28" data-lesson="'+nextLesson()+'">玩手艺小课 ↗</button></div>')
 if(s.view==='book'||s.view==='saved'){
  Works.arrangeBook()
  const book=$('.book'),items=filter()
  const picks=['竹编','陶瓷','刺绣','年画','剪纸']
  if(s.view==='book'&&!s.tier&&!s.q&&!s.p&&!s.cat&&s.b==='全部'){
   const row=book.querySelector('.booknote')
   if(row)row.insertAdjacentHTML('beforebegin','<div class="examples"><span>不妨搜搜</span>'+picks.map(v=>'<button data-example="'+v+'">'+v+'</button>').join('')+'<button data-random>遇见一位 ↗</button></div>')
  }
  if(s.view==='saved'&&seen.length){
   const bookmark=book.querySelector('.booknote')
   const list=seen.map(id=>byID(id))
   bookmark.insertAdjacentHTML('afterend','<div class="visited"><small>最近看过 · 仅本机</small><button data-clean>清空足迹</button><div>'+list.map(t=>'<button data-person="'+t.id+'">'+(t.avatar?'<img src="'+t.avatar+'" alt="">':emblem(t))+'<span>'+esc(t.name)+'</span></button>').join('')+'</div></div>')
  }
  if(s.view==='book')book.querySelector('.booknote')?.insertAdjacentHTML('afterend','<a class="entry28" href="https://soulmap.games/gongjiang/">我是工匠老师　上传或补充我的资料 ↗</a>')
  const stat=book.querySelector('.stats')
  if(stat)stat.setAttribute('aria-live','polite')
  emptyHints26(book,items)
  if(s.c||s.d){
   book.querySelector('.filter').insertAdjacentHTML('afterend','<button class="removearea" data-tag="c" data-val="">'+esc([s.c,s.d].filter(Boolean).join(' · '))+'　清除地区 ×</button>')
  }
 }
 const guide=document.querySelector('#guide-page .g-bios')
 if(guide&&!guide.querySelector('.go-study'))guide.insertAdjacentHTML('beforeend',lessonBanner(nextLesson()))
 if(s.view==='plan'&&$('#huanqing')&&!$('#huanqing .xjback'))$('#huanqing .g-planhead')?.insertAdjacentHTML('beforeend','<button class="xjback" data-view="map">回名师地图 ↗</button>')
}
function extraClick(e){
 if(Works?.click(e))return true
 const b=e.target.closest('button')
 if(!b)return false
 if(Guide.active(s.view)&&Guide.act(b))return true
 if(b.hasAttribute('data-clean')){
  seen=[];try{localStorage.removeItem('xj:recent')}catch{}
  $('.visited')?.remove();return true
 }
 if(b.hasAttribute('data-example')){go({...defaults,view:'book',q:b.dataset.example},false,true);return true}
 if(b.hasAttribute('data-random')){const arr=P.filter(p=>!seen.includes(p.id));go({person:arr[Math.floor(Math.random()*arr.length)].id});return true}
 if(b.dataset.act==='calling'){showCalling(byID(s.person));return true}
 return false
}
function sharePerson(){legacyQR()}
function imageReady(src){
 return new Promise((ok,fail)=>{
  const im=new Image(),t=setTimeout(()=>fail(Error('load')),16000)
  im.onload=()=>{clearTimeout(t);ok(im)}
  im.onerror=()=>{clearTimeout(t);fail(Error('load'))};im.src=artURL(src)
 })
}
const cardCodes=window.cardMasks||{}
async function calling(p){
 const can=document.createElement('canvas');can.width=900;can.height=1350
 const c=can.getContext('2d'),W=900
 const ivory='#fbf2dc',gold='#f6c182',navy='#071f3d'
 const song='"Songti SC","STSong","Noto Serif CJK SC",serif'
 const hei='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
 function fill(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 const text=(v,x,y,size,ink,font=song,weight=500,max=750,align='left')=>{
  c.fillStyle=ink;c.textAlign=align;c.font=weight+' '+size+'px '+font
  while(size>15&&c.measureText(v).width>max){size--;c.font=weight+' '+size+'px '+font}
  c.fillText(v,x,y,max)
 }
 function line(y,a,z,color,width=2,dash=[6,7]){c.beginPath();c.setLineDash(dash);c.lineWidth=width;c.strokeStyle=color;c.moveTo(a,y);c.lineTo(z,y);c.stroke();c.setLineDash([])}
 const sel=parseInt(p.id.slice(1),16)
 const mat=pictures[['ikat','chevron','bloom','reed'][sel%4]]
 let [cloth,logo,face]=await Promise.all([imageReady(mat).catch(()=>null),imageReady($('.brand img').src).catch(()=>null),p.art?imageReady(p.art):Promise.resolve(null)])
 fill(0,0,900,1350,navy)
 if(cloth){c.globalAlpha=.26;c.drawImage(cloth,0,-144,900,900);c.globalAlpha=1}
 fill(0,719,900,631,ivory)
 if(logo)c.drawImage(logo,53,38,380,380*416/2096)
 else text('焕青计划·寻匠中国',55,93,38,ivory,song,800,402)
 text('乡 村 手 艺 人',843,88,25,gold,hei,500,355,'right')
 line(139,55,845,'#ead9b984')
 c.save()
 c.translate(450,368)
 function circle(rx,ry,color,w=2,dash=[]){
  c.beginPath();c.ellipse(0,0,rx,ry,0,0,2*Math.PI);c.setLineDash(dash);c.lineWidth=w;c.strokeStyle=color;c.stroke();c.setLineDash([])
 }
 if(face){
  circle(162,188,gold,3);circle(155,181,ivory,2,[6,7])
  c.beginPath();c.ellipse(0,0,148,174,0,0,2*Math.PI);c.clip()
  const sw=Math.min(face.width,face.height*296/348),sh=sw*348/296
  c.drawImage(face,(face.width-sw)/2,(face.height-sh)*.13,sw,sh,-148,-174,296,348)
 }else{
  circle(174,174,gold,3);circle(163,163,gold,2,[5,7])
  c.translate(-127,-127);c.scale(2.54,2.54);c.lineWidth=2.2;c.lineCap='round';c.lineJoin='round';c.strokeStyle=ivory;c.stroke(new Path2D(artInfo(p)[1]))
 }
 c.restore()
 for(let side of [-1,1]){
  c.save();c.translate(W/2+side*230,368);c.scale(side,1);c.strokeStyle=gold;c.lineWidth=2.6
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(52,-40,74,42,96,-4);c.bezierCurveTo(109,-40,60,-12,107,10);c.bezierCurveTo(146,21,200,-17,235,-60);c.stroke();c.restore()
 }
 text(face?'AI 水彩插画':'手艺图记 · '+p.category,450,600,23,'#e7d8be',hei,400,700,'center')
 text([p.province,p.city,p.county].filter(Boolean).join('  ·  '),450,666,34,ivory,song,600,785,'center')
 text(p.name,450,840,88,navy,song,800,778,'center')
 text(p.craft||p.category,450,914,41,'#8b341c',song,600,786,'center')
 line(975,60,840,'#b89c72')
 const qr=await new Promise((resolve,reject)=>QRCode.toDataURL(publicLink(p),{width:580,margin:4,color:{dark:'#061c34',light:'#ffffff'},maskPattern:cardCodes[p.id],errorCorrectionLevel:'M'},(err,png)=>err?reject(err):resolve(png)))
 const qrImg=await imageReady(qr)
 c.imageSmoothingEnabled=false;c.drawImage(qrImg,545,1007,300,300);c.imageSmoothingEnabled=true
 text(p.label,60,1061,29,'#8b341c',hei,500,455)
 text('扫码看我的手艺',60,1156,47,navy,song,700,468)
 text('长按识别，打开个人主页',60,1210,27,navy,hei,400,460)

 return can.toDataURL('image/png')
}
let callID=0
async function showCalling(p){
 const n=++callID
 card.setAttribute('aria-label',p.name+'的个人名片')
 card.innerHTML=`<div class="x-card"><button data-dismiss aria-label="关闭">${icon('close')}</button><div role="status" class="x-preview">正在制作名片…</div><div class="slip-ops"><button data-act="share">复制链接</button><a hidden download="寻匠中国-${esc(p.name)}.png">保存名片</a></div><p>手机可长按名片保存或转发</p></div>`
 if(!card.open)card.showModal()
 try{
  const src=await calling(p)
  if(!card.open||n!==callID||!$('.x-preview'))return
  const im=new Image();im.src=src;im.alt=p.name+'的手艺名片，含个人主页二维码'
  $('.x-preview').replaceChildren(im);$('.x-card a').href=src;$('.x-card a').hidden=false
 }catch{
  if(n!==callID||!card.open||!$('.x-preview'))return
  $('.x-preview').innerHTML='图片加载未完成，请重试或分享链接。<button data-act="calling" class="inkbtn">重新制作</button>'
 }
}

@@INCLUDE:editions.js@@

function listHTML26(ps,pages){return (ps.length?catalogue(ps):empty())+(pages>1?'<div class="page"><button class="soft" data-page="-1" '+(s.n===1?'disabled':'')+'>上一页</button>'+s.n+' / '+pages+'<button class="soft" data-page="1" '+(s.n===pages?'disabled':'')+'>下一页</button></div>':'')}
// Public directory. Only use the same approved entries as the existing works reader.
const narrow26=matchMedia('(max-width:840px)')
const sheet26=document.createElement('dialog')
sheet26.id='sheet26'
sheet26.setAttribute('aria-labelledby','sheetTitle26')
document.body.append(sheet26)
const filterFields26=()=>Array.from(document.querySelectorAll('.book .filter select[data-key],.wk-tools select[data-w-select]'))
const key26=el=>el.dataset.key||el.dataset.wSelect
function updateFilter26(){
 const trigger=$('#filter26')
 if(!trigger)return
 const active=filterFields26().filter(el=>s[key26(el)]&&s[key26(el)]!==defaults[key26(el)])
 trigger.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M1 5h18M4 10h12M7 15h6"/></svg>筛选'+(active.length?' '+active.length:'')
 const choices=$('#picked26')
 choices.hidden=!active.length
 if(active.length){
  choices.innerHTML='<span>'+active.map(el=>esc(el.selectedOptions[0]?.textContent||s[key26(el)])).join(' · ')+'</span><button type="button">清除筛选 ×</button>'
  choices.querySelector('button').onclick=()=>go({p:'',c:'',d:'',cat:'',tier:'',pick:'',b:'全部',n:1},false,true)
 }
}
function openFilter26(){
 const book=s.view!=='works'
 const titles={tier:'认定与收录',b:'名录范围',cat:'技艺门类',p:'省级地区',pick:'收录类型',c:'市区',d:'区县'}
 const fields=filterFields26().filter(el=>!['c','d'].includes(key26(el)))
 const renderField=(k,choices)=>'<label><span>'+titles[k]+'</span><select name="'+k+'">'+choices+'</select></label>'
 sheet26.innerHTML='<form><div class="sheetHead26"><h2 id="sheetTitle26">'+(book?'筛选人物':'筛选作品')+'</h2><button type="button" aria-label="关闭筛选">'+icon('close')+'</button></div><div class="sheetBody26">'+fields.map(el=>renderField(key26(el),el.innerHTML)).join('')+'<div id="district26"></div></div><div class="sheetFoot26"><button type="button">清空条件</button><button type="submit">查看结果 '+icon('arrow')+'</button></div></form>'
 const form=sheet26.querySelector('form')
 const read=()=>Object.fromEntries(new FormData(form))
 for(const el of fields)form.elements[key26(el)].value=s[key26(el)]||''
 function cities(c='',d=''){
  const root=$('#district26'),{p}=read()
  root.innerHTML=''
  if(!book||!p)return
  const local=P.filter(o=>o.province===p)
  const items=(key,arr,value)=>{
   if(!arr.length)return
   root.insertAdjacentHTML('beforeend',renderField(key,option('','全部'+titles[key],value)+arr.map(x=>option(x,x,value)).join('')))
  }
  items('c',labels(local,'city').filter(Boolean),c)
  if(c)items('d',labels(local.filter(o=>o.city===c),'county').filter(Boolean),d)
 }
 cities(s.c,s.d)
 form.onchange=e=>{
  const name=e.target.name
  if(name==='p')cities()
  if(name==='c'){cities(e.target.value);form.elements.c?.focus({preventScroll:true})}
 }
 form.querySelector('.sheetHead26 button').onclick=()=>sheet26.close()
 form.querySelector('.sheetFoot26 button').onclick=()=>{
  for(const el of fields)form.elements[key26(el)].value=defaults[key26(el)]||''
  cities()
  form.querySelector('.sheetBody26').scrollTop=0
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const next={c:'',d:'',n:1,slide:0,...read()}
  if(!book&&next.p===s.p)Object.assign(next,{c:s.c,d:s.d})
  sheet26.close()
  go(next,false,true)
 }
 sheet26.showModal()
}
sheet26.onclick=e=>{e.stopPropagation();if(e.target===sheet26)sheet26.close()}
function spotlight26(){
 const grid=$('#matches26 .grid')
 if(!grid||!grid.querySelector('.row')||narrow26.matches||grid.closest('.folio26'))return
 const page=document.createElement('div'),art=document.createElement('aside')
 page.className='folio26'
 art.className='portrait26'
 art.setAttribute('aria-label','人物选读')
 grid.before(page);page.append(art,grid)
 function selectRow(row){
  if(!row||!grid.contains(row)||row.classList.contains('reading26'))return
  const p=byID(row.dataset.person)
  if(!p)return
  grid.querySelector('.reading26')?.classList.remove('reading26')
  row.classList.add('reading26')
  const w=Works.preview26(p),src=w?.url||p.art||p.photo?.src
  const credit=w?(w.kind||'作品')+' · '+w.name:p.art?'人物插画 · AI 绘制':p.photo?'人物资料照':p.category
  const action=w?'data-work="'+esc(w.id)+'"':'data-person="'+esc(p.id)+'"'
  art.innerHTML='<button '+action+'>'+(src?'<img alt="" src="'+esc(src)+'">':'<i>'+esc(p.name.slice(0,1))+'</i>')+
   '<span>'+esc(credit)+'</span><strong>'+esc(p.name)+' '+icon('arrow')+'</strong><small>'+esc([p.province,p.craft||p.category].filter(Boolean).join('　 /　 '))+'</small></button>'
 }
 grid.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')selectRow(e.target.closest('.row'))})
 grid.addEventListener('focusin',e=>selectRow(e.target.closest('.row')))
 selectRow(grid.querySelector('.row'))
}
function bookExtras26(){
 const book=$('.book'),jump=$('.book .wk-bridge'),examples=$('.book .examples')
 if(!book)return
 if(jump) (examples||$('#picked26')).insertAdjacentElement(examples?'afterbegin':'afterend',jump)
 if(examples)examples.querySelectorAll('[data-example]').forEach(btn=>btn.hidden=!!s.q)
 spotlight26()
}
function refine26(){
 const input=$('#q')||$('#wq')
 if(!input||!input.closest('.book,.wk-tools'))return
 input.enterKeyHint='search'
 const label=input.closest('label')
 const block=document.createElement('div')
 block.className='find26'
 label.before(block)
 block.append(label)
 block.insertAdjacentHTML('beforeend','<button id="filter26" aria-haspopup="dialog" aria-controls="sheet26"></button>')
 const anchor=input.id==='q'?$('.book .head'):$('.wk-tools')
 anchor.insertAdjacentHTML('afterend','<div id="picked26" hidden></div>')
 $('#filter26').onclick=openFilter26
 updateFilter26()
 bookExtras26()
 input.onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return
  e.preventDefault();input.blur()
  if(narrow26.matches)block.scrollIntoView({block:'start'})
 }
}
narrow26.addEventListener('change',()=>{if(!narrow26.matches){sheet26.close();spotlight26()}})
// Swipe within stories and photographs. Let vertical scrolling and native edge gestures through.
let touch26=null
document.addEventListener('touchstart',e=>{
 const a=e.touches[0],el=e.target.closest('.nation .feature,.ed-front,.wk-main-img,#example25')
 touch26=el&&e.touches.length===1&&a.clientX>24&&a.clientX<innerWidth-24?{el,x:a.clientX,y:a.clientY}:null
},{passive:true})
document.addEventListener('touchcancel',()=>{touch26=null},{passive:true})
document.addEventListener('touchend',e=>{
 const start=touch26;touch26=null
 if(!start||!start.el.isConnected||e.touches.length||!e.changedTouches[0])return
 const a=e.changedTouches[0],x=start.x-a.clientX,y=start.y-a.clientY,dir=Math.sign(x)
 if(Math.abs(x)<Math.max(44,1.65*Math.abs(y)))return
 if(start.el.matches('.feature'))flip(s.slide+dir)
 else if(start.el.matches('.ed-front'))start.el.querySelector('[data-spot="'+dir+'"]')?.click()
 else {
  const thumbs=Array.from(document.querySelectorAll(start.el.matches('#example25')?'.choices25 [data-object]':'.wk-thumbs [data-w-at]'))
  if(thumbs.length>1)thumbs[(thumbs.findIndex(el=>el.matches('[aria-pressed=true],[aria-selected=true],[aria-current=true]'))+dir+thumbs.length)%thumbs.length]?.click()
 }
},{passive:true})

@@INCLUDE:phone.js@@
let queued29=null
const early29=directGame29()
if(early29){
 first27.finish();first27=null
 parse();render()
}
