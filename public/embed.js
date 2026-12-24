"use strict";(()=>{/*!
 *  decimal.js v10.6.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */var te=9e15,Y=1e9,xe="0123456789abcdef",pe="2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",he="3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",Ee={precision:20,rounding:4,modulo:1,toExpNeg:-7,toExpPos:21,minE:-te,maxE:te,crypto:!1},Pe,W,b=!0,ge="[DecimalError] ",K=ge+"Invalid argument: ",$e=ge+"Precision limit exceeded",Ie=ge+"crypto unavailable",Ze="[object Decimal]",P=Math.floor,R=Math.pow,cn=/^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,ln=/^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,fn=/^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,_e=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,H=1e7,v=7,dn=9007199254740991,pn=pe.length-1,Se=he.length-1,p={toStringTag:Ze};p.absoluteValue=p.abs=function(){var e=new this.constructor(this);return e.s<0&&(e.s=1),m(e)};p.ceil=function(){return m(new this.constructor(this),this.e+1,2)};p.clampedTo=p.clamp=function(e,n){var t,i=this,r=i.constructor;if(e=new r(e),n=new r(n),!e.s||!n.s)return new r(NaN);if(e.gt(n))throw Error(K+n);return t=i.cmp(e),t<0?e:i.cmp(n)>0?n:new r(i)};p.comparedTo=p.cmp=function(e){var n,t,i,r,o=this,s=o.d,u=(e=new o.constructor(e)).d,c=o.s,a=e.s;if(!s||!u)return!c||!a?NaN:c!==a?c:s===u?0:!s^c<0?1:-1;if(!s[0]||!u[0])return s[0]?c:u[0]?-a:0;if(c!==a)return c;if(o.e!==e.e)return o.e>e.e^c<0?1:-1;for(i=s.length,r=u.length,n=0,t=i<r?i:r;n<t;++n)if(s[n]!==u[n])return s[n]>u[n]^c<0?1:-1;return i===r?0:i>r^c<0?1:-1};p.cosine=p.cos=function(){var e,n,t=this,i=t.constructor;return t.d?t.d[0]?(e=i.precision,n=i.rounding,i.precision=e+Math.max(t.e,t.sd())+v,i.rounding=1,t=hn(i,Qe(i,t)),i.precision=e,i.rounding=n,m(W==2||W==3?t.neg():t,e,n,!0)):new i(1):new i(NaN)};p.cubeRoot=p.cbrt=function(){var e,n,t,i,r,o,s,u,c,a,l=this,f=l.constructor;if(!l.isFinite()||l.isZero())return new f(l);for(b=!1,o=l.s*R(l.s*l,1/3),!o||Math.abs(o)==1/0?(t=A(l.d),e=l.e,(o=(e-t.length+1)%3)&&(t+=o==1||o==-2?"0":"00"),o=R(t,1/3),e=P((e+1)/3)-(e%3==(e<0?-1:2)),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),i=new f(t),i.s=l.s):i=new f(o.toString()),s=(e=f.precision)+3;;)if(u=i,c=u.times(u).times(u),a=c.plus(l),i=C(a.plus(l).times(u),a.plus(c),s+2,1),A(u.d).slice(0,s)===(t=A(i.d)).slice(0,s))if(t=t.slice(s-3,s+1),t=="9999"||!r&&t=="4999"){if(!r&&(m(u,e+1,0),u.times(u).times(u).eq(l))){i=u;break}s+=4,r=1}else{(!+t||!+t.slice(1)&&t.charAt(0)=="5")&&(m(i,e+1,1),n=!i.times(i).times(i).eq(l));break}return b=!0,m(i,e,f.rounding,n)};p.decimalPlaces=p.dp=function(){var e,n=this.d,t=NaN;if(n){if(e=n.length-1,t=(e-P(this.e/v))*v,e=n[e],e)for(;e%10==0;e/=10)t--;t<0&&(t=0)}return t};p.dividedBy=p.div=function(e){return C(this,new this.constructor(e))};p.dividedToIntegerBy=p.divToInt=function(e){var n=this,t=n.constructor;return m(C(n,new t(e),0,1,1),t.precision,t.rounding)};p.equals=p.eq=function(e){return this.cmp(e)===0};p.floor=function(){return m(new this.constructor(this),this.e+1,3)};p.greaterThan=p.gt=function(e){return this.cmp(e)>0};p.greaterThanOrEqualTo=p.gte=function(e){var n=this.cmp(e);return n==1||n===0};p.hyperbolicCosine=p.cosh=function(){var e,n,t,i,r,o=this,s=o.constructor,u=new s(1);if(!o.isFinite())return new s(o.s?1/0:NaN);if(o.isZero())return u;t=s.precision,i=s.rounding,s.precision=t+Math.max(o.e,o.sd())+4,s.rounding=1,r=o.d.length,r<32?(e=Math.ceil(r/3),n=(1/ve(4,e)).toString()):(e=16,n="2.3283064365386962890625e-10"),o=ie(s,1,o.times(n),new s(1),!0);for(var c,a=e,l=new s(8);a--;)c=o.times(o),o=u.minus(c.times(l.minus(c.times(l))));return m(o,s.precision=t,s.rounding=i,!0)};p.hyperbolicSine=p.sinh=function(){var e,n,t,i,r=this,o=r.constructor;if(!r.isFinite()||r.isZero())return new o(r);if(n=o.precision,t=o.rounding,o.precision=n+Math.max(r.e,r.sd())+4,o.rounding=1,i=r.d.length,i<3)r=ie(o,2,r,r,!0);else{e=1.4*Math.sqrt(i),e=e>16?16:e|0,r=r.times(1/ve(5,e)),r=ie(o,2,r,r,!0);for(var s,u=new o(5),c=new o(16),a=new o(20);e--;)s=r.times(r),r=r.times(u.plus(s.times(c.times(s).plus(a))))}return o.precision=n,o.rounding=t,m(r,n,t,!0)};p.hyperbolicTangent=p.tanh=function(){var e,n,t=this,i=t.constructor;return t.isFinite()?t.isZero()?new i(t):(e=i.precision,n=i.rounding,i.precision=e+7,i.rounding=1,C(t.sinh(),t.cosh(),i.precision=e,i.rounding=n)):new i(t.s)};p.inverseCosine=p.acos=function(){var e=this,n=e.constructor,t=e.abs().cmp(1),i=n.precision,r=n.rounding;return t!==-1?t===0?e.isNeg()?j(n,i,r):new n(0):new n(NaN):e.isZero()?j(n,i+4,r).times(.5):(n.precision=i+6,n.rounding=1,e=new n(1).minus(e).div(e.plus(1)).sqrt().atan(),n.precision=i,n.rounding=r,e.times(2))};p.inverseHyperbolicCosine=p.acosh=function(){var e,n,t=this,i=t.constructor;return t.lte(1)?new i(t.eq(1)?0:NaN):t.isFinite()?(e=i.precision,n=i.rounding,i.precision=e+Math.max(Math.abs(t.e),t.sd())+4,i.rounding=1,b=!1,t=t.times(t).minus(1).sqrt().plus(t),b=!0,i.precision=e,i.rounding=n,t.ln()):new i(t)};p.inverseHyperbolicSine=p.asinh=function(){var e,n,t=this,i=t.constructor;return!t.isFinite()||t.isZero()?new i(t):(e=i.precision,n=i.rounding,i.precision=e+2*Math.max(Math.abs(t.e),t.sd())+6,i.rounding=1,b=!1,t=t.times(t).plus(1).sqrt().plus(t),b=!0,i.precision=e,i.rounding=n,t.ln())};p.inverseHyperbolicTangent=p.atanh=function(){var e,n,t,i,r=this,o=r.constructor;return r.isFinite()?r.e>=0?new o(r.abs().eq(1)?r.s/0:r.isZero()?r:NaN):(e=o.precision,n=o.rounding,i=r.sd(),Math.max(i,e)<2*-r.e-1?m(new o(r),e,n,!0):(o.precision=t=i-r.e,r=C(r.plus(1),new o(1).minus(r),t+e,1),o.precision=e+4,o.rounding=1,r=r.ln(),o.precision=e,o.rounding=n,r.times(.5))):new o(NaN)};p.inverseSine=p.asin=function(){var e,n,t,i,r=this,o=r.constructor;return r.isZero()?new o(r):(n=r.abs().cmp(1),t=o.precision,i=o.rounding,n!==-1?n===0?(e=j(o,t+4,i).times(.5),e.s=r.s,e):new o(NaN):(o.precision=t+6,o.rounding=1,r=r.div(new o(1).minus(r.times(r)).sqrt().plus(1)).atan(),o.precision=t,o.rounding=i,r.times(2)))};p.inverseTangent=p.atan=function(){var e,n,t,i,r,o,s,u,c,a=this,l=a.constructor,f=l.precision,d=l.rounding;if(a.isFinite()){if(a.isZero())return new l(a);if(a.abs().eq(1)&&f+4<=Se)return s=j(l,f+4,d).times(.25),s.s=a.s,s}else{if(!a.s)return new l(NaN);if(f+4<=Se)return s=j(l,f+4,d).times(.5),s.s=a.s,s}for(l.precision=u=f+10,l.rounding=1,t=Math.min(28,u/v+2|0),e=t;e;--e)a=a.div(a.times(a).plus(1).sqrt().plus(1));for(b=!1,n=Math.ceil(u/v),i=1,c=a.times(a),s=new l(a),r=a;e!==-1;)if(r=r.times(c),o=s.minus(r.div(i+=2)),r=r.times(c),s=o.plus(r.div(i+=2)),s.d[n]!==void 0)for(e=n;s.d[e]===o.d[e]&&e--;);return t&&(s=s.times(2<<t-1)),b=!0,m(s,l.precision=f,l.rounding=d,!0)};p.isFinite=function(){return!!this.d};p.isInteger=p.isInt=function(){return!!this.d&&P(this.e/v)>this.d.length-2};p.isNaN=function(){return!this.s};p.isNegative=p.isNeg=function(){return this.s<0};p.isPositive=p.isPos=function(){return this.s>0};p.isZero=function(){return!!this.d&&this.d[0]===0};p.lessThan=p.lt=function(e){return this.cmp(e)<0};p.lessThanOrEqualTo=p.lte=function(e){return this.cmp(e)<1};p.logarithm=p.log=function(e){var n,t,i,r,o,s,u,c,a=this,l=a.constructor,f=l.precision,d=l.rounding,h=5;if(e==null)e=new l(10),n=!0;else{if(e=new l(e),t=e.d,e.s<0||!t||!t[0]||e.eq(1))return new l(NaN);n=e.eq(10)}if(t=a.d,a.s<0||!t||!t[0]||a.eq(1))return new l(t&&!t[0]?-1/0:a.s!=1?NaN:t?0:1/0);if(n)if(t.length>1)o=!0;else{for(r=t[0];r%10===0;)r/=10;o=r!==1}if(b=!1,u=f+h,s=J(a,u),i=n?me(l,u+10):J(e,u),c=C(s,i,u,1),le(c.d,r=f,d))do if(u+=10,s=J(a,u),i=n?me(l,u+10):J(e,u),c=C(s,i,u,1),!o){+A(c.d).slice(r+1,r+15)+1==1e14&&(c=m(c,f+1,0));break}while(le(c.d,r+=10,d));return b=!0,m(c,f,d)};p.minus=p.sub=function(e){var n,t,i,r,o,s,u,c,a,l,f,d,h=this,N=h.constructor;if(e=new N(e),!h.d||!e.d)return!h.s||!e.s?e=new N(NaN):h.d?e.s=-e.s:e=new N(e.d||h.s!==e.s?h:NaN),e;if(h.s!=e.s)return e.s=-e.s,h.plus(e);if(a=h.d,d=e.d,u=N.precision,c=N.rounding,!a[0]||!d[0]){if(d[0])e.s=-e.s;else if(a[0])e=new N(h);else return new N(c===3?-0:0);return b?m(e,u,c):e}if(t=P(e.e/v),l=P(h.e/v),a=a.slice(),o=l-t,o){for(f=o<0,f?(n=a,o=-o,s=d.length):(n=d,t=l,s=a.length),i=Math.max(Math.ceil(u/v),s)+2,o>i&&(o=i,n.length=1),n.reverse(),i=o;i--;)n.push(0);n.reverse()}else{for(i=a.length,s=d.length,f=i<s,f&&(s=i),i=0;i<s;i++)if(a[i]!=d[i]){f=a[i]<d[i];break}o=0}for(f&&(n=a,a=d,d=n,e.s=-e.s),s=a.length,i=d.length-s;i>0;--i)a[s++]=0;for(i=d.length;i>o;){if(a[--i]<d[i]){for(r=i;r&&a[--r]===0;)a[r]=H-1;--a[r],a[i]+=H}a[i]-=d[i]}for(;a[--s]===0;)a.pop();for(;a[0]===0;a.shift())--t;return a[0]?(e.d=a,e.e=we(a,t),b?m(e,u,c):e):new N(c===3?-0:0)};p.modulo=p.mod=function(e){var n,t=this,i=t.constructor;return e=new i(e),!t.d||!e.s||e.d&&!e.d[0]?new i(NaN):!e.d||t.d&&!t.d[0]?m(new i(t),i.precision,i.rounding):(b=!1,i.modulo==9?(n=C(t,e.abs(),0,3,1),n.s*=e.s):n=C(t,e,0,i.modulo,1),n=n.times(e),b=!0,t.minus(n))};p.naturalExponential=p.exp=function(){return Ce(this)};p.naturalLogarithm=p.ln=function(){return J(this)};p.negated=p.neg=function(){var e=new this.constructor(this);return e.s=-e.s,m(e)};p.plus=p.add=function(e){var n,t,i,r,o,s,u,c,a,l,f=this,d=f.constructor;if(e=new d(e),!f.d||!e.d)return!f.s||!e.s?e=new d(NaN):f.d||(e=new d(e.d||f.s===e.s?f:NaN)),e;if(f.s!=e.s)return e.s=-e.s,f.minus(e);if(a=f.d,l=e.d,u=d.precision,c=d.rounding,!a[0]||!l[0])return l[0]||(e=new d(f)),b?m(e,u,c):e;if(o=P(f.e/v),i=P(e.e/v),a=a.slice(),r=o-i,r){for(r<0?(t=a,r=-r,s=l.length):(t=l,i=o,s=a.length),o=Math.ceil(u/v),s=o>s?o+1:s+1,r>s&&(r=s,t.length=1),t.reverse();r--;)t.push(0);t.reverse()}for(s=a.length,r=l.length,s-r<0&&(r=s,t=l,l=a,a=t),n=0;r;)n=(a[--r]=a[r]+l[r]+n)/H|0,a[r]%=H;for(n&&(a.unshift(n),++i),s=a.length;a[--s]==0;)a.pop();return e.d=a,e.e=we(a,i),b?m(e,u,c):e};p.precision=p.sd=function(e){var n,t=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(K+e);return t.d?(n=Ve(t.d),e&&t.e+1>n&&(n=t.e+1)):n=NaN,n};p.round=function(){var e=this,n=e.constructor;return m(new n(e),e.e+1,n.rounding)};p.sine=p.sin=function(){var e,n,t=this,i=t.constructor;return t.isFinite()?t.isZero()?new i(t):(e=i.precision,n=i.rounding,i.precision=e+Math.max(t.e,t.sd())+v,i.rounding=1,t=gn(i,Qe(i,t)),i.precision=e,i.rounding=n,m(W>2?t.neg():t,e,n,!0)):new i(NaN)};p.squareRoot=p.sqrt=function(){var e,n,t,i,r,o,s=this,u=s.d,c=s.e,a=s.s,l=s.constructor;if(a!==1||!u||!u[0])return new l(!a||a<0&&(!u||u[0])?NaN:u?s:1/0);for(b=!1,a=Math.sqrt(+s),a==0||a==1/0?(n=A(u),(n.length+c)%2==0&&(n+="0"),a=Math.sqrt(n),c=P((c+1)/2)-(c<0||c%2),a==1/0?n="5e"+c:(n=a.toExponential(),n=n.slice(0,n.indexOf("e")+1)+c),i=new l(n)):i=new l(a.toString()),t=(c=l.precision)+3;;)if(o=i,i=o.plus(C(s,o,t+2,1)).times(.5),A(o.d).slice(0,t)===(n=A(i.d)).slice(0,t))if(n=n.slice(t-3,t+1),n=="9999"||!r&&n=="4999"){if(!r&&(m(o,c+1,0),o.times(o).eq(s))){i=o;break}t+=4,r=1}else{(!+n||!+n.slice(1)&&n.charAt(0)=="5")&&(m(i,c+1,1),e=!i.times(i).eq(s));break}return b=!0,m(i,c,l.rounding,e)};p.tangent=p.tan=function(){var e,n,t=this,i=t.constructor;return t.isFinite()?t.isZero()?new i(t):(e=i.precision,n=i.rounding,i.precision=e+10,i.rounding=1,t=t.sin(),t.s=1,t=C(t,new i(1).minus(t.times(t)).sqrt(),e+10,0),i.precision=e,i.rounding=n,m(W==2||W==4?t.neg():t,e,n,!0)):new i(NaN)};p.times=p.mul=function(e){var n,t,i,r,o,s,u,c,a,l=this,f=l.constructor,d=l.d,h=(e=new f(e)).d;if(e.s*=l.s,!d||!d[0]||!h||!h[0])return new f(!e.s||d&&!d[0]&&!h||h&&!h[0]&&!d?NaN:!d||!h?e.s/0:e.s*0);for(t=P(l.e/v)+P(e.e/v),c=d.length,a=h.length,c<a&&(o=d,d=h,h=o,s=c,c=a,a=s),o=[],s=c+a,i=s;i--;)o.push(0);for(i=a;--i>=0;){for(n=0,r=c+i;r>i;)u=o[r]+h[i]*d[r-i-1]+n,o[r--]=u%H|0,n=u/H|0;o[r]=(o[r]+n)%H|0}for(;!o[--s];)o.pop();return n?++t:o.shift(),e.d=o,e.e=we(o,t),b?m(e,f.precision,f.rounding):e};p.toBinary=function(e,n){return De(this,2,e,n)};p.toDecimalPlaces=p.toDP=function(e,n){var t=this,i=t.constructor;return t=new i(t),e===void 0?t:(Z(e,0,Y),n===void 0?n=i.rounding:Z(n,0,8),m(t,e+t.e+1,n))};p.toExponential=function(e,n){var t,i=this,r=i.constructor;return e===void 0?t=Q(i,!0):(Z(e,0,Y),n===void 0?n=r.rounding:Z(n,0,8),i=m(new r(i),e+1,n),t=Q(i,!0,e+1)),i.isNeg()&&!i.isZero()?"-"+t:t};p.toFixed=function(e,n){var t,i,r=this,o=r.constructor;return e===void 0?t=Q(r):(Z(e,0,Y),n===void 0?n=o.rounding:Z(n,0,8),i=m(new o(r),e+r.e+1,n),t=Q(i,!1,e+i.e+1)),r.isNeg()&&!r.isZero()?"-"+t:t};p.toFraction=function(e){var n,t,i,r,o,s,u,c,a,l,f,d,h=this,N=h.d,w=h.constructor;if(!N)return new w(h);if(a=t=new w(1),i=c=new w(0),n=new w(i),o=n.e=Ve(N)-h.e-1,s=o%v,n.d[0]=R(10,s<0?v+s:s),e==null)e=o>0?n:a;else{if(u=new w(e),!u.isInt()||u.lt(a))throw Error(K+u);e=u.gt(n)?o>0?n:a:u}for(b=!1,u=new w(A(N)),l=w.precision,w.precision=o=N.length*v*2;f=C(u,n,0,1,1),r=t.plus(f.times(i)),r.cmp(e)!=1;)t=i,i=r,r=a,a=c.plus(f.times(r)),c=r,r=n,n=u.minus(f.times(r)),u=r;return r=C(e.minus(t),i,0,1,1),c=c.plus(r.times(a)),t=t.plus(r.times(i)),c.s=a.s=h.s,d=C(a,i,o,1).minus(h).abs().cmp(C(c,t,o,1).minus(h).abs())<1?[a,i]:[c,t],w.precision=l,b=!0,d};p.toHexadecimal=p.toHex=function(e,n){return De(this,16,e,n)};p.toNearest=function(e,n){var t=this,i=t.constructor;if(t=new i(t),e==null){if(!t.d)return t;e=new i(1),n=i.rounding}else{if(e=new i(e),n===void 0?n=i.rounding:Z(n,0,8),!t.d)return e.s?t:e;if(!e.d)return e.s&&(e.s=t.s),e}return e.d[0]?(b=!1,t=C(t,e,0,n,1).times(e),b=!0,m(t)):(e.s=t.s,t=e),t};p.toNumber=function(){return+this};p.toOctal=function(e,n){return De(this,8,e,n)};p.toPower=p.pow=function(e){var n,t,i,r,o,s,u=this,c=u.constructor,a=+(e=new c(e));if(!u.d||!e.d||!u.d[0]||!e.d[0])return new c(R(+u,a));if(u=new c(u),u.eq(1))return u;if(i=c.precision,o=c.rounding,e.eq(1))return m(u,i,o);if(n=P(e.e/v),n>=e.d.length-1&&(t=a<0?-a:a)<=dn)return r=He(c,u,t,i),e.s<0?new c(1).div(r):m(r,i,o);if(s=u.s,s<0){if(n<e.d.length-1)return new c(NaN);if((e.d[n]&1)==0&&(s=1),u.e==0&&u.d[0]==1&&u.d.length==1)return u.s=s,u}return t=R(+u,a),n=t==0||!isFinite(t)?P(a*(Math.log("0."+A(u.d))/Math.LN10+u.e+1)):new c(t+"").e,n>c.maxE+1||n<c.minE-1?new c(n>0?s/0:0):(b=!1,c.rounding=u.s=1,t=Math.min(12,(n+"").length),r=Ce(e.times(J(u,i+t)),i),r.d&&(r=m(r,i+5,1),le(r.d,i,o)&&(n=i+10,r=m(Ce(e.times(J(u,n+t)),n),n+5,1),+A(r.d).slice(i+1,i+15)+1==1e14&&(r=m(r,i+1,0)))),r.s=s,b=!0,c.rounding=o,m(r,i,o))};p.toPrecision=function(e,n){var t,i=this,r=i.constructor;return e===void 0?t=Q(i,i.e<=r.toExpNeg||i.e>=r.toExpPos):(Z(e,1,Y),n===void 0?n=r.rounding:Z(n,0,8),i=m(new r(i),e,n),t=Q(i,e<=i.e||i.e<=r.toExpNeg,e)),i.isNeg()&&!i.isZero()?"-"+t:t};p.toSignificantDigits=p.toSD=function(e,n){var t=this,i=t.constructor;return e===void 0?(e=i.precision,n=i.rounding):(Z(e,1,Y),n===void 0?n=i.rounding:Z(n,0,8)),m(new i(t),e,n)};p.toString=function(){var e=this,n=e.constructor,t=Q(e,e.e<=n.toExpNeg||e.e>=n.toExpPos);return e.isNeg()&&!e.isZero()?"-"+t:t};p.truncated=p.trunc=function(){return m(new this.constructor(this),this.e+1,1)};p.valueOf=p.toJSON=function(){var e=this,n=e.constructor,t=Q(e,e.e<=n.toExpNeg||e.e>=n.toExpPos);return e.isNeg()?"-"+t:t};function A(e){var n,t,i,r=e.length-1,o="",s=e[0];if(r>0){for(o+=s,n=1;n<r;n++)i=e[n]+"",t=v-i.length,t&&(o+=G(t)),o+=i;s=e[n],i=s+"",t=v-i.length,t&&(o+=G(t))}else if(s===0)return"0";for(;s%10===0;)s/=10;return o+s}function Z(e,n,t){if(e!==~~e||e<n||e>t)throw Error(K+e)}function le(e,n,t,i){var r,o,s,u;for(o=e[0];o>=10;o/=10)--n;return--n<0?(n+=v,r=0):(r=Math.ceil((n+1)/v),n%=v),o=R(10,v-n),u=e[r]%o|0,i==null?n<3?(n==0?u=u/100|0:n==1&&(u=u/10|0),s=t<4&&u==99999||t>3&&u==49999||u==5e4||u==0):s=(t<4&&u+1==o||t>3&&u+1==o/2)&&(e[r+1]/o/100|0)==R(10,n-2)-1||(u==o/2||u==0)&&(e[r+1]/o/100|0)==0:n<4?(n==0?u=u/1e3|0:n==1?u=u/100|0:n==2&&(u=u/10|0),s=(i||t<4)&&u==9999||!i&&t>3&&u==4999):s=((i||t<4)&&u+1==o||!i&&t>3&&u+1==o/2)&&(e[r+1]/o/1e3|0)==R(10,n-3)-1,s}function fe(e,n,t){for(var i,r=[0],o,s=0,u=e.length;s<u;){for(o=r.length;o--;)r[o]*=n;for(r[0]+=xe.indexOf(e.charAt(s++)),i=0;i<r.length;i++)r[i]>t-1&&(r[i+1]===void 0&&(r[i+1]=0),r[i+1]+=r[i]/t|0,r[i]%=t)}return r.reverse()}function hn(e,n){var t,i,r;if(n.isZero())return n;i=n.d.length,i<32?(t=Math.ceil(i/3),r=(1/ve(4,t)).toString()):(t=16,r="2.3283064365386962890625e-10"),e.precision+=t,n=ie(e,1,n.times(r),new e(1));for(var o=t;o--;){var s=n.times(n);n=s.times(s).minus(s).times(8).plus(1)}return e.precision-=t,n}var C=(function(){function e(i,r,o){var s,u=0,c=i.length;for(i=i.slice();c--;)s=i[c]*r+u,i[c]=s%o|0,u=s/o|0;return u&&i.unshift(u),i}function n(i,r,o,s){var u,c;if(o!=s)c=o>s?1:-1;else for(u=c=0;u<o;u++)if(i[u]!=r[u]){c=i[u]>r[u]?1:-1;break}return c}function t(i,r,o,s){for(var u=0;o--;)i[o]-=u,u=i[o]<r[o]?1:0,i[o]=u*s+i[o]-r[o];for(;!i[0]&&i.length>1;)i.shift()}return function(i,r,o,s,u,c){var a,l,f,d,h,N,w,D,M,$,S,y,k,T,E,L,U,F,q,V,I=i.constructor,ce=i.s==r.s?1:-1,O=i.d,x=r.d;if(!O||!O[0]||!x||!x[0])return new I(!i.s||!r.s||(O?x&&O[0]==x[0]:!x)?NaN:O&&O[0]==0||!x?ce*0:ce/0);for(c?(h=1,l=i.e-r.e):(c=H,h=v,l=P(i.e/h)-P(r.e/h)),q=x.length,U=O.length,M=new I(ce),$=M.d=[],f=0;x[f]==(O[f]||0);f++);if(x[f]>(O[f]||0)&&l--,o==null?(T=o=I.precision,s=I.rounding):u?T=o+(i.e-r.e)+1:T=o,T<0)$.push(1),N=!0;else{if(T=T/h+2|0,f=0,q==1){for(d=0,x=x[0],T++;(f<U||d)&&T--;f++)E=d*c+(O[f]||0),$[f]=E/x|0,d=E%x|0;N=d||f<U}else{for(d=c/(x[0]+1)|0,d>1&&(x=e(x,d,c),O=e(O,d,c),q=x.length,U=O.length),L=q,S=O.slice(0,q),y=S.length;y<q;)S[y++]=0;V=x.slice(),V.unshift(0),F=x[0],x[1]>=c/2&&++F;do d=0,a=n(x,S,q,y),a<0?(k=S[0],q!=y&&(k=k*c+(S[1]||0)),d=k/F|0,d>1?(d>=c&&(d=c-1),w=e(x,d,c),D=w.length,y=S.length,a=n(w,S,D,y),a==1&&(d--,t(w,q<D?V:x,D,c))):(d==0&&(a=d=1),w=x.slice()),D=w.length,D<y&&w.unshift(0),t(S,w,y,c),a==-1&&(y=S.length,a=n(x,S,q,y),a<1&&(d++,t(S,q<y?V:x,y,c))),y=S.length):a===0&&(d++,S=[0]),$[f++]=d,a&&S[0]?S[y++]=O[L]||0:(S=[O[L]],y=1);while((L++<U||S[0]!==void 0)&&T--);N=S[0]!==void 0}$[0]||$.shift()}if(h==1)M.e=l,Pe=N;else{for(f=1,d=$[0];d>=10;d/=10)f++;M.e=f+l*h-1,m(M,u?o+M.e+1:o,s,N)}return M}})();function m(e,n,t,i){var r,o,s,u,c,a,l,f,d,h=e.constructor;e:if(n!=null){if(f=e.d,!f)return e;for(r=1,u=f[0];u>=10;u/=10)r++;if(o=n-r,o<0)o+=v,s=n,l=f[d=0],c=l/R(10,r-s-1)%10|0;else if(d=Math.ceil((o+1)/v),u=f.length,d>=u)if(i){for(;u++<=d;)f.push(0);l=c=0,r=1,o%=v,s=o-v+1}else break e;else{for(l=u=f[d],r=1;u>=10;u/=10)r++;o%=v,s=o-v+r,c=s<0?0:l/R(10,r-s-1)%10|0}if(i=i||n<0||f[d+1]!==void 0||(s<0?l:l%R(10,r-s-1)),a=t<4?(c||i)&&(t==0||t==(e.s<0?3:2)):c>5||c==5&&(t==4||i||t==6&&(o>0?s>0?l/R(10,r-s):0:f[d-1])%10&1||t==(e.s<0?8:7)),n<1||!f[0])return f.length=0,a?(n-=e.e+1,f[0]=R(10,(v-n%v)%v),e.e=-n||0):f[0]=e.e=0,e;if(o==0?(f.length=d,u=1,d--):(f.length=d+1,u=R(10,v-o),f[d]=s>0?(l/R(10,r-s)%R(10,s)|0)*u:0),a)for(;;)if(d==0){for(o=1,s=f[0];s>=10;s/=10)o++;for(s=f[0]+=u,u=1;s>=10;s/=10)u++;o!=u&&(e.e++,f[0]==H&&(f[0]=1));break}else{if(f[d]+=u,f[d]!=H)break;f[d--]=0,u=1}for(o=f.length;f[--o]===0;)f.pop()}return b&&(e.e>h.maxE?(e.d=null,e.e=NaN):e.e<h.minE&&(e.e=0,e.d=[0])),e}function Q(e,n,t){if(!e.isFinite())return je(e);var i,r=e.e,o=A(e.d),s=o.length;return n?(t&&(i=t-s)>0?o=o.charAt(0)+"."+o.slice(1)+G(i):s>1&&(o=o.charAt(0)+"."+o.slice(1)),o=o+(e.e<0?"e":"e+")+e.e):r<0?(o="0."+G(-r-1)+o,t&&(i=t-s)>0&&(o+=G(i))):r>=s?(o+=G(r+1-s),t&&(i=t-r-1)>0&&(o=o+"."+G(i))):((i=r+1)<s&&(o=o.slice(0,i)+"."+o.slice(i)),t&&(i=t-s)>0&&(r+1===s&&(o+="."),o+=G(i))),o}function we(e,n){var t=e[0];for(n*=v;t>=10;t/=10)n++;return n}function me(e,n,t){if(n>pn)throw b=!0,t&&(e.precision=t),Error($e);return m(new e(pe),n,1,!0)}function j(e,n,t){if(n>Se)throw Error($e);return m(new e(he),n,t,!0)}function Ve(e){var n=e.length-1,t=n*v+1;if(n=e[n],n){for(;n%10==0;n/=10)t--;for(n=e[0];n>=10;n/=10)t++}return t}function G(e){for(var n="";e--;)n+="0";return n}function He(e,n,t,i){var r,o=new e(1),s=Math.ceil(i/v+4);for(b=!1;;){if(t%2&&(o=o.times(n),Oe(o.d,s)&&(r=!0)),t=P(t/2),t===0){t=o.d.length-1,r&&o.d[t]===0&&++o.d[t];break}n=n.times(n),Oe(n.d,s)}return b=!0,o}function Be(e){return e.d[e.d.length-1]&1}function ze(e,n,t){for(var i,r,o=new e(n[0]),s=0;++s<n.length;){if(r=new e(n[s]),!r.s){o=r;break}i=o.cmp(r),(i===t||i===0&&o.s===t)&&(o=r)}return o}function Ce(e,n){var t,i,r,o,s,u,c,a=0,l=0,f=0,d=e.constructor,h=d.rounding,N=d.precision;if(!e.d||!e.d[0]||e.e>17)return new d(e.d?e.d[0]?e.s<0?0:1/0:1:e.s?e.s<0?0:e:NaN);for(n==null?(b=!1,c=N):c=n,u=new d(.03125);e.e>-2;)e=e.times(u),f+=5;for(i=Math.log(R(2,f))/Math.LN10*2+5|0,c+=i,t=o=s=new d(1),d.precision=c;;){if(o=m(o.times(e),c,1),t=t.times(++l),u=s.plus(C(o,t,c,1)),A(u.d).slice(0,c)===A(s.d).slice(0,c)){for(r=f;r--;)s=m(s.times(s),c,1);if(n==null)if(a<3&&le(s.d,c-i,h,a))d.precision=c+=10,t=o=u=new d(1),l=0,a++;else return m(s,d.precision=N,h,b=!0);else return d.precision=N,s}s=u}}function J(e,n){var t,i,r,o,s,u,c,a,l,f,d,h=1,N=10,w=e,D=w.d,M=w.constructor,$=M.rounding,S=M.precision;if(w.s<0||!D||!D[0]||!w.e&&D[0]==1&&D.length==1)return new M(D&&!D[0]?-1/0:w.s!=1?NaN:D?0:w);if(n==null?(b=!1,l=S):l=n,M.precision=l+=N,t=A(D),i=t.charAt(0),Math.abs(o=w.e)<15e14){for(;i<7&&i!=1||i==1&&t.charAt(1)>3;)w=w.times(e),t=A(w.d),i=t.charAt(0),h++;o=w.e,i>1?(w=new M("0."+t),o++):w=new M(i+"."+t.slice(1))}else return a=me(M,l+2,S).times(o+""),w=J(new M(i+"."+t.slice(1)),l-N).plus(a),M.precision=S,n==null?m(w,S,$,b=!0):w;for(f=w,c=s=w=C(w.minus(1),w.plus(1),l,1),d=m(w.times(w),l,1),r=3;;){if(s=m(s.times(d),l,1),a=c.plus(C(s,new M(r),l,1)),A(a.d).slice(0,l)===A(c.d).slice(0,l))if(c=c.times(2),o!==0&&(c=c.plus(me(M,l+2,S).times(o+""))),c=C(c,new M(h),l,1),n==null)if(le(c.d,l-N,$,u))M.precision=l+=N,a=s=w=C(f.minus(1),f.plus(1),l,1),d=m(w.times(w),l,1),r=u=1;else return m(c,M.precision=S,$,b=!0);else return M.precision=S,c;c=a,r+=2}}function je(e){return String(e.s*e.s/0)}function de(e,n){var t,i,r;for((t=n.indexOf("."))>-1&&(n=n.replace(".","")),(i=n.search(/e/i))>0?(t<0&&(t=i),t+=+n.slice(i+1),n=n.substring(0,i)):t<0&&(t=n.length),i=0;n.charCodeAt(i)===48;i++);for(r=n.length;n.charCodeAt(r-1)===48;--r);if(n=n.slice(i,r),n){if(r-=i,e.e=t=t-i-1,e.d=[],i=(t+1)%v,t<0&&(i+=v),i<r){for(i&&e.d.push(+n.slice(0,i)),r-=v;i<r;)e.d.push(+n.slice(i,i+=v));n=n.slice(i),i=v-n.length}else i-=r;for(;i--;)n+="0";e.d.push(+n),b&&(e.e>e.constructor.maxE?(e.d=null,e.e=NaN):e.e<e.constructor.minE&&(e.e=0,e.d=[0]))}else e.e=0,e.d=[0];return e}function mn(e,n){var t,i,r,o,s,u,c,a,l;if(n.indexOf("_")>-1){if(n=n.replace(/(\d)_(?=\d)/g,"$1"),_e.test(n))return de(e,n)}else if(n==="Infinity"||n==="NaN")return+n||(e.s=NaN),e.e=NaN,e.d=null,e;if(ln.test(n))t=16,n=n.toLowerCase();else if(cn.test(n))t=2;else if(fn.test(n))t=8;else throw Error(K+n);for(o=n.search(/p/i),o>0?(c=+n.slice(o+1),n=n.substring(2,o)):n=n.slice(2),o=n.indexOf("."),s=o>=0,i=e.constructor,s&&(n=n.replace(".",""),u=n.length,o=u-o,r=He(i,new i(t),o,o*2)),a=fe(n,t,H),l=a.length-1,o=l;a[o]===0;--o)a.pop();return o<0?new i(e.s*0):(e.e=we(a,l),e.d=a,b=!1,s&&(e=C(e,r,u*4)),c&&(e=e.times(Math.abs(c)<54?R(2,c):re.pow(2,c))),b=!0,e)}function gn(e,n){var t,i=n.d.length;if(i<3)return n.isZero()?n:ie(e,2,n,n);t=1.4*Math.sqrt(i),t=t>16?16:t|0,n=n.times(1/ve(5,t)),n=ie(e,2,n,n);for(var r,o=new e(5),s=new e(16),u=new e(20);t--;)r=n.times(n),n=n.times(o.plus(r.times(s.times(r).minus(u))));return n}function ie(e,n,t,i,r){var o,s,u,c,a=1,l=e.precision,f=Math.ceil(l/v);for(b=!1,c=t.times(t),u=new e(i);;){if(s=C(u.times(c),new e(n++*n++),l,1),u=r?i.plus(s):i.minus(s),i=C(s.times(c),new e(n++*n++),l,1),s=u.plus(i),s.d[f]!==void 0){for(o=f;s.d[o]===u.d[o]&&o--;);if(o==-1)break}o=u,u=i,i=s,s=o,a++}return b=!0,s.d.length=f+1,s}function ve(e,n){for(var t=e;--n;)t*=e;return t}function Qe(e,n){var t,i=n.s<0,r=j(e,e.precision,1),o=r.times(.5);if(n=n.abs(),n.lte(o))return W=i?4:1,n;if(t=n.divToInt(r),t.isZero())W=i?3:2;else{if(n=n.minus(t.times(r)),n.lte(o))return W=Be(t)?i?2:3:i?4:1,n;W=Be(t)?i?1:4:i?3:2}return n.minus(r).abs()}function De(e,n,t,i){var r,o,s,u,c,a,l,f,d,h=e.constructor,N=t!==void 0;if(N?(Z(t,1,Y),i===void 0?i=h.rounding:Z(i,0,8)):(t=h.precision,i=h.rounding),!e.isFinite())l=je(e);else{for(l=Q(e),s=l.indexOf("."),N?(r=2,n==16?t=t*4-3:n==8&&(t=t*3-2)):r=n,s>=0&&(l=l.replace(".",""),d=new h(1),d.e=l.length-s,d.d=fe(Q(d),10,r),d.e=d.d.length),f=fe(l,10,r),o=c=f.length;f[--c]==0;)f.pop();if(!f[0])l=N?"0p+0":"0";else{if(s<0?o--:(e=new h(e),e.d=f,e.e=o,e=C(e,d,t,i,0,r),f=e.d,o=e.e,a=Pe),s=f[t],u=r/2,a=a||f[t+1]!==void 0,a=i<4?(s!==void 0||a)&&(i===0||i===(e.s<0?3:2)):s>u||s===u&&(i===4||a||i===6&&f[t-1]&1||i===(e.s<0?8:7)),f.length=t,a)for(;++f[--t]>r-1;)f[t]=0,t||(++o,f.unshift(1));for(c=f.length;!f[c-1];--c);for(s=0,l="";s<c;s++)l+=xe.charAt(f[s]);if(N){if(c>1)if(n==16||n==8){for(s=n==16?4:3,--c;c%s;c++)l+="0";for(f=fe(l,r,n),c=f.length;!f[c-1];--c);for(s=1,l="1.";s<c;s++)l+=xe.charAt(f[s])}else l=l.charAt(0)+"."+l.slice(1);l=l+(o<0?"p":"p+")+o}else if(o<0){for(;++o;)l="0"+l;l="0."+l}else if(++o>c)for(o-=c;o--;)l+="0";else o<c&&(l=l.slice(0,o)+"."+l.slice(o))}l=(n==16?"0x":n==2?"0b":n==8?"0o":"")+l}return e.s<0?"-"+l:l}function Oe(e,n){if(e.length>n)return e.length=n,!0}function wn(e){return new this(e).abs()}function vn(e){return new this(e).acos()}function bn(e){return new this(e).acosh()}function kn(e,n){return new this(e).plus(n)}function Nn(e){return new this(e).asin()}function xn(e){return new this(e).asinh()}function En(e){return new this(e).atan()}function Sn(e){return new this(e).atanh()}function Cn(e,n){e=new this(e),n=new this(n);var t,i=this.precision,r=this.rounding,o=i+4;return!e.s||!n.s?t=new this(NaN):!e.d&&!n.d?(t=j(this,o,1).times(n.s>0?.25:.75),t.s=e.s):!n.d||e.isZero()?(t=n.s<0?j(this,i,r):new this(0),t.s=e.s):!e.d||n.isZero()?(t=j(this,o,1).times(.5),t.s=e.s):n.s<0?(this.precision=o,this.rounding=1,t=this.atan(C(e,n,o,1)),n=j(this,o,1),this.precision=i,this.rounding=r,t=e.s<0?t.minus(n):t.plus(n)):t=this.atan(C(e,n,o,1)),t}function Dn(e){return new this(e).cbrt()}function Mn(e){return m(e=new this(e),e.e+1,2)}function Un(e,n,t){return new this(e).clamp(n,t)}function yn(e){if(!e||typeof e!="object")throw Error(ge+"Object expected");var n,t,i,r=e.defaults===!0,o=["precision",1,Y,"rounding",0,8,"toExpNeg",-te,0,"toExpPos",0,te,"maxE",0,te,"minE",-te,0,"modulo",0,9];for(n=0;n<o.length;n+=3)if(t=o[n],r&&(this[t]=Ee[t]),(i=e[t])!==void 0)if(P(i)===i&&i>=o[n+1]&&i<=o[n+2])this[t]=i;else throw Error(K+t+": "+i);if(t="crypto",r&&(this[t]=Ee[t]),(i=e[t])!==void 0)if(i===!0||i===!1||i===0||i===1)if(i)if(typeof crypto<"u"&&crypto&&(crypto.getRandomValues||crypto.randomBytes))this[t]=!0;else throw Error(Ie);else this[t]=!1;else throw Error(K+t+": "+i);return this}function Tn(e){return new this(e).cos()}function Ln(e){return new this(e).cosh()}function We(e){var n,t,i;function r(o){var s,u,c,a=this;if(!(a instanceof r))return new r(o);if(a.constructor=r,Ae(o)){a.s=o.s,b?!o.d||o.e>r.maxE?(a.e=NaN,a.d=null):o.e<r.minE?(a.e=0,a.d=[0]):(a.e=o.e,a.d=o.d.slice()):(a.e=o.e,a.d=o.d?o.d.slice():o.d);return}if(c=typeof o,c==="number"){if(o===0){a.s=1/o<0?-1:1,a.e=0,a.d=[0];return}if(o<0?(o=-o,a.s=-1):a.s=1,o===~~o&&o<1e7){for(s=0,u=o;u>=10;u/=10)s++;b?s>r.maxE?(a.e=NaN,a.d=null):s<r.minE?(a.e=0,a.d=[0]):(a.e=s,a.d=[o]):(a.e=s,a.d=[o]);return}if(o*0!==0){o||(a.s=NaN),a.e=NaN,a.d=null;return}return de(a,o.toString())}if(c==="string")return(u=o.charCodeAt(0))===45?(o=o.slice(1),a.s=-1):(u===43&&(o=o.slice(1)),a.s=1),_e.test(o)?de(a,o):mn(a,o);if(c==="bigint")return o<0?(o=-o,a.s=-1):a.s=1,de(a,o.toString());throw Error(K+o)}if(r.prototype=p,r.ROUND_UP=0,r.ROUND_DOWN=1,r.ROUND_CEIL=2,r.ROUND_FLOOR=3,r.ROUND_HALF_UP=4,r.ROUND_HALF_DOWN=5,r.ROUND_HALF_EVEN=6,r.ROUND_HALF_CEIL=7,r.ROUND_HALF_FLOOR=8,r.EUCLID=9,r.config=r.set=yn,r.clone=We,r.isDecimal=Ae,r.abs=wn,r.acos=vn,r.acosh=bn,r.add=kn,r.asin=Nn,r.asinh=xn,r.atan=En,r.atanh=Sn,r.atan2=Cn,r.cbrt=Dn,r.ceil=Mn,r.clamp=Un,r.cos=Tn,r.cosh=Ln,r.div=qn,r.exp=Fn,r.floor=Rn,r.hypot=Bn,r.ln=On,r.log=An,r.log10=$n,r.log2=Pn,r.max=In,r.min=Zn,r.mod=_n,r.mul=Vn,r.pow=Hn,r.random=zn,r.round=jn,r.sign=Qn,r.sin=Wn,r.sinh=Xn,r.sqrt=Gn,r.sub=Jn,r.sum=Kn,r.tan=Yn,r.tanh=et,r.trunc=nt,e===void 0&&(e={}),e&&e.defaults!==!0)for(i=["precision","rounding","toExpNeg","toExpPos","maxE","minE","modulo","crypto"],n=0;n<i.length;)e.hasOwnProperty(t=i[n++])||(e[t]=this[t]);return r.config(e),r}function qn(e,n){return new this(e).div(n)}function Fn(e){return new this(e).exp()}function Rn(e){return m(e=new this(e),e.e+1,3)}function Bn(){var e,n,t=new this(0);for(b=!1,e=0;e<arguments.length;)if(n=new this(arguments[e++]),n.d)t.d&&(t=t.plus(n.times(n)));else{if(n.s)return b=!0,new this(1/0);t=n}return b=!0,t.sqrt()}function Ae(e){return e instanceof re||e&&e.toStringTag===Ze||!1}function On(e){return new this(e).ln()}function An(e,n){return new this(e).log(n)}function Pn(e){return new this(e).log(2)}function $n(e){return new this(e).log(10)}function In(){return ze(this,arguments,-1)}function Zn(){return ze(this,arguments,1)}function _n(e,n){return new this(e).mod(n)}function Vn(e,n){return new this(e).mul(n)}function Hn(e,n){return new this(e).pow(n)}function zn(e){var n,t,i,r,o=0,s=new this(1),u=[];if(e===void 0?e=this.precision:Z(e,1,Y),i=Math.ceil(e/v),this.crypto)if(crypto.getRandomValues)for(n=crypto.getRandomValues(new Uint32Array(i));o<i;)r=n[o],r>=429e7?n[o]=crypto.getRandomValues(new Uint32Array(1))[0]:u[o++]=r%1e7;else if(crypto.randomBytes){for(n=crypto.randomBytes(i*=4);o<i;)r=n[o]+(n[o+1]<<8)+(n[o+2]<<16)+((n[o+3]&127)<<24),r>=214e7?crypto.randomBytes(4).copy(n,o):(u.push(r%1e7),o+=4);o=i/4}else throw Error(Ie);else for(;o<i;)u[o++]=Math.random()*1e7|0;for(i=u[--o],e%=v,i&&e&&(r=R(10,v-e),u[o]=(i/r|0)*r);u[o]===0;o--)u.pop();if(o<0)t=0,u=[0];else{for(t=-1;u[0]===0;t-=v)u.shift();for(i=1,r=u[0];r>=10;r/=10)i++;i<v&&(t-=v-i)}return s.e=t,s.d=u,s}function jn(e){return m(e=new this(e),e.e+1,this.rounding)}function Qn(e){return e=new this(e),e.d?e.d[0]?e.s:0*e.s:e.s||NaN}function Wn(e){return new this(e).sin()}function Xn(e){return new this(e).sinh()}function Gn(e){return new this(e).sqrt()}function Jn(e,n){return new this(e).sub(n)}function Kn(){var e=0,n=arguments,t=new this(n[e]);for(b=!1;t.s&&++e<n.length;)t=t.plus(n[e]);return b=!0,m(t,this.precision,this.rounding)}function Yn(e){return new this(e).tan()}function et(e){return new this(e).tanh()}function nt(e){return m(e=new this(e),e.e+1,1)}p[Symbol.for("nodejs.util.inspect.custom")]=p.toString;p[Symbol.toStringTag]="Decimal";var re=p.constructor=We(Ee);pe=new re(pe);he=new re(he);var _=re.clone({precision:40}),be=["gateio","kucoin","coinbase","hyperliquid","kraken","htx"];function Me(e={}){let n=(e.symbol??"BTC").trim().toUpperCase().replace(/[-_]/,"/");if(!/^[A-Z0-9]{1,20}(\/(USD|USDC|USDT))?$/.test(n))throw new Error("Enter a base ticker, optionally with /USD, /USDC or /USDT.");let t=e.market??"spot";if(t!=="spot"&&t!=="perp")throw new Error("Market must be spot or perp.");let i=String(e.usd??"25000");if(i.length>100||!/^\d*\.?\d+(e[+-]?\d+)?$/i.test(i))throw new Error("Enter a positive USD amount.");let r=new _(i);if(!r.isFinite()||!r.gt(0)||Math.abs(r.e)>999)throw new Error("USD amount is outside the supported range.");let o=typeof e.venues=="string"?e.venues.split(",").map(s=>s.trim()):e.venues??be;if(!o.length||o.some(s=>!be.includes(s)))throw new Error("Unknown or empty venue selection.");return{symbol:n,market:t,usd:r.toString(),venues:be.filter(s=>o.includes(s))}}function Xe(e,n){let t=e.map(([i,r])=>{let o=new _(i),s=new _(r);if(!o.isFinite()||!o.gt(0)||!s.isFinite()||s.lt(0))throw new Error("Invalid order book level.");return{price:o,quantity:s}}).filter(i=>i.quantity.gt(0));if(!t.length)throw new Error("Empty order book side.");return t.sort((i,r)=>n?i.price.cmp(r.price):r.price.cmp(i.price))}function Ge(e,n,t,i){let r=n,o=new _(0),s=new _(0);for(let{price:f,quantity:d}of e){let h=f.mul(d);if(o=o.add(h),r.isZero())continue;let N=_.min(r,h);s=s.add(N.eq(h)?d:N.div(f)),r=r.sub(N)}let u=r.gt(0)?o:n,c=e[0].price,a=u.lte(c.mul(e[0].quantity))?c:u.div(s),l=f=>a.sub(f).mul(i==="buy"?1e4:-1e4).div(f).toString();return{vwap:a.toString(),baseFilled:s.toString(),filledUsd:u.toString(),depthUsd:o.toString(),impactTouchBps:l(c),impactMidBps:l(t),partialFill:r.gt(0)}}function Ke(e,n){let t=new _(n);if(!t.isFinite()||!t.gt(0))throw new Error("Expected positive notional.");let i=Xe(e.bids,!1),r=Xe(e.asks,!0),o=i[0].price,s=r[0].price;if(o.gt(s))throw new Error("Crossed order book.");let u=s.add(o).div(2);return{venue:e.venue,instrument:e.instrument,bestBid:o.toString(),bestAsk:s.toString(),mid:u.toString(),spreadBps:s.sub(o).mul(1e4).div(u).toString(),buy:Ge(r,t,u,"buy"),sell:Ge(i,t,u,"sell")}}function Je(e,n){let t=e.filter(s=>!s[n].partialFill).sort((s,u)=>new _(s[n].vwap).cmp(u[n].vwap)*(n==="buy"?1:-1)),i=t.at(0),r=t.at(-1),o=i&&r?new _(i[n].vwap).sub(r[n].vwap).abs().mul(_.min(i[n].baseFilled,r[n].baseFilled)).toString():null;return{venues:t.map(s=>s.venue),best:i?.venue??null,worst:r?.venue??null,savingsUsd:o}}function Ye(e,n,t,i,r){return{...e,source:i,asOf:r,rows:n,errors:t,rankings:{buy:Je(n,"buy"),sell:Je(n,"sell")}}}function en(e,n,t){let[i,r]=n.split("/"),o={gateio:"USDT",kucoin:"USDT",htx:"USDT",hyperliquid:"USDC",kraken:"USD",coinbase:t==="spot"?"USD":"USDC"}[e],s=t==="spot"?r??o:o;if(r&&r!==s)throw new Error(`The configured ${e} ${t} book is quoted in ${s}.`);let u=i==="BTC"?"XBT":i;switch(e){case"gateio":return`${i}_${s}`;case"kucoin":return t==="spot"?`${i}-${s}`:`${u}USDTM`;case"coinbase":return t==="spot"?`${i}-${s}`:`${i}_USDC-PERPETUAL`;case"kraken":return t==="spot"?`${u}${s}`:`PF_${u}USD`;case"htx":return t==="spot"?`${i}${s}`.toLowerCase():`${i}-USDT`;case"hyperliquid":{let c=["BTC","ETH","SOL"].includes(i)?"U"+i:i;return t==="spot"?`${c}/${s}`:i}}}function nn(e,n){let t=e.books[n.symbol.split("/")[0]+"/"+n.market],i=[],r=[];for(let o of n.venues)try{let s=en(o,n.symbol,n.market),u=t?.find(c=>c.venue===o&&c.instrument===s);if(!u)throw new Error("Book missing from fixture.");i.push(Ke(u,n.usd))}catch(s){r.push({venue:o,message:s instanceof Error?s.message:"Invalid fixture."})}return Ye(n,i,r,"fixture",e.asOf)}var tn=`:host {
  display: block;
  min-width: 0;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  text-align: left;
}
* {
  box-sizing: border-box;
}
.panel {
  --bg: #101819;
  --surface: #172223;
  --inset: #0e1718;
  --line: #334344;
  --ink: #f2f7f4;
  --muted: #a6b8b5;
  --mint: #78e1be;
  --amber: #f1bb83;
  --chip: #25443c;
  background: var(--bg);
  color: var(--ink);
  color-scheme: dark;
  padding: clamp(16px, 4vw, 48px);
  font-size: 14px;
  line-height: 1.45;
  container-type: inline-size;
}
.panel[data-theme='light'] {
  --bg: #f4f6f1;
  --surface: #fff;
  --inset: #f1f4ef;
  --line: #d1dad3;
  --ink: #172c27;
  --muted: #52665e;
  --mint: #187153;
  --amber: #99531b;
  --chip: #d8ece1;
  color-scheme: light;
}
header,
.section-head,
.group,
.line,
.controls,
.summary {
  display: flex;
  align-items: center;
}
header {
  gap: 14px;
  margin-bottom: 28px;
}
.mark {
  width: 44px;
  height: 44px;
  background: var(--chip);
  border: 1px solid var(--line);
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  flex-shrink: 0;
}
.mark i {
  background: var(--mint);
  width: 4px;
  height: 9px;
  border-radius: 1px;
}
.mark i:nth-child(2) {
  height: 16px;
}
.mark i:nth-child(3) {
  height: 26px;
}
.mark i:nth-child(4) {
  height: 19px;
}
h1,
h2,
p {
  margin: 0;
}
h1 {
  font-size: clamp(22px, 4cqw, 38px);
  line-height: 1.1;
  font-weight: 620;
  letter-spacing: -0.05em;
}
.subtitle {
  color: var(--muted);
  margin-top: 5px;
}
button,
input,
select {
  font: inherit;
  font-size: 13px;
  color: var(--ink);
  background: var(--inset);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 7px 10px;
  height: 35px;
}
button,
select {
  cursor: pointer;
}
button:hover {
  border-color: var(--mint);
}
:focus-visible {
  outline: 2px solid var(--mint);
  outline-offset: 2px;
}
button[aria-pressed='true'] {
  background: var(--chip);
  color: var(--mint);
  border-color: var(--mint);
}
.theme {
  margin-left: auto;
  background: transparent;
  color: var(--muted);
  white-space: nowrap;
}
.controls {
  gap: 12px 20px;
  align-items: end;
  flex-wrap: wrap;
  padding: 16px 0 18px;
  border-block: 1px solid var(--line);
}
.field {
  display: grid;
  gap: 7px;
  min-width: 0;
}
.label,
.mono,
.status,
td:not(:first-child),
.price,
.instrument,
.badge {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-variant-numeric: tabular-nums;
}
.label {
  text-transform: uppercase;
  font-weight: 600;
  color: var(--muted);
  letter-spacing: 0.075em;
  font-size: 10px;
}
.group {
  gap: 4px;
  flex-wrap: wrap;
}
input {
  width: 100px;
}
input:disabled {
  opacity: 0.55;
}
.status {
  margin: 15px 0;
  color: var(--muted);
  font-size: 12px;
}
.summary {
  gap: 14px;
  align-items: stretch;
}
.card {
  flex: 1;
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 9px;
  padding: 18px 22px;
  position: relative;
  overflow: hidden;
}
.buy {
  --accent: var(--mint);
}
.sell {
  --accent: var(--amber);
}
.card .label {
  color: var(--accent);
  margin-bottom: 7px;
}
.card strong {
  display: block;
  font-size: clamp(21px, 3cqw, 30px);
  letter-spacing: -0.04em;
}
.price {
  font-size: 13px;
}
.saving {
  margin-top: 12px;
  color: var(--muted);
  font-size: 12px;
}
.results {
  margin-top: 24px;
}
.section-head {
  gap: 12px;
  margin-bottom: 10px;
}
h2 {
  font-size: 17px;
  letter-spacing: -0.025em;
}
.mono {
  margin-left: auto;
  font-size: 11px;
  color: var(--muted);
}
.scroll {
  overflow: auto;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
}
table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
}
th,
td {
  padding: 10px 14px;
  text-align: right;
  border-bottom: 1px solid var(--line);
}
th {
  background: var(--inset);
  color: var(--muted);
  font-size: 11px;
  font-weight: 550;
}
th:first-child,
td:first-child {
  text-align: left;
}
td {
  font-size: 13px;
}
td:first-child {
  font-weight: 620;
}
tr:last-child td {
  border-bottom: 0;
}
.instrument {
  font-size: 10px;
  color: var(--muted);
  font-weight: 400;
  margin-top: 1px;
}
.badge {
  display: inline-block;
  margin-left: 7px;
  color: var(--accent);
  border: 1px solid currentColor;
  border-radius: 4px;
  font-size: 9px;
  padding: 0 4px;
  vertical-align: middle;
}
.line {
  height: 4px;
  margin: 4px 0 0 auto;
  max-width: 150px;
  background: var(--line);
  border-radius: 4px;
  overflow: hidden;
}
.line i {
  height: 100%;
  background: var(--accent);
}
.muted {
  color: var(--muted);
}
.warning {
  color: var(--amber);
}
p.warning {
  margin-top: 10px;
}
@container (max-width:500px) {
  header {
    gap: 9px;
  }
  .mark {
    width: 34px;
    height: 34px;
  }
  .subtitle {
    font-size: 12px;
  }
  .summary {
    gap: 8px;
  }
  .card {
    padding: 12px;
  }
  .controls {
    gap: 8px 12px;
  }
  .theme {
    padding: 4px 7px;
  }
}
`;var ue=document.currentScript,on=new URL(ue.src,document.baseURI),X=new URLSearchParams(Object.entries(JSON.parse(ue.dataset.defaults||"{}")));for(let[e,n]of Object.entries(ue.dataset))X.set(e.replace(/[A-Z]/g,t=>"-"+t.toLowerCase()),n);if(ue.hasAttribute("data-page"))for(let[e,n]of new URLSearchParams(location.search))X.set(e,n);for(let[e,n]of on.searchParams)X.set(e,n);function g(e,n,t){let i=document.createElement(e);return n!==void 0&&(i.textContent=n),t&&(i.className=t),i}function oe(e,n=2){let t=new _(e);return!t.isZero()&&t.abs().lt(new _(10).pow(-n))?t.toSignificantDigits(3).toString():t.toFixed(n).replace(/\B(?=(\d{3})+\.)/g,",")}var ke={gateio:"Gate.io",kucoin:"KuCoin",coinbase:"Coinbase",hyperliquid:"Hyperliquid",kraken:"Kraken",htx:"HTX"},ne=g("liquidity-slippage-widget");ue.parentElement===document.head?document.body?document.body.prepend(ne):document.addEventListener("DOMContentLoaded",()=>document.body.prepend(ne),{once:!0}):ue.before(ne);var it=ne.attachShadow({mode:"open"}),rt=g("style",tn),ae=g("main",void 0,"panel");it.append(rt,ae);ae.dataset.theme=X.get("theme")==="light"?"light":"dark";var sn=g("header"),ye=g("div",void 0,"mark");ye.setAttribute("aria-hidden","true");ye.append(g("i"),g("i"),g("i"),g("i"));var un=g("div");un.append(g("h1","Liquidity comparator"),g("div","Cross-exchange order book analysis","subtitle"));var Te=g("button",void 0,"theme");function an(){Te.textContent=ae.dataset.theme==="dark"?"Light theme":"Dark theme"}an();Te.onclick=()=>{ae.dataset.theme=ae.dataset.theme==="dark"?"light":"dark",an()};sn.append(ye,un,Te);var Ue=g("div",void 0,"controls"),ee=g("div",void 0,"status");ee.setAttribute("role","status");var se=g("section");ae.append(sn,Ue,ee,se);var B;try{B=Me(Object.fromEntries(X))}catch(e){ee.textContent=e.message}B&&(ne.isConnected?rn():document.addEventListener("DOMContentLoaded",rn,{once:!0}));function rn(){let e=["buy","sell"].includes(X.get("side"))?X.get("side"):"both",n=X.get("refresh-ms")??"10000",t=k=>/^\d+$/.test(k)&&(+k==0||+k>=1e3&&+k<=864e5);t(n)||(n="10000");let i=X.get("static")==="1",r,o,s,u=0,c,a=[];function l(k,T){let E=g("label",void 0,"field");E.append(g("span",k,"label"),T),Ue.append(E)}function f(k,T,E,L){let U=g("select");for(let[F,q]of T){let V=g("option",q);V.value=F,F===E&&(V.selected=!0),U.append(V)}U.onchange=()=>L(U.value),l(k,U)}function d(k,T,E,L){let U=g("div",void 0,"field"),F=g("div",void 0,"group");F.setAttribute("role","group"),F.setAttribute("aria-label",k),U.append(g("span",k,"label"),F),Ue.append(U);for(let[q,V]of T){let I=g("button",V);I.onclick=()=>L(q),a.push(()=>I.setAttribute("aria-pressed",String(E()===q))),F.append(I)}return F}let h=[...new Set([B.symbol,"BTC","ETH","SOL"])];f("Symbol",h.map(k=>[k,k]),B.symbol,k=>{B.symbol=k,y()}),d("Market",[["spot","Spot"],["perp","Perp"]],()=>B.market,k=>{B.market=k,y()}),d("Show",[["both","Both"],["buy","Buy"],["sell","Sell"]],()=>e,k=>{e=k,$()});let N=d("Order size \xB7 USD",[["1000","$1k"],["10000","$10k"],["50000","$50k"],["250000","$250k"]],()=>B.usd,k=>{w.value=k,B.usd=k,y()}),w=g("input");w.type="number",w.min="0",w.step="any",w.value=B.usd,w.setAttribute("aria-label","Custom USD amount"),w.onchange=()=>{try{B.usd=Me({...B,usd:w.value}).usd,y()}catch(k){M(k.message)}},N.append(w);let D=g("input");D.type="number",D.min="0",D.step="1000",D.value=n,D.disabled=i,D.setAttribute("aria-label","Refresh interval in milliseconds"),D.onchange=()=>{if(!t(D.value)){M("Refresh must be 0 or between 1,000 and 86,400,000 ms.");return}n=D.value,y()},l("Refresh \xB7 ms",D);function M(k){++u,c?.abort(),clearTimeout(s),r=void 0,se.replaceChildren(),ee.textContent=k}function $(){for(let E of a)E();if(se.replaceChildren(),!r)return;let k=e==="both"?["buy","sell"]:[e],T=g("div",void 0,"summary");se.append(T);for(let E of k){let L=r.rankings[E],U=r.rows.find(q=>q.venue===L.best),F=g("article",void 0,"card "+E);F.append(g("div",E==="buy"?"\u2197  Best buy":"\u2198  Best sell","label"),g("strong",U?ke[U.venue]:"No complete fill"),g("div",U?"$"+oe(U[E].vwap)+" VWAP":"Insufficient visible depth","price")),L.venues.length>1&&F.append(g("div","$"+oe(L.savingsUsd)+" savings vs "+ke[L.worst],"saving")),T.append(F)}for(let E of k)S(E);for(let E of r.errors)se.append(g("p",(ke[E.venue]??E.venue)+" \xB7 "+E.message,"warning"))}function S(k){let T=g("article",void 0,"results "+k),E=g("div",void 0,"section-head");E.append(g("h2",k==="buy"?"Buy execution":"Sell execution"),g("span",r.symbol+" / "+r.market.toUpperCase(),"mono"));let L=g("div",void 0,"scroll"),U=g("table"),F=g("tr");for(let x of["Venue","VWAP \xB7 USD","Impact vs mid \xB7 bps","Vs touch \xB7 bps","Depth \xB7 USD","Fill"])F.append(g("th",x));let q=g("thead");q.append(F),U.append(q);let V=g("tbody");U.append(V);let I=r.rankings[k].venues,ce=Math.max(.001,...r.rows.map(x=>Number(x[k].impactMidBps))),O=[...r.rows].sort((x,z)=>(I.includes(x.venue)?I.indexOf(x.venue):99)-(I.includes(z.venue)?I.indexOf(z.venue):99));for(let x of O){let z=x[k],Le=g("tr"),Ne=g("td",ke[x.venue]);x.venue===I[0]&&Ne.append(g("small","Best","badge")),Ne.append(g("div",x.instrument,"instrument"));let qe=g("td"),Fe=g("div",void 0,"line"),Re=g("i");Re.style.width=Math.max(0,Math.min(100,100*Number(z.impactMidBps)/ce))+"%",Fe.append(Re),qe.append(g("span",oe(z.impactMidBps)),Fe),Le.append(Ne,g("td",oe(z.vwap)),qe,g("td",oe(z.impactTouchBps)),g("td",oe(z.depthUsd)),g("td",z.partialFill?"Partial":"Full",z.partialFill?"warning":"muted")),V.append(Le)}L.append(U),T.append(E,L),se.append(T)}async function y(){let k=++u;clearTimeout(s),c?.abort(),c=new AbortController,r&&r.symbol===B.symbol&&r.usd===B.usd&&r.market===B.market||(r=void 0,$()),ee.textContent=i?"Loading fixture\u2026":"Reading public order books\u2026";try{let E=new URL(i?"./fixture.json":"./api/compare",on);i||(E.search=new URLSearchParams({...B,venues:B.venues.join(",")}));let L;if(i&&o)L=o;else{let U=await fetch(E,{signal:c.signal});if(!U.ok)throw new Error("Request failed (HTTP "+U.status+").");L=await U.json()}if(k!==u)return;i&&(o=L),r=i?nn(L,B):L,ee.textContent=(r.source==="fixture"?"Fixture":"Live")+"  \xB7  "+r.rows.length+"/"+B.venues.length+" venues  \xB7  "+new Date(r.asOf).toLocaleTimeString(),$()}catch(E){k===u&&(ee.textContent=E.message)}finally{k===u&&!i&&+n&&ne.isConnected&&(s=setTimeout(()=>{ne.isConnected&&y()},+n))}}y()}})();
