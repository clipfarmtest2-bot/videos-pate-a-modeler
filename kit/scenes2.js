// Scènes à objets dessinés : « zoom » (plongée d'objet en objet) et « frise » (voyage dans le temps).
// Chargé après le script principal de moteur.html : utilise ses variables (O, N, T, D, SONS, RB, RE, E, V, LT…).
const svgf=(vb,inner)=>`<svg viewBox="${vb}" width="100%" height="100%" style="overflow:visible;display:block">${inner}</svg>`;
const back=x=>{const c=2.2;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const NOIR='#1b1b2e';
// ---------- objets de la scène zoom : 100 unités = la taille réelle annoncée ; vb = cadre du dessin ; c = couleur du décor une fois « dedans » ----------
const helice=()=>{let a='',b='',r='';for(let y=-18;y<=118;y+=4){const x=42*Math.sin(y*.07);a+=(a?'L':'M')+(50+x).toFixed(1)+' '+y;b+=(b?'L':'M')+(50-x).toFixed(1)+' '+y;
  if((y+18)%20==0)r+=`<line x1="${(50+x).toFixed(1)}" y1="${y}" x2="${(50-x).toFixed(1)}" y2="${y}" stroke="#fff3c9" stroke-width="5" stroke-linecap="round"/>`;}
 return r+`<path d="${a}" fill="none" stroke="#ff8fd0" stroke-width="13" stroke-linecap="round"/><path d="${b}" fill="none" stroke="#7fd4ff" stroke-width="13" stroke-linecap="round"/>`;};
const pointes=()=>{let s='';for(let k=0;k<12;k++){const a=k*Math.PI/6,c=Math.cos(a),n=Math.sin(a);
  s+=`<line x1="${(50+28*c).toFixed(1)}" y1="${(50+28*n).toFixed(1)}" x2="${(50+42*c).toFixed(1)}" y2="${(50+42*n).toFixed(1)}" stroke="#ff7ab8" stroke-width="4"/><circle cx="${(50+45*c).toFixed(1)}" cy="${(50+45*n).toFixed(1)}" r="5" fill="#ff7ab8"/>`;}return s;};
const ecailles=()=>{let s='';for(let x=-130;x<=230;x+=36)s+=`<path d="M${x} 4q16 46 0 92" fill="none" stroke="#6e4526" stroke-width="5"/>`;return s;};
const ZFIG={
 piece:{c:'#8f7424',s:`<circle cx="50" cy="50" r="49" fill="#e3b93e"/><circle cx="50" cy="50" r="44" fill="none" stroke="#c79a25" stroke-width="2.5"/><circle cx="50" cy="50" r="35" fill="#d5d9df"/><text x="50" y="68" font-family="Fredoka" font-weight="700" font-size="40" text-anchor="middle" fill="#8b929c">1 €</text>`},
 fourmi:{c:'#6b3520',s:`<g stroke="#4a2414" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M52 50l-8-22M56 50l2-24M60 50l12-18M52 56l-10 24M56 58l2 24M60 56l14 20"/><path d="M82 42q8-14 15-11M85 46q10-5 14-1"/></g><ellipse cx="26" cy="54" rx="22" ry="15" fill="#8a4424"/><ellipse cx="56" cy="53" rx="12" ry="9" fill="#9a4d28"/><circle cx="76" cy="48" r="11" fill="#8a4424"/><circle cx="80" cy="45" r="2.6" fill="${NOIR}"/>`},
 sable:{c:'#8f7a4a',s:`<polygon points="50,5 83,20 95,54 78,88 40,95 10,72 6,36 26,12" fill="#e2c57f"/><polygon points="50,5 83,20 60,45 26,12" fill="#f1dca0"/><polygon points="60,45 95,54 78,88 52,70" fill="#cfae63"/><polygon points="6,36 26,12 60,45 30,60" fill="#ead092"/>`},
 cheveu:{c:'#5e3b20',vb:[-150,-150,400,400],s:`<g transform="rotate(-20 50 50)"><rect x="-150" y="0" width="400" height="100" rx="14" fill="#8a5a33"/>${ecailles()}<rect x="-150" y="12" width="400" height="13" rx="6" fill="#a8744a"/></g>`},
 globule:{c:'#7e1823',s:`<circle cx="50" cy="50" r="48" fill="#d8323c"/><ellipse cx="50" cy="50" rx="25" ry="23" fill="#b02431"/><ellipse cx="35" cy="29" rx="12" ry="6" fill="#ee6a70" opacity=".8"/>`},
 bacterie:{c:'#48691f',vb:[-10,0,135,100],s:`<g fill="none" stroke="#6b9a2e" stroke-width="3" stroke-linecap="round"><path d="M90 46q8-9 15 0t14-2"/><path d="M90 54q8 9 15 0t14 4"/></g><rect x="6" y="28" width="86" height="44" rx="22" fill="#9bd14a"/><g fill="#6b9a2e"><circle cx="30" cy="44" r="4"/><circle cx="52" cy="58" r="5"/><circle cx="70" cy="43" r="3.5"/></g><ellipse cx="40" cy="36" rx="16" ry="4" fill="#c4ec86" opacity=".7"/>`},
 virus:{c:'#3d2f86',s:`${pointes()}<circle cx="50" cy="50" r="30" fill="#7b5be0"/><circle cx="42" cy="42" r="7" fill="#9a80ee"/><circle cx="60" cy="58" r="5" fill="#6446c4"/>`},
 adn:{c:'#6a2f5c',vb:[-50,-25,200,150],s:helice()},
 eau:{c:'#8a1c2a',s:`<circle cx="22" cy="70" r="17" fill="#f3f3f3"/><circle cx="78" cy="70" r="17" fill="#f3f3f3"/><circle cx="50" cy="42" r="30" fill="#e0303a"/><text x="50" y="54" font-family="Fredoka" font-weight="700" font-size="30" text-anchor="middle" fill="#fff6e3">O</text><text x="22" y="77" font-family="Fredoka" font-weight="700" font-size="18" text-anchor="middle" fill="#8b929c">H</text><text x="78" y="77" font-family="Fredoka" font-weight="700" font-size="18" text-anchor="middle" fill="#8b929c">H</text>`},
 atome:{c:'#1f4a66',s:`<circle cx="50" cy="50" r="46" fill="#7fd4ff" opacity=".2"/><circle cx="50" cy="50" r="46" fill="none" stroke="#7fd4ff" stroke-width="3" stroke-dasharray="7 7"/><circle cx="50" cy="50" r="9" fill="#ff7d5c"/><circle cx="96" cy="50" r="6.5" fill="#dff4ff"/>`},
};
// ================= scène 5 : zoom (on plonge dans un objet pour en trouver un plus petit) =================
SCENES.zoom={
 S:560,CY:800,
 anc(i){return O[i].ancre||[.15,-.1];},
 init(){
  const P=this.P=[[0,0]];
  for(let i=1;i<N;i++){const a=this.anc(i-1);P[i]=[P[i-1][0]+a[0]*O[i-1].d,P[i-1][1]+a[1]*O[i-1].d];}
  O.forEach((o,i)=>{const gr=1-(i-1)/Math.max(1,N-2);
   evObj(i,i?T[i]+.6:0,{cs:i?T[i]+.65:.1,...(o.aff||{n:o.d})});
   if(i)SONS.push({t:T[i]-.7,s:'pip',g:.28},{t:T[i],s:'zip',d:.8/V,f:240+50*i,g:.5},{t:T[i]+.85,s:'plop',big:.15+.5*gr,g:.55},{t:T[i]+.65,s:'compteur',n:10,f:1000,pas:.055,g:.14},{t:T[i]+1.2,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.6,g:.6},{t:.12,s:'compteur',n:10,f:1000,pas:.055,g:.16},{t:.68,s:'note',k:0,g:.26});});
 },
 build(L){let h='';for(let j=0;j<16;j++){const r=6+rnd(j,3)*10;h+=`<div class="star" style="width:${r}px;height:${r}px"></div>`;}
  O.forEach((o,i)=>{const f=ZFIG[o.fig];h+=`<div id="z${i}" class="clay" style="display:none">${svgf((f.vb||[0,0,100,100]).join(' '),f.s)}</div>`;});
  h+=`<div id="lp" class="clay" style="display:none"><div style="position:absolute;inset:0;border:16px solid #fff6e3;border-radius:50%;box-sizing:border-box"></div><div style="position:absolute;left:84%;top:84%;width:50%;height:26px;margin-top:-13px;background:#c98a4b;border-radius:13px;transform-origin:0 50%;transform:rotate(45deg)"></div></div>`;
  L.innerHTML=h;this.z=O.map((_,i)=>document.getElementById('z'+i));this.lp=document.getElementById('lp');this.st=[...L.querySelectorAll('.star')];},
 etat(t){   // on plonge de l'objet k-1 vers l'objet k, u va de 0 à 1
  if(RB){const w=RE*(N-1),f=Math.min(N-2,Math.floor(w));return {k:N-1-f,u:1-(w-f)};}
  let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;
  return k?{k,u:eio(cl((t-T[k])/.9))}:{k:1,u:0};
 },
 teinte(i){return i<0?D.fond[0]:mix(ZFIG[O[i].fig].c,'#0c0c14',.35);},
 draw(t,bi){
  const {k,u}=this.etat(t),S=this.S,CY=this.CY,a=this.anc(k-1);
  const s0=S/O[k-1].d,s=llog(s0,S/O[k].d,u),tx=540+(1-u)*a[0]*S,ty=CY+(1-u)*a[1]*S;
  E.bg.style.background=mix(this.teinte(k-2),this.teinte(k-1),u);
  for(let i=0;i<N;i++){const el=this.z[i],vb=ZFIG[O[i].fig].vb||[0,0,100,100];
   const size=O[i].d*s,bm=size*Math.max(vb[2],vb[3])/100;
   if(size<1.5||bm>6000||i>k+2){el.style.display='none';continue;}
   let op=cl((6000-bm)/3400);if(i==k-1)op*=lerp(1,.25,u);else if(i<k-1)op*=.25;
   const x=tx+(this.P[i][0]-this.P[k][0])*s,y=ty+(this.P[i][1]-this.P[k][1])*s;
   let sx=1,sy=1,rot=jit(bi,i*7+3,.6);
   if(i==0&&!RB&&k==1&&u==0){const q=.24*Math.exp(-t*9)*Math.cos(t*24);sy=1-q;sx=1+q*.8;}   // rebond d'entrée dès la première image
   if(O[i].fig=='atome')rot=t*150;
   el.style.display='block';el.style.opacity=op;el.style.width=size*vb[2]/100+'px';el.style.height=size*vb[3]/100+'px';
   el.style.transformOrigin=`${(50-vb[0])/vb[2]*100}% ${(50-vb[1])/vb[3]*100}%`;
   el.style.transform=`translate(${x-size*(50-vb[0])/100+jit(bi,i*7+1,1.2)}px,${y-size*(50-vb[1])/100+jit(bi,i*7+2,1.2)}px) rotate(${rot}deg) scale(${sx},${sy})`;
  }
  // la loupe repère le prochain objet, puis on plonge dedans
  let lr=0,lx=0,ly=0,lo=1;
  if(!RB){
   if(u>0&&u<.5){lr=Math.max(70,O[k].d*s0*.7+34)*(s/s0);lx=tx;ly=ty;lo=1-u/.5;}
   else{const c=u==0?k-1:k;if(c+1<N){const dn=T[c+1]-t;if(dn>0&&dn<=.7){const aa=this.anc(c);lr=Math.max(70,O[c+1].d*S/O[c].d*.7+34)*back(cl((.7-dn)/.22));lx=540+aa[0]*S;ly=CY+aa[1]*S;}}}
  }
  const lp=this.lp;if(lr>2){lp.style.display='block';lp.style.opacity=lo;lp.style.width=lp.style.height=2*lr+'px';lp.style.transform=`translate(${lx-lr+jit(bi,301,1)}px,${ly-lr+jit(bi,302,1)}px)`;}else lp.style.display='none';
  // poussières qui filent vers les bords : donnent la sensation de zoom
  const lg=Math.log(s)/Math.log(6);
  this.st.forEach((e,j)=>{const ph=((lg+j/16)%1+1)%1,r=90+1050*ph*ph,an=j*2.4;e.style.opacity=Math.min(1,ph*4)*.8;e.style.transform=`translate(${540+r*Math.cos(an)}px,${CY+r*1.25*Math.sin(an)}px)`;});
  tag('');fleche(0);
 }
};
// ---------- animaux (cadre 200 × 140, posés sur le sol) et repères historiques (cadre 200 × 200) ----------
const ANI={
 ephemere:`<path d="M150 96q22 6 44-8M150 100q24 10 46 6M150 104q20 16 40 22" fill="none" stroke="#e9e4c8" stroke-width="3" stroke-linecap="round"/><ellipse cx="96" cy="58" rx="46" ry="20" fill="#dff1ff" opacity=".9" transform="rotate(-28 96 58)"/><ellipse cx="120" cy="68" rx="30" ry="13" fill="#c8e6fb" opacity=".9" transform="rotate(-18 120 68)"/><rect x="52" y="90" width="104" height="16" rx="8" fill="#bfe3a0"/><circle cx="50" cy="94" r="13" fill="#a9d184"/><circle cx="45" cy="90" r="4" fill="${NOIR}"/><path d="M70 104l-8 30M92 106v30M114 104l8 30" stroke="#8fb56c" stroke-width="4" stroke-linecap="round"/>`,
 souris:`<path d="M150 112q40 6 44-24" fill="none" stroke="#e7a3a8" stroke-width="5" stroke-linecap="round"/><ellipse cx="104" cy="104" rx="56" ry="32" fill="#b8b0a8"/><circle cx="62" cy="72" r="18" fill="#cfc7bf"/><circle cx="62" cy="72" r="10" fill="#e7a3a8"/><path d="M50 92q-30 8-40 26q30 8 56-6z" fill="#b8b0a8"/><circle cx="40" cy="104" r="5" fill="${NOIR}"/><circle cx="12" cy="118" r="5" fill="#e7a3a8"/><ellipse cx="86" cy="134" rx="14" ry="6" fill="#9c948c"/><ellipse cx="132" cy="134" rx="14" ry="6" fill="#9c948c"/>`,
 chien:`<path d="M160 72q26-22 28-46" fill="none" stroke="#c98a4b" stroke-width="10" stroke-linecap="round"/><rect x="66" y="96" width="16" height="42" rx="7" fill="#b37738"/><rect x="126" y="96" width="16" height="42" rx="7" fill="#b37738"/><rect x="58" y="62" width="110" height="48" rx="22" fill="#c98a4b"/><rect x="92" y="98" width="16" height="40" rx="7" fill="#c98a4b"/><rect x="150" y="98" width="16" height="40" rx="7" fill="#c98a4b"/><circle cx="52" cy="52" r="28" fill="#d49a5c"/><ellipse cx="30" cy="62" rx="18" ry="12" fill="#e2b580"/><circle cx="16" cy="58" r="6" fill="${NOIR}"/><circle cx="46" cy="44" r="5" fill="${NOIR}"/><ellipse cx="70" cy="40" rx="10" ry="22" fill="#8a5a2c" transform="rotate(18 70 40)"/>`,
 elephant:`<rect x="72" y="92" width="24" height="46" rx="9" fill="#7b8391"/><rect x="142" y="92" width="24" height="46" rx="9" fill="#7b8391"/><ellipse cx="120" cy="72" rx="64" ry="46" fill="#8d95a3"/><rect x="98" y="96" width="24" height="42" rx="9" fill="#8d95a3"/><rect x="160" y="96" width="24" height="42" rx="9" fill="#8d95a3"/><circle cx="54" cy="56" r="34" fill="#9aa2b0"/><ellipse cx="76" cy="50" rx="20" ry="30" fill="#7b8391"/><path d="M34 70q-22 12-18 42q2 14 14 12" fill="none" stroke="#9aa2b0" stroke-width="15" stroke-linecap="round"/><circle cx="42" cy="48" r="5" fill="${NOIR}"/><path d="M42 84q-10 12-22 10" fill="none" stroke="#fff6e3" stroke-width="6" stroke-linecap="round"/>`,
 humain:`<rect x="84" y="106" width="15" height="32" rx="6" fill="#3b3550"/><rect x="105" y="106" width="15" height="32" rx="6" fill="#3b3550"/><rect x="80" y="54" width="44" height="62" rx="18" fill="#7a5bd0"/><circle cx="102" cy="34" r="22" fill="#f2c29b"/><path d="M80 32q2-26 24-24q22 0 20 26q-10-14-22-12q-12-2-22 10z" fill="#e8e8ee"/><circle cx="95" cy="37" r="3" fill="${NOIR}"/><circle cx="109" cy="37" r="3" fill="${NOIR}"/><path d="M120 72q18 6 20 20" fill="none" stroke="#7a5bd0" stroke-width="10" stroke-linecap="round"/><path d="M142 88v50" stroke="#8a5a2c" stroke-width="6" stroke-linecap="round"/>`,
 tortue:`<rect x="50" y="108" width="22" height="30" rx="9" fill="#6f8f4a"/><rect x="130" y="108" width="22" height="30" rx="9" fill="#6f8f4a"/><path d="M166 108q16 0 22 12" fill="none" stroke="#6f8f4a" stroke-width="8" stroke-linecap="round"/><path d="M36 106q-24-2-26-24q14-12 30 0z" fill="#8fb56c"/><path d="M36 114a66 64 0 0 1 132 0z" fill="#5f8a3a"/><path d="M68 112l10-34h44l10 34M78 78l-22 10M122 78l24 10M100 50v28" fill="none" stroke="#3f6626" stroke-width="5" stroke-linejoin="round"/><circle cx="22" cy="86" r="4" fill="${NOIR}"/>`,
 baleine:`<g transform="translate(0,14)">${FIG.baleine()}</g>`,
 requin:`<path d="M172 70l26-28-4 30 6 24z" fill="#6f7f96"/><path d="M92 50l14-32 18 36z" fill="#6f7f96"/><path d="M14 74q40-30 100-28q40 2 62 26q-24 22-62 24q-60 2-100-22z" fill="#7f8fa6"/><path d="M30 84q50 14 110 2q-30 16-60 14q-30-2-50-16z" fill="#dfe6ee"/><path d="M98 94l-8 26 28-20z" fill="#6f7f96"/><circle cx="40" cy="68" r="4.5" fill="${NOIR}"/><path d="M58 64v10M66 63v11M74 63v11" stroke="#5a687c" stroke-width="3"/>`,
 palourde:`<path d="M20 112q80 44 160 0q-80 18-160 0z" fill="#cdb489"/><path d="M20 112a80 80 0 0 1 160 0q-80 22-160 0z" fill="#e9d5b0"/><path d="M100 34v84M70 42l-14 72M130 42l14 72M44 60l-16 50M156 60l16 50" stroke="#c9ad7c" stroke-width="5" stroke-linecap="round" fill="none"/>`,
 eponge:`<rect x="92" y="94" width="16" height="44" rx="6" fill="#cfcfc0"/><path d="M60 24q40-14 80 0q8 42-22 78h-36q-30-36-22-78z" fill="#f2f2e6"/><ellipse cx="100" cy="26" rx="40" ry="10" fill="#d9d9c8"/><g fill="#cfcfc0"><circle cx="80" cy="52" r="6"/><circle cx="104" cy="48" r="7"/><circle cx="124" cy="60" r="5"/><circle cx="90" cy="74" r="6"/><circle cx="112" cy="78" r="6"/></g>`,
};
const REP={
 fusee:`<path d="M84 168q16 34 32 0z" fill="#ff9a3d"/><path d="M72 146l-24 34h28zM128 146l24 34h-28z" fill="#e0453a"/><rect x="72" y="62" width="56" height="110" rx="16" fill="#eef1f5"/><path d="M72 80q28-76 56 0z" fill="#e0453a"/><circle cx="100" cy="108" r="14" fill="#7fd4ff"/>`,
 avion:`<path d="M62 72v54M100 72v54M138 72v54" stroke="#8a5a2c" stroke-width="4"/><rect x="50" y="62" width="100" height="11" rx="5" fill="#e9d5b0"/><rect x="50" y="124" width="100" height="11" rx="5" fill="#e9d5b0"/><rect x="30" y="92" width="130" height="22" rx="11" fill="#c9a86a"/><path d="M158 96l28-14v38z" fill="#b89858"/><rect x="20" y="70" width="9" height="66" rx="4" fill="#5a3a2a"/><circle cx="80" cy="154" r="11" fill="#3b3550"/><circle cx="122" cy="154" r="11" fill="#3b3550"/>`,
 eiffel:`<path d="M100 8l10 62h-20zM88 70h24l8 52h-40zM78 122h44l24 76h-26q-20-44-40 0h-26z" fill="#d8c8a8"/><rect x="82" y="66" width="36" height="9" fill="#b7a58a"/><rect x="72" y="117" width="56" height="10" fill="#b7a58a"/>`,
 bicorne:`<path d="M18 138q82-122 164 0q-20 14-38 4q-44-22-88 0q-18 10-38-4z" fill="#22222e"/><path d="M42 132q58-42 116 0" fill="none" stroke="#e8c14a" stroke-width="6"/><circle cx="100" cy="96" r="13" fill="#e0453a"/><circle cx="100" cy="96" r="8" fill="#fff"/><circle cx="100" cy="96" r="4" fill="#2f5fd0"/>`,
 couronne:`<path d="M34 152l-12-82 40 36 38-62 38 62 40-36-12 82z" fill="#e8c14a"/><rect x="34" y="148" width="132" height="26" rx="8" fill="#d2a52c"/><circle cx="22" cy="68" r="10" fill="#e0453a"/><circle cx="100" cy="42" r="11" fill="#2f80da"/><circle cx="178" cy="68" r="10" fill="#e0453a"/><circle cx="70" cy="161" r="6" fill="#4fb56c"/><circle cx="100" cy="161" r="6" fill="#e0453a"/><circle cx="130" cy="161" r="6" fill="#4fb56c"/>`,
 caravelle:`<rect x="96" y="28" width="8" height="114" fill="#5a3a2a"/><path d="M106 40q52 32 0 84z" fill="#fff6e3"/><path d="M94 52q-44 26 0 74z" fill="#efe3c6"/><path d="M100 28l32-8-32-8z" fill="#e0453a"/><path d="M22 138h156l-24 46H50z" fill="#8a5a2c"/><rect x="22" y="134" width="156" height="10" rx="5" fill="#a8744a"/>`,
 mammouth:`<rect x="62" y="142" width="26" height="54" rx="10" fill="#6e4526"/><rect x="142" y="142" width="26" height="54" rx="10" fill="#6e4526"/><path d="M40 152q-10-92 70-98q78-4 76 82q0 20-10 22h-130z" fill="#8a5a33"/><rect x="94" y="148" width="26" height="48" rx="10" fill="#8a5a33"/><circle cx="56" cy="92" r="40" fill="#9a6a40"/><path d="M34 112q-14 32-4 64q4 12 16 8" fill="none" stroke="#9a6a40" stroke-width="18" stroke-linecap="round"/><path d="M50 124q-36 36-10 64M64 126q-16 40 14 60" fill="none" stroke="#fff6e3" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="84" r="5" fill="${NOIR}"/>`,
};
// ================= scène 6 : frise (on remonte le temps, un arrêt par objet) =================
SCENES.frise={
 SP:1300,
 init(){O.forEach((o,i)=>{
   evObj(i,i?T[i]+.75:0,{n:o.ans,de:i?O[i-1].ans:0,cs:i?T[i]+.1:.1,dur:1.0,suf:' ANS',...(o.aff||{})});
   if(i)SONS.push({t:T[i],s:'whoosh',d:1.0/V,fc:650,g:.5},{t:T[i]+.1,s:'compteur',n:16,f:820,pas:.055,g:.14},{t:T[i]+1.0,s:'plop',big:.2+.6*i/N,g:.5},{t:T[i]+1.15,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.26});});},
 pos(t){if(RB)return (N-1)*(1-RE);let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;return k?k-1+eio(cl((t-T[k])/1.0)):0;},   // position, en nombre d'arrêts
 frac(t){return this.pos(t)/(N-1);},
 build(L){let h=`<div id="fsol" class="clay" style="left:-40px;top:1010px;width:1160px;height:150px;border-radius:40px;background:${D.sol||'#c9a86a'}"></div>`;
  for(let j=0;j<14;j++)h+=`<div class="ftk" style="width:12px;height:44px;border-radius:6px;background:rgba(40,25,10,.3)"></div>`;
  for(let j=0;j<10;j++)h+=`<div class="ftr" style="height:8px;border-radius:4px;background:rgba(255,255,255,.6)"></div>`;
  O.forEach((o,i)=>{if(o.repere)h+=`<div id="fr${i}" class="clay" style="display:none;width:380px;height:380px">${svgf('0 0 200 200',REP[o.repere])}</div>`;
   h+=`<div id="fa${i}" class="clay" style="display:none;width:480px;height:336px">${svgf('0 0 200 140',ANI[o.fig])}</div>`;});
  h+=`<div id="fc" class="ln" style="top:418px;width:1080px;text-align:center;font-size:44px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.35)"></div><div id="fy" class="ln" style="top:462px;width:1080px;text-align:center;color:#fff6e3;text-shadow:0 8px 0 #a99a7c,0 20px 22px rgba(0,0,0,.4);line-height:1.1"></div>`;
  L.innerHTML=h;const g=id=>document.getElementById(id);this.a=O.map((_,i)=>g('fa'+i));this.r=O.map((_,i)=>g('fr'+i));this.fy=g('fy');g('fc').textContent=D.legende||'';
  this.tk=[...L.querySelectorAll('.ftk')];this.tr=[...L.querySelectorAll('.ftr')];},
 draw(t,bi){
  const p=this.pos(t),SP=this.SP,AN=D.annee||2026,bouge=Math.abs(p-Math.round(p))>.004;
  O.forEach((o,i)=>{const dx=(p-i)*SP,a=this.a[i],r=this.r[i];
   if(Math.abs(dx)>1280){a.style.display='none';if(r)r.style.display='none';return;}
   let sx=1,sy=1;if(i==0&&!RB&&p==0){const q=.22*Math.exp(-t*9)*Math.cos(t*24);sy=1-q;sx=1+q*.8;}
   else if(!bouge){const v=t-(T[i]+1.0);if(i&&v>=0){const q=.16*Math.exp(-v*9)*Math.cos(v*24);sy=1-q;sx=1+q*.8;}}
   a.style.display='block';a.style.transformOrigin='50% 100%';
   a.style.transform=`translate(${(o.repere?70:300)+dx+jit(bi,i*7+1,1.3)}px,${676+jit(bi,i*7+2,1.3)}px) rotate(${jit(bi,i*7+3,.8)}deg) scale(${sx},${sy})`;
   if(r){r.style.display='block';r.style.opacity=o.fantome?.45:1;r.style.transform=`translate(${640+dx+jit(bi,i*7+4,1)}px,${632+jit(bi,i*7+5,1)}px) rotate(${jit(bi,i*7+6,.5)}deg)`;}
  });
  this.tk.forEach((e,j)=>e.style.transform=`translate(${(((j*110+p*SP)%1540)+1540)%1540-200}px,1050px)`);
  this.tr.forEach((e,j)=>{e.style.opacity=bouge?.75:0;e.style.width=140+rnd(j,3)*220+'px';e.style.transform=`translate(${((rnd(j,1)*1500+p*SP*2.4)%1500+1500)%1500-250}px,${440+rnd(j,2)*540}px)`;});
  const i0=Math.min(N-1,Math.floor(p+1e-9)),f=p-i0;let txt;
  if(f<.004||i0>=N-1)txt=O[i0].an||String(Math.round(AN-O[i0].ans));
  else{const Y=Math.round(AN-llog(Math.max(.4,O[i0].ans),O[i0+1].ans,f));txt=Y>0?String(Y):fr(-Y)+' AV. J.-C.';}
  fit(this.fy,txt,165,.62);
  tag('');fleche(0);
 }
};
// ================= scène 7 : creuse (un tunnel s'enfonce dans la Terre vue en coupe, la planète se dévoile) =================
const CUILLERE=`<rect x="44" y="-20" width="12" height="80" rx="6" fill="#cfd4dc"/><ellipse cx="50" cy="76" rx="21" ry="27" fill="#e3e7ee"/><ellipse cx="45" cy="70" rx="9" ry="13" fill="#f6f8fb"/>`;
const CREUSEUR=`<ellipse cx="90" cy="114" rx="52" ry="26" fill="#3b5fb0"/><rect x="62" y="52" width="48" height="62" rx="20" fill="#e0453a"/><circle cx="92" cy="34" r="22" fill="#f2c29b"/><path d="M70 30q6-24 26-22q20 2 18 22q-12-10-22-8q-12 0-22 8z" fill="#5a3a2a"/><circle cx="100" cy="36" r="3" fill="${NOIR}"/><path d="M104 70q34 6 52 34" fill="none" stroke="#e0453a" stroke-width="12" stroke-linecap="round"/><circle cx="158" cy="106" r="8" fill="#f2c29b"/>`;
const fmtDist=m=>m<10000?fr(Math.round(m))+' m':fr(Math.round(m/1000))+' km';
SCENES.creuse={
 Y0:600,LG:300,R:6371000,
 C:[[0,'#8a5a33'],[35000,'#d9662b'],[670000,'#c44a22'],[2890000,'#f2a23a'],[5150000,'#ffe9a8']],
 init(){O.forEach((o,i)=>{
   evObj(i,i?T[i]+1.0:0,{cs:i?T[i]+.3:.1,dur:.9,...o.aff});
   if(i)SONS.push({t:T[i],s:'zip',d:1.0/V,f:150+30*i,g:.4},{t:T[i]+.2,s:'compteur',n:14,f:700,pas:.06,g:.14},{t:T[i]+1.1,s:'plop',big:.3+.6*i/N,g:.55},{t:T[i]+1.25,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.2,g:.5},{t:.1,s:'compteur',n:12,f:700,pas:.06,g:.14},{t:.9,s:'note',k:0,g:.26});});
  for(let t=1.4;t<TR-.4;t+=.42)SONS.push({t,s:'toc',f:420+60*(Math.floor(t*7)%3),g:.09});   // petits coups de cuillère
 },
 etat(t){   // de l'arrêt k-1 vers k (u de 0 à 1) ; f = part du premier trou déjà creusée
  if(RB){const w=eio(cl(RP/.7))*(N-1),fl=Math.min(N-2,Math.floor(w));return {k:N-1-fl,u:1-(w-fl),f:1-eio(cl((RP-.7)/.2))};}
  let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;
  return k?{k,u:eio(cl((t-T[k])/1.1)),f:1}:{k:1,u:0,f:eo(cl(t/.8))};
 },
 frac(t){const e=this.etat(t);return (e.k-1+e.u)/(N-1);},
 build(L){let h='';for(let j=0;j<14;j++){const r=5+rnd(j,3)*9;h+=`<div class="star" style="width:${r}px;height:${r}px"></div>`;}
  h+=`<div id="cg" style="background:#5fa35a"></div>`;this.C.forEach((c,j)=>h+=`<div id="cc${j}" style="background:${c[1]};box-shadow:inset 0 0 90px rgba(60,20,0,.35)"></div>`);
  h+=`<div id="ctu" style="background:#24140c"></div><div style="width:1080px;height:1920px;background:url(${bruit()});background-size:1080px 1920px;mix-blend-mode:multiply;opacity:.7"></div>`;
  h+=`<div id="cta" class="clay" style="background:#6e4526;border-radius:50% 50% 0 0"></div>`;
  for(let j=0;j<6;j++)h+=`<div class="cb" style="width:22px;height:22px;border-radius:50%;background:#6e4526"></div>`;
  h+=`<div id="cch" class="clay" style="display:none">${svgf('0 0 200 140',CREUSEUR)}</div><div id="csp" class="clay" style="width:110px;height:138px">${svgf('0 -20 100 125',CUILLERE)}</div>`;
  h+=`<div style="left:50px;top:1196px;width:980px;height:290px;border-radius:44px;background:rgba(20,10,6,.62)"></div>`;
  h+=`<div id="cl" class="ln" style="top:420px;width:1080px;text-align:center;font-size:40px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div>`;
  L.innerHTML=h;const g=id=>document.getElementById(id);this.g=g('cg');this.c=this.C.map((_,j)=>g('cc'+j));this.tu=g('ctu');this.ta=g('cta');this.ch=g('cch');this.sp=g('csp');this.cl=g('cl');
  this.cl.textContent=D.legende||'';this.bt=[...L.querySelectorAll('.cb')];this.st=[...L.querySelectorAll('.star')];},
 couche(e,r,y){if(y>2000){e.style.display='none';return;}e.style.display='block';
  if(r>14000){e.style.borderRadius='0';e.style.width='1300px';e.style.height='2300px';e.style.transform=`translate(-110px,${y}px)`;}
  else{e.style.borderRadius='50%';e.style.width=e.style.height=2*r+'px';e.style.transform=`translate(${540-r}px,${y}px)`;}},
 draw(t,bi){
  const {k,u,f}=this.etat(t),Y0=this.Y0,LG=this.LG,R=this.R,prof=llog(O[k-1].prof,O[k].prof,u),s=LG/prof,len=LG*f,pr=(k-1+u)/(N-1);
  this.couche(this.g,R*s+12,Y0-12);this.C.forEach(([B],j)=>this.couche(this.c[j],(R-B)*s,Y0+B*s));
  const w=Math.max(14,Math.min(180,s)),tu=this.tu;   // tunnel d'un mètre de large
  tu.style.width=w+'px';tu.style.height=len+'px';tu.style.borderRadius=`0 0 ${w/2}px ${w/2}px`;tu.style.transform=`translate(${540-w/2}px,${Y0}px)`;
  this.sp.style.transformOrigin='50% 0';this.sp.style.transform=`translate(${540-55+jit(bi,3,1)}px,${Y0+len-120}px) rotate(${16*Math.sin(t*13)}deg)`;
  this.bt.forEach((e,j)=>{const ph=((t*1.9+j/6)%1+1)%1,sd=j%2?1:-1;e.style.opacity=f>0?1-ph:0;e.style.transform=`translate(${540+sd*(w/2+16+ph*(70+40*rnd(j,2)))-11}px,${Y0-18-150*(.6+.4*rnd(j,4))*Math.sin(Math.PI*ph)}px)`;});
  const hc=1.25*s,ch=this.ch;if(hc>12&&hc<600){ch.style.display='block';ch.style.opacity=cl((hc-12)/30);ch.style.height=hc+'px';ch.style.width=hc*200/140+'px';ch.style.transform=`translate(${540-w/2-hc*200/140-.03*s+jit(bi,5,1)}px,${Y0-hc+4+jit(bi,6,1)}px)`;}else ch.style.display='none';
  const wt=.9*s,ht=.38*s*f,ta=this.ta;if(wt>8&&wt<700){ta.style.display='block';ta.style.width=wt+'px';ta.style.height=ht+'px';ta.style.transform=`translate(${540+w/2+.12*s}px,${Y0-ht+4}px)`;}else ta.style.display='none';
  this.cl.style.opacity=cl(pr*(N-1)*2-.6);
  this.st.forEach((e,j)=>{e.style.opacity=cl((pr-.5)/.2)*.9;e.style.transform=`translate(${30+rnd(j,1)*1020+jit(bi,100+j,.8)}px,${150+rnd(j,2)*380}px)`;});
  const repos=u==0||u==1,cur=u==0?k-1:k;
  tag(f<.99?'':repos?O[cur].ptxt||fmtDist(O[cur].prof):fmtDist(prof),540+w/2+150,Y0+len-70,bi);fleche(0);
 }
};
// ================= scène 8 : escalier (un marcheur grimpe vers l'espace, les repères défilent) =================
const MARCHEUR=`<rect x="26" y="70" width="34" height="58" rx="12" fill="#2f6fb5"/><g id="mA" stroke="#3b3550" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M60 130l-14 62"/><path d="M78 130l22 38l-4 24"/></g><g id="mB" stroke="#3b3550" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M60 130l22 38l-6 24"/><path d="M78 130l-10 62"/></g><rect x="44" y="62" width="48" height="76" rx="20" fill="#e0453a"/><path d="M84 84q22 8 24 30" fill="none" stroke="#e0453a" stroke-width="12" stroke-linecap="round"/><circle cx="70" cy="38" r="24" fill="#f2c29b"/><path d="M48 34q4-26 26-24q22 2 20 26q-12-12-24-10q-12 0-22 8z" fill="#5a3a2a"/><circle cx="80" cy="40" r="3.2" fill="${NOIR}"/>`;
const EFIG={
 maison:`<rect x="50" y="100" width="100" height="92" rx="6" fill="#f2e3c6"/><path d="M34 108l66-62 66 62z" fill="#e0453a"/><rect x="88" y="142" width="26" height="50" rx="4" fill="#8a5a2c"/><rect x="60" y="118" width="22" height="22" rx="3" fill="#7fd4ff"/>`,
 eiffel:REP.eiffel,fusee:REP.fusee,
 everest:`<path d="M6 194l74-154 40 62 24-36 50 128z" fill="#7b8391"/><path d="M80 40l-27 56 21-10 14 16 12-22 5-8z" fill="#fff"/><path d="M144 66l-14 28 14-6 12 12 5-8z" fill="#fff"/>`,
 iss:`<rect x="16" y="68" width="48" height="64" rx="4" fill="#2f5fd0"/><rect x="136" y="68" width="48" height="64" rx="4" fill="#2f5fd0"/><path d="M40 68v64M160 68v64M16 100h48M136 100h48" stroke="#7fa2ff" stroke-width="3"/><rect x="60" y="94" width="80" height="12" rx="5" fill="#b9c2d6"/><rect x="82" y="76" width="36" height="48" rx="13" fill="#eef1f5"/><circle cx="100" cy="100" r="9" fill="#7fd4ff"/>`,
 satellite:`<path d="M100 78v-24" stroke="#b9c2d6" stroke-width="6"/><path d="M76 54a24 15 0 0 1 48 0z" fill="#eef1f5"/><rect x="12" y="84" width="58" height="34" rx="4" fill="#2f5fd0"/><rect x="130" y="84" width="58" height="34" rx="4" fill="#2f5fd0"/><path d="M41 84v34M159 84v34" stroke="#7fa2ff" stroke-width="3"/><rect x="74" y="76" width="52" height="50" rx="8" fill="#e8c14a"/>`,
 lune:`<circle cx="100" cy="100" r="92" fill="#cfd3da"/><g fill="#a9aeb8"><circle cx="70" cy="72" r="20"/><circle cx="128" cy="118" r="26"/><circle cx="90" cy="144" r="12"/><circle cx="140" cy="62" r="11"/><circle cx="46" cy="118" r="9"/></g>`,
};
SCENES.escalier={
 K:6,XC:360,YC:1040,
 init(){O.forEach((o,i)=>{
   evObj(i,i?T[i]+1.0:0,{cs:i?T[i]+.25:.1,dur:1.0,de:0,suf:' PAS',...(o.aff||{})});
   if(i){SONS.push({t:T[i],s:'whoosh',d:1.1/V,fc:520,g:.35},{t:T[i]+1.2,s:'plop',big:.2+.5*i/N,g:.5},{t:T[i]+1.35,s:'note',k:i,g:.26});for(let j=0;j<this.K;j++)SONS.push({t:T[i]+.1+j*.19,s:'toc',f:300+(j%2)*70,g:.22});}
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.26});});},
 pos(t){if(RB)return (N-1)*(1-RE);let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;return k?k-1+eio(cl((t-T[k])/1.2)):0;},
 frac(t){return this.pos(t)/(N-1);},
 build(L){let h='';for(let j=0;j<18;j++){const r=5+rnd(j,3)*9;h+=`<div class="star" style="width:${r}px;height:${r}px"></div>`;}
  O.forEach((o,i)=>h+=`<div id="eo${i}" class="clay" style="display:none;width:290px;height:290px">${svgf('0 0 200 200',EFIG[o.fig])}</div>`);
  for(let j=0;j<17;j++)h+=`<div class="em clay" style="width:122px;height:1500px;border-radius:14px 14px 0 0;background:${D.marche||'#586079'}"></div>`;
  h+=`<div id="ew" class="clay" style="width:150px;height:250px">${svgf('0 0 120 200',MARCHEUR)}</div>`;
  h+=`<div id="ec" class="ln" style="top:430px;left:50px;font-size:40px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div><div id="ey" class="ln" style="top:476px;left:50px;color:#fff6e3;text-shadow:0 8px 0 #7d8399,0 20px 22px rgba(0,0,0,.4);line-height:1.1"></div>`;
  L.innerHTML=h;const g=id=>document.getElementById(id);this.o=O.map((_,i)=>g('eo'+i));this.w=g('ew');this.ey=g('ey');g('ec').textContent=D.legende||'';
  this.m=[...L.querySelectorAll('.em')];this.st=[...L.querySelectorAll('.star')];this.mA=g('mA');this.mB=g('mB');},
 draw(t,bi){
  const p=this.pos(t),K=this.K,XC=this.XC,YC=this.YC,ph=((p*K)%1+1)%1,bouge=Math.abs(p-Math.round(p))>.004;
  this.m.forEach((e,j)=>{const q=j-6;e.style.transform=`translate(${XC-61+q*120-120*ph}px,${YC-q*80+80*ph}px)`;});
  const yt=YC+(ph<.5?80*ph:80*ph-80);let sx=1,sy=1;if(!bouge&&!RB){const v=p==0?t:t-(T[Math.round(p)]+1.2);if(v>=0){const q=.2*Math.exp(-v*9)*Math.cos(v*24);sy=1-q;sx=1+q*.8;}}
  const pas=bouge?Math.floor(p*K*2)%2:0;this.mA.style.display=pas?'none':'';this.mB.style.display=pas?'':'none';
  this.w.style.transformOrigin='50% 100%';this.w.style.transform=`translate(${XC-75+jit(bi,1,1)}px,${yt-246+jit(bi,2,1)}px) rotate(${bouge?6:0}deg) scale(${sx},${sy})`;
  O.forEach((o,i)=>{const d=i-p,e=this.o[i];if(Math.abs(d)>.93){e.style.display='none';return;}
   e.style.display='block';e.style.transform=`translate(${730+d*900+jit(bi,i*7+3,1.2)}px,${436-d*640+jit(bi,i*7+4,1.2)}px) rotate(${jit(bi,i*7+5,.7)}deg)`;});
  this.st.forEach((e,j)=>{e.style.opacity=cl((p-2.4)/.8)*.9;e.style.transform=`translate(${30+rnd(j,1)*1020+jit(bi,100+j,.8)}px,${140+((rnd(j,2)*900+p*260)%900)}px)`;});
  const i0=Math.min(N-1,Math.floor(p+1e-9)),f=p-i0;
  fit(this.ey,O[i0].atxt&&f<.004?O[i0].atxt:fmtDist(f<.004||i0>=N-1?O[i0].alt:llog(Math.max(1,O[i0].alt),O[i0+1].alt,f)),120,1.0);
  tag('');fleche(0);
 }
};
// ================= scène 9 : balance (un objet d'un côté, une pluie de petits de l'autre jusqu'à l'équilibre) =================
const BFIG={
 trombone:`<path d="M70 184V62a30 30 0 0 1 60 0v100a20 20 0 0 1-40 0V84" fill="none" stroke="#c4ccd8" stroke-width="13" stroke-linecap="round"/>`,
 piece:`<g transform="translate(20,40) scale(1.6)">${ZFIG.piece.s}</g>`,
 souris:`<g transform="translate(0,60)">${ANI.souris}</g>`,chien:`<g transform="translate(0,60)">${ANI.chien}</g>`,
 telephone:`<rect x="56" y="18" width="88" height="180" rx="16" fill="#22222e"/><rect x="64" y="32" width="72" height="142" rx="6" fill="#4f9bff"/><circle cx="100" cy="186" r="5" fill="#666"/>`,
 chat:`<path d="M152 152q40-10 30-62" fill="none" stroke="#e59a3c" stroke-width="12" stroke-linecap="round"/><rect x="66" y="176" width="22" height="22" rx="9" fill="#f5b65e"/><rect x="112" y="176" width="22" height="22" rx="9" fill="#f5b65e"/><ellipse cx="104" cy="150" rx="56" ry="46" fill="#f2a94a"/><path d="M52 66l-4-42 32 24zM116 66l6-42-34 24z" fill="#f2a94a"/><circle cx="84" cy="84" r="38" fill="#f5b65e"/><circle cx="70" cy="82" r="5" fill="${NOIR}"/><circle cx="98" cy="82" r="5" fill="${NOIR}"/><path d="M79 95l5 6 5-6z" fill="#e0707a"/>`,
 personne:`<rect x="74" y="128" width="22" height="70" rx="9" fill="#3b3550"/><rect x="104" y="128" width="22" height="70" rx="9" fill="#3b3550"/><path d="M66 80q-22 20-18 52M134 80q22 20 18 52" fill="none" stroke="#2f9f5e" stroke-width="14" stroke-linecap="round"/><rect x="66" y="62" width="68" height="86" rx="24" fill="#2f9f5e"/><circle cx="100" cy="36" r="28" fill="#f2c29b"/><path d="M72 32q4-30 30-28q28 2 24 32q-14-14-28-12q-14 0-26 8z" fill="#5a3a2a"/><circle cx="90" cy="39" r="3.5" fill="${NOIR}"/><circle cx="110" cy="39" r="3.5" fill="${NOIR}"/>`,
};
SCENES.balance={
 P:[540,700],HL:330,PD:170,
 init(){O.forEach((o,i)=>{const t0=i?T[i]:-.5;
   evObj(i,i?T[i]+.4:0,{cs:i?T[i]+.5:.02,dur:1.2,...o.aff});
   SONS.push(i?{t:t0+.4,s:'plop',big:.2+.6*i/N,g:.55}:{t:.02,s:'plop',big:.2,g:.5},{t:Math.max(.05,t0+.5),s:'compteur',n:20,f:1300,pas:.055,g:.12},{t:t0+1.7,s:'note',k:i,g:.3},{t:t0+1.7,s:'pip',g:.2});});},
 build(L){let h=`<div class="clay" style="left:522px;top:690px;width:36px;height:380px;border-radius:14px;background:#8a5a33"></div><div class="clay" style="left:380px;top:1056px;width:320px;height:36px;border-radius:16px;background:#8a5a33"></div>`;
  h+=`<div class="bs" style="width:10px;height:${this.PD}px;border-radius:5px;background:#e9d5b0"></div><div class="bs" style="width:10px;height:${this.PD}px;border-radius:5px;background:#e9d5b0"></div>`;
  h+=`<div id="bbe" class="clay" style="width:700px;height:26px;border-radius:13px;background:#c98a4b"></div><div class="clay" style="left:513px;top:673px;width:54px;height:54px;border-radius:50%;background:#e8c14a"></div>`;
  h+=`<div class="bp clay" style="width:300px;height:22px;border-radius:11px;background:#c98a4b"></div><div class="bp clay" style="width:300px;height:22px;border-radius:11px;background:#c98a4b"></div>`;
  O.forEach((o,i)=>h+=`<div id="bo${i}" class="clay" style="display:none;width:250px;height:250px">${svgf('0 0 200 200',BFIG[o.fig])}</div>`);
  let pts='';for(let j=0;j<46;j++){const x=14+rnd(j,1)*172,y=118-rnd(j,2)*100*(1-Math.pow(Math.abs(x-100)/100,1.6));pts+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="5" ry="3.2" fill="${j%3?'#8a4424':'#3d1d10'}"/>`;}
  h+=`<div id="bta" class="clay"><svg viewBox="0 0 200 120" preserveAspectRatio="none" width="100%" height="100%" style="display:block"><path d="M2 120q10-104 98-108q88 4 98 108z" fill="#5a2f1c"/>${pts}</svg></div>`;
  for(let j=0;j<14;j++)h+=`<div class="bf" style="width:24px;height:14px;border-radius:50%;background:#6b3520"></div>`;
  h+=`<div id="bl" class="ln" style="top:420px;width:1080px;text-align:center;font-size:40px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div>`;
  L.innerHTML=h;const g=id=>document.getElementById(id);this.be=g('bbe');this.o=O.map((_,i)=>g('bo'+i));this.ta=g('bta');g('bl').textContent=D.legende||'';
  this.s=[...L.querySelectorAll('.bs')];this.p=[...L.querySelectorAll('.bp')];this.f=[...L.querySelectorAll('.bf')];},
 draw(t,bi){
  const [px,py]=this.P,HL=this.HL,PD=this.PD;let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;
  const v=k?t-T[k]:t+.5;let th,oi=k,os=1,ody=0,pi=-1,ps=0,ts,verse=false;
  if(RB){const a=eo(cl(RP/.35));   // tout s'en va, puis le premier objet retombe et fait pencher la balance
   if(RP<.35){oi=N-1;os=1-a;ts=1-a;th=0;}else{oi=0;ts=0;ody=-(1-Math.pow(cl((RP-.35)/.4),2))*900;th=-13*eo(cl((RP-.75)/.2));}}
  else{const q=eio(cl((v-.5)/1.2));verse=v>.5&&v<1.7;
   th=v<.4?0:v<.5?-13*eo((v-.4)/.1):v<1.7?-13*Math.pow(1-q,1.3):1.6*Math.exp(-(v-1.7)*6)*Math.sin((v-1.7)*18);
   ody=v<.15?-900:v<.4?-(1-Math.pow((v-.15)/.25,2))*900:0;ts=Math.pow(q,.55);
   if(k>0&&v<.15){pi=k-1;ps=1-v/.15;ts=ps;}}
  const a=th*Math.PI/180,lx=px-HL*Math.cos(a),ly=py-HL*Math.sin(a),rx=px+HL*Math.cos(a),ry=py+HL*Math.sin(a);
  this.be.style.transform=`translate(${px-350}px,${py-13}px) rotate(${th}deg)`;
  [[lx,ly],[rx,ry]].forEach(([x,y],j)=>{this.s[j].style.transform=`translate(${x-5}px,${y}px)`;this.p[j].style.transform=`translate(${x-150+jit(bi,20+j,.8)}px,${y+PD}px)`;});
  this.o.forEach((e,i)=>{const sc=i==oi?os:i==pi?ps:0;if(sc<=.01||(i==oi&&ody<-890)){e.style.display='none';return;}
   e.style.display='block';e.style.transformOrigin='50% 100%';e.style.transform=`translate(${lx-125+jit(bi,i*7+1,1)}px,${ly+PD-246+(i==oi?ody:0)+jit(bi,i*7+2,1)}px) rotate(${jit(bi,i*7+3,.6)}deg) scale(${sc})`;});
  const tw=290*ts,thh=178*Math.pow(ts,1.1),ta=this.ta;if(ts>.02){ta.style.display='block';ta.style.width=tw+'px';ta.style.height=thh+'px';ta.style.transform=`translate(${rx-tw/2+jit(bi,30,.8)}px,${ry+PD-thh+5}px)`;}else ta.style.display='none';
  this.f.forEach((e,j)=>{if(!verse){e.style.display='none';return;}const ph=((t*2.6+j/14)%1+1)%1;e.style.display='block';e.style.transform=`translate(${rx+(rnd(j,1)-.5)*170-12}px,${lerp(440,ry+PD-thh*.6,ph*ph)}px) rotate(${rnd(j,5)*180}deg)`;});
  tag('');fleche(0);
 }
};
// ================= scène 10 : remplit (chaque récipient plein est versé dans le suivant, puis on complète goutte à goutte) =================
const EAU='#4fb3ff';
// vb = cadre du dessin ; cav = forme intérieure (l'eau y est découpée) ; ct/cb = haut et bas de l'eau ; mx = position de l'ouverture (fraction de la largeur) ; mw/mh = taille max à l'écran
const RFIG={
 goutte:{vb:[100,130],mh:300,s:`<path d="M50 4C62 30 90 58 90 88A40 40 0 0 1 10 88C10 58 38 30 50 4Z" fill="${EAU}"/><ellipse cx="34" cy="82" rx="9" ry="17" fill="#d6f0ff" opacity=".85" transform="rotate(18 34 82)"/>`},
 cuillere:{vb:[260,110],mx:180/260,lip:[256,34],mw:640,cav:'M116 40A64 54 0 0 0 244 40Z',ct:40,cb:94,
  back:`<path d="M120 42L10 12" stroke="#cfd4dc" stroke-width="18" stroke-linecap="round"/><path d="M106 36A74 66 0 0 0 254 36Z" fill="#cfd4dc"/><path d="M116 40A64 54 0 0 0 244 40Z" fill="#8f96a3"/>`,
  front:`<rect x="104" y="31" width="152" height="10" rx="5" fill="#e9edf3"/>`},
 verre:{vb:[120,150],lip:[110,8],cav:'M16 12H104L94 136H26Z',ct:12,cb:136,
  back:`<path d="M8 6H112L100 144H20Z" fill="#dff3ff" opacity=".35"/>`,
  front:`<path d="M8 6H112L100 144H20Z" fill="none" stroke="#f4fbff" stroke-width="6" stroke-linejoin="round"/><path d="M24 22L33 124" stroke="#fff" stroke-width="6" opacity=".55" stroke-linecap="round"/>`},
 bouteille:{vb:[110,300],lip:[68,10],cav:'M46 30H64V62Q94 88 94 120V272Q94 286 80 286H30Q16 286 16 272V120Q16 88 46 62Z',ct:30,cb:286,
  back:`<path d="M40 22H70V58Q102 84 102 118V276Q102 294 84 294H26Q8 294 8 276V118Q8 84 40 58Z" fill="#dff3ff" opacity=".35"/>`,
  front:`<path d="M40 22H70V58Q102 84 102 118V276Q102 294 84 294H26Q8 294 8 276V118Q8 84 40 58Z" fill="none" stroke="#f4fbff" stroke-width="6" stroke-linejoin="round"/><rect x="34" y="2" width="42" height="24" rx="6" fill="#2f80da"/><rect x="9" y="156" width="92" height="46" fill="#ff7d5c" opacity=".7"/><path d="M24 128V258" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>`},
 seau:{vb:[180,180],lip:[168,54],cav:'M20 62H160L146 166H34Z',ct:62,cb:166,
  back:`<path d="M24 60Q90 -30 156 60" fill="none" stroke="#8a8f99" stroke-width="7"/><path d="M12 56H168L152 172H28Z" fill="#ffcf3d" opacity=".4"/>`,
  front:`<path d="M12 56H168L152 172H28Z" fill="none" stroke="#ffb11f" stroke-width="7" stroke-linejoin="round"/><rect x="6" y="50" width="168" height="14" rx="7" fill="#ffb11f"/>`},
 baignoire:{vb:[340,180],lip:[334,26],cav:'M20 36H320Q318 140 248 140H92Q22 140 20 36Z',ct:36,cb:140,
  back:`<circle cx="74" cy="164" r="14" fill="#c9a86a"/><circle cx="266" cy="164" r="14" fill="#c9a86a"/><path d="M8 28H332Q332 150 250 150H90Q8 150 8 28Z" fill="#fff6e3" opacity=".35"/><path d="M296 24V6H326" fill="none" stroke="#cfd4dc" stroke-width="8" stroke-linecap="round"/>`,
  front:`<path d="M8 28H332Q332 150 250 150H90Q8 150 8 28Z" fill="none" stroke="#fff6e3" stroke-width="8" stroke-linejoin="round"/><rect x="2" y="22" width="336" height="14" rx="7" fill="#fff6e3"/>`},
 cube:{vb:[200,214],lip:[116,8],cav:'M20 30H180V188H20Z',ct:30,cb:188,
  back:`<rect x="12" y="22" width="176" height="172" rx="10" fill="#f2f7fb" opacity=".4"/>`,
  front:`<path d="M12 22H188V194H12ZM56 22V194M100 22V194M144 22V194M12 80H188M12 138H188" fill="none" stroke="#9aa1ad" stroke-width="5"/><rect x="82" y="6" width="36" height="18" rx="4" fill="#2f80da"/><rect x="4" y="194" width="192" height="20" rx="4" fill="#a8744a"/>`},
 piscine:{vb:[400,170],lip:[364,28],cav:'M40 30H360V150H40Z',ct:30,cb:150,
  back:`<rect x="0" y="30" width="400" height="140" fill="#8a5a33"/><rect x="0" y="22" width="400" height="14" rx="7" fill="#5fa35a"/><path d="M40 30H360V150H40Z" fill="#cdeeff"/><path d="M80 30V150M120 30V150M160 30V150M200 30V150M240 30V150M280 30V150M320 30V150M40 70H360M40 110H360" stroke="#a9dcf5" stroke-width="3"/>`,
  front:`<rect x="34" y="24" width="332" height="10" rx="5" fill="#e9e2d0"/><path d="M326 14V96M346 14V96M326 38H346M326 62H346" fill="none" stroke="#cfd4dc" stroke-width="5" stroke-linecap="round"/>`},
 olympique:{vb:[520,150],cav:'M20 26H500V136H20Z',ct:26,cb:136,cordes:1,
  back:`<rect x="0" y="26" width="520" height="124" fill="#8a5a33"/><path d="M20 26H500V136H20Z" fill="#cdeeff"/><path d="M40 126H480" stroke="#1d3f72" stroke-width="6"/><path d="M40 118V134M480 118V134" stroke="#1d3f72" stroke-width="6"/>`,
  front:`<rect x="0" y="20" width="520" height="12" rx="6" fill="#e9e2d0"/><g fill="#e0453a"><rect x="24" y="6" width="22" height="16" rx="3"/><rect x="474" y="6" width="22" height="16" rx="3"/></g>`},
};
const PIPETTE=`<rect x="22" y="64" width="16" height="118" rx="6" fill="#e8f6ff" opacity=".85"/><path d="M24 178L30 200L36 178Z" fill="#e8f6ff"/><rect x="25" y="120" width="10" height="58" rx="4" fill="${EAU}"/><ellipse cx="30" cy="40" rx="24" ry="34" fill="#e0453a"/><rect x="14" y="62" width="32" height="12" rx="5" fill="#b8352c"/>`;
const GOUTTE=`<path d="M50 4C62 30 90 58 90 88A40 40 0 0 1 10 88C10 58 38 30 50 4Z" fill="${EAU}"/>`;
SCENES.remplit={
 GY:1150,TX:540,TIP:640,
 taille(i,mw,mh){const f=RFIG[O[i].fig],[w,h]=f.vb,s=Math.min((f.mw||mw)/w,mh/h,(f.mh||1e9)/h);return [w*s,h*s];},
 init(){
  this.A=O.map((o,k)=>{const P=(k<N-1?T[k+1]:(FT.length?FT[0]:T[k]+4))-T[k];return Math.min(1,P/3.0);});
  O.forEach((o,i)=>{const a=this.A[i];
   evObj(i,i?T[i]+.45*a:0,{cs:i?T[i]+.45*a:.1,dur:i?1.8*a:.6,...(o.aff||{n:1})});
   if(i){const t0=T[i];SONS.push({t:t0,s:'whoosh',d:.45*a/V,fc:900,g:.35},{t:t0+.45*a,s:'plop',big:.1+.6*i/N,g:.5},
     i>1?{t:t0+.72*a,s:'zip',d:.5*a/V,f:260,g:.28}:{t:t0+.72*a,s:'toc',f:900,g:.3},{t:t0+.75*a,s:'bulles',n:9,g:.2},
     {t:t0+.45*a,s:'compteur',n:16,f:900,pas:1.8*a/16,g:.1},{t:t0+2.3*a,s:'note',k:i,g:.26});
    for(let x=1.3*a;x<2.25*a;x+=.11)SONS.push({t:t0+x,s:'toc',f:1500+((x*40)|0)%3*120,g:.1});}
   else SONS.push({t:.02,s:'plop',big:.2,g:.55},{t:.6,s:'note',k:0,g:.26});});
 },
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:44px;border-radius:22px;background:#a8744a"></div>`;
  O.forEach((o,i)=>{const f=RFIG[o.fig],[w,hh]=f.vb;
   const eau=f.cav?`<clipPath id="rq${i}"><path d="${f.cav}"/></clipPath><rect id="rw${i}" x="-10" y="0" width="${w+20}" height="0" fill="${EAU}" clip-path="url(#rq${i})"/><rect id="rs${i}" x="-10" y="0" width="${w+20}" height="5" fill="#c9ecff" clip-path="url(#rq${i})"/>`:'';
   let cordes='';if(f.cordes){for(let x=24;x<500;x+=16)cordes+=`<circle cx="${x}" cy="0" r="5" fill="${(x/16|0)%2?'#e0453a':'#fff6e3'}"/>`;cordes=`<g id="rc${i}">${cordes}</g>`;}
   h+=`<div id="ro${i}" class="clay" style="display:none">${svgf(`0 0 ${w} ${hh}`,f.s||(f.back+eau+cordes+f.front))}</div>`;});
  h+=`<div id="rfl" style="display:none;height:24px;border-radius:12px;background:${EAU};transform-origin:0 50%"></div>`;
  for(let j=0;j<4;j++)h+=`<div class="rdr clay" style="display:none;width:26px;height:34px">${svgf('0 0 100 130',GOUTTE)}</div>`;
  h+=`<div id="rpi" class="clay" style="width:72px;height:240px">${svgf('0 0 60 200',PIPETTE)}</div>`;
  L.innerHTML=h;const g=id=>document.getElementById(id);
  this.o=O.map((_,i)=>g('ro'+i));this.w=O.map((_,i)=>g('rw'+i));this.s=O.map((_,i)=>g('rs'+i));this.c=O.map((_,i)=>g('rc'+i));
  this.fl=g('rfl');this.pi=g('rpi');this.dr=[...L.querySelectorAll('.rdr')];},
 pose(i){const [W,H]=this.taille(i,760,480),f=RFIG[O[i].fig];return {W,H,x:this.TX-(f.mx??.5)*W,y:this.GY-H};},   // position au repos (bas posé sur la table)
 surf(i,p,lev){const f=RFIG[O[i].fig],sc=p.H/f.vb[1];return p.y+(f.cb-(f.cb-f.ct)*lev)*sc;},
 niveau(i,lev){const f=RFIG[O[i].fig];if(!f.cav)return;const y=f.cb-(f.cb-f.ct)*lev;
  this.w[i].setAttribute('y',y);this.w[i].setAttribute('height',Math.max(0,f.cb-y+2));this.s[i].setAttribute('y',y-2);this.s[i].style.display=lev>.004?'':'none';
  if(this.c[i])this.c[i].setAttribute('transform',`translate(0,${Math.max(y,f.ct+8)})`);},
 place(i,x,y,W,H,rot,sx,sy,bi,op=1){const e=this.o[i];e.style.display='block';e.style.opacity=op;e.style.width=W+'px';e.style.height=H+'px';
  e.style.transformOrigin='50% 100%';e.style.transform=`translate(${x+jit(bi,i*7+1,1.2)}px,${y+jit(bi,i*7+2,1.2)}px) rotate(${rot+jit(bi,i*7+3,.5)}deg) scale(${sx},${sy})`;},
 draw(t,bi){
  const GY=this.GY,TX=this.TX,TIP=this.TIP;let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;
  this.o.forEach(e=>e.style.display='none');this.fl.style.display='none';
  let goutte=null;   // { de: instant de début, a: rythme, cible: y de la surface } pour la pipette
  const rebond=v=>{if(v<0)return [1,1];const q=.22*Math.exp(-v*9)*Math.cos(v*24);return [1+q*.8,1-q];};
  if(RB){   // le grand bassin s'en va, la goutte du début retombe
   const pN=this.pose(N-1),q1=eio(cl(RE/.5));if(q1<1){this.niveau(N-1,1);this.place(N-1,pN.x,pN.y,pN.W,pN.H,0,1-q1,1-q1,bi);}
   const q2=cl((RE-.5)/.5),p0=this.pose(0);if(q2>0)this.place(0,p0.x,p0.y-(1-q2*q2)*1500,p0.W,p0.H,0,1,1,bi);
  }else if(k==0){const p0=this.pose(0),[sx,sy]=rebond(t),w=.035*Math.sin(t*7);this.place(0,p0.x,p0.y,p0.W,p0.H,0,sx*(1+w),sy*(1-w),bi);}
  else{
   const a=this.A[k],v=t-T[k],pc=this.pose(k),pp=this.pose(k-1),part=O[k-1].vol/O[k].vol;
   // nouveau récipient : il tombe, rebondit, se remplit (versement puis gouttes)
   let dy=0,sx=1,sy=1;if(v<.45*a){const q=v/(.45*a);dy=-(1-q*q)*1500;}else[sx,sy]=rebond(v-.45*a);
   const lev=v<.75*a?0:v<1.3*a?part*eio(cl((v-.75*a)/(.5*a))):part+(1-part)*eio(cl((v-1.3*a)/a));
   this.niveau(k,lev);this.place(k,pc.x,pc.y+dy,pc.W,pc.H,0,sx,sy,bi);
   if(v>1.3*a&&v<2.3*a)goutte={de:T[k]+1.3*a,y:this.surf(k,pc,lev)};
   // récipient précédent : il monte au-dessus, se penche et se vide dedans
   const m=eio(cl(v/(.55*a))),[W2,H2]=this.taille(k-1,200,165),sx2=TX-.5*W2-160,sy2=585;
   if(O[k-1].fig=='goutte'){   // la goutte se rapetisse puis tombe dans la cuillère
    const [W3,H3]=[46,60],x0=pp.x+pp.W/2,y0=pp.y+pp.H,q=cl((v-.55*a)/(.2*a)),ys=this.surf(k,pc,0);
    if(v<.8*a){const W=lerp(pp.W,W3,m),H=lerp(pp.H,H3,m),yb=lerp(y0,TIP+70,m)+q*q*(ys-TIP-60);this.place(k-1,lerp(x0,TX,m)-W/2,yb-H,W,H,0,1,1,bi);}
   }else if(v<1.6*a){
    const W=lerp(pp.W,W2,m),H=lerp(pp.H,H2,m),cx=lerp(pp.x+pp.W/2,sx2,m),cy=lerp(pp.y+pp.H/2,sy2,m);
    const ang=115*eio(cl((v-.55*a)/(.3*a))),pl=1-eio(cl((v-.75*a)/(.5*a))),z=1-eio(cl((v-1.28*a)/(.3*a)));
    this.niveau(k-1,pl);
    const e=this.o[k-1];e.style.display='block';e.style.opacity=1;e.style.width=W+'px';e.style.height=H+'px';e.style.transformOrigin='50% 50%';
    e.style.transform=`translate(${cx-W/2+jit(bi,(k-1)*7+1,1.2)}px,${cy-H/2+jit(bi,(k-1)*7+2,1.2)}px) rotate(${ang}deg) scale(${z})`;
    if(v>.72*a&&v<1.27*a){const r=ang*Math.PI/180,lp=RFIG[O[k-1].fig].lip,lx=(lp[0]/RFIG[O[k-1].fig].vb[0]-.5)*W,ly=(lp[1]/RFIG[O[k-1].fig].vb[1]-.5)*H,x1=cx+lx*Math.cos(r)-ly*Math.sin(r),y1=cy+lx*Math.sin(r)+ly*Math.cos(r);
     const x2=TX,y2=this.surf(k,pc,lev)+6,L=Math.hypot(x2-x1,y2-y1),th=24*Math.min(1,(1.27*a-v)/(.12*a),(v-.72*a)/(.06*a));
     const f=this.fl;f.style.display='block';f.style.width=L+'px';f.style.height=th+'px';f.style.borderRadius=th/2+'px';f.style.transform=`translate(${x1}px,${y1-th/2}px) rotate(${Math.atan2(y2-y1,x2-x1)}rad)`;}
   }
  }
  // pipette : elle presse et lâche des gouttes pendant le remplissage
  const pq=goutte?Math.sin((t-goutte.de)*30):0;
  this.pi.style.transformOrigin='50% 0';this.pi.style.transform=`translate(${TX-36+jit(bi,401,1)}px,${TIP-236+jit(bi,402,1)}px) scale(${1+.08*Math.max(0,pq)},${1-.04*Math.max(0,pq)})`;
  this.dr.forEach((e,j)=>{if(!goutte){e.style.display='none';return;}const ph=(((t-goutte.de)*2.6+j/4)%1+1)%1,y=lerp(TIP,goutte.y-30,ph*ph);
   if(y>goutte.y-34||t-goutte.de<j/(4*2.6)){e.style.display='none';return;}e.style.display='block';e.style.transform=`translate(${TX-13}px,${y}px)`;});
  tag('');fleche(0);
 }
};
// ================= scène 11 : horloge (un personnage compte à voix haute, le réveil s'affole, les pages du calendrier s'envolent) =================
const PARLEUR=`<rect x="62" y="250" width="30" height="86" rx="12" fill="#3b3550"/><rect x="108" y="250" width="30" height="86" rx="12" fill="#3b3550"/><ellipse cx="74" cy="336" rx="24" ry="10" fill="#22222e"/><ellipse cx="126" cy="336" rx="24" ry="10" fill="#22222e"/>
<rect x="50" y="134" width="100" height="134" rx="36" fill="#2f9f5e"/><path d="M58 160q-30 40-14 86" fill="none" stroke="#2f9f5e" stroke-width="22" stroke-linecap="round"/><path d="M142 160q34 -10 40 -56" fill="none" stroke="#2f9f5e" stroke-width="22" stroke-linecap="round"/><circle cx="183" cy="98" r="14" fill="#f2c29b"/>
<circle cx="100" cy="82" r="56" fill="#f2c29b"/><path id="hcv" d="M44 76q2-62 58-60q56 2 54 62q-22-30-56-28q-34 0-56 26z" fill="#5a3a2a"/>
<g id="hbb"><path d="M50 96q4 64 50 70q46-6 50-70q-20 22-50 22q-30 0-50-22z" fill="#e8e8ee"/></g>
<circle cx="80" cy="82" r="6" fill="${NOIR}"/><circle cx="120" cy="82" r="6" fill="${NOIR}"/><ellipse id="hbo" cx="100" cy="112" rx="14" ry="10" fill="#7a2230"/>`;
const REVEIL=`<path d="M52 176l-16 20M148 176l16 20" stroke="#b8352c" stroke-width="10" stroke-linecap="round"/><g id="hcl"><circle cx="42" cy="34" r="26" fill="#ffb11f"/><circle cx="158" cy="34" r="26" fill="#ffb11f"/></g><rect x="94" y="2" width="12" height="16" rx="4" fill="#b8352c"/>
<circle cx="100" cy="104" r="92" fill="#e0453a"/><circle cx="100" cy="104" r="76" fill="#fff6e3"/>
${Array.from({length:12},(_,j)=>{const a=j*Math.PI/6,c=Math.cos(a),s=Math.sin(a),r1=j%3?62:56;return `<line x1="${(100+r1*s).toFixed(1)}" y1="${(104-r1*c).toFixed(1)}" x2="${(100+70*s).toFixed(1)}" y2="${(104-70*c).toFixed(1)}" stroke="#3b3550" stroke-width="${j%3?4:7}" stroke-linecap="round"/>`;}).join('')}
<g id="hh"><line x1="100" y1="104" x2="100" y2="62" stroke="${NOIR}" stroke-width="10" stroke-linecap="round"/></g>
<g id="hm2" opacity=".25"><line x1="100" y1="104" x2="100" y2="44" stroke="${NOIR}" stroke-width="7" stroke-linecap="round"/></g><g id="hm"><line x1="100" y1="104" x2="100" y2="44" stroke="${NOIR}" stroke-width="7" stroke-linecap="round"/></g>
<g id="hs2" opacity=".3"><line x1="100" y1="116" x2="100" y2="38" stroke="#e0453a" stroke-width="3.5" stroke-linecap="round"/></g><g id="hs"><line x1="100" y1="116" x2="100" y2="38" stroke="#e0453a" stroke-width="3.5" stroke-linecap="round"/></g>
<circle cx="100" cy="104" r="7" fill="#e0453a"/>`;
// angle d'une aiguille entre deux instants : vrai mouvement si peu de tours, sinon 2 tours de plus « affolés » qui finissent pile à la bonne heure
function aiguille(Sa,Sb,u,P){const a=Sa/P*360,b=Sb/P*360,d=b-a;if(Math.abs(d)<=720)return {ang:a+d*u,vite:0};
 const am=((a%360)+360)%360,r=d>0?(((b-a)%360)+360)%360+720:-((((a-b)%360)+360)%360+720);return {ang:am+r*u,vite:u>0&&u<1?1:0};}
SCENES.horloge={
 init(){
  this.A=O.map((o,k)=>{const P=(k<N-1?T[k+1]:(FT.length?FT[0]:T[k]+4))-T[k];return Math.min(1,P/2.6);});
  O.forEach((o,i)=>{const a=this.A[i];
   evObj(i,i?T[i]+.1:0,o.aff||{n:o.n});
   if(i){const t0=T[i];SONS.push({t:t0,s:'whoosh',d:.5*a/V,fc:800,g:.35},{t:t0+.05,s:'compteur',n:16,f:1000+40*i,pas:1.1*a/16,g:.13},{t:t0+1.2*a,s:'plop',big:.15+.5*i/N,g:.5},{t:t0+1.3*a,s:'note',k:i,g:.26});
    if(i>=3)SONS.push({t:t0+.15,s:'pip',g:.2},{t:t0+.45*a,s:'pip',g:.2});
    if(Math.floor(o.n/86400)>Math.floor(O[i-1].n/86400))SONS.push({t:t0+.3,s:'whoosh',d:.7*a/V,fc:2200,g:.25});}
   else SONS.push({t:.02,s:'plop',big:.15,g:.5},{t:.08,s:'compteur',n:10,f:1000,pas:.09,g:.14},{t:.7,s:'note',k:0,g:.26});});
  for(let t=.5;t<TR-.3;t+=1.0)SONS.push({t,s:'toc',f:1250,g:.07});   // tic-tac
 },
 S(t){if(RB)return llog(O[N-1].n,1,RE)-RE;let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;
  if(!k)return O[0].n*eio(cl((t-.05)/.95));return llog(O[k-1].n,O[k].n,eio(cl((t-T[k]-.05)/(1.1*this.A[k]))));},
 frac(t){const S=this.S(t);return cl(Math.log10(Math.max(1,S))/Math.log10(O[N-1].n));},
 build(L){let h=`<div class="clay" style="left:-40px;top:1190px;width:1160px;height:40px;border-radius:20px;background:#a8744a"></div>`;
  h+=`<div id="hlg" class="ln" style="top:415px;width:1080px;text-align:center;font-size:40px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div>`;
  h+=`<div id="hbu" class="clay" style="left:60px;top:480px;width:480px;height:130px"><div style="position:absolute;inset:0;border-radius:40px;background:#fff6e3"></div><svg style="position:absolute;left:96px;top:118px" width="80" height="90" viewBox="0 0 80 90"><path d="M0 0H64L18 86Z" fill="#fff6e3"/></svg><div id="hnb" class="ln" style="position:absolute;left:0;top:0;width:480px;height:130px;display:flex;align-items:center;justify-content:center;color:#2b2f3a"></div></div>`;
  h+=`<div id="hpe" class="clay" style="left:30px;top:716px;width:280px;height:476px">${svgf('0 0 200 340',PARLEUR)}</div>`;
  h+=`<div id="hre" class="clay" style="width:400px;height:420px">${svgf('0 0 200 210',REVEIL)}</div>`;
  for(let j=0;j<3;j++)h+=`<div class="hpg clay" style="display:none;width:230px;height:150px;border-radius:12px;background:#fffdf6;border-top:34px solid #e0453a;box-sizing:border-box"></div>`;
  h+=`<div id="hca" class="clay" style="left:650px;top:1012px;width:250px;height:178px"><div style="position:absolute;left:0;top:0;width:250px;height:178px;border-radius:14px;background:#fffdf6"></div><div style="position:absolute;left:0;top:0;width:250px;height:48px;border-radius:14px 14px 0 0;background:#e0453a;color:#fff6e3;font:700 34px Fredoka;text-align:center;line-height:50px">JOUR</div><div id="hcn" class="ln" style="position:absolute;left:0;top:52px;width:250px;text-align:center;color:#2b2f3a;line-height:120px"></div></div>`;
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{nb:g('hnb'),bu:g('hbu'),pe:g('hpe'),re:g('hre'),cn:g('hcn'),hh:g('hh'),hm:g('hm'),hm2:g('hm2'),hs:g('hs'),hs2:g('hs2'),hcl:g('hcl'),hbb:g('hbb'),hcv:g('hcv'),hbo:g('hbo'),pg:[...L.querySelectorAll('.hpg')]});
  g('hlg').textContent=D.legende||'';},
 draw(t,bi){
  let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;
  const S=this.S(t);let Sa,Sb,u;
  if(RB){Sa=O[N-1].n;Sb=0;u=RE;}else if(!k){Sa=0;Sb=O[0].n;u=eio(cl((t-.05)/.95));}else{Sa=O[k-1].n;Sb=O[k].n;u=eio(cl((t-T[k]-.05)/(1.1*this.A[k])));}
  const tr=t0=>t0>=0?.14*Math.exp(-t0*9):0,tk=RB?-1:k?t-T[k]:t;
  // bulle : le nombre que l'on dit
  const txt=fr(Math.max(1,Math.floor(S+Math.max(1e-6,S*1e-9))));this.nb.textContent=txt;this.nb.style.fontSize=Math.min(100,430/(txt.length*.6))+'px';
  this.bu.style.transformOrigin='30% 100%';this.bu.style.transform=`translate(${jit(bi,1,1)}px,${jit(bi,2,1)}px) scale(${1+tr(tk)})`;
  // personnage : rebond, bouche qui parle, barbe et cheveux qui blanchissent avec les jours
  const vieux=cl(Math.log(Math.max(1,S/86400))/Math.log(O[N-1].n/86400));
  this.hbb.setAttribute('transform',`translate(100 96) scale(${vieux} ${vieux}) translate(-100 -96)`);this.hbb.style.display=vieux>.02?'':'none';
  this.hcv.setAttribute('fill',mix('#5a3a2a','#e8e8ee',vieux));
  const parle=(u>0&&u<1)||(!k&&!RB&&t<1.05);this.hbo.setAttribute('ry',parle?(bi%2?12:4):6);
  let sx=1,sy=1;if(!RB&&tk>=0){const v=k?tk-1.2*this.A[k]:tk;if(v>=0||!k){const q=.2*Math.exp(-Math.max(0,v)*9)*Math.cos(Math.max(0,v)*24);sy=1-q;sx=1+q*.8;}}
  this.pe.style.transformOrigin='50% 100%';this.pe.style.transform=`translate(${jit(bi,3,1.2)}px,${jit(bi,4,1.2)}px) scale(${sx},${sy})`;
  // réveil : les aiguilles suivent le temps écoulé (départ à midi)
  const H=aiguille(Sa,Sb,u,43200),M=aiguille(Sa,Sb,u,3600),Se=aiguille(Sa,Sb,u,60),fou=M.vite||H.vite||Se.vite;
  const rot=(el,a)=>el.setAttribute('transform',`rotate(${a.toFixed(2)} 100 104)`);
  rot(this.hh,H.ang);rot(this.hm,M.ang);rot(this.hs,Se.ang);rot(this.hm2,M.ang-(M.vite?25:0));rot(this.hs2,Se.ang-(Se.vite?30:0));
  this.hm2.style.display=M.vite?'':'none';this.hs2.style.display=Se.vite?'':'none';
  this.hcl.setAttribute('transform',fou?`translate(0 ${bi%2?-5:3})`:'');
  this.re.style.transformOrigin='50% 50%';this.re.style.transform=`translate(${520+jit(bi,5,1.2)}px,${600+jit(bi,6,1.2)}px) rotate(${fou?(bi%2?5:-5):jit(bi,7,.6)}deg)`;
  // calendrier : numéro du jour, pages qui s'envolent quand les jours défilent
  const jour=Math.floor(S/86400)+1,ja=Math.floor(Sa/86400),jb=Math.floor(Sb/86400),vole=ja!=jb&&u>0&&u<.85;
  const jt=fr(jour);this.cn.textContent=jt;this.cn.style.fontSize=Math.min(110,230/(jt.length*.62))+'px';
  this.pg.forEach((e,j)=>{if(!vole){e.style.display='none';return;}const ph=((u/.85*5+j/3)%1+1)%1;e.style.display='block';e.style.opacity=1-ph*ph;
   e.style.transform=`translate(${660+ph*260}px,${1040-ph*420-(1-ph)*0}px) rotate(${ph*(60+40*j)}deg) scale(${1-ph*.5})`;});
  tag('');fleche(0);
 }
};
// ================= outils communs aux scènes 12 à 16 =================
const ecrase=v=>{if(v<0)return [1,1];const q=.22*Math.exp(-v*9)*Math.cos(v*24);return [1+q*.8,1-q];};   // rebond « pâte » à l'atterrissage
const etape=t=>{let k=0;for(let i=1;i<N;i++)if(t>=T[i])k=i;return k;};
const rythme=()=>O.map((o,k)=>{const P=(k<N-1?T[k+1]:(FT.length?FT[0]:T[k]+4))-T[k];return Math.min(1,P/2.6);});
const legendeDiv=(id,y)=>`<div id="${id}" class="ln" style="top:${y}px;width:1080px;text-align:center;font-size:40px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div>`;
// ================= scène 12 : grue (une grue soulève des objets de plus en plus lourds, le peson s'affole) =================
// cadre des objets : viewBox 0 -90 200 250 ; sol à y = 160 ; les élingues se rejoignent à (100, -80) = point d'accroche
const elingue=(y,w)=>`<path d="M100 -80L${100-w} ${y}M100 -80L${100+w} ${y}" stroke="#6e4526" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="100" cy="-80" r="9" fill="none" stroke="#8a8f99" stroke-width="5"/>`;
const GFIG={
 vache:{y:62,w:56,s:`<rect x="52" y="120" width="14" height="40" rx="6" fill="#e9e4dc"/><rect x="128" y="120" width="14" height="40" rx="6" fill="#e9e4dc"/><path d="M168 82q22 4 18 40" fill="none" stroke="#e9e4dc" stroke-width="6" stroke-linecap="round"/><rect x="44" y="62" width="128" height="68" rx="28" fill="#fbf7ef"/><rect x="72" y="122" width="14" height="38" rx="6" fill="#fbf7ef"/><rect x="146" y="122" width="14" height="38" rx="6" fill="#fbf7ef"/><path d="M78 64q20 6 18 30q-20 8-30-6q-4-18 12-24zM128 86q24-6 30 14q-6 22-26 16q-12-14-4-30z" fill="#2b2b36"/><ellipse cx="104" cy="128" rx="14" ry="9" fill="#f4a9b8"/><circle cx="34" cy="76" r="26" fill="#fbf7ef"/><ellipse cx="22" cy="90" rx="18" ry="13" fill="#f4a9b8"/><circle cx="16" cy="88" r="3" fill="${NOIR}"/><circle cx="27" cy="88" r="3" fill="${NOIR}"/><circle cx="36" cy="68" r="4.5" fill="${NOIR}"/><path d="M22 54l-8-12M48 54l8-12" stroke="#e8c14a" stroke-width="6" stroke-linecap="round"/>`},
 voiture:{y:78,w:64,s:`<path d="M14 136V112q0-14 14-18l30-6 22-24q8-8 20-8h40q12 0 20 10l20 22q24 4 26 22v26z" fill="#e0453a"/><path d="M66 90l18-20q4-4 10-4h22v24zM124 66h14q8 0 12 6l14 18h-40z" fill="#9fdcff"/><rect x="8" y="128" width="184" height="12" rx="6" fill="#b8352c"/><circle cx="52" cy="140" r="20" fill="#2b2b36"/><circle cx="52" cy="140" r="8" fill="#cfd4dc"/><circle cx="150" cy="140" r="20" fill="#2b2b36"/><circle cx="150" cy="140" r="8" fill="#cfd4dc"/><rect x="176" y="104" width="12" height="9" rx="4" fill="#ffe08a"/>`},
 hippo:{y:60,w:58,s:`<rect x="58" y="122" width="22" height="38" rx="9" fill="#7a6e93"/><rect x="138" y="122" width="22" height="38" rx="9" fill="#7a6e93"/><ellipse cx="116" cy="102" rx="70" ry="46" fill="#8f83a8"/><rect x="84" y="124" width="22" height="36" rx="9" fill="#8f83a8"/><rect x="160" y="124" width="22" height="36" rx="9" fill="#8f83a8"/><path d="M182 98q16 0 14 14" fill="none" stroke="#8f83a8" stroke-width="6" stroke-linecap="round"/><ellipse cx="44" cy="94" rx="38" ry="32" fill="#9d92b5"/><ellipse cx="26" cy="104" rx="26" ry="20" fill="#b9aecf"/><circle cx="18" cy="98" r="3.5" fill="#5a4f70"/><circle cx="34" cy="96" r="3.5" fill="#5a4f70"/><circle cx="54" cy="70" r="6" fill="${NOIR}"/><ellipse cx="66" cy="60" rx="7" ry="9" fill="#7a6e93"/><path d="M18 118h22" stroke="#fff6e3" stroke-width="5" stroke-linecap="round"/>`},
 elephant:{y:50,w:60,s:`<g transform="translate(0,22)">${ANI.elephant}</g>`},
 bus:{y:52,w:72,s:`<rect x="6" y="52" width="188" height="88" rx="16" fill="#ffb11f"/><rect x="6" y="104" width="188" height="10" fill="#e08a12"/>${[0,1,2,3,4].map(j=>`<rect x="${22+j*32}" y="64" width="24" height="30" rx="5" fill="#9fdcff"/>`).join('')}<rect x="170" y="62" width="18" height="52" rx="5" fill="#9fdcff"/><circle cx="46" cy="142" r="17" fill="#2b2b36"/><circle cx="46" cy="142" r="7" fill="#cfd4dc"/><circle cx="154" cy="142" r="17" fill="#2b2b36"/><circle cx="154" cy="142" r="7" fill="#cfd4dc"/>`},
 camion:{y:40,w:80,s:`<rect x="4" y="40" width="142" height="88" rx="6" fill="#2f80da"/><path d="M24 40v88M44 40v88M64 40v88M84 40v88M104 40v88M124 40v88" stroke="#2566b5" stroke-width="5"/><path d="M152 64h20q12 0 16 12l8 22v30h-44z" fill="#e0453a"/><path d="M160 72h12q6 0 9 8l5 14h-26z" fill="#9fdcff"/><rect x="4" y="126" width="194" height="10" rx="5" fill="#3b3550"/>${[22,52,168].map(x=>`<circle cx="${x}" cy="142" r="15" fill="#2b2b36"/><circle cx="${x}" cy="142" r="6" fill="#cfd4dc"/>`).join('')}`},
 baleine:{y:80,w:62,s:`<g transform="translate(0,48)">${FIG.baleine()}</g>`},
 statue:{y:62,w:34,s:`<rect x="62" y="132" width="76" height="28" rx="4" fill="#b7a58a"/><rect x="70" y="122" width="60" height="14" rx="3" fill="#cdbb9c"/><path d="M76 124q-4-48 8-74h32q12 26 8 74z" fill="#5fb59a"/><path d="M84 52q-10 30-2 70M100 54v68M116 52q10 30 2 70" stroke="#4a9a80" stroke-width="4" fill="none"/><path d="M112 60q14-30 18-76" fill="none" stroke="#5fb59a" stroke-width="13" stroke-linecap="round"/><rect x="122" y="-30" width="16" height="16" rx="3" fill="#4a9a80"/><path d="M130 -32q-12-16 0-34q12 18 0 34z" fill="#ffb11f"/><path d="M84 66q-14 6-14 24" fill="none" stroke="#5fb59a" stroke-width="11" stroke-linecap="round"/><rect x="62" y="82" width="16" height="22" rx="3" fill="#4a9a80"/><circle cx="100" cy="38" r="16" fill="#5fb59a"/><path d="M84 28l-10-12M92 23l-4-15M100 21v-16M108 23l4-15M116 28l10-12" stroke="#5fb59a" stroke-width="5" stroke-linecap="round"/>`},
 nuage:{y:66,w:56,s:`<g id="gor" style="display:none"><path d="M96 138l-14 26h14l-8 26 26-34h-14l10-18z" fill="#ffe14a"/></g><g id="gnu"><circle cx="58" cy="108" r="34" fill="#ffffff"/><circle cx="96" cy="88" r="44" fill="#ffffff"/><circle cx="140" cy="102" r="36" fill="#ffffff"/><circle cx="168" cy="122" r="22" fill="#ffffff"/><circle cx="30" cy="126" r="20" fill="#ffffff"/><rect x="28" y="110" width="150" height="36" rx="18" fill="#ffffff"/><path d="M36 140h132" stroke="#d6e6f5" stroke-width="10" stroke-linecap="round"/><circle cx="82" cy="72" r="12" fill="#ffffff" opacity=".8"/></g>`},
};
const PESON=`<circle cx="55" cy="55" r="52" fill="#fff6e3"/><circle cx="55" cy="55" r="52" fill="none" stroke="#3b3550" stroke-width="7"/><path d="M27 83A40 40 0 1 1 83 83" fill="none" stroke="#c9c2b0" stroke-width="7" stroke-dasharray="3 9"/><path d="M71 20A40 40 0 0 1 83 83" fill="none" stroke="#e0453a" stroke-width="7"/><circle cx="55" cy="55" r="7" fill="#3b3550"/><path d="M55 107v20" stroke="#3b3550" stroke-width="5"/><path d="M55 125q-14 0-14 10q0 9 9 9" fill="none" stroke="#8a8f99" stroke-width="7" stroke-linecap="round"/>`;
SCENES.grue={
 X:640,GY:1180,W:340,H:425,MX:160,MY:452,LIFT:172,MAXB:4.5,
 init(){
  const m=O.map(o=>o.kg),lo=Math.log(m[0]/3),hi=Math.log(m[N-1]);
  this.w=m.map(v=>cl((Math.log(v)-lo)/(hi-lo)));this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tl=i?t0+.7*a:.35;
   evObj(i,i?t0+.62*a:0,{cs:i?tl:-9,dur:.6*a,...(o.aff||{n:o.kg,suf:' KG'})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:700,g:.3},{t:t0+.55*a,s:'plop',big:.15+.6*this.w[i],g:.55},{t:t0+.66*a,s:'toc',f:520,g:.35});
   else SONS.push({t:.02,s:'plop',big:.15,g:.5},{t:.3,s:'toc',f:520,g:.35});
   SONS.push({t:tl,s:'zip',d:.6*a/V,f:150+30*i,g:.32},{t:tl,s:'compteur',n:12,f:900,pas:.6*a/12,g:.12},{t:tl+.65*a,s:'note',k:i,g:.26});
   if(this.w[i]>.7)SONS.push({t:tl+.55*a,s:'toc',f:240,g:.3},{t:tl+.7*a,s:'toc',f:210,g:.25});});
 },
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:40px;border-radius:20px;background:#8a6a45"></div>`;
  let lat='';for(let y=0;y<720;y+=48)lat+=`<path d="M8 ${y}L52 ${y+48}M52 ${y}L8 ${y+48}" stroke="#e0a21f" stroke-width="5"/>`;
  h+=`<div class="clay" style="left:130px;top:452px;width:60px;height:730px">${svgf('0 0 60 730',`<rect x="2" y="0" width="8" height="730" fill="#ffb11f"/><rect x="50" y="0" width="8" height="730" fill="#ffb11f"/>${lat}`)}</div>`;
  h+=`<div class="clay" style="left:80px;top:1130px;width:160px;height:56px;border-radius:10px;background:#9aa1ad"></div>`;
  let jl='';for(let x=0;x<930;x+=40)jl+=`<path d="M${x} 6L${x+20} 48L${x+40} 6" stroke="#e0a21f" stroke-width="5" fill="none"/>`;
  h+=`<div id="gjb" class="clay" style="left:40px;top:425px;width:980px;height:150px">${svgf('0 0 980 150',`<rect x="0" y="0" width="960" height="9" rx="4" fill="#ffb11f"/><rect x="0" y="45" width="960" height="9" rx="4" fill="#ffb11f"/>${jl}<rect x="0" y="54" width="86" height="80" rx="8" fill="#8a8f99"/><rect x="0" y="54" width="86" height="16" fill="#6f747e"/><rect x="132" y="60" width="64" height="58" rx="10" fill="#e0453a"/><rect x="142" y="70" width="44" height="26" rx="5" fill="#9fdcff"/><rect x="578" y="52" width="44" height="18" rx="5" fill="#3b3550"/><circle cx="586" cy="50" r="6" fill="#22222e"/><circle cx="614" cy="50" r="6" fill="#22222e"/>`)}</div>`;
  h+=`<div id="gcb" style="width:6px;border-radius:3px;background:#3b3550"></div>`;
  h+=`<div id="gas" class="clay" style="width:110px;height:150px">${svgf('0 0 110 150',PESON+'<g id="gai"><path d="M55 55L55 14" stroke="#e0453a" stroke-width="8" stroke-linecap="round"/></g>')}</div>`;
  O.forEach((o,i)=>{const f=GFIG[o.fig];h+=`<div id="go${i}" class="clay" style="display:none;width:${this.W}px;height:${this.H}px"><div id="gi${i}" style="position:absolute;inset:0">${svgf('0 -90 200 250',elingue(f.y,f.w)+f.s)}</div></div>`;});
  h+=legendeDiv('glg',420);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{jb:g('gjb'),cb:g('gcb'),as:g('gas'),ai:g('gai'),o:O.map((_,i)=>g('go'+i)),oi:O.map((_,i)=>g('gi'+i)),gor:g('gor'),gnu:g('gnu')});g('glg').textContent=D.legende||'';},
 draw(t,bi){
  const GY=this.GY,H=this.H,W=this.W,X=this.X,top0=GY-H,top1=top0-this.LIFT,k=etape(t),a=k?this.A[k]:1,v=k?t-T[k]:t;
  this.o.forEach(e=>e.style.display='none');
  let hook,load=0,needle=0,sway=0;
  const Q=[],show=(i,x,top,sx,sy,rot,op=1)=>Q.push([i,x,top,sx,sy,rot,op]);
  const lif=x=>eio(cl(x));
  if(RB){const q1=eio(cl(RP/.45)),q2=cl((RP-.5)/.42),L=N-1;
   if(q1<1){const y=lerp(top1,top1-1500,q1*q1);show(L,X,y,1,1,0);}
   hook=lerp(top1,top0,q1)+17;load=this.w[L]*(1-q1);needle=load;
   if(q2>0)show(0,X,lerp(-500,top0,q2*q2),1,1,0);}
  else{
   if(k==0){const L0=lif((t-.35)/.6),[sx,sy]=L0>0?[1,1]:ecrase(t);const top=lerp(top0,top1,L0);
    sway=L0>=1?1.4*Math.sin((t-.95)*3.2)*Math.exp(-(t-.95)*1.2):0;
    show(0,X,top,sx,sy,L0>0?sway:0);hook=top+17;load=this.w[0]*L0;needle=this.w[0]*(L0<1?back(cl((t-.35)/.6)):1);}
   else{
    // l'objet précédent redescend puis glisse hors du cadre
    const dn=lif(v/(.3*a)),out=eo(cl((v-.3*a)/(.32*a)));
    if(out<1)show(k-1,X-1100*out,lerp(top1,top0,dn),1,1,0,1);
    // le nouvel objet tombe, rebondit, puis est soulevé
    const q=cl((v-.3*a)/(.25*a)),L1=lif((v-.7*a)/(.6*a));let top=top0,sx=1,sy=1;
    if(v<.55*a)top=lerp(-500,top0,q*q);else if(L1<=0)[sx,sy]=ecrase(v-.55*a);else top=lerp(top0,top1,L1);
    const tl=T[k]+1.3*a;sway=L1>=1?1.4*Math.sin((t-tl)*3.2)*Math.exp(-(t-tl)*1.2):0;
    if(v>=.3*a)show(k,X,top,sx,sy,L1>0?sway:0);
    hook=(v<.3*a?lerp(top1,top0,dn):L1>0?top:top0)+17;
    load=v<.3*a?this.w[k-1]*(1-dn):this.w[k]*L1;
    needle=v<.3*a?load:this.w[k]*(L1<=0?0:L1<1?back(cl((v-.7*a)/(.6*a))):1);}
  }
  // flèche de la grue qui plie sous la charge
  const th=this.MAXB*load*Math.PI/180,dy=480*Math.sin(th),hard=load>.7&&!RB?(bi%2?1:-1)*1.2*(load-.7)/.3:0;
  this.jb.style.transformOrigin=`${this.MX-40}px 27px`;this.jb.style.transform=`rotate(${(th*180/Math.PI+hard*.15)}deg)`;
  const hy=hook+dy,ty=this.MY+38+dy;
  // tout ce qui pend au crochet descend avec la flèche
  Q.forEach(([i,x,top,sx,sy,rot,op])=>{const e=this.o[i],y=top+(Math.abs(top+17-hook)<1?dy:0);e.style.display='block';e.style.opacity=op;
   e.style.transformOrigin=rot?'50% 4%':'50% 100%';e.style.transform=`translate(${x-W/2+jit(bi,i*7+1,1.2)}px,${y+jit(bi,i*7+2,1.2)}px) rotate(${rot+jit(bi,i*7+3,.5)}deg) scale(${sx},${sy})`;});
  const ax=X+sway*3.2;this.as.style.transform=`translate(${ax-55+jit(bi,301,1)}px,${hy-150+jit(bi,302,1)}px) rotate(${sway}deg)`;this.as.style.transformOrigin='50% 100%';
  this.cb.style.height=Math.max(0,hy-150-ty+4)+'px';this.cb.style.transform=`translate(${X-3}px,${ty}px)`;
  const na=-135+270*cl(needle*1.0)+(needle>.98&&!RB?(bi%2?4:-4):0);this.ai.setAttribute('transform',`rotate(${na.toFixed(1)} 55 55)`);
  // orage : à l'écran de fin, le nuage s'assombrit et lâche un éclair
  if(this.gnu){const sf=FT.length?cl((t-FT[0]-.3)/.6)*(RB?1-eio(cl(RP/.3)):1):0;
   this.gnu.style.filter=sf>0?`brightness(${1-.55*sf})`:'';this.gor.style.display=sf>.6&&bi%4!=3?'':'none';}
  tag('');fleche(0);
 }
};
// ================= scène 13 : echiquier (on double les grains de riz de case en case) =================
const grainR=(x,y,r)=>`<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="26" ry="11" fill="#fbf6e6"/><ellipse cx="${x-6}" cy="${y-4}" rx="12" ry="3.5" fill="#ffffff"/></g>`;
const tasRiz=(cx,by,w,h,n,seed)=>{let s=`<path d="M${cx-w/2} ${by}Q${cx} ${by-h*2} ${cx+w/2} ${by}Z" fill="#f4ecd2"/>`;
 for(let j=0;j<n;j++){const u=rnd(seed+j,1)-.5,x=cx+u*w*.85,ymax=by-h*(1-4*u*u)*1.0,y=by-(by-ymax)*rnd(seed+j,2)*.95;s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(w/30).toFixed(1)}" ry="${(w/70).toFixed(1)}" fill="${j%3?'#fffdf4':'#e6dcc0'}" transform="rotate(${(rnd(seed+j,3)*180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;}return s;};
const XFIG={   // cadre 0 0 200 200, posé en bas (y = 200)
 g1:grainR(100,186,-12),
 g2:grainR(80,186,-12)+grainR(124,182,20),
 g4:grainR(70,188,-12)+grainR(128,188,14)+grainR(98,170,-30)+grainR(104,190,4),
 cuillere:`<path d="M96 168L190 120" stroke="#cfd4dc" stroke-width="14" stroke-linecap="round"/><ellipse cx="70" cy="172" rx="56" ry="26" fill="#cfd4dc"/><ellipse cx="70" cy="166" rx="46" ry="16" fill="#e9edf3"/>${tasRiz(70,168,84,26,26,11)}`,
 sac:`<path d="M44 196q-14-60 14-116q-8-16 6-26h72q14 10 6 26q28 56 14 116z" fill="#d9b77a"/><path d="M64 56q36 14 72 0" fill="none" stroke="#a8844a" stroke-width="7" stroke-linecap="round"/><path d="M60 54q40-26 80 0" fill="#fbf6e6"/><text x="100" y="150" font-family="Fredoka" font-weight="700" font-size="38" text-anchor="middle" fill="#8a5a2c">RIZ</text>`,
 camion:`<path d="M10 70h120l-10 90H20z" fill="#ffb11f"/>${tasRiz(70,74,124,30,40,21)}<path d="M136 96h30q12 0 18 12l12 24v32h-60z" fill="#e0453a"/><path d="M146 104h18q6 0 9 7l7 17h-34z" fill="#9fdcff"/><rect x="6" y="156" width="192" height="12" rx="6" fill="#3b3550"/>${[40,98,168].map(x=>`<circle cx="${x}" cy="176" r="18" fill="#2b2b36"/><circle cx="${x}" cy="176" r="7" fill="#cfd4dc"/>`).join('')}`,
 cargo:`<path d="M4 120h192l-22 64H26z" fill="#2f5fd0"/><rect x="4" y="160" width="192" height="12" fill="#e0453a"/>${[0,1,2].map(j=>`<rect x="${30+j*46}" y="100" width="40" height="22" rx="3" fill="#8a5a33"/>${tasRiz(50+j*46,104,40,16,12,40+j*20)}`).join('')}<rect x="164" y="78" width="26" height="44" rx="4" fill="#fff6e3"/><rect x="168" y="84" width="18" height="8" rx="2" fill="#9fdcff"/><rect x="172" y="58" width="10" height="22" fill="#e0453a"/><path d="M0 196q25-10 50 0t50 0t50 0t50 0" fill="none" stroke="#7fd4ff" stroke-width="8" stroke-linecap="round"/>`,
 montagne:`${tasRiz(100,198,196,96,120,61)}`,
 geante:`${tasRiz(100,198,200,98,170,91)}<g fill="#ffffff" opacity=".92"><ellipse cx="40" cy="128" rx="26" ry="10"/><ellipse cx="56" cy="122" rx="16" ry="10"/><ellipse cx="162" cy="140" rx="26" ry="9"/><ellipse cx="150" cy="134" rx="15" ry="9"/></g>`,
};
SCENES.echiquier={
 S:260,CX:540,CY:1000,
 sq(n){const r=Math.floor((n-1)/8);let c=(n-1)%8;if(r%2)c=7-c;return [c*this.S+this.S/2,(7-r)*this.S+this.S/2];},
 at(nc){const a=Math.floor(nc),b=Math.min(64,a+1),f=nc-a,p=this.sq(Math.max(1,a)),q=this.sq(b);return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)];},
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tp=i?t0+.9*a:0;
   evObj(i,tp,o.aff?{cs:tp+.05,dur:.6*a,...o.aff}:{});
   if(i){const nb=o.case-O[i-1].case;SONS.push({t:t0,s:'whoosh',d:.9*a/V,fc:900,g:.3});
    for(let j=1;j<=Math.min(nb,16);j++)SONS.push({t:t0+.9*a*eio(j/(Math.min(nb,16)+1)),s:'toc',f:900+30*j,g:.14});
    SONS.push({t:tp+.25*a,s:'plop',big:.1+.7*i/N,g:.55},{t:tp+.3*a,s:'pieces',n:8,pas:.04,g:.12},{t:tp+.6*a,s:'note',k:i,g:.26});}
   else SONS.push({t:.02,s:'plop',big:.05,g:.5},{t:.6,s:'note',k:0,g:.26});});
 },
 frac(t){return (this.nc(t)-1)/63;},
 nc(t){if(RB)return lerp(O[N-1].case,1,RE);const k=etape(t);return k?lerp(O[k-1].case,O[k].case,eio(cl((t-T[k])/(.9*this.A[k])))):1;},
 build(L){const S=this.S;let h=`<div id="xbd" class="clay" style="width:${8*S+40}px;height:${8*S+40}px;border-radius:26px;background:#6e4526"><div style="position:absolute;left:20px;top:20px;width:${8*S}px;height:${8*S}px;background:repeating-conic-gradient(#f0d9a8 0 25%,#9a6a40 0 50%);background-size:${2*S}px ${2*S}px"></div>`;
  for(let n=1;n<=64;n++){const [x,y]=this.sq(n);const r=Math.floor((n-1)/8),c=Math.round((x-S/2)/S),dark=(c+(7-r))%2==0;
   h+=`<div class="ln" style="position:absolute;left:${20+x-S/2+14}px;top:${20+y-S/2+8}px;font-size:42px;color:${dark?'#f0d9a8':'#9a6a40'};opacity:.95">${n}</div>`;}
  h+=`<div id="xhl" style="position:absolute;left:20px;top:20px;width:${S-16}px;height:${S-16}px;border:8px solid #ffe08a;border-radius:18px;box-shadow:0 0 30px #ffe08a"></div></div>`;
  h+=`<div style="left:40px;top:160px;width:1000px;height:320px;border-radius:44px;background:rgba(14,30,24,.62)"></div><div style="left:40px;top:1205px;width:1000px;height:265px;border-radius:44px;background:rgba(14,30,24,.62)"></div>`;
  O.forEach((o,i)=>h+=`<div id="xo${i}" class="clay" style="display:none;width:${o.taille}px;height:${o.taille}px">${svgf('0 0 200 200',XFIG[o.fig])}</div>`);
  h+=legendeDiv('xlg',420);
  L.innerHTML=h;const g=id=>document.getElementById(id);this.bd=g('xbd');this.hl=g('xhl');this.o=O.map((_,i)=>g('xo'+i));g('xlg').textContent=D.legende||'';},
 draw(t,bi){
  const S=this.S,k=etape(t),nc=this.nc(t),[cx0,cy]=this.at(nc),cx=Math.max(400,Math.min(8*S-400,cx0)),ox=this.CX-cx,oy=this.CY-cy;
  this.bd.style.transform=`translate(${ox-20+jit(bi,1,.8)}px,${oy-20+jit(bi,2,.8)}px)`;
  const nr=Math.round(nc),[hx,hy]=this.sq(nr);this.hl.style.transform=`translate(${hx-S/2+8}px,${hy-S/2+8}px)`;this.hl.style.opacity=Math.abs(nc-nr)<.02?1:.35;
  let tg=null;
  O.forEach((o,i)=>{const e=this.o[i],[x,y]=this.sq(o.case),w=o.taille,sx0=lerp(x+ox,this.CX,cl((w-450)/350)),by=y+oy+S*.36;
   let vis=RB?(i==N-1||i==0):i<=k,dy=0,sx=1,sy=1,sc=1,op=1;
   if(RB)sc=i==0?cl((1.6-nc)/.6):1-eio(cl(RP/.3));
   else if(i<k){op=i==k-1?1-cl((t-T[k])/(.45*this.A[k])):0;if(op<=0)vis=false;}
   if(!RB&&i==k){const v=i?t-(T[i]+.9*this.A[i]):t+9;if(i==0)[sx,sy]=ecrase(t);else if(v<0)vis=false;else if(v<.25*this.A[i]){const q=v/(.25*this.A[i]);dy=-(1-q*q)*1500;}else[sx,sy]=ecrase(v-.25*this.A[i]);
    if(v>.35*this.A[i]||i==0)tg=[o.masse,sx0,by-w*(o.haut||1)-86];}
   if(!vis||sc<=.01||sx0+w/2<-50||sx0-w/2>1130||by-w>1950||by<0){e.style.display='none';return;}
   e.style.display='block';e.style.opacity=op;e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${sx0-w/2+jit(bi,i*7+1,1.2)}px,${by-w+dy+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.6)}deg) scale(${sx*sc},${sy*sc})`;});
  tag(tg&&tg[0]&&!RB?tg[0]:'',tg?tg[1]:0,tg?Math.max(430,tg[2]):0,bi);fleche(0);
 }
};
// ================= scène 14 : carte (la carte se replie puis se déplie à chaque voyage plus long) =================
const MFIG={   // cadre 0 0 200 160, l'animal regarde vers la droite
 gnou:`<path d="M30 70q-22 10-20 40" fill="none" stroke="#4a3a30" stroke-width="7" stroke-linecap="round"/><rect x="40" y="96" width="14" height="58" rx="6" fill="#5a4a3e"/><rect x="108" y="96" width="14" height="58" rx="6" fill="#5a4a3e"/><path d="M30 60q50-26 100-6v52H36q-12-20-6-46z" fill="#7a6656"/><path d="M60 54q30-18 70-2" fill="none" stroke="#3b2f28" stroke-width="10" stroke-linecap="round"/><rect x="58" y="98" width="14" height="56" rx="6" fill="#7a6656"/><rect x="126" y="98" width="14" height="56" rx="6" fill="#7a6656"/><path d="M124 50q20-20 44 2l14 38q-6 10-18 4l-24-20z" fill="#6a5848"/><path d="M146 40q-10-20 6-30M166 44q18-14 10-34" fill="none" stroke="#e9e2d0" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="58" r="4" fill="${NOIR}"/><path d="M138 66q4 30-10 36" fill="none" stroke="#2b2420" stroke-width="8" stroke-linecap="round"/>`,
 caribou:`<rect x="46" y="96" width="13" height="58" rx="6" fill="#8a6e52"/><rect x="112" y="96" width="13" height="58" rx="6" fill="#8a6e52"/><rect x="34" y="60" width="110" height="48" rx="22" fill="#a8896a"/><rect x="64" y="100" width="13" height="54" rx="6" fill="#a8896a"/><rect x="130" y="100" width="13" height="54" rx="6" fill="#a8896a"/><path d="M120 74q8-22 30-26" fill="none" stroke="#f0e6d6" stroke-width="20" stroke-linecap="round"/><ellipse cx="164" cy="56" rx="24" ry="15" fill="#a8896a"/><circle cx="160" cy="50" r="4" fill="${NOIR}"/><circle cx="186" cy="58" r="5" fill="#3b2f28"/><path d="M152 42q-6-24 8-38M156 22l-16-8M158 12l12-8M166 40q14-18 30-20M184 22l6-14" fill="none" stroke="#e8d7b8" stroke-width="6" stroke-linecap="round"/><path d="M34 70q-12-4-14 10" fill="none" stroke="#f0e6d6" stroke-width="10" stroke-linecap="round"/>`,
 saumon:`<path d="M30 80l-26-26v52z" fill="#e0745c"/><path d="M30 80q40-44 110-34q44 8 56 34q-12 26-56 34q-70 10-110-34z" fill="#f08a6c"/><path d="M50 92q60 22 140-12q-20 24-56 30q-50 8-84-18z" fill="#ffd2bd"/><path d="M90 48l20-24 22 26z" fill="#e0745c"/><circle cx="168" cy="72" r="6" fill="${NOIR}"/><g fill="#c45a44"><circle cx="80" cy="66" r="3"/><circle cx="100" cy="60" r="3"/><circle cx="118" cy="66" r="3"/></g>`,
 monarque:`<path d="M96 80q-56-74-88-40q-10 40 38 48q-40 20-20 52q30 14 70-50z" fill="#ff8a1e"/><path d="M104 80q56-74 88-40q10 40-38 48q40 20 20 52q-30 14-70-50z" fill="#ff8a1e"/><path d="M96 80q-56-74-88-40q-10 40 38 48q-40 20-20 52q30 14 70-50zM104 80q56-74 88-40q10 40-38 48q40 20 20 52q-30 14-70-50z" fill="none" stroke="#22222e" stroke-width="7" stroke-linejoin="round"/><path d="M60 54l20 26M40 88l50-6M140 54l-20 26M160 88l-50-6" stroke="#22222e" stroke-width="5"/><g fill="#fff"><circle cx="22" cy="50" r="4"/><circle cx="178" cy="50" r="4"/><circle cx="36" cy="124" r="3.5"/><circle cx="164" cy="124" r="3.5"/></g><rect x="94" y="52" width="12" height="70" rx="6" fill="#22222e"/><path d="M98 54q-6-20-16-26M102 54q6-20 16-26" fill="none" stroke="#22222e" stroke-width="4" stroke-linecap="round"/>`,
 bosse:`<path d="M24 66l-22-24 2 34-4 26z" fill="#2c3e5c"/><path d="M20 70q50-36 120-30q50 6 58 34q-10 24-60 30q-74 8-118-34z" fill="#3b5378"/><path d="M40 86q60 30 150-8q-14 22-58 28q-52 6-92-20z" fill="#e6ecf2"/><path d="M90 96q-10 40-50 56q30 0 66-46z" fill="#3b5378"/><g fill="#5b7398"><circle cx="160" cy="48" r="4"/><circle cx="176" cy="54" r="4"/><circle cx="168" cy="42" r="3"/></g><circle cx="170" cy="70" r="5" fill="#10151c"/>`,
 hirondelle:`<path d="M36 84l-34-22 10 24-12 16z" fill="#1f2a5a"/><path d="M40 84q40-30 100-28q36 2 46 26q-12 22-48 24q-60 4-98-22z" fill="#2a3a7a"/><path d="M110 92q40 12 76-10q-8 20-34 24q-26 4-42-14z" fill="#f4ead6"/><path d="M80 66q20-50 70-58q-20 30-40 60z" fill="#22306a"/><circle cx="170" cy="70" r="16" fill="#2a3a7a"/><path d="M174 84q10 4 14-6" fill="#d8402f"/><path d="M184 66l14 6-14 4z" fill="#22222e"/><circle cx="172" cy="66" r="3.5" fill="#fff"/>`,
 grise:`<path d="M24 70l-22-24 2 34-4 24z" fill="#7d8794"/><path d="M20 72q50-36 120-30q50 6 58 34q-10 24-60 30q-74 8-118-34z" fill="#97a2b0"/><g fill="#c9d0d8"><ellipse cx="70" cy="66" rx="9" ry="5"/><ellipse cx="104" cy="56" rx="7" ry="4"/><ellipse cx="124" cy="78" rx="10" ry="5"/><ellipse cx="150" cy="60" rx="6" ry="4"/><ellipse cx="90" cy="88" rx="7" ry="4"/></g><path d="M100 100q-6 26-30 38q24 2 46-34z" fill="#7d8794"/><circle cx="174" cy="70" r="5" fill="#10151c"/>`,
 luth:`<path d="M60 80q-34 30-56 34q30 10 64-16z" fill="#2f3a44"/><path d="M110 70q20-50 60-62q-10 36-44 70z" fill="#2f3a44"/><path d="M40 84q20-40 80-42q50 0 60 34q-6 26-60 30q-60 4-80-22z" fill="#3e4c58"/><path d="M58 70q50-10 108 2M52 86q60 6 120-2M70 60l-4 40M110 48v62M146 54l6 48" fill="none" stroke="#5f7282" stroke-width="5" stroke-linecap="round"/><circle cx="186" cy="70" r="16" fill="#3e4c58"/><circle cx="190" cy="66" r="3.5" fill="#fff"/>`,
 sterne:`<path d="M44 86l-40-30 14 30-14 22z" fill="#e9eef3"/><path d="M40 86q40-26 96-24q30 2 40 22q-12 18-44 20q-56 4-92-18z" fill="#f6f9fb"/><path d="M70 72q30-60 90-66q-26 36-56 70z" fill="#c9d3dc"/><circle cx="164" cy="72" r="16" fill="#f6f9fb"/><path d="M148 66q14-20 32-4l-2 6q-14-6-28 6z" fill="#22222e"/><path d="M178 72l22 4-22 6z" fill="#e0453a"/><circle cx="168" cy="70" r="3" fill="${NOIR}"/>`,
};
SCENES.carte={
 MX:60,MY:482,MW:960,MH:700,AX:110,AY:150,R:790,
 th(i){return .6+.16*Math.sin(i*1.7+.4);},
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.75*a:0,{cs:i?t0+.8*a:-9,dur:1.0*a,de:i?O[i-1].km:0,...(o.aff||{n:o.km,suf:' KM'})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:1300,g:.3},{t:t0+.4*a,s:'toc',f:380,g:.3},{t:t0+.58*a,s:'toc',f:340,g:.3},{t:t0+.7*a,s:'plop',big:.1+.5*i/N,g:.5},{t:t0+.8*a,s:'compteur',n:16,f:900,pas:a/16,g:.12},{t:t0+1.85*a,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.26});});
 },
 etat(t){   // s : pixels par km ; vis : rectangle visible de la carte (x0,y0,x1,y1) ; p : progression du trajet courant
  const R=this.R,W=this.MW,H=this.MH,AX=this.AX,AY=this.AY,full=[0,0,W,H];
  if(RB)return {k:N-1,s:llog(R/O[N-1].km,R/O[0].km,RE),vis:full,p:1,v:9};
  const k=etape(t);if(!k)return {k,s:R/O[0].km,vis:full,p:1,v:t};
  const a=this.A[k],v=t-T[k],s0=R/O[k-1].km,s1=R/O[k].km,z=eio(cl(v/(.35*a))),s=llog(s0,s1,z),r=s/s0;
  const old=[AX-AX*r,AY-AY*r,AX+(W-AX)*r,AY+(H-AY)*r],hx=eio(cl((v-.35*a)/(.2*a))),hy=eio(cl((v-.55*a)/(.2*a)));
  return {k,s,vis:[old[0]*(1-hx),old[1]*(1-hy),lerp(old[2],W,hx),lerp(old[3],H,hy)],p:eio(cl((v-.8*a)/(1.0*a))),v,a};
 },
 pt(i,u,s){const d=O[i].km,th=this.th(i),L=d*u,w=.06*d*Math.sin(u*Math.PI*3)*Math.sin(u*Math.PI);
  return [this.AX+(L*Math.cos(th)-w*Math.sin(th))*s,this.AY+(L*Math.sin(th)+w*Math.cos(th))*s];},
 build(L){const W=this.MW,H=this.MH;
  let isl='';for(let i=0;i<N;i++)for(let j=0;j<3;j++)isl+=`<ellipse id="ci${i}_${j}" fill="${j%2?'#cfe3a2':'#e8d7a6'}" stroke="#b9a578" stroke-width="3"/>`;
  let tr='';for(let i=0;i<N;i++)tr+=`<path id="ct${i}" fill="none" stroke="#c2412f" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 15"/>`;
  let h=`<div id="cmap" class="clay" style="left:${this.MX}px;top:${this.MY}px;width:${W}px;height:${H}px"><svg width="${W}" height="${H}" style="display:block"><rect width="${W}" height="${H}" rx="22" fill="#a9dcec"/>${isl}${tr}<circle id="cA" r="11" fill="#c2412f"/>
   <g transform="translate(${W-80} ${86})"><circle r="44" fill="#fff6e3" opacity=".85"/><path d="M0 -38l10 38-10 38-10-38z" fill="#c2412f"/><path d="M0 38l10-38h-20z" fill="#3b3550"/><text y="-48" font-family="Fredoka" font-weight="700" font-size="26" text-anchor="middle" fill="#3b3550">N</text></g>
   <g id="csb"><rect id="csr" x="40" y="${H-58}" height="14" rx="7" fill="#3b3550"/><text id="cst" x="40" y="${H-70}" font-family="Fredoka" font-weight="700" font-size="34" fill="#3b3550"></text></g></svg></div>`;
  h+=`<div id="cpl" style="width:4px;height:${H}px;background:rgba(80,60,30,.35)"></div><div id="cph" style="height:4px;width:${W}px;background:rgba(80,60,30,.35)"></div>`;
  O.forEach((o,i)=>h+=`<div id="ca${i}" class="clay" style="display:none;width:250px;height:200px">${svgf('0 0 200 160',MFIG[o.fig])}</div>`);
  h+=legendeDiv('cpr',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{map:g('cmap'),A0:g('cA'),pl:g('cpl'),ph:g('cph'),sr:g('csr'),stx:g('cst'),pr:g('cpr'),t:O.map((_,i)=>g('ct'+i)),a:O.map((_,i)=>g('ca'+i)),is:O.map((_,i)=>[0,1,2].map(j=>g(`ci${i}_${j}`)))});},
 draw(t,bi,ev){
  const {k,s,vis,p,v,a}=this.etat(t),W=this.MW,H=this.MH,MX=this.MX,MY=this.MY;
  this.map.style.clipPath=`inset(${vis[1]}px ${W-vis[2]}px ${H-vis[3]}px ${vis[0]}px round 22px)`;
  this.map.style.transform=`translate(${jit(bi,1,.8)}px,${jit(bi,2,.8)}px)`;
  this.A0.setAttribute('cx',this.AX);this.A0.setAttribute('cy',this.AY);
  // îles de décor : chaque voyage a les siennes, à sa propre échelle
  const IS=[[.3,.7,.09],[.85,.18,.08],[.7,1.0,.06]],fade=RB?1-cl(RP/.35):1;
  this.is.forEach((row,i)=>row.forEach((e,j)=>{const d=O[i].km,[fx,fy,fr]=IS[j],r=fr*d*s,show=RB?(i==0?1:fade):(i<=k?1:0);e.style.opacity=show;
   if(show<=.01||r<3||r>1500){e.style.display='none';return;}e.style.display='';e.setAttribute('cx',this.AX+fx*d*s*1.1);e.setAttribute('cy',this.AY+fy*d*s*.75);e.setAttribute('rx',r*1.3);e.setAttribute('ry',r);}));
  // trajets en pointillés
  this.t.forEach((e,i)=>{const cur=i==k&&!RB,u1=cur?(k?p:1):1,on=RB?(i==0?1:fade):(i<=k?1:0);
   if(!on||(cur&&k&&u1<=0)){e.style.display='none';return;}let d='';for(let j=0;j<=48;j++){const [x,y]=this.pt(i,u1*j/48,s);d+=(j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);}
   e.style.display='';e.setAttribute('d',d);e.style.opacity=on;e.setAttribute('stroke-width',i==k?10:6);});
  // animaux : le voyageur du moment en grand, les précédents en petit au bout de leur trajet
  this.a.forEach((e,i)=>{let show=false,x,y,sz=250,op=1,sx=1,sy=1,rot=0,dy=0;
   if(RB){if(i==0||i==N-1){show=true;[x,y]=this.pt(i,1,s);sz=i==0?lerp(110,250,eio(cl((RP-.3)/.6))):250;op=i==0?cl((RP-.25)/.2):fade;}}
   else if(i==k){show=true;[x,y]=this.pt(i,k?p:1,s);
    if(!k)[sx,sy]=ecrase(t);else{const q=cl((v-.55*a)/(.15*a));if(v<.55*a)show=false;else if(v<.7*a)dy=-(1-q*q)*900;else[sx,sy]=ecrase(v-.7*a);
     if(p>0&&p<1){rot=6*Math.sin(t*14);dy+=-10*Math.abs(Math.sin(t*10));}}}
   else if(i==k-1){show=true;[x,y]=this.pt(i,1,s);sz=lerp(250,110,eio(cl(v/(.35*a))));}
   else if(i==k-2){show=true;[x,y]=this.pt(i,1,s);sz=110;op=1-eio(cl(v/(.35*a)));}
   if(!show||op<=.01){e.style.display='none';return;}
   const sxs=MX+x,sys=MY+y;e.style.display='block';e.style.opacity=op;e.style.width=sz+'px';e.style.height=sz*.8+'px';e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${sxs-sz/2+jit(bi,i*7+1,1)}px,${sys-sz*.62+dy+jit(bi,i*7+2,1)}px) rotate(${rot+jit(bi,i*7+3,.6)}deg) scale(${sx},${sy})`;});
  // plis de la carte : l'ancienne carte devient un panneau de la nouvelle
  const r=k&&!RB?(R=>R)(s*O[k-1].km/this.R):0,po=k&&!RB?cl(1-(v-1.2*a)/(.8*a)):0;
  if(r>0&&r<.97&&po>0){const x=this.AX+(W-this.AX)*r,y=this.AY+(H-this.AY)*r;this.pl.style.display=this.ph.style.display='block';this.pl.style.opacity=this.ph.style.opacity=po;
   this.pl.style.transform=`translate(${MX+x-2}px,${MY}px)`;this.ph.style.transform=`translate(${MX}px,${MY+y-2}px)`;
   this.pl.style.clipPath=`inset(${vis[1]}px 0 ${H-vis[3]}px 0)`;this.ph.style.clipPath=`inset(0 ${W-vis[2]}px 0 ${vis[0]}px)`;}else this.pl.style.display=this.ph.style.display='none';
  // échelle
  const nice=[100,200,500,1000,2000,5000,10000,20000,50000];let km=nice[0];for(const n of nice)if(n*s<=300)km=n;
  this.sr.setAttribute('width',Math.max(8,km*s));this.stx.textContent=fr(km)+' km';
  const ix=ev.fin?-1:ev.i;this.pr.textContent=ix>=0?(O[ix].precis||''):(D.finPrecis||'');
  tag('');fleche(0);
 }
};
// ================= scène 15 : imprimante (une imprimante recouvre chaque lieu de feuilles A4, vu du ciel) =================
const lignesFoot=`<rect width="10500" height="6800" fill="#4fa64a"/>${[0,1,2,3,4,5,6,7,8,9].map(j=>j%2?`<rect x="${j*1050}" width="1050" height="6800" fill="#5bb556"/>`:'').join('')}<g fill="none" stroke="#fff" stroke-width="60"><rect x="30" y="30" width="10440" height="6740"/><path d="M5250 30V6770"/><circle cx="5250" cy="3400" r="915"/><rect x="30" y="1384" width="1650" height="4032"/><rect x="8820" y="1384" width="1650" height="4032"/></g>`;
const PLACES={   // vb = cadre ; m = unités par mètre (pour la grille des feuilles) ; clip = forme recouverte
 pingpong:{vb:[274,152.5],m:100,s:`<rect width="274" height="152.5" rx="3" fill="#2f6fb5"/><rect x="2" y="2" width="270" height="148.5" fill="none" stroke="#fff" stroke-width="3"/><path d="M2 76.25H272" stroke="#fff" stroke-width="1.5"/><rect x="135" y="-8" width="4" height="168.5" fill="#3b3550"/>`},
 tennis:{vb:[2377,1097],m:100,s:`<rect width="2377" height="1097" fill="#3b7dd8"/><g fill="none" stroke="#fff" stroke-width="22"><rect x="11" y="11" width="2355" height="1075"/><path d="M11 148H2366M11 949H2366M548 148V949M1829 148V949M548 548.5H1829"/></g><rect x="1178" y="-40" width="22" height="1177" fill="#22222e"/>`},
 basket:{vb:[2800,1500],m:100,s:`<rect width="2800" height="1500" fill="#d99a5c"/>${[1,2,3,4,5,6,7,8,9].map(j=>`<path d="M0 ${j*150}H2800" stroke="#c4874c" stroke-width="10"/>`).join('')}<g fill="none" stroke="#fff" stroke-width="22"><rect x="11" y="11" width="2778" height="1478"/><path d="M1400 11V1489"/><circle cx="1400" cy="750" r="180"/><rect x="11" y="505" width="580" height="490"/><rect x="2209" y="505" width="580" height="490"/><path d="M11 90H300A675 675 0 0 1 300 1410H11M2789 90H2500A675 675 0 0 0 2500 1410H2789"/></g>`},
 piscine:{vb:[5000,2500],m:100,s:`<rect width="5000" height="2500" fill="#3fa9e0"/>${[1,2,3,4,5,6,7,8,9].map(j=>`<path d="M0 ${j*250}H5000" stroke="${j%2?'#e0453a':'#fff6e3'}" stroke-width="40" stroke-dasharray="120 80"/>`).join('')}${[0,1,2,3,4,5,6,7,8,9].map(j=>`<path d="M300 ${j*250+125}H4700" stroke="#1d3f72" stroke-width="30"/>`).join('')}`},
 foot:{vb:[10500,6800],m:100,s:lignesFoot},
 monaco:{vb:[1000,620],clip:'M40 120Q120 40 260 70Q380 40 470 110Q560 60 640 150Q760 160 820 260Q900 330 880 430Q790 470 700 420Q620 500 520 470Q420 560 300 510Q160 540 90 440Q10 330 40 120Z',
  s:`<rect width="1000" height="620" rx="30" fill="#3fa9e0"/><path d="M40 120Q120 40 260 70Q380 40 470 110Q560 60 640 150Q760 160 820 260Q900 330 880 430Q790 470 700 420Q620 500 520 470Q420 560 300 510Q160 540 90 440Q10 330 40 120Z" fill="#e8d7a6" stroke="#b9a578" stroke-width="10"/>${[[160,160],[250,240],[380,170],[330,330],[470,260],[560,330],[200,380],[420,420],[650,280],[740,350]].map(([x,y],j)=>`<rect x="${x}" y="${y}" width="${50+j%3*14}" height="${40+j%2*16}" rx="6" fill="${['#f2b8a0','#fff6e3','#f5d77a'][j%3]}"/>`).join('')}<path d="M700 420q40 60 130 40" fill="none" stroke="#fff6e3" stroke-width="12"/><g fill="#fff">${[[760,520],[820,540],[880,510]].map(([x,y])=>`<path d="M${x} ${y}h40l-8 12h-24z"/>`).join('')}</g>`},
 paris:{vb:[1000,760],clip:'M120 330Q130 160 330 110Q520 50 700 110Q880 170 900 360Q910 560 720 640Q520 720 320 660Q120 600 120 330Z',
  s:`<path d="M120 330Q130 160 330 110Q520 50 700 110Q880 170 900 360Q910 560 720 640Q520 720 320 660Q120 600 120 330Z" fill="#d9cfbd" stroke="#8a8f99" stroke-width="22"/><ellipse cx="150" cy="380" rx="80" ry="130" fill="#6fb35a"/><ellipse cx="870" cy="460" rx="90" ry="80" fill="#6fb35a"/><path d="M880 420Q700 560 560 380Q440 250 300 420Q220 520 130 470" fill="none" stroke="#3fa9e0" stroke-width="34" stroke-linecap="round"/>${[[300,220],[420,180],[560,200],[650,280],[380,520],[520,560],[680,520],[260,330]].map(([x,y],j)=>`<rect x="${x}" y="${y}" width="60" height="44" rx="6" fill="${j%2?'#c9b79a':'#efe6d4'}"/>`).join('')}`},
 france:{vb:[1000,1000],clip:'M520 40L640 90L700 120L860 230L900 300L850 420L840 520L800 600L880 700L900 790L760 850L700 880L640 870L560 900L480 950L430 930L330 900L220 880L250 760L280 620L230 560L160 470L60 420L40 360L200 320L320 290L340 210L440 160L500 110Z M900 840L950 860L940 960L900 950Z',
  s:`<path d="M520 40L640 90L700 120L860 230L900 300L850 420L840 520L800 600L880 700L900 790L760 850L700 880L640 870L560 900L480 950L430 930L330 900L220 880L250 760L280 620L230 560L160 470L60 420L40 360L200 320L320 290L340 210L440 160L500 110Z M900 840L950 860L940 960L900 950Z" fill="#8cc46a" stroke="#4f8a3a" stroke-width="18" stroke-linejoin="round"/><path d="M560 230Q520 330 600 420Q660 520 600 620" fill="none" stroke="#3fa9e0" stroke-width="16" stroke-linecap="round"/><circle cx="520" cy="270" r="18" fill="#e0453a"/>`},
 terre:{vb:[1000,1000],clip:'M500 0A500 500 0 1 1 499.9 0Z',s:svgObj({look:'terre'},77).replace('viewBox="0 0 100 100"','x="0" y="0" width="1000" height="1000" viewBox="0 0 100 100"').replace(/<svg ([^>]*) width="100%" height="100%"/,'<svg $1')},
};
const IMPRIMANTE=`<rect x="10" y="40" width="240" height="100" rx="18" fill="#cfd4dc"/><rect x="10" y="40" width="240" height="26" rx="13" fill="#e9edf3"/><rect x="40" y="20" width="180" height="34" rx="6" fill="#fffdf6"/><rect x="50" y="104" width="160" height="14" rx="7" fill="#3b3550"/><circle cx="222" cy="86" r="8" fill="#4fd16a"/><rect x="30" y="80" width="60" height="12" rx="6" fill="#9aa1ad"/>`;
SCENES.imprimante={
 CX:540,CY:745,BW:900,BH:540,PX:540,PY:1120,
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tp=t0+.42*a;
   evObj(i,i?t0+.3*a:0,{cs:i?tp:-9,dur:1.25*a,...(o.aff||{})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:800,g:.3},{t:t0+.3*a,s:'plop',big:.1+.6*i/N,g:.5},{t:tp,s:'compteur',n:18,f:1000,pas:1.25*a/18,g:.1},{t:tp+1.3*a,s:'note',k:i,g:.26});
    for(let x=0;x<1.25*a;x+=.13)SONS.push({t:tp+x,s:'zip',d:.09,f:500+(Math.round(x*10)%3)*60,g:.12});}
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.26});});
 },
 fitp(i){const [w,h]=PLACES[O[i].fig].vb,s=Math.min(this.BW/w,this.BH/h);return [w*s,h*s];},
 build(L){let h='';
  O.forEach((o,i)=>{const P=PLACES[o.fig],[w,hh]=P.vb,[W,H]=this.fitp(i),px=w/W;   // px = unités du cadre par pixel
   let pat;if(P.m&&.21*P.m/px>=4){const cw=.21*P.m,ch=.297*P.m;pat=`<pattern id="ip${i}" patternUnits="userSpaceOnUse" width="${cw}" height="${ch}"><rect width="${cw}" height="${ch}" fill="#fffdf6" stroke="#bdb39b" stroke-width="${Math.max(cw*.07,px*.9)}"/></pattern>`;}
   else{const c=16*px;pat=`<pattern id="ip${i}" patternUnits="userSpaceOnUse" width="${c}" height="${c*1.41}"><rect width="${c}" height="${c*1.41}" fill="#fffdf6" stroke="#b8ad94" stroke-width="${px*1.6}"/></pattern>`;}
   const clip=P.clip?`<path d="${P.clip}"/>`:`<rect width="${w}" height="${hh}"/>`;
   h+=`<div id="io${i}" class="clay" style="display:none;width:${W}px;height:${H}px"><svg viewBox="0 0 ${w} ${hh}" width="100%" height="100%" style="overflow:visible;display:block"><defs>${pat}<clipPath id="ic${i}">${clip}</clipPath></defs>${P.s}<g clip-path="url(#ic${i})" opacity=".52"><rect id="iv${i}" x="${-w*.1}" y="0" width="${w*1.2}" height="0" fill="url(#ip${i})"/></g></svg></div>`;});
  for(let j=0;j<6;j++)h+=`<div class="ifl clay" style="display:none;width:46px;height:64px;border-radius:4px;background:#fffdf6"></div>`;
  h+=`<div id="ipr" class="clay" style="width:260px;height:150px">${svgf('0 0 260 150',IMPRIMANTE)}</div>`;
  h+=legendeDiv('ilg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{o:O.map((_,i)=>g('io'+i)),v:O.map((_,i)=>g('iv'+i)),fl:[...L.querySelectorAll('.ifl')],pr:g('ipr')});g('ilg').textContent=D.legende||'';},
 cover(i,c){const [w,h]=PLACES[O[i].fig].vb;this.v[i].setAttribute('height',h*c);this.v[i].setAttribute('y',0);},
 draw(t,bi){
  const k=etape(t),CX=this.CX,CY=this.CY;this.o.forEach(e=>e.style.display='none');
  const put=(i,x,y,sx,sy,op=1)=>{const e=this.o[i],[W,H]=this.fitp(i);e.style.display='block';e.style.opacity=op;e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${x-W/2+jit(bi,i*7+1,1.2)}px,${y-H/2+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.4)}deg) scale(${sx},${sy})`;};
  let print=null;   // {c, front y à l'écran, x0, x1}
  if(RB){const q1=eio(cl(RP/.4)),q2=cl((RP-.4)/.38);
   if(q1<1){this.cover(N-1,1);put(N-1,CX-1200*q1,CY,1-.5*q1,1-.5*q1);}
   if(q2>0){this.cover(0,1);put(0,CX,lerp(-600,CY,q2*q2),1,1);}}
  else if(!k){this.cover(0,1);const [sx,sy]=ecrase(t);put(0,CX,CY,sx,sy);}
  else{const a=this.A[k],v=t-T[k],o=eo(cl(v/(.3*a)));
   if(o<1){this.cover(k-1,1);put(k-1,CX-1200*o,CY,1-.5*o,1-.5*o);}
   if(v>=0){const q=cl(v/(.3*a)),c=eio(cl((v-.42*a)/(1.25*a)));let y=CY,sx=1,sy=1;if(v<.3*a)y=lerp(-320,CY,q*q);else[sx,sy]=ecrase(v-.3*a);
    this.cover(k,c);put(k,CX,y,sx,sy);if(c>0&&c<1){const [W,H]=this.fitp(k);print={c,y:CY-H/2+H*c,x0:CX-W/2,x1:CX+W/2,de:T[k]+.42*a};}}}
  // feuilles qui volent de l'imprimante vers le bord de la zone recouverte
  this.fl.forEach((e,j)=>{if(!print){e.style.display='none';return;}const ph=(((t-print.de)*2.2+j/6)%1+1)%1,x2=lerp(print.x0+40,print.x1-40,rnd(j+Math.floor((t-print.de)*2.2+j/6),5)),y2=print.y;
   const x=lerp(this.PX,x2,ph),y=lerp(this.PY-40,y2,ph)-260*Math.sin(Math.PI*ph);e.style.display='block';e.style.opacity=1-Math.pow(ph,4);
   e.style.transform=`translate(${x-23}px,${y-32}px) rotate(${ph*540+j*40}deg) scale(${1-.4*ph})`;});
  const sh=print?(bi%2?3:-3):0;this.pr.style.transform=`translate(${this.PX-130+sh}px,${this.PY-75+jit(bi,401,1)}px)`;
  tag('');fleche(0);
 }
};
// ================= scène 16 : tapis (un tapis roulant apporte à chaque animal ce qu'il mange en un jour) =================
const miroir=s=>`<g transform="translate(240 0) scale(-1 1)">${s}</g>`;
const TFIG={   // cadre 0 0 240 200, posé en bas, l'animal regarde vers la droite ; b = bouche (x, y)
 colibri:{b:[226,86],vole:1,s:`<path d="M60 112l-46 20 30-34z" fill="#2f9f5e"/><ellipse cx="110" cy="104" rx="56" ry="28" fill="#3fb36e"/><ellipse cx="118" cy="116" rx="40" ry="14" fill="#e9f5e4"/><g id="tw1"><path d="M100 92q-30-70 20-80q20 30-4 84z" fill="#9fdcc0"/></g><g id="tw2" style="display:none"><path d="M100 104q-60 20-70 56q40 6 78-50z" fill="#9fdcc0"/></g><circle cx="160" cy="88" r="22" fill="#3fb36e"/><path d="M150 100q12 14 26 4" fill="#e0453a"/><path d="M178 84l50 2-50 6z" fill="#3b3550"/><circle cx="166" cy="82" r="4.5" fill="${NOIR}"/>`},
 souris:{b:[206,150],s:`<g transform="translate(20,48)">${miroir(ANI.souris)}</g>`},
 koala:{b:[200,104],s:`<ellipse cx="110" cy="150" rx="66" ry="50" fill="#9aa2ad"/><ellipse cx="118" cy="160" rx="38" ry="32" fill="#e9e4dc"/><circle cx="150" cy="92" r="46" fill="#a9b1bc"/><circle cx="110" cy="62" r="26" fill="#a9b1bc"/><circle cx="110" cy="62" r="14" fill="#f0e6ea"/><circle cx="192" cy="62" r="26" fill="#a9b1bc"/><circle cx="192" cy="62" r="14" fill="#f0e6ea"/><ellipse cx="176" cy="104" rx="14" ry="20" fill="#3b3550"/><circle cx="140" cy="88" r="5" fill="${NOIR}"/><circle cx="166" cy="84" r="5" fill="${NOIR}"/><ellipse cx="80" cy="190" rx="26" ry="10" fill="#8a929d"/><ellipse cx="146" cy="192" rx="26" ry="10" fill="#8a929d"/>`},
 lion:{b:[214,136],s:`<path d="M30 120q-26 0-24 30" fill="none" stroke="#d99a3c" stroke-width="9" stroke-linecap="round"/><circle cx="8" cy="154" r="9" fill="#8a5a2c"/><rect x="40" y="150" width="20" height="50" rx="8" fill="#c98a34"/><rect x="128" y="150" width="20" height="50" rx="8" fill="#c98a34"/><rect x="30" y="112" width="140" height="56" rx="26" fill="#e0a54a"/><rect x="62" y="152" width="20" height="48" rx="8" fill="#e0a54a"/><rect x="150" y="152" width="20" height="48" rx="8" fill="#e0a54a"/><circle cx="164" cy="80" r="12" fill="#d99a3c"/><circle cx="204" cy="80" r="12" fill="#d99a3c"/><circle cx="184" cy="108" r="40" fill="#e8ad52"/><ellipse cx="196" cy="122" rx="22" ry="16" fill="#f6d9a0"/><circle cx="176" cy="102" r="5" fill="${NOIR}"/><circle cx="200" cy="100" r="5" fill="${NOIR}"/><ellipse cx="208" cy="116" rx="9" ry="6" fill="#6e3d1e"/><path d="M196 128q12 8 22-2" fill="none" stroke="#6e3d1e" stroke-width="4" stroke-linecap="round"/>`},
 girafe:{b:[214,26],s:`<rect x="58" y="138" width="16" height="62" rx="7" fill="#e0a54a"/><rect x="132" y="138" width="16" height="62" rx="7" fill="#e0a54a"/><path d="M40 120q-14 10-12 40" fill="none" stroke="#e0a54a" stroke-width="7" stroke-linecap="round"/><ellipse cx="104" cy="126" rx="66" ry="32" fill="#f2bf5c"/><rect x="80" y="140" width="16" height="60" rx="7" fill="#f2bf5c"/><rect x="152" y="140" width="16" height="60" rx="7" fill="#f2bf5c"/><path d="M150 112L188 26" stroke="#f2bf5c" stroke-width="30" stroke-linecap="round"/><g fill="#b8732c"><ellipse cx="80" cy="120" rx="12" ry="9"/><ellipse cx="110" cy="112" rx="11" ry="8"/><ellipse cx="136" cy="128" rx="10" ry="8"/><ellipse cx="96" cy="138" rx="9" ry="6"/><ellipse cx="166" cy="76" rx="7" ry="9"/><ellipse cx="178" cy="50" rx="6" ry="8"/></g><ellipse cx="200" cy="24" rx="26" ry="15" fill="#f2bf5c"/><path d="M184 12l-4-14M194 10l2-14" stroke="#b8732c" stroke-width="6" stroke-linecap="round"/><circle cx="196" cy="18" r="4" fill="${NOIR}"/>`},
 panda:{b:[198,112],s:`<ellipse cx="104" cy="150" rx="70" ry="50" fill="#fbf8f2"/><path d="M40 150q0-40 40-44h20v94H54q-14-20-14-50z" fill="#22222e"/><ellipse cx="160" cy="186" rx="30" ry="14" fill="#22222e"/><ellipse cx="70" cy="190" rx="30" ry="12" fill="#22222e"/><circle cx="160" cy="92" r="46" fill="#fbf8f2"/><circle cx="128" cy="54" r="16" fill="#22222e"/><circle cx="194" cy="56" r="16" fill="#22222e"/><ellipse cx="146" cy="92" rx="11" ry="15" fill="#22222e" transform="rotate(-20 146 92)"/><ellipse cx="180" cy="92" rx="11" ry="15" fill="#22222e" transform="rotate(20 180 92)"/><circle cx="147" cy="90" r="4" fill="#fff"/><circle cx="179" cy="90" r="4" fill="#fff"/><ellipse cx="164" cy="114" rx="8" ry="6" fill="#22222e"/>`},
 hippo:{b:[230,152],s:`<g transform="translate(10,40)">${miroir(GFIG.hippo.s)}</g>`},
 elephant:{b:[226,150],s:`<g transform="translate(0,60)">${miroir(ANI.elephant)}</g>`},
 baleine:{b:[234,140],s:`<g transform="translate(-30,40) scale(1.3)">${miroir(FIG.baleine())}</g>`},
};
const NOURR={   // cadre 0 0 100 80
 nectar:`<path d="M50 78V40" stroke="#4f9a3a" stroke-width="6"/>${[0,1,2,3,4].map(j=>`<ellipse cx="${50+18*Math.cos(j*1.256)}" cy="${30+18*Math.sin(j*1.256)}" rx="14" ry="10" fill="#ff7fc8" transform="rotate(${j*72} ${50+18*Math.cos(j*1.256)} ${30+18*Math.sin(j*1.256)})"/>`).join('')}<circle cx="50" cy="30" r="10" fill="#ffd23d"/>`,
 graines:`<ellipse cx="34" cy="62" rx="14" ry="10" fill="#d9a35c"/><ellipse cx="60" cy="64" rx="14" ry="10" fill="#c98a4b"/><ellipse cx="48" cy="46" rx="14" ry="10" fill="#e8b874"/>`,
 feuilles:`<path d="M12 64q30-60 80-50q-20 56-80 50z" fill="#7fae7a"/><path d="M14 62q36-26 72-44" stroke="#5a8a56" stroke-width="4" fill="none"/>`,
 viande:`<path d="M10 40q0-30 40-30q40 0 40 30q0 32-40 32q-40 0-40-32z" fill="#d8505a"/><path d="M24 40q4-16 26-16" fill="none" stroke="#f4b6b8" stroke-width="7" stroke-linecap="round"/><circle cx="64" cy="44" r="8" fill="#fff3e6"/>`,
 acacia:`<path d="M6 60L94 26" stroke="#8a5a2c" stroke-width="6" stroke-linecap="round"/>${[0,1,2,3,4].map(j=>`<ellipse cx="${20+j*16}" cy="${50-j*6}" rx="10" ry="6" fill="#5fae4a"/><ellipse cx="${26+j*16}" cy="${64-j*6}" rx="10" ry="6" fill="#4f9a3a"/>`).join('')}`,
 bambou:`<rect x="8" y="34" width="86" height="16" rx="8" fill="#9ccf5a"/><path d="M34 34v16M62 34v16" stroke="#6fa03a" stroke-width="5"/><path d="M80 34q10-22 18-26q-2 18-14 28z" fill="#5fae4a"/>`,
 herbe:`<path d="M20 76q-4-40 6-60M36 76q0-46 14-66M54 76q4-40-4-62M70 76q6-36 22-50M84 76q0-30-10-44" stroke="#5fae4a" stroke-width="9" stroke-linecap="round" fill="none"/>`,
 plantes:`<path d="M10 70q40-10 80-50" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="40" cy="40" r="14" fill="#5fae4a"/><circle cx="62" cy="28" r="14" fill="#4f9a3a"/><circle cx="78" cy="50" r="12" fill="#5fae4a"/><circle cx="30" cy="62" r="9" fill="#e0453a"/>`,
 krill:`${[0,1,2].map(j=>`<g transform="translate(${j*26-4},${(j%2)*14})"><path d="M14 44q10-26 34-20q-6 14-20 24z" fill="#ff8a8a"/><path d="M16 46l-10 8M22 48l-6 10" stroke="#e0606a" stroke-width="3"/><circle cx="40" cy="30" r="3" fill="${NOIR}"/></g>`).join('')}`,
};
SCENES.tapis={
 GY:1160,AX:300,AW:580,BX:540,BY:1086,
 init(){this.A=rythme();
  this.r=Math.max(1,Math.round(3*LT/7))*7/LT;   // bouchées par seconde, réglées pour que la boucle retombe juste (7 morceaux en circulation)
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.35*a:0,{cs:i?t0+.45*a:-9,dur:1.3*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:600,g:.3},{t:t0+.3*a,s:'plop',big:.1+.7*i/N,g:.55},{t:t0+.45*a,s:'compteur',n:16,f:900,pas:1.3*a/16,g:.1},{t:t0+1.8*a,s:'note',k:i,g:.26});
   else SONS.push({t:.6,s:'note',k:0,g:.26});});
  const f0=FT.length?FT[0]:LT;SONS.push({t:f0+.3,s:'plop',big:.1,g:.5});
  for(let x=1/this.r;x<TR;x+=1/this.r)if(this.mange(x))SONS.push({t:x,s:'toc',f:620+(Math.round(x*7)%3)*90,g:.13});
 },
 qui(t){   // animal à table et état des transitions
  if(RB)return {i:0,v:9};
  const f0=FT.length?FT[0]:1e9;if(t>=f0){const v=t-f0;return {i:N-1,v,fin:1};}
  const k=etape(t);return {i:k,v:k?t-T[k]:9};},
 mange(t){const q=this.qui(t);if(q.fin)return q.v>.45;if(!q.i)return 1;return q.v>.45*this.A[q.i];},
 build(L){let h=`<div id="tbt" class="clay" style="left:${this.BX}px;top:${this.BY}px;width:640px;height:46px;border-radius:23px;background:#3b3550"></div>`;
  for(let j=0;j<6;j++)h+=`<div class="clay" style="left:${this.BX+30+j*110}px;top:${this.BY+30}px;width:36px;height:36px;border-radius:50%;background:#8a8f99"></div>`;
  h+=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:40px;border-radius:20px;background:#a8744a"></div>`;
  O.forEach((o,i)=>h+=`<div id="ta${i}" class="clay" style="display:none;width:${this.AW}px;height:${this.AW*200/240}px">${svgf('0 0 240 200',TFIG[o.fig].s.replace(/id="tw(\d)"/g,`id="tw$1_${i}"`))}</div>`);
  for(let j=0;j<7;j++)h+=`<div class="tno clay" style="display:none;width:130px;height:104px"></div>`;
  h+=legendeDiv('tlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{bt:g('tbt'),a:O.map((_,i)=>g('ta'+i)),no:[...L.querySelectorAll('.tno')],w1:O.map((_,i)=>g('tw1_'+i)),w2:O.map((_,i)=>g('tw2_'+i)),cur:-1});g('tlg').textContent=D.legende||'';},
 bouche(i,x,y){const [bx,by]=TFIG[O[i].fig].b,s=this.AW/240;return [x-this.AW/2+bx*s,y-this.AW*200/240+by*s];},
 draw(t,bi){
  const q=this.qui(t),AW=this.AW,AH=AW*200/240,AX=this.AX,GY=this.GY;
  this.a.forEach(e=>e.style.display='none');
  const put=(i,x,y,sx,sy,rot=0)=>{const e=this.a[i];e.style.display='block';e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${x-AW/2+jit(bi,i*7+1,1.2)}px,${y-AH+jit(bi,i*7+2,1.2)}px) rotate(${rot+jit(bi,i*7+3,.5)}deg) scale(${sx},${sy})`;
   if(this.w1[i]){this.w1[i].style.display=bi%2?'none':'';this.w2[i].style.display=bi%2?'':'none';}};
  const posY=(i,tt)=>TFIG[O[i].fig].vole?GY-70+14*Math.sin(2*Math.PI*Math.round(LT/1.2)*tt/LT):GY;
  let eat=-1;
  if(q.fin||(!RB&&q.i>0)){const n=q.fin?0:q.i,p=q.fin?N-1:q.i-1,a=q.fin?1:this.A[q.i],v=q.v,o=eo(cl(v/(.3*a)));
   if(o<1)put(p,AX-800*o,posY(p,t),1,1);
   if(v>=0){const qq=cl(v/(.3*a));let y=posY(n,t),sx=1,sy=1;if(v<.3*a)y=lerp(-300,y,qq*qq);else if(!TFIG[O[n].fig].vole)[sx,sy]=ecrase(v-.3*a);put(n,AX,y,sx,sy);if(this.mange(t))eat=n;}}
  else{put(0,AX,posY(0,t),1,1);eat=0;}
  // tapis roulant : les rayures défilent, la nourriture avance puis saute dans la bouche
  this.bt.style.background=`repeating-linear-gradient(90deg,#3b3550 0 40px,#4d466a 40px 80px)`;this.bt.style.backgroundPosition=`${-((t*160)%80)}px 0`;
  const fd=eat>=0?O[eat].food:null,r=this.r,nb=this.no.length;
  if(fd&&this.cur!==fd){this.no.forEach(e=>e.innerHTML=svgf('0 0 100 80',NOURR[fd]));this.cur=fd;}
  const [mx,my]=eat>=0?this.bouche(eat,AX,posY(eat,t)):[0,0];
  this.no.forEach((e,j)=>{if(eat<0){e.style.display='none';return;}const ph=((t*r/nb*1+j/nb)%1+1)%1;   // chaque morceau fait le trajet en nb/r secondes
   let x,y,sc=1;if(ph<.82){x=lerp(1120,this.BX+20,ph/.82);y=this.BY-74;}else{const u=(ph-.82)/.18;x=lerp(this.BX+20,mx,u);y=lerp(this.BY-74,my-44,u)-120*Math.sin(Math.PI*u);sc=1-.6*u;}
   e.style.display='block';e.style.transform=`translate(${x-65}px,${y-20}px) rotate(${jit(bi,500+j,2)}deg) scale(${sc})`;});
  tag('');fleche(0);
 }
};
// ================= outils des scènes 17 à 21 =================
const finT=()=>FT.length?FT[0]:1e9;   // instant du premier écran de fin
const sortie=(t,a)=>{const k=etape(t);return {k,a:k?a[k]:1,v:k?t-T[k]:t};};
// ================= scène 17 : linge (chaque patte a sa chaussette, étendue sur un fil à linge) =================
const corpsLong=(n,x0,x1,y,h,col,leg,legc,amp,per,tete)=>{   // corps segmenté + pattes (vue de côté), tête à droite
 let b='',f='',l='';const pts=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1):0,x=lerp(x0,x1,u),yy=y+amp*Math.sin(u*Math.PI*per);pts.push([x,yy]);}
 const rx=Math.max(2.2,(x1-x0)/Math.max(1,n-1)*.62);
 pts.forEach(([x,yy],i)=>{b+=`<path d="M${(x-2).toFixed(1)} ${(yy+h*.5).toFixed(1)}l${(-leg*.35).toFixed(1)} ${(leg).toFixed(1)}" stroke="${mix(legc,'#000000',.25)}" stroke-width="${Math.max(1.6,rx*.32).toFixed(1)}" stroke-linecap="round"/>`;
  f+=`<path d="M${(x+2).toFixed(1)} ${(yy+h*.5).toFixed(1)}l${(leg*.3).toFixed(1)} ${(leg*1.05).toFixed(1)}" stroke="${legc}" stroke-width="${Math.max(1.8,rx*.36).toFixed(1)}" stroke-linecap="round"/>`;
  l+=`<ellipse cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" rx="${(rx*1.15).toFixed(1)}" ry="${h}" fill="${i%2?col:mix(col,'#000000',.12)}"/>`;});
 const [hx,hy]=pts[n-1];return b+l+f+(tete||'').replace(/HX/g,hx.toFixed(1)).replace(/HY/g,hy.toFixed(1));};
const LINGE_F={   // cadre 0 0 400 200, posé en bas (y = 200), regarde vers la droite
 humain:`<g transform="translate(60,4) scale(1.4)">${ANI.humain}</g>`,
 chien:`<g transform="translate(60,4) scale(1.4)">${ANI.chien}</g>`,
 fourmi:`<g transform="translate(60,-30) scale(2.8)">${ZFIG.fourmi.s}</g>`,
 araignee:`<g stroke="#2b2440" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none">${[[195,130,90,62,34,198],[198,132,150,84,140,198],[218,132,252,84,262,198],[222,128,318,62,384,198]].map(p=>`<path d="M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}"/>`).join('')}</g><g stroke="#4a3d6e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none">${[[200,122,120,44,70,198],[202,126,160,70,112,198],[214,126,262,66,300,198],[218,120,296,40,354,198]].map(p=>`<path d="M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}"/>`).join('')}</g><ellipse cx="160" cy="116" rx="62" ry="50" fill="#5d4c8c"/><ellipse cx="146" cy="100" rx="22" ry="12" fill="#7d6cb0"/><circle cx="244" cy="128" r="34" fill="#6b5a9c"/><circle cx="252" cy="118" r="9" fill="#fff"/><circle cx="272" cy="120" r="8" fill="#fff"/><circle cx="254" cy="119" r="4" fill="${NOIR}"/><circle cx="273" cy="121" r="3.6" fill="${NOIR}"/>`,
 crabe:`<g stroke="#c4402c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none">${[0,1,2,3].map(j=>`<path d="M${150-j*12} ${140+j*4}L${96-j*20} ${150-j*6}L${76-j*16} 198"/><path d="M${250+j*12} ${140+j*4}L${304+j*20} ${150-j*6}L${324+j*16} 198"/>`).join('')}<path d="M160 120L112 74M240 120L288 74"/></g><path d="M86 30q30-26 52 10l-14 14q-10-12-20-6l18 18-20 16q-30-20-16-52z" fill="#e8553c"/><path d="M314 30q-30-26-52 10l14 14q10-12 20-6l-18 18 20 16q30-20 16-52z" fill="#e8553c"/><ellipse cx="200" cy="132" rx="96" ry="50" fill="#e8553c"/><ellipse cx="200" cy="118" rx="70" ry="22" fill="#f27a5e"/><path d="M180 92v-30M220 92v-30" stroke="#c4402c" stroke-width="8" stroke-linecap="round"/><circle cx="180" cy="58" r="11" fill="#fff"/><circle cx="220" cy="58" r="11" fill="#fff"/><circle cx="182" cy="59" r="5" fill="${NOIR}"/><circle cx="222" cy="59" r="5" fill="${NOIR}"/>`,
 scutigere:(()=>{let s='';for(let i=0;i<15;i++){const x=110+i*12,ln=58+i*4.5;s+=`<path d="M${x} 120q${-30-i} ${-60} ${-60-i*1.5} ${78}" stroke="#a88a5c" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M${x} 124q${30+i} ${-46} ${ln*.9} ${74}" stroke="#d9b98a" stroke-width="4" fill="none" stroke-linecap="round"/>`;}
  return s+`<path d="M110 118q-50-40-96-30M110 122q-60 0-100 40" stroke="#d9b98a" stroke-width="3" fill="none"/><rect x="104" y="106" width="196" height="26" rx="13" fill="#c9a26a"/><path d="M118 112v14M140 112v14M162 112v14M184 112v14M206 112v14M228 112v14M250 112v14M272 112v14" stroke="#8a6a40" stroke-width="5"/><path d="M300 112q40-60 90-72M300 120q50-30 96-14" stroke="#d9b98a" stroke-width="3" fill="none"/><circle cx="304" cy="118" r="15" fill="#c9a26a"/><circle cx="310" cy="112" r="4.5" fill="${NOIR}"/>`;})(),
 scolopendre:corpsLong(21,40,330,150,15,'#d9622b',30,'#f2b33d',8,1.6,`<circle cx="HX" cy="HY" r="20" fill="#7a2a1a" transform="translate(22,-2)"/><path d="M372 140q14-24 26-26M372 150q18-10 26 0" stroke="#7a2a1a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="360" cy="140" r="4" fill="#fff"/>`),
 illacme:corpsLong(70,20,360,168,8,'#f2e3c2',18,'#f6d7a0',6,2.2,`<circle cx="HX" cy="HY" r="12" fill="#e9cfa2" transform="translate(12,0)"/><path d="M380 160q10-14 18-14" stroke="#e9cfa2" stroke-width="4" fill="none" stroke-linecap="round"/>`),
 eumillipes:corpsLong(150,10,380,166,6.5,'#f4e9d6',16,'#f0d6aa',9,3.2,`<circle cx="HX" cy="HY" r="11" fill="#efdcbc" transform="translate(10,0)"/><path d="M394 158q6-12 6-18" stroke="#efdcbc" stroke-width="4" fill="none" stroke-linecap="round"/>`),
};
const CHAUSS=['#e0453a','#2f80da','#ffb11f','#4fb56c','#b06ad9','#ff7fc8'];
const chaussette=(x,c,r)=>`<g transform="translate(${x} 0)"><rect x="30" y="0" width="14" height="26" rx="3" fill="#c98a4b"/><path d="M24 18h28v60q0 8 6 10l14 4q10 4 8 14q-2 10-14 8l-30-6q-14-3-12-18z" fill="${c}"/><rect x="24" y="18" width="28" height="14" rx="4" fill="${r}"/><path d="M24 52h28" stroke="${r}" stroke-width="6"/><path d="M60 92q8 4 6 12" stroke="${mix(c,'#000000',.25)}" stroke-width="5" fill="none"/></g>`;
const tuileChauss=()=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 125" width="450" height="125">${[0,1,2,3,4,5].map(j=>chaussette(j*75,CHAUSS[j],'#fff6e3')).join('')}</svg>`);
SCENES.linge={
 X0:70,W:940,Y0:470,H:520,GY:1180,AX:460,AW:740,BX:930,BY:1118,
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tf=t0+.45*a;
   evObj(i,i?t0+.35*a:0,{cs:i?tf:-9,dur:1.0*a,de:i?O[i-1].pattes:0,...(o.aff||{n:o.pattes,suf:' CHAUSSETTES'})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:700,g:.3},{t:t0+.3*a,s:'plop',big:.1+.5*i/N,g:.5},{t:tf+1.0*a,s:'note',k:i,g:.26});
    const nb=Math.min(14,o.pattes-O[i-1].pattes);for(let j=0;j<nb;j++)SONS.push({t:tf+1.0*a*j/nb,s:'zip',d:.07,f:600+(j%3)*90,g:.12},{t:tf+1.0*a*j/nb+.05,s:'toc',f:1300,g:.12});}
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.26});});
 },
 nb(t){   // nombre de chaussettes étendues
  if(RB)return llog(O[N-1].pattes,O[0].pattes,RE);
  const {k,a,v}=sortie(t,this.A);if(!k)return O[0].pattes;
  const q=cl((v-.45*a)/(1.0*a));return lerp(O[k-1].pattes,O[k].pattes,q);},
 grille(c){const W=this.W,H=this.H;let s=Math.min(150,.9*Math.sqrt(W*H/(.9375*Math.max(1,c))));
  for(let g=0;g<60;g++){const co=Math.floor(W/(.75*s)),ro=Math.floor(H/(1.25*s));if(co*ro>=c)break;s*=.97;}
  return {s,sp:.75*s,rh:1.25*s,co:Math.floor(W/(.75*s))};},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:40px;border-radius:20px;background:#7a9a4a"></div>`;
  h+=`<div class="clay" style="left:40px;top:${this.Y0-60}px;width:22px;height:${this.GY-this.Y0+60}px;border-radius:11px;background:#8a5a33"></div><div class="clay" style="left:1018px;top:${this.Y0-60}px;width:22px;height:${this.GY-this.Y0+60}px;border-radius:11px;background:#8a5a33"></div>`;
  for(let r=0;r<30;r++)h+=`<div class="lcd" style="display:none;height:4px;border-radius:2px;background:#fff6e3"></div>`;
  h+=`<div id="lrows" class="clay" style="width:1080px;height:1920px">`;for(let r=0;r<30;r++)h+=`<div class="lrw" style="position:absolute;display:none;background-image:url('${tuileChauss()}');background-repeat:repeat-x"></div>`;h+=`</div>`;
  O.forEach((o,i)=>h+=`<div id="la${i}" class="clay" style="display:none;width:${this.AW}px;height:${this.AW/2}px">${svgf('0 0 400 200',LINGE_F[o.fig])}</div>`);
  h+=`<div class="clay" style="left:${this.BX-80}px;top:${this.BY-30}px;width:160px;height:92px">${svgf('0 0 160 92','<path d="M6 10h148l-14 82H20z" fill="#d9a35c"/><path d="M14 30h132M18 52h124M22 74h116" stroke="#b07a3a" stroke-width="6"/>'+[0,1,2].map(j=>`<g transform="translate(${18+j*40} -26) rotate(${-20+j*20} 30 40) scale(.6)">${chaussette(0,CHAUSS[j+2],'#fff6e3')}</g>`).join(''))}</div>`;
  for(let j=0;j<5;j++)h+=`<div class="lfl clay" style="display:none;width:80px;height:125px">${svgf('0 0 80 125',chaussette(0,CHAUSS[j],'#fff6e3'))}</div>`;
  h+=legendeDiv('llg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{rw:[...L.querySelectorAll('.lrw')],cd:[...L.querySelectorAll('.lcd')],a:O.map((_,i)=>g('la'+i)),fl:[...L.querySelectorAll('.lfl')]});g('llg').textContent=D.legende||'';},
 draw(t,bi){
  const GY=this.GY,AW=this.AW,AX=this.AX;this.a.forEach(e=>e.style.display='none');
  const put=(i,x,y,sx,sy)=>{const e=this.a[i];e.style.display='block';e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${x-AW/2+jit(bi,i*7+1,1.2)}px,${y-AW/2+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.5)}deg) scale(${sx},${sy})`;};
  let fill=false;
  if(RB){const q1=eio(cl(RP/.4)),q2=cl((RP-.4)/.38);if(q1<1)put(N-1,AX-1200*q1,GY,1,1);if(q2>0)put(0,AX,lerp(-300,GY,q2*q2),1,1);}
  else{const {k,a,v}=sortie(t,this.A);
   if(!k){const [sx,sy]=ecrase(t);put(0,AX,GY,sx,sy);}
   else{const o=eo(cl(v/(.3*a)));if(o<1)put(k-1,AX-1200*o,GY,1,1);
    const q=cl(v/(.3*a));let y=GY,sx=1,sy=1;if(v<.3*a)y=lerp(-300,GY,q*q);else[sx,sy]=ecrase(v-.3*a);put(k,AX,y,sx,sy);
    fill=v>.45*a&&v<1.45*a&&t<finT();}}
  // chaussettes : rangées de gauche à droite, de haut en bas ; la grille rétrécit quand il en faut plus
  const c=Math.max(1,Math.round(this.nb(t))),G=this.grille(c),rows=Math.ceil(c/G.co),off=this.X0+(this.W-G.co*G.sp)/2;
  this.rw.forEach((e,r)=>{const k=Math.min(G.co,c-r*G.co);if(r>=rows||k<=0){e.style.display='none';return;}
   const w=rows==1?k*G.sp:k*G.sp,x0=rows==1?this.X0+(this.W-k*G.sp)/2:off;
   e.style.display='block';e.style.width=w+'px';e.style.height=G.rh+'px';e.style.backgroundSize=`${6*G.sp}px ${G.rh}px`;
   e.style.transform=`translate(${x0+jit(bi,200+r,.8)}px,${this.Y0+r*G.rh+jit(bi,240+r,.8)}px)`;});
  this.cd.forEach((e,r)=>{if(r>=rows){e.style.display='none';return;}const th=Math.max(2,G.s*.05);
   e.style.display='block';e.style.width='980px';e.style.height=th+'px';e.style.transform=`translate(50px,${this.Y0+r*G.rh+G.s*.1-th/2}px)`;});
  // chaussettes qui volent du panier vers la prochaine place libre
  const last=c-1,lr=Math.floor(last/G.co),lc=last%G.co,lx0=rows==1?this.X0+(this.W-c*G.sp)/2:off,tx=lx0+(lc+.5)*G.sp,ty=this.Y0+lr*G.rh+G.rh*.4;
  this.fl.forEach((e,j)=>{if(!fill){e.style.display='none';return;}const ph=((t*2.6+j/5)%1+1)%1,x=lerp(this.BX,tx,ph),y=lerp(this.BY-40,ty,ph)-220*Math.sin(Math.PI*ph),sc=lerp(.9,Math.max(.25,G.s/125),ph);
   e.style.display='block';e.style.opacity=1-Math.pow(ph,6);e.style.transform=`translate(${x-40}px,${y-62}px) rotate(${ph*400+j*50}deg) scale(${sc})`;});
  tag('');fleche(0);
 }
};
// ================= scène 18 : thermo (un thermomètre géant qui grimpe, son échelle se resserre à chaque palier) =================
const boule=(o,x,y,r,k)=>svgObj(o,k).replace('width="100%" height="100%"',`x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}"`);
const flocon=(x,y,r,c)=>{let s='';for(let j=0;j<6;j++){const a=j*Math.PI/3,cx=Math.cos(a),sy=Math.sin(a);s+=`<path d="M${x} ${y}l${(r*cx).toFixed(1)} ${(r*sy).toFixed(1)}M${(x+r*.6*cx).toFixed(1)} ${(y+r*.6*sy).toFixed(1)}l${(r*.3*Math.cos(a+.8)).toFixed(1)} ${(r*.3*Math.sin(a+.8)).toFixed(1)}M${(x+r*.6*cx).toFixed(1)} ${(y+r*.6*sy).toFixed(1)}l${(r*.3*Math.cos(a-.8)).toFixed(1)} ${(r*.3*Math.sin(a-.8)).toFixed(1)}"/>`;}
 return `<g stroke="${c}" stroke-width="${Math.max(2,r*.16).toFixed(1)}" stroke-linecap="round" fill="none">${s}</g>`;};
const THERMO_F={   // cadre 0 0 200 200, posé en bas
 vostok:`<path d="M0 200V150q50-24 100-10t100-6V200z" fill="#f4f8fc"/><rect x="34" y="96" width="96" height="56" rx="8" fill="#e0453a"/><rect x="30" y="88" width="104" height="14" rx="7" fill="#fff6e3"/><rect x="48" y="112" width="22" height="18" rx="3" fill="#9fdcff"/><rect x="88" y="116" width="24" height="36" rx="3" fill="#8a2a20"/><path d="M156 150V56" stroke="#8a8f99" stroke-width="6"/><path d="M156 58h36l-9 11 9 11h-36z" fill="#2f80da"/>${flocon(30,40,14,'#ffffff')}${flocon(110,24,10,'#ffffff')}${flocon(180,110,9,'#ffffff')}`,
 congelateur:`<rect x="36" y="14" width="128" height="186" rx="14" fill="#e6edf3"/><rect x="46" y="26" width="108" height="164" rx="8" fill="#9fd8f5"/><rect x="46" y="96" width="108" height="8" fill="#e6edf3"/><rect x="58" y="62" width="30" height="30" rx="6" fill="#dff4ff"/><rect x="96" y="70" width="44" height="22" rx="5" fill="#ff9a8a"/><rect x="60" y="150" width="34" height="36" rx="6" fill="#dff4ff"/><rect x="102" y="140" width="40" height="46" rx="6" fill="#ffe08a"/><path d="M50 30q20 10 40 0t40 2t22-2" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="164" y="20" width="16" height="176" rx="6" fill="#cfd8e0"/>`,
 glacon:`<ellipse cx="100" cy="190" rx="84" ry="12" fill="#7fc8ef" opacity=".8"/><rect x="40" y="70" width="120" height="118" rx="26" fill="#bfe9ff"/><rect x="40" y="70" width="120" height="118" rx="26" fill="none" stroke="#e8f8ff" stroke-width="6"/><path d="M60 96q10-12 30-12" stroke="#ffffff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M150 150q10 20 2 34" stroke="#9fdcff" stroke-width="8" fill="none" stroke-linecap="round"/>`,
 corps:`<g transform="translate(-30,18) scale(1.3)">${ANI.humain}</g>`,
 casserole:`<rect x="20" y="170" width="160" height="30" rx="8" fill="#3b3550"/><path d="M60 168h80M70 176h60" stroke="#ff6a2b" stroke-width="6" stroke-linecap="round"/><path d="M34 90h132v62q0 18-18 18H52q-18 0-18-18z" fill="#cfd4dc"/><rect x="28" y="84" width="144" height="12" rx="6" fill="#e9edf3"/><path d="M172 98h22" stroke="#3b3550" stroke-width="10" stroke-linecap="round"/><g fill="#9fdcff"><circle cx="70" cy="88" r="8"/><circle cx="104" cy="84" r="10"/><circle cx="136" cy="88" r="7"/></g><path d="M70 66q-12-16 0-30t0-30M104 66q-12-16 0-30t0-30M138 66q-12-16 0-30" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>`,
 venus:`<defs><clipPath id="qvc"><circle cx="100" cy="106" r="90"/></clipPath></defs><circle cx="100" cy="106" r="90" fill="#d99a52"/><g clip-path="url(#qvc)" fill="none" stroke-linecap="round"><path d="M0 60q50-24 100 0t100-4" stroke="#f2cf8e" stroke-width="18"/><path d="M0 100q60 30 120-2t90 10" stroke="#efc27a" stroke-width="22"/><path d="M0 146q50-20 100 6t110-6" stroke="#f2cf8e" stroke-width="16"/><path d="M20 180q60-12 160 0" stroke="#c4843f" stroke-width="12"/></g><circle cx="70" cy="70" r="22" fill="#fff" opacity=".18"/>`,
 volcan:`<path d="M4 200L78 70h44l74 130z" fill="#6e4a36"/><path d="M30 200L86 100h12z" fill="#5a3a2a"/><path d="M78 70h44l-6 12q-16 12-32 0z" fill="#ff5a1f"/><path d="M100 78q-6 40-26 70q-12 22-20 52h30q6-40 20-68q12-26 10-54z" fill="#ff7a1f"/><path d="M100 80q-2 30-12 52" stroke="#ffd24a" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="#ff9a3d"><circle cx="86" cy="40" r="9"/><circle cx="116" cy="30" r="7"/><circle cx="100" cy="14" r="6"/></g>`,
 soleil:`${[...Array(12)].map((_,j)=>{const a=j*Math.PI/6;return `<path d="M${(100+70*Math.cos(a-.2)).toFixed(1)} ${(106+70*Math.sin(a-.2)).toFixed(1)}L${(100+98*Math.cos(a)).toFixed(1)} ${(106+98*Math.sin(a)).toFixed(1)}L${(100+70*Math.cos(a+.2)).toFixed(1)} ${(106+70*Math.sin(a+.2)).toFixed(1)}z" fill="#ff9a1e"/>`;}).join('')}${boule({couleur:'#ffc23d'},100,106,76,62)}`,
 eclair:`<g fill="#8a93a6"><circle cx="58" cy="56" r="34"/><circle cx="102" cy="40" r="42"/><circle cx="146" cy="58" r="32"/><rect x="26" y="52" width="150" height="42" rx="21"/></g><path d="M108 88l-34 62h30l-18 50 56-74h-32l22-38z" fill="#ffe14a"/>`,
 coeursoleil:`<circle cx="100" cy="104" r="94" fill="#ff8a1e"/><path d="M100 104L100 10A94 94 0 0 1 194 104z" fill="#ffb11f"/><path d="M100 104L100 44A60 60 0 0 1 160 104z" fill="#ffd24a"/><path d="M100 104L100 74A30 30 0 0 1 130 104z" fill="#fff3c9"/><g fill="#d9661a"><circle cx="58" cy="70" r="10"/><circle cx="70" cy="150" r="13"/><circle cx="138" cy="160" r="9"/></g>`,
 flocon:`${flocon(100,104,88,'#e8f8ff')}<circle cx="100" cy="104" r="14" fill="#e8f8ff"/>`,
};
SCENES.thermo={
 CB:1030,TT:500,XT:150,OX:690,GY:1180,OW:470,
 p(T){const sl=x=>Math.sign(x)*Math.log10(1+Math.abs(x)/10);return sl(T)-sl(-100);},
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tm=t0+.35*a;
   evObj(i,i?t0+.3*a:0,{cs:i?tm:-9,dur:1.0*a,...(o.aff||{n:o.temp,suf:' °C'})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:700,g:.3},{t:t0+.3*a,s:'plop',big:.15+.5*i/N,g:.5},{t:tm,s:'zip',d:1.0*a/V,f:200+40*i,g:.35},{t:tm,s:'compteur',n:14,f:900,pas:1.0*a/14,g:.12},{t:tm+1.05*a,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.1,s:'bulles',n:6,g:.15},{t:.6,s:'note',k:0,g:.26});});
  const f=finT();if(f<1e9)SONS.push({t:f+.05,s:'whoosh',d:.9/V,fc:500,g:.35},{t:f+.35,s:'plop',big:.2,g:.45});
 },
 niv(t){   // niveau du liquide (en unités p)
  const P=O.map(o=>this.p(o.temp)),pf=this.p(D.finTemp??-273.15),f=finT();
  if(RB){const st=f<1e9?pf:P[N-1];return lerp(st,P[0],RE);}
  if(t>=f)return lerp(P[N-1],pf,eio(cl((t-f)/1.0)));
  const {k,a,v}=sortie(t,this.A);if(!k)return P[0];return lerp(P[k-1],P[k],eio(cl((v-.35*a)/(1.0*a))));},
 frac(t){return cl((this.niv(t)+.5)/7.7);},
 build(L){const XT=this.XT,TT=this.TT,CB=this.CB;
  let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:40px;border-radius:20px;background:#6d6a8a"></div>`;
  h+=`<div class="clay" style="left:${XT-62}px;top:${TT-50}px;width:124px;height:${CB-TT+190}px"><div style="position:absolute;left:12px;top:0;width:100px;height:${CB-TT+120}px;border-radius:50px;background:#c9d6e3"></div><div style="position:absolute;left:0;top:${CB-TT+56}px;width:124px;height:124px;border-radius:50%;background:#c9d6e3"></div><div style="position:absolute;left:36px;top:30px;width:52px;height:${CB-TT+40}px;border-radius:26px;background:#eef3f8"></div></div>`;
  h+=`<div id="qbu" class="clay" style="left:${XT-46}px;top:${CB+22}px;width:92px;height:92px;border-radius:50%"></div><div id="qco" class="clay" style="left:${XT-24}px;width:48px;border-radius:24px 24px 0 0"></div>`;
  for(let i=0;i<N;i++)h+=`<div class="qtk" style="display:none;left:${XT+56}px;width:40px;height:9px;border-radius:5px;background:#fff6e3"></div><div class="qtl ln" style="display:none;left:${XT+104}px;font-size:46px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.35)"></div>`;
  O.forEach((o,i)=>h+=`<div id="qo${i}" class="clay" style="display:none;width:${this.OW}px;height:${this.OW}px">${svgf('0 0 200 200',THERMO_F[o.fig])}</div>`);
  if(D.finFig)h+=`<div id="qof" class="clay" style="display:none;width:${this.OW}px;height:${this.OW}px">${svgf('0 0 200 200',THERMO_F[D.finFig])}</div>`;
  h+=legendeDiv('qlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{bu:g('qbu'),co:g('qco'),tk:[...L.querySelectorAll('.qtk')],tl:[...L.querySelectorAll('.qtl')],o:O.map((_,i)=>g('qo'+i)),of:g('qof')});g('qlg').textContent=D.legende||'';},
 couleur(P){const S=[[-.5,'#bfe9ff'],[.6,'#7fd4ff'],[1.04,'#5fb0ff'],[1.7,'#ff9a3d'],[3.1,'#ff3b2f'],[4.5,'#ffd24a'],[7.3,'#ffe680']];
  for(let j=1;j<S.length;j++)if(P<=S[j][0])return mix(S[j-1][1],S[j][1],cl((P-S[j-1][0])/(S[j][0]-S[j-1][0])));return S.at(-1)[1];},
 draw(t,bi){
  const OX=this.OX,GY=this.GY,OW=this.OW,P=this.niv(t),top=Math.max(1.5,P/.8),yp=p=>this.CB-Math.max(0,p)/top*(this.CB-this.TT),f=finT();
  // liquide : tremble un peu, déborde de couleur selon la chaleur
  const col=this.couleur(P),yl=yp(P)+(P>0?2*Math.sin(t*9):0);
  this.co.style.background=col;this.co.style.height=Math.max(0,this.CB+40-yl)+'px';this.co.style.transform=`translate(0,${yl}px)`;
  this.bu.style.background=col;this.bu.style.transform=P<0?`scale(${1-.25*cl(-P/.5)})`:'';
  // graduations : chaque palier atteint laisse un trait ; l'échelle se resserre, les anciens libellés trop proches s'effacent
  const k=RB?-1:t>=f?N-1:etape(t),vis=[];
  for(let i=N-1;i>=0;i--){const ok=RB?i==0&&RP>.5:i<k||(i==k&&P>=this.p(O[i].temp)-.02)||(t>=f&&i<=k);const y=yp(this.p(O[i].temp));
   const tk=this.tk[i],tl=this.tl[i];if(!ok||y<this.TT-6){tk.style.display=tl.style.display='none';continue;}
   tk.style.display='block';tk.style.transform=`translate(0,${y-4.5}px)`;
   const libre=vis.every(v=>Math.abs(v-y)>56);tl.style.display=libre?'block':'none';if(libre){vis.push(y);tl.textContent=O[i].grad;tl.style.transform=`translate(${jit(bi,300+i,1)}px,${y-28+jit(bi,330+i,1)}px)`;}}
  // objets : le précédent file à droite, le nouveau tombe et rebondit
  this.o.forEach(e=>e.style.display='none');if(this.of)this.of.style.display='none';
  const put=(e,x,y,sx,sy,j)=>{e.style.display='block';e.style.transformOrigin='50% 100%';e.style.transform=`translate(${x-OW/2+jit(bi,j*7+1,1.2)}px,${y-OW+jit(bi,j*7+2,1.2)}px) rotate(${jit(bi,j*7+3,.5)}deg) scale(${sx},${sy})`;};
  const chute=(e,v,j)=>{const q=cl(v/.3);let y=GY,sx=1,sy=1;if(v<.3)y=lerp(-500,GY,q*q);else[sx,sy]=ecrase(v-.3);put(e,OX,y,sx,sy,j);};
  if(RB){const q1=eio(cl(RP/.4)),q2=cl((RP-.4)/.38),last=this.of||this.o[N-1];if(q1<1)put(last,OX+900*q1,GY,1,1,40);if(q2>0)put(this.o[0],OX,lerp(-500,GY,q2*q2),1,1,0);}
  else if(t>=f&&this.of){const v=t-f,o=eo(cl(v/.3));if(o<1)put(this.o[N-1],OX+900*o,GY,1,1,N-1);chute(this.of,v,40);}
  else{const {k,a,v}=sortie(t,this.A);if(!k){const [sx,sy]=ecrase(t);put(this.o[0],OX,GY,sx,sy,0);}
   else{const o=eo(cl(v/(.3*a)));if(o<1)put(this.o[k-1],OX+900*o,GY,1,1,k-1);chute(this.o[k],v/a,k);}}
  tag('');fleche(0);
 }
};
// ================= scène 19 : pile (des girafes s'empilent jusqu'au sommet de chaque géant) =================
const GIRAFE_T=`<path d="M70 150v10M50 150v10" stroke="#c98a34" stroke-width="7"/><rect x="28" y="96" width="9" height="62" rx="4" fill="#d99a3c"/><rect x="70" y="96" width="9" height="62" rx="4" fill="#d99a3c"/><ellipse cx="54" cy="96" rx="34" ry="17" fill="#f2bf5c"/><rect x="40" y="100" width="9" height="58" rx="4" fill="#f2bf5c"/><rect x="82" y="100" width="9" height="58" rx="4" fill="#f2bf5c"/><path d="M76 90L96 22" stroke="#f2bf5c" stroke-width="17" stroke-linecap="round"/><g fill="#b8732c"><ellipse cx="44" cy="92" rx="7" ry="5"/><ellipse cx="62" cy="88" rx="6" ry="5"/><ellipse cx="54" cy="102" rx="6" ry="4"/><ellipse cx="88" cy="56" rx="4" ry="6"/><ellipse cx="93" cy="36" rx="3.5" ry="5"/></g><ellipse cx="104" cy="14" rx="15" ry="9" fill="#f2bf5c"/><path d="M96 6l-3-6M102 5l1-6" stroke="#b8732c" stroke-width="4" stroke-linecap="round"/><circle cx="102" cy="11" r="2.6" fill="${NOIR}"/>`;
const tuileGirafe=()=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" width="120" height="160">${GIRAFE_T}</svg>`);
const PILE_F={   // vb : [largeur, hauteur] du dessin, posé en bas ; la largeur suit les proportions réelles
 karri:{vb:[110,200],s:`<path d="M50 200V70h10v130z" fill="#d9c7a8"/><path d="M55 120l-22-30M55 100l20-26M55 150l18-18" stroke="#c9b28c" stroke-width="5" stroke-linecap="round"/><g fill="#5f9e4a"><ellipse cx="34" cy="80" rx="26" ry="20"/><ellipse cx="78" cy="70" rx="28" ry="22"/><ellipse cx="56" cy="40" rx="32" ry="26"/><ellipse cx="40" cy="22" rx="18" ry="14"/><ellipse cx="72" cy="20" rx="20" ry="16"/></g><g fill="#7fb85f"><ellipse cx="50" cy="34" rx="12" ry="8"/><ellipse cx="80" cy="62" rx="10" ry="7"/></g>`},
 liberte:{vb:[70,200],s:`<path d="M8 200l6-56h42l6 56z" fill="#b7a58a"/><rect x="12" y="104" width="46" height="44" rx="3" fill="#cdbb9c"/><rect x="16" y="98" width="38" height="10" rx="2" fill="#b7a58a"/><path d="M24 100q-4-34 4-52h14q8 18 4 52z" fill="#5fb59a"/><path d="M40 50q6-16 10-38" stroke="#5fb59a" stroke-width="7" stroke-linecap="round" fill="none"/><rect x="46" y="6" width="9" height="9" rx="2" fill="#4a9a80"/><path d="M50 6q-7-8 0-16q7 8 0 16z" fill="#ffb11f"/><circle cx="35" cy="40" r="8" fill="#5fb59a"/><path d="M27 34l-5-6M31 31l-2-7M35 30v-7M39 31l2-7M43 34l5-6" stroke="#5fb59a" stroke-width="3" stroke-linecap="round"/><rect x="18" y="60" width="8" height="12" rx="2" fill="#4a9a80"/>`},
 hyperion:{vb:[50,200],s:`<rect x="21" y="40" width="8" height="160" fill="#8a4a2a"/><g fill="#2f6b3a"><path d="M25 0L8 40h34z"/><path d="M25 24L4 74h42z"/><path d="M25 56L2 110h46z"/><path d="M25 90L4 140h42z"/></g><g fill="#3f8a4a"><path d="M25 8L16 30h18z"/><path d="M25 66L14 92h22z"/></g>`},
 kheops:{vb:[334,200],s:`<path d="M0 200L167 0l167 200z" fill="#e2c57f"/><path d="M167 0l167 200H190z" fill="#cfae63"/><g stroke="#c4a058" stroke-width="3">${[40,80,120,160].map(y=>`<path d="M${167-y*.835} ${y}H${167+y*.835}"/>`).join('')}</g>`},
 eiffel:{vb:[96,194],x0:52,y0:6,s:REP.eiffel},
 burj:{vb:[44,200],s:`<path d="M22 0v40" stroke="#9aa8ba" stroke-width="3"/><path d="M18 40h8l3 40h4l3 40h4l2 80H4l2-80h4l3-40h4z" fill="#c9d4e2"/><path d="M22 40v160" stroke="#a9b6c8" stroke-width="3"/><g fill="#7fb6e0" opacity=".6"><rect x="16" y="90" width="12" height="6"/><rect x="12" y="140" width="20" height="6"/><rect x="10" y="176" width="24" height="6"/></g>`},
 everest:{vb:[230,200],s:`<path d="M0 200L60 110l20 16L130 0l42 70 16-12 42 142z" fill="#7a7f8e"/><path d="M130 0l42 70-16-4-14 14-14-22-14 18-12-8z" fill="#ffffff"/><path d="M60 110l20 16-10 4-10-8-10 6z" fill="#ffffff"/><path d="M130 0l42 70 16-12 42 142H140z" fill="#5f6474" opacity=".45"/>`},
};
SCENES.pile={
 G:5.5,GY:1180,LX:650,HMAX:700,WMAX:760,
 init(){this.A=rythme();this.G=D.girafe||5.5;
  this.S=O.map(o=>{if(!o.fig)return 100;const f=PILE_F[o.fig],r=f.vb[0]/f.vb[1];return Math.min(100,this.HMAX/o.h,this.WMAX/(o.h*r));});
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tf=t0+.55*a;
   evObj(i,i?t0+.4*a:0,{cs:i?tf:-9,dur:1.0*a,de:i?O[i-1].n:0,...(o.aff||{n:o.n,suf:' GIRAFES'})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:500,g:.3},{t:t0+.47*a,s:'plop',big:.2+.6*i/N,g:.55},{t:tf+1.05*a,s:'note',k:i,g:.26});
    const nb=Math.min(14,o.n-O[i-1].n);for(let j=0;j<nb;j++)SONS.push({t:tf+1.0*a*(j+1)/(nb+1),s:'plop',big:.05,g:.18});
    SONS.push({t:tf,s:'compteur',n:16,f:850,pas:1.0*a/16,g:.1});}
   else SONS.push({t:.02,s:'plop',big:.2,g:.5},{t:.6,s:'note',k:0,g:.26});});
 },
 etat(t){   // s : pixels par mètre ; c : girafes empilées ; ax : position de la pile ; la/lo : repère courant / précédent et leur visibilité
  if(RB)return {s:llog(this.S[N-1],this.S[0],RE),c:llog(O[N-1].n,1,RE),ax:lerp(210,540,eio(cl((RP-.3)/.5))),cur:N-1,cv:1-eio(cl(RP/.35)),dy:0,prev:-1,pv:0};
  const {k,a,v}=sortie(t,this.A);if(!k)return {s:this.S[0],c:1,ax:540,cur:0,cv:0,dy:0,prev:-1,pv:0};
  const z=eio(cl(v/(.4*a))),q=cl((v-.3*a)/(.17*a));
  return {s:llog(this.S[k-1],this.S[k],z),c:lerp(O[k-1].n,O[k].n,cl((v-.55*a)/(1.0*a))),ax:k==1?lerp(540,210,z):210,cur:k,cv:v<.3*a?0:1,dy:v<.47*a?-(1-q*q)*1400:0,sq:v-.47*a,prev:k-1,pv:1-cl((v-.2*a)/(.2*a))};},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:44px;border-radius:22px;background:#c9a86a"></div>`;
  O.forEach((o,i)=>{if(!o.fig)return;const f=PILE_F[o.fig];h+=`<div id="pl${i}" class="clay" style="display:none">${svgf(`${f.x0||0} ${f.y0||0} ${f.vb[0]} ${f.vb[1]}`,f.s)}</div>`;});
  h+=`<div id="pst" style="filter:url(#f-clay) drop-shadow(0 0 7px #fff3c9) drop-shadow(4px 8px 6px rgba(8,8,40,.5));background-image:url('${tuileGirafe()}');background-repeat:repeat-y;background-position:left bottom"></div><div id="pfa" class="clay" style="display:none;background-image:url('${tuileGirafe()}');background-size:100% 100%"></div>`;
  h+=legendeDiv('plg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);Object.assign(this,{l:O.map((_,i)=>g('pl'+i)),st:g('pst'),fa:g('pfa'),lg:g('plg')});},
 draw(t,bi,ev){
  const e=this.etat(t),GY=this.GY,gh=this.G*e.s,gw=gh*.75,n=Math.floor(e.c+1e-6),fr=e.c-n;
  // les repères : le précédent rétrécit avec la caméra puis s'efface, le nouveau tombe et s'écrase
  this.l.forEach(x=>{if(x)x.style.display='none';});
  const montre=(i,op,dy,sq)=>{const el=this.l[i];if(!el||op<=.01)return;const f=PILE_F[O[i].fig],H=O[i].h*e.s,W=H*f.vb[0]/f.vb[1];let [sx,sy]=sq!=null&&sq>=0?ecrase(sq):[1,1];
   el.style.display='block';el.style.opacity=op;el.style.width=W+'px';el.style.height=H+'px';el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${this.LX-W/2+jit(bi,i*7+1,1.2)}px,${GY-H+dy+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.4)}deg) scale(${sx},${sy})`;};
  if(e.prev>=0)montre(e.prev,e.pv,0);
  if(e.cur>0)montre(e.cur,e.cv,e.dy,e.sq);
  // la pile de girafes
  let [sx,sy]=!RB&&e.cur==0?ecrase(t):[1,1];
  const st=this.st,w=Math.max(9,gw),hh=Math.max(1,n*gh);st.style.width=w+'px';st.style.height=hh+'px';
  if(gh>=3){st.style.backgroundImage=`url('${tuileGirafe()}')`;st.style.backgroundSize=`${w}px ${gh}px`;st.style.backgroundColor='transparent';st.style.borderRadius='0';}
  else{st.style.backgroundImage='none';st.style.backgroundColor='#f2bf5c';st.style.borderRadius='3px';}
  st.style.transformOrigin='50% 100%';st.style.transform=`translate(${e.ax-w/2+jit(bi,401,1.2)}px,${GY-hh+jit(bi,402,1)}px) scale(${sx},${sy})`;
  // une girafe qui tombe sur le haut de la pile pendant qu'elle grandit
  const fa=this.fa;if(fr>.02&&gh>=8&&!RB){const y=GY-hh-gh-(1-fr)*(1-fr)*gh*3;fa.style.display='block';fa.style.width=gw+'px';fa.style.height=gh+'px';fa.style.transform=`translate(${e.ax-gw/2}px,${y}px)`;}else fa.style.display='none';
  const ix=ev.fin?-1:ev.i;this.lg.textContent=ix>=0?(O[ix].precis||''):(D.finPrecis||'');
  tag('');fleche(0);
 }
};
// ================= scène 20 : coeur (un cœur bat au vrai rythme de chaque animal, le moniteur trace les battements) =================
const COEUR_F={   // vb : cadre du dessin, posé en bas, regarde vers la droite
 baleine:{vb:'0 0 200 130',s:`<g transform="translate(200 4) scale(-1 1)">${FIG.baleine()}</g>`},
 elephant:{vb:'0 0 200 140',s:miroir(ANI.elephant).replace('translate(240 0)','translate(200 0)')},
 humain:{vb:'40 0 130 140',s:ANI.humain},
 chien:{vb:'0 0 200 140',s:miroir(ANI.chien).replace('translate(240 0)','translate(200 0)')},
 chat:{vb:'0 0 200 140',s:`<path d="M30 92q-30-10-20-60" fill="none" stroke="#e08a3c" stroke-width="12" stroke-linecap="round"/><rect x="50" y="104" width="14" height="34" rx="6" fill="#c97a30"/><rect x="118" y="104" width="14" height="34" rx="6" fill="#c97a30"/><ellipse cx="96" cy="96" rx="62" ry="30" fill="#f0a04a"/><rect x="70" y="106" width="14" height="32" rx="6" fill="#f0a04a"/><rect x="134" y="106" width="14" height="32" rx="6" fill="#f0a04a"/><path d="M70 82h10M90 76h10M110 82h10" stroke="#c97a30" stroke-width="6" stroke-linecap="round"/><circle cx="156" cy="64" r="30" fill="#f0a04a"/><path d="M134 46l-2-30 20 16zM176 44l6-28-22 14z" fill="#f0a04a"/><path d="M138 40l0-14 9 9zM172 38l3-14-10 8z" fill="#ffc8b0"/><ellipse cx="148" cy="62" rx="4" ry="6" fill="${NOIR}"/><ellipse cx="168" cy="62" rx="4" ry="6" fill="${NOIR}"/><path d="M154 74l4 4 4-4z" fill="#e0606a"/><path d="M168 76h22M168 80l20 6M144 76h-22M144 80l-20 6" stroke="#fff6e3" stroke-width="2"/>`},
 lapin:{vb:'0 0 200 140',s:`<circle cx="36" cy="100" r="14" fill="#ffffff"/><ellipse cx="88" cy="106" rx="54" ry="32" fill="#d8cfc4"/><ellipse cx="62" cy="128" rx="26" ry="10" fill="#c4b9ac"/><ellipse cx="130" cy="132" rx="12" ry="7" fill="#c4b9ac"/><circle cx="146" cy="84" r="28" fill="#e2d9ce"/><ellipse cx="128" cy="34" rx="10" ry="32" fill="#e2d9ce" transform="rotate(-14 128 34)"/><ellipse cx="128" cy="36" rx="5" ry="24" fill="#f4b6c4" transform="rotate(-14 128 36)"/><ellipse cx="150" cy="30" rx="10" ry="32" fill="#d8cfc4" transform="rotate(10 150 30)"/><circle cx="154" cy="80" r="5" fill="${NOIR}"/><circle cx="172" cy="92" r="5" fill="#f08aa0"/>`},
 souris:{vb:'0 30 200 110',s:miroir(ANI.souris).replace('translate(240 0)','translate(200 0)')},
 colibri:{vb:'0 0 240 200',s:TFIG.colibri.s.replace(/id="tw(\d)"/g,'class="ctw$1"')},
 musaraigne:{vb:'0 20 200 120',s:`<path d="M44 118q-30 6-40-10" fill="none" stroke="#8a7a6e" stroke-width="7" stroke-linecap="round"/><ellipse cx="96" cy="108" rx="56" ry="28" fill="#8f8076"/><ellipse cx="98" cy="122" rx="44" ry="10" fill="#b8aca2"/><path d="M140 92q30 4 56 20q-30 8-52 6z" fill="#a39488"/><circle cx="194" cy="112" r="5" fill="#e0909a"/><circle cx="146" cy="96" r="4" fill="${NOIR}"/><circle cx="130" cy="86" r="8" fill="#b8aca2"/><ellipse cx="80" cy="134" rx="10" ry="5" fill="#e0b8b0"/><ellipse cx="124" cy="134" rx="10" ry="5" fill="#e0b8b0"/><path d="M180 108l14-8M180 112l16 0" stroke="#5a4e46" stroke-width="1.5"/>`},
};
const COEUR=`<path d="M100 186C40 140 6 104 6 64C6 32 30 10 58 10C78 10 92 22 100 38C108 22 122 10 142 10C170 10 194 32 194 64C194 104 160 140 100 186Z" fill="#e0303a"/><path d="M40 44q8-18 28-18" stroke="#ff8a8a" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="146" cy="58" rx="14" ry="9" fill="#ff6a6a" opacity=".6"/>`;
SCENES.coeur={
 X0:90,X1:990,Y0:500,MH:220,HX:270,HY:960,HS:320,AX:760,GY:1180,AW:540,AH:380,FW:4,
 init(){this.A=rythme();
  this.P=O.map(o=>60/o.bpm*V);   // intervalle entre deux battements, en temps de scène
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.35*a:0,{cs:i?t0+.4*a:-9,dur:.9*a,...(o.aff||{n:o.bpm})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:700,g:.3},{t:t0+.3*a,s:'plop',big:.1+.5*i/N,g:.4},{t:t0+1.3*a,s:'note',k:i,g:.22});
   else SONS.push({t:.6,s:'note',k:0,g:.22});});
  for(const b of this.battements(0,TR-.05)){const r=O[b.i].bpm;
   if(r<=160)SONS.push({t:b.t,s:'plop',big:.45,g:.42},{t:b.t+Math.min(.13,this.P[b.i]*.3),s:'plop',big:.3,g:.25});
   else SONS.push({t:b.t,s:'toc',f:520+r*.2,g:r>600?.09:.16});}
 },
 battements(t0,t1){   // instants des battements (temps de scène) entre t0 et t1 ; chaque animal bat depuis son arrivée
  const out=[];for(let i=0;i<N;i++){const a=i?T[i]:0,b=i<N-1?T[i+1]:1e9,P=this.P[i];
   const j0=Math.max(0,Math.ceil((Math.max(a,t0)-a)/P-1e-9));for(let j=j0;;j++){const tb=a+j*P;if(tb>Math.min(b,t1)+1e-9||tb>=b)break;out.push({t:tb,i});}}
  return out;},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:40px;border-radius:20px;background:#5a6a8a"></div>`;
  let grid='';for(let x=40;x<960;x+=60)grid+=`<path d="M${x} 0V${this.MH+40}" stroke="#1f4a3a" stroke-width="2"/>`;for(let y=20;y<this.MH+40;y+=50)grid+=`<path d="M0 ${y}H960" stroke="#1f4a3a" stroke-width="2"/>`;
  h+=`<div class="clay" style="left:${this.X0-30}px;top:${this.Y0-20}px;width:960px;height:${this.MH+40}px"><svg width="960" height="${this.MH+40}" style="display:block"><rect width="960" height="${this.MH+40}" rx="26" fill="#10241c"/>${grid}<rect width="960" height="${this.MH+40}" rx="26" fill="none" stroke="#3b3550" stroke-width="14"/></svg></div>`;
  h+=`<svg id="ctr" width="1080" height="1920" style="position:absolute;left:0;top:0"><path id="ctp" fill="none" stroke="#6dff9a" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0 0 8px #6dff9a)"/><circle id="ctd" r="11" fill="#d8ffe4" style="filter:drop-shadow(0 0 10px #6dff9a)"/></svg>`;
  h+=`<div id="cpr" class="ln" style="left:${this.X0+4}px;top:${this.Y0-6}px;font-size:38px;color:#6dff9a;background:rgba(16,36,28,.92);padding:2px 14px;border-radius:14px"></div>`;
  h+=`<div id="cco" class="clay" style="width:${this.HS}px;height:${this.HS*.95}px;filter:url(#f-clay) drop-shadow(0 0 30px #ff3b3b88) drop-shadow(8px 16px 10px rgba(8,8,40,.5))">${svgf('0 0 200 190',COEUR)}</div>`;
  O.forEach((o,i)=>{const f=COEUR_F[o.fig];h+=`<div id="ca${i}" class="clay" style="display:none;width:${this.AW}px;height:${this.AH}px"><svg viewBox="${f.vb}" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" style="overflow:visible;display:block">${f.s}</svg></div>`;});
  h+=legendeDiv('clg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{tp:g('ctp'),td:g('ctd'),pr:g('cpr'),co:g('cco'),a:O.map((_,i)=>g('ca'+i))});g('clg').textContent=D.legende||'';},
 trace(t){   // chemin du moniteur à l'instant t (fenêtre de 6 s réelles)
  const W=this.FW*V,X0=this.X0,X1=this.X1,yb=this.Y0+this.MH*.62,bs=this.battements(t-W,t),px=(X1-X0)/W;
  let d=`M${X0} ${yb}`;
  bs.forEach((b,j)=>{const x=X1-(t-b.t)*px,sp=this.P[b.i]*px,w=Math.min(36,sp*.85);
   if(x-w*.5<X0)return;d+=`L${(x-w*.5).toFixed(1)} ${yb}L${(x-w*.28).toFixed(1)} ${yb+16}L${(x-w*.08).toFixed(1)} ${yb-118}L${(x+w*.16).toFixed(1)} ${yb+38}L${(x+w*.4).toFixed(1)} ${yb}`;});
  return d+`L${X1} ${yb}`;},
 draw(t,bi,ev){
  const AX=this.AX,GY=this.GY,AW=this.AW,AH=this.AH;
  // moniteur
  let op=1,tt=t;if(RB){if(RP<.45){op=1-RP/.45;}else{tt=0;op=cl((RP-.45)/.4);}}
  this.tp.setAttribute('d',this.trace(tt));this.tp.style.opacity=op;
  const last=this.battements(tt-this.FW*V,tt).pop(),spx=last?this.P[last.i]*(this.X1-this.X0)/(this.FW*V):99;this.tp.setAttribute('stroke-width',Math.max(2.2,Math.min(7,spx*.3)).toFixed(1)),db=last?(tt-last.t)/V:9,yb=this.Y0+this.MH*.62;
  this.td.setAttribute('cx',this.X1);this.td.setAttribute('cy',yb-(db<.05?60:0));this.td.style.opacity=op;
  // cœur : se gonfle à chaque battement ; trop rapide pour l'œil, il vibre
  const P=last?this.P[last.i]/V:9;let pu=Math.exp(-db/.09);if(P<.25)pu=.55+.35*(bi%2);if(RB)pu=lerp(.5,1,RE);
  this.co.style.transformOrigin='50% 55%';this.co.style.transform=`translate(${this.HX-this.HS/2+jit(bi,501,1.2)}px,${this.HY-this.HS*.5+jit(bi,502,1.2)}px) scale(${1+.16*pu})`;
  this.pr.textContent=RB?(O[0].precis||''):ev.fin?(D.finPrecis||''):(O[ev.i].precis||'');this.pr.style.opacity=op;
  // animaux
  this.a.forEach(e=>e.style.display='none');
  const put=(i,x,y,sx,sy)=>{const e=this.a[i];e.style.display='block';e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${x-AW/2+jit(bi,i*7+1,1.2)}px,${y-AH+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.5)}deg) scale(${sx},${sy})`;
   e.querySelectorAll('.ctw1').forEach(w=>w.style.display=bi%2?'none':'');e.querySelectorAll('.ctw2').forEach(w=>w.style.display=bi%2?'':'none');};
  if(RB){const q1=eio(cl(RP/.4)),q2=cl((RP-.4)/.38);if(q1<1)put(N-1,AX+900*q1,GY,1,1);if(q2>0)put(0,AX,lerp(-400,GY,q2*q2),1,1);}
  else{const {k,a,v}=sortie(t,this.A);
   if(!k){const [sx,sy]=ecrase(t);put(0,AX,GY,sx,sy);}
   else{const o=eo(cl(v/(.3*a)));if(o<1)put(k-1,AX+900*o,GY,1,1);const q=cl(v/(.3*a));let y=GY,sx=1,sy=1;if(v<.3*a)y=lerp(-400,GY,q*q);else[sx,sy]=ecrase(v-.3*a);put(k,AX,y,sx,sy);}}
  tag('');fleche(0);
 }
};
// ================= scène 21 : lumiere (un grain de lumière file d'un astre à l'autre, le temps du trajet s'affiche) =================
const astre=(o,k)=>svgObj(o,k);
const LUM_F={   // contenu d'un cadre carré
 lune:()=>astre({look:'lune'},71),terre:()=>astre({look:'terre'},72),neptune:()=>astre({look:'neptune'},73),
 soleil:()=>svgf('0 0 200 200',THERMO_F.soleil),
 proxima:()=>astre({couleur:'#ff6a3d'},74),
 centre:()=>astre({look:'galaxie',couleur:'#ffd27a'},75),
 andromede:()=>astre({look:'galaxie',couleur:'#d99aff'},76),
 voyager:()=>svgf('0 0 200 200',`<path d="M100 110L190 40M100 110l-70 80" stroke="#cfd4dc" stroke-width="6" stroke-linecap="round"/><rect x="84" y="100" width="40" height="34" rx="4" fill="#e3b93e"/><path d="M40 50a62 62 0 0 0 110 40z" fill="#eef1f5"/><path d="M40 50a62 62 0 0 0 110 40" fill="none" stroke="#b9c0cc" stroke-width="6"/><path d="M95 70l30 30" stroke="#8a8f99" stroke-width="5"/><circle cx="125" cy="100" r="7" fill="#8a8f99"/><circle cx="190" cy="40" r="10" fill="#8a8f99"/><circle cx="30" cy="190" r="9" fill="#8a8f99"/>`),
};
SCENES.lumiere={
 TY:840,SX:230,DX:850,FS:330,
 init(){this.A=rythme();
  this.du=O.map((o,i)=>Math.min(1.2,.55+.1*Math.log10(1+o.sec)));   // durée du trajet à l'écran (fraction de a)
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tp=t0+(i?.45*a:0),d=this.du[i]*a;
   evObj(i,i?t0+.4*a:0,{cs:tp,dur:d,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:900,g:.3},{t:t0+.3*a,s:'plop',big:.15,g:.4},{t:t0+.36*a,s:'plop',big:.3,g:.35});
   SONS.push({t:tp,s:'zip',d:d/V,f:500+60*i,g:.4},{t:tp+d,s:'pip',g:.35},{t:tp+d+.05,s:'note',k:i,g:.26});});
 },
 etat(t){if(RB)return {k:-1};const {k,a,v}=sortie(t,this.A),tp=k?.45*a:0,d=this.du[k]*a;return {k,a,v,p:cl((v-tp)/d),arr:v-tp-d};},
 build(L){let h='';for(let j=0;j<40;j++){const r=4+rnd(j,3)*8;h+=`<div class="star lst" style="width:${r}px;height:${r}px"></div>`;}
  h+=`<div id="ltr" style="left:0;top:${this.TY-5}px;width:1080px;height:10px;background:repeating-linear-gradient(90deg,rgba(255,246,227,.55) 0 22px,rgba(0,0,0,0) 22px 44px)"></div>`;
  O.forEach((o,i)=>{if(o.traverse)h+=`<div id="lg${i}" class="clay" style="display:none;width:900px;height:900px;filter:url(#f-clay) drop-shadow(0 0 40px #9fb4ff88)">${astre({look:'galaxie',couleur:'#9fb4ff'},77)}</div>`;
   else h+=`<div id="ls${i}" class="clay" style="display:none;width:${this.FS}px;height:${this.FS}px">${LUM_F[o.de]()}</div><div id="ld${i}" class="clay" style="display:none;width:${this.FS}px;height:${this.FS}px">${LUM_F[o.a]()}</div>`;});
  h+=`<div id="lqu" style="height:34px;border-radius:17px;background:linear-gradient(90deg,rgba(255,240,160,0),rgba(255,240,160,.85))"></div><div id="lph" style="width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#ffffff,#fff3a0 45%,#ffc23d);filter:url(#f-clay) drop-shadow(0 0 26px #ffe14a) drop-shadow(0 0 60px #ffe14a)"></div><div id="lfl" style="width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,250,200,.9),rgba(255,240,160,0) 70%)"></div>`;
  h+=legendeDiv('llg2',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{s:O.map((_,i)=>g('ls'+i)),d:O.map((_,i)=>g('ld'+i)),gx:O.map((_,i)=>g('lg'+i)),ph:g('lph'),qu:g('lqu'),fl:g('lfl'),lg:g('llg2'),tr:g('ltr'),st:[...L.querySelectorAll('.lst')]});},
 paire(i,dx,dy,op,sq,bi){   // place l'astre de départ et celui d'arrivée (ou la galaxie à traverser)
  const FS=this.FS,o=O[i],[sx,sy]=sq>=0?ecrase(sq):[1,1];
  if(o.traverse){const e=this.gx[i];e.style.display='block';e.style.opacity=op;e.style.transform=`translate(${90+dx}px,${this.TY-450+dy}px) rotate(${-20+jit(bi,600,.5)}deg) scale(${sx*.95},${sy*.62})`;return;}
  [[this.s[i],this.SX-dx],[this.d[i],this.DX+dx]].forEach(([e,x],j)=>{e.style.display='block';e.style.opacity=op;e.style.transformOrigin='50% 50%';
   e.style.transform=`translate(${x-FS/2+jit(bi,i*7+j,1.2)}px,${this.TY-FS/2+dy+jit(bi,i*7+3+j,1.2)}px) scale(${sx},${sy})`;});},
 draw(t,bi,ev){
  [...this.s,...this.d,...this.gx].forEach(e=>{if(e)e.style.display='none';});
  const e=this.etat(t);let p=0,cur=0,arr=-1;
  if(RB){const q1=eio(cl(RP/.4)),q2=cl((RP-.4)/.38);if(q1<1)this.paire(N-1,900*q1,0,1-q1,-1,bi);if(q2>0)this.paire(0,(1-q2)*(1-q2)*900,0,q2,-1,bi);cur=0;p=0;}
  else{const {k,a,v}=e;cur=k;p=e.p;arr=e.arr;
   if(!k)this.paire(0,0,0,1,t,bi);
   else{const o=eo(cl(v/(.22*a)));if(o<1)this.paire(k-1,700*o,0,1-o,-1,bi);const q=cl(v/(.3*a));this.paire(k,(1-q)*(1-q)*700,0,Math.min(1,.3+q),v>=.3*a?v-.3*a:-1,bi);}}
  // le grain de lumière et sa traînée
  const o=O[cur],x0=o.traverse?110:this.SX+this.FS*.3,x1=o.traverse?970:this.DX-this.FS*.3,x=lerp(x0,x1,eio(p)),y=this.TY,show=RB?RP>.6:(e.k==0||e.v>.3*e.a);
  this.ph.style.display=show?'block':'none';this.ph.style.transform=`translate(${x-32}px,${y-32}px) scale(${1+.08*Math.sin(t*30)})`;
  const ql=p>0&&p<1&&!RB?Math.min(360,x-x0):0;this.qu.style.display=ql>4?'block':'none';this.qu.style.width=ql+'px';this.qu.style.transform=`translate(${x-ql}px,${y-17}px)`;
  const fl=arr>=0&&arr<.5&&!RB?1-arr/.5:0;this.fl.style.display=fl>0?'block':'none';this.fl.style.opacity=fl;this.fl.style.transform=`translate(${x1-100}px,${y-100}px) scale(${1+arr*2})`;
  this.tr.style.opacity=o.traverse&&!RB?0:1;
  // étoiles du fond qui scintillent
  this.st.forEach((s,j)=>{s.style.opacity=.45+.4*Math.sin(t*3+j*1.7)**2;s.style.transform=`translate(${20+rnd(j,1)*1040}px,${460+rnd(j,2)*700}px)`;});
  const ix=ev.fin?-1:ev.i;this.lg.textContent=ix>=0?(O[ix].precis||''):(D.finPrecis||'');
  tag('');fleche(0);
 }
};
// ================= scène 22 : pluie (un nuage grossit et pleut sur chaque objet : l'eau cachée pour le fabriquer ; la flaque devient un lac) =================
const PLU_F={   // cadre 0 0 200 200, posé en bas (y = 200)
 tomate:`<ellipse cx="100" cy="132" rx="80" ry="66" fill="#e0353a"/><ellipse cx="68" cy="110" rx="20" ry="12" fill="#ff7a6e" opacity=".8" transform="rotate(-24 68 110)"/><path d="M100 70l-34-8 22 16-22 14 30-6 4 22 8-22 28 8-18-16 24-12-30 4z" fill="#3f9a4a"/><rect x="95" y="44" width="10" height="28" rx="5" fill="#2f7a3a"/>`,
 pain:`<path d="M38 198V92Q16 86 18 60Q22 18 100 16Q178 18 182 60Q184 86 162 92V198Z" fill="#b8732c"/><path d="M52 186V84Q34 78 36 62Q40 32 100 30Q160 32 164 62Q166 78 148 84V186Z" fill="#f3dca6"/><g fill="#e2c07e"><ellipse cx="80" cy="70" rx="7" ry="4"/><ellipse cx="120" cy="96" rx="8" ry="5"/><ellipse cx="86" cy="128" rx="6" ry="4"/><ellipse cx="128" cy="150" rx="7" ry="4"/><ellipse cx="74" cy="164" rx="5" ry="3"/><ellipse cx="112" cy="58" rx="5" ry="3"/></g>`,
 pomme:`<path d="M100 68C60 44 20 72 24 120C28 172 66 202 100 190C134 202 172 172 176 120C180 72 140 44 100 68Z" fill="#d93b3b"/><ellipse cx="62" cy="104" rx="14" ry="24" fill="#f07a6e" opacity=".75" transform="rotate(20 62 104)"/><path d="M100 70Q98 42 108 26" stroke="#6e4526" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M108 40Q134 16 156 30Q134 56 108 40Z" fill="#4fb56c"/>`,
 cafe:`<path d="M74 92q-12-16 0-30t0-30M100 92q-12-16 0-30t0-30M126 92q-12-16 0-30t0-30" stroke="#ffffff" stroke-width="7" fill="none" opacity=".75" stroke-linecap="round"/><ellipse cx="100" cy="186" rx="90" ry="13" fill="#e8dfcf"/><path d="M150 126Q188 124 184 150Q180 172 144 166" fill="none" stroke="#fffaf0" stroke-width="13"/><path d="M38 108H158L148 168Q144 184 126 184H70Q52 184 48 168Z" fill="#fffaf0"/><ellipse cx="98" cy="108" rx="60" ry="11" fill="#6b3a1e"/><path d="M44 134H154" stroke="#e0453a" stroke-width="9"/>`,
 lait:`<path d="M48 28H152L140 196H60Z" fill="#dff3ff" opacity=".4"/><path d="M53 62H147L137 192H63Z" fill="#ffffff"/><ellipse cx="100" cy="62" rx="47" ry="8" fill="#f1f1ee"/><path d="M48 28H152L140 196H60Z" fill="none" stroke="#f4fbff" stroke-width="7" stroke-linejoin="round"/><path d="M68 78L75 178" stroke="#e6edf5" stroke-width="7" stroke-linecap="round"/>`,
 chocolat:`<rect x="30" y="30" width="140" height="166" rx="8" fill="#5a2e16"/>${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${38+c*45}" y="${38+r*46}" width="38" height="38" rx="5" fill="#7d4626"/><rect x="${42+c*45}" y="${42+r*46}" width="30" height="10" rx="4" fill="#94593a"/>`).join('')).join('')}<path d="M24 136l12-9 12 9 12-9 12 9 12-9 12 9 12-9 12 9 12-9 12 9 12-9 12 9v12H24z" fill="#cfd4dc"/><rect x="24" y="146" width="152" height="54" rx="6" fill="#d93b3b"/><path d="M24 168H176" stroke="#f2b93b" stroke-width="7"/>`,
 tshirt:`<path d="M70 26Q100 44 130 26L186 54L166 100L146 90V198H54V90L34 100L14 54Z" fill="#2f80da"/><path d="M70 26Q100 62 130 26" fill="none" stroke="#1f5fa8" stroke-width="9" stroke-linejoin="round"/><path d="M20 66L40 76M180 66L160 76" stroke="#1f5fa8" stroke-width="6" stroke-linecap="round"/><path d="M58 186H142" stroke="#1f5fa8" stroke-width="5" stroke-dasharray="8 6"/>`,
 jean:`<path d="M48 16H152L166 198H112L100 96L88 198H34Z" fill="#3a63a8"/><rect x="48" y="16" width="104" height="20" fill="#2c4f8a"/><path d="M100 36V88" stroke="#f2b93b" stroke-width="4" stroke-dasharray="7 5"/><path d="M56 44Q66 66 86 60M144 44Q134 66 114 60" fill="none" stroke="#f2b93b" stroke-width="4" stroke-dasharray="7 5"/><circle cx="100" cy="26" r="6" fill="#d8b04a"/><path d="M42 186H86M114 186H160" stroke="#2c4f8a" stroke-width="8"/><rect x="62" y="12" width="8" height="28" rx="3" fill="#2c4f8a"/><rect x="130" y="12" width="8" height="28" rx="3" fill="#2c4f8a"/>`,
 boeuf:`<rect x="4" y="182" width="192" height="16" rx="8" fill="#a8744a"/><path d="M20 150Q16 122 48 114Q80 106 100 118Q120 100 154 108Q186 118 182 148Q178 174 140 176Q100 180 58 176Q24 172 20 150Z" fill="#8f2228"/><path d="M20 132Q16 104 48 96Q80 88 100 100Q120 82 154 90Q186 100 182 130Q178 156 140 158Q100 162 58 158Q24 154 20 132Z" fill="#f4ede0"/><path d="M32 130Q30 110 54 106Q82 100 102 112Q122 96 152 102Q172 110 170 130Q166 146 138 148Q100 152 62 148Q34 146 32 130Z" fill="#c8343c"/><path d="M50 124q22-10 44 0t40-6M64 138q20 6 40-2t36 2M118 112q12 6 26 2" fill="none" stroke="#ec8a90" stroke-width="5" stroke-linecap="round"/>`,
};
const PLU_NUAGE=(c1,c2)=>`<svg viewBox="0 0 300 102" width="100%" height="100%" preserveAspectRatio="none" style="display:block;overflow:visible"><g fill="${c1}"><circle cx="70" cy="62" r="40"/><circle cx="128" cy="44" r="44"/><circle cx="188" cy="40" r="40"/><circle cx="238" cy="62" r="34"/><rect x="30" y="56" width="240" height="46" rx="23"/></g><path d="M34 86H266Q270 102 250 102H50Q30 102 34 86Z" fill="${c2}"/><ellipse cx="112" cy="30" rx="22" ry="9" fill="#ffffff" opacity=".45"/></svg>`;
const PLU_BAIN=`<path d="M66 12V3H75" fill="none" stroke="#cfd4dc" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="41" r="4" fill="#c9a86a"/><circle cx="60" cy="41" r="4" fill="#c9a86a"/><path d="M4 14H76Q76 39 57 39H23Q4 39 4 14Z" fill="#fff6e3"/><path d="M9 18H71Q70 33 55 33H25Q10 33 9 18Z" fill="#4fb3ff"/><rect x="2" y="11" width="76" height="7" rx="3.5" fill="#fff6e3"/>`;
SCENES.pluie={
 GY:1150,OX:540,OS:380,CB:720,NR:84,NS:16,
 init(){this.A=rythme();
  const lv=O.map(o=>Math.log10(o.litres)),l0=lv[0],l1=lv[N-1];
  this.q=lv.map(l=>(l-l0)/((l1-l0)||1));
  this.CW=this.q.map(q=>lerp(400,1000,q));   // largeur du nuage
  this.PW=this.q.map(q=>lerp(360,1240,q));   // largeur de la flaque (puis du lac)
  this.cyc=Math.max(1,Math.round(LT/.42));   // chute des gouttes : périodique sur la durée de la vidéo (boucle parfaite)
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,tr=t0+.3*a,dr=.72*a;   // le compteur finit avant la fin de l'averse (couverture : chiffre final)
   evObj(i,i?t0+.28*a:0,{cs:i?tr:-9,dur:dr,de:i?O[i-1].litres:0,...(o.aff||{n:o.litres,pre:'≈ ',suf:' L'})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:600,g:.3},{t:t0+.28*a,s:'plop',big:.15+.45*this.q[i],g:.5},{t:tr,s:'bulles',n:6+Math.round(10*this.q[i]),g:.17},{t:tr,s:'compteur',n:14,f:850,pas:dr/14,g:.1},{t:tr+dr,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.15,g:.5},{t:.05,s:'bulles',n:5,g:.14},{t:.6,s:'note',k:0,g:.26});});
  const f=finT();if(f<1e9)for(let r=0;r<10;r++)SONS.push({t:f+.5+r*.13,s:'plop',big:.05,g:.22});
 },
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY}px;width:1160px;height:52px;border-radius:26px;background:#7a5a3c"></div>`;
  for(let j=0;j<this.NR;j++)h+=`<div class="plr" style="width:11px;height:${40+rnd(j,4)*30}px;border-radius:6px;background:#9fd8ff"></div>`;
  h+=`<div id="plf" class="clay" style="filter:url(#f-clay) drop-shadow(0 6px 6px rgba(8,8,40,.35))"><svg viewBox="0 0 200 40" width="100%" height="100%" preserveAspectRatio="none" style="display:block"><ellipse cx="100" cy="20" rx="100" ry="20" fill="#4fb3ff"/><ellipse cx="100" cy="16" rx="86" ry="13" fill="#7fc8ff"/><ellipse cx="70" cy="12" rx="22" ry="4" fill="#d6f0ff" opacity=".8"/></svg></div>`;
  for(let j=0;j<this.NS;j++)h+=`<div class="pls" style="width:60px;height:16px;border-radius:50%;border:5px solid rgba(214,240,255,.85);box-sizing:border-box"></div>`;
  O.forEach((o,i)=>h+=`<div id="po${i}" class="clay" style="display:none;width:${this.OS}px;height:${this.OS}px">${svgf('0 0 200 200',PLU_F[o.fig])}</div>`);
  h+=`<div id="pnu" class="clay" style="filter:url(#f-clay) drop-shadow(8px 14px 10px rgba(8,8,40,.45))"></div>`;
  let g='';for(let j=0;j<100;j++)g+=`<g class="plb" transform="translate(${(j%10)*88+4} ${Math.floor(j/10)*46})">${PLU_BAIN}</g>`;
  h+=`<div id="pbn" class="clay" style="display:none;left:96px;top:432px;width:880px;height:460px"><svg viewBox="0 0 880 460" width="880" height="460" style="display:block;overflow:visible">${g}</svg></div>`;
  L.innerHTML=h;const G=id=>document.getElementById(id);
  Object.assign(this,{o:O.map((_,i)=>G('po'+i)),nu:G('pnu'),fl:G('plf'),bn:G('pbn'),r:[...L.querySelectorAll('.plr')],sp:[...L.querySelectorAll('.pls')],b:[...L.querySelectorAll('.plb')],nc:-1});},
 nuage(w,c){   // redessine le nuage seulement quand sa teinte change
  const k=Math.round(c*20);if(k!=this.nc){this.nc=k;const q=k/20;this.nu.innerHTML=PLU_NUAGE(mix('#ffffff','#8a92a6',q),mix('#dfe6f0','#5f677c',q));}
  return w;},
 etat(t){   // cw/pw : largeurs nuage/flaque ; tn : teinte ; pl : intensité de la pluie ; cur/prev : objets à l'écran ; fin : bains
  const CW=this.CW,PW=this.PW,q=this.q,f=finT();
  if(RB){const z=RE;return {cw:lerp(CW[N-1],CW[0],z),pw:lerp(PW[N-1],PW[0],z),tn:lerp(q[N-1],q[0],z),pl:.45*cl((RP-.55)/.35),no:cl(RP/.3),bn:1-cl(RP/.25),rb:1};}
  const {k,a,v}=sortie(t,this.A);
  if(!k)return {cw:CW[0],pw:PW[0],tn:q[0],pl:Math.max(.2,.45*(1-cl((t-.9)/.35))),no:1,bn:0,k,a,v};
  const z=back(cl(v/(.35*a))),r=cl((v-.3*a)/(.9*a)),pl=v<.3*a?.15:v<1.2*a?1:Math.max(.2,1-(v-1.2*a)/.35);
  const fin=t>=f?cl((t-f-.3)/.4):0;
  return {cw:lerp(CW[k-1],CW[k],z),pw:lerp(PW[k-1],PW[k],eo(r)),tn:lerp(q[k-1],q[k],cl(v/(.35*a))),pl:pl*(1-fin),no:1-fin,bn:t>=f?1:0,k,a,v};},
 draw(t,bi){
  const e=this.etat(t),GY=this.GY,OX=this.OX,OS=this.OS,CB=this.CB;
  // nuage
  const cw=this.nuage(e.cw,e.tn),ch=cw*.3,bob=6*Math.sin(2*Math.PI*Math.round(LT/2.2)*t/LT);
  const nu=this.nu;nu.style.display=e.no>.01?'block':'none';nu.style.opacity=e.no;nu.style.width=cw+'px';nu.style.height=ch+'px';
  nu.style.transform=`translate(${OX-cw/2+jit(bi,701,1.5)}px,${CB-ch+bob+jit(bi,702,1.5)}px)`;
  // pluie (gouttes périodiques sur la durée totale)
  const nr=Math.round(this.NR*e.pl*(.35+.65*Math.min(1,e.cw/1000))),span=cw-90;
  this.r.forEach((d,j)=>{if(j>=nr){d.style.display='none';return;}const ph=((t*this.cyc/LT+rnd(j,2))%1+1)%1,y=CB-20+ph*(GY-CB+10);
   d.style.display='block';d.style.opacity=Math.min(1,(1-ph)*4)*.9;d.style.transform=`translate(${OX+(rnd(j,1)-.5)*span-ph*18}px,${y}px) rotate(14deg)`;});
  // flaque
  const pw=e.pw,ph=26+pw*.085,fl=this.fl;fl.style.width=pw+'px';fl.style.height=ph+'px';fl.style.transform=`translate(${OX-pw/2+jit(bi,703,1.2)}px,${GY-ph*.55+jit(bi,704,1)}px)`;
  this.sp.forEach((s,j)=>{const P=((t*this.cyc*.8/LT+rnd(j,7))%1+1)%1;if(j>=Math.round(this.NS*e.pl)){s.style.display='none';return;}
   s.style.display='block';s.style.opacity=1-P;s.style.transform=`translate(${OX+(rnd(j,8)-.5)*(pw-120)-30}px,${GY-8+(rnd(j,9)-.5)*ph*.4}px) scale(${.4+P*1.1})`;});
  // objets
  this.o.forEach(x=>x.style.display='none');
  const put=(i,x,y,sx,sy,op)=>{const el=this.o[i];el.style.display='block';el.style.opacity=op;el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${x-OS/2+jit(bi,i*7+1,1.3)}px,${y-OS+jit(bi,i*7+2,1.3)}px) rotate(${jit(bi,i*7+3,.6)}deg) scale(${sx},${sy})`;};
  const Y=GY+12;
  if(e.rb){const q1=eio(cl(RP/.4)),q2=cl((RP-.4)/.38);if(q1<1)put(N-1,OX-900*q1,Y,1,1,1-q1*.5);if(q2>0)put(0,OX,lerp(-420,Y,q2*q2),1,1,1);}
  else if(!e.k){const [sx,sy]=ecrase(t);put(0,OX,Y,sx,sy,1);}
  else{const {k,a,v}=e,o=eo(cl(v/(.25*a)));if(o<1)put(k-1,OX-900*o,Y,1,1,1-o*.5);
   const qq=cl(v/(.28*a));let y=Y,sx=1,sy=1;if(v<.28*a)y=lerp(-420,Y,qq*qq);else[sx,sy]=ecrase(v-.28*a);put(k,OX,y,sx,sy,1);}
  // fin : les bains apparaissent rangée par rangée
  const bn=this.bn,f=finT();
  if(e.bn>0){bn.style.display='block';bn.style.opacity=e.bn;const u=e.rb?99:t-f-.5;
   this.b.forEach((g,j)=>{const r=Math.floor(j/10),w=u-r*.13-(j%10)*.008,s=w<0?0:w<.12?back(w/.12):1;g.style.opacity=s>0?1:0;
    g.setAttribute('transform',`translate(${(j%10)*88+4+40*(1-s)} ${r*46+20*(1-s)}) scale(${Math.max(.001,s)})`);});
   bn.style.transform=`translate(${jit(bi,705,1.2)}px,${jit(bi,706,1.2)}px)`;}
  else bn.style.display='none';
  tag('');fleche(0);
 }
};
// ================= scène 22 : machoire (une grande bouche s'ouvre pour chaque animal, les dents poussent une à une) =================
const MAC_DENT={   // une dent du haut, cadre 0 0 20 25 (pointe en bas)
 carre:'<path d="M2.5 0h15v14q0 9-7.5 9t-7.5-9z" fill="#fffaf0"/><path d="M5.5 2.5v10" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><path d="M17.5 2v12q0 7-5 8.5" fill="none" stroke="#cdbf9f" stroke-width="1.8"/>',
 rape:'<path d="M3 0h14l-7 19z" fill="#ffffff"/>',
 pointe:'<path d="M1.5 0h17q-2.5 13-8.5 24q-6-11-8.5-24z" fill="#fffaf0"/><path d="M5 2q1.5 8 4 14" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M18.5 0q-2.5 13-8.5 24" fill="none" stroke="#cdbf9f" stroke-width="1.7"/>',
};
const MAC_tuile=(f,bas)=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 25" width="20" height="25" preserveAspectRatio="none">${bas?`<g transform="translate(0 25) scale(1 -1)">${MAC_DENT[f]}</g>`:MAC_DENT[f]}</svg>`);
const MAC_spirale=()=>{let d='';for(let k=0;k<=58;k++){const th=k*.2,r=3+k*.64;d+=(k?'L':'M')+(96+r*Math.cos(th)).toFixed(1)+' '+(72+r*Math.sin(th)).toFixed(1);}return d;};
const MAC_F={   // figurines : vb = cadre du dessin, posées en bas
 poule:{vb:'0 0 200 140',s:`<path d="M84 108v24M110 108v24" stroke="#f0a020" stroke-width="7" stroke-linecap="round"/><path d="M74 133h20M100 133h20" stroke="#f0a020" stroke-width="6" stroke-linecap="round"/><path d="M48 78q-30-22-20-60q24 12 36 42z" fill="#e6dcc4"/><ellipse cx="100" cy="82" rx="58" ry="34" fill="#fbf6ea"/><path d="M76 74q26 24 56 4" fill="none" stroke="#e6dcc4" stroke-width="9" stroke-linecap="round"/><circle cx="146" cy="52" r="24" fill="#fbf6ea"/><path d="M130 34q2-18 12-10q6-16 14-4q12-6 10 10z" fill="#e0453a"/><path d="M168 46l22 7-22 8z" fill="#ffb11f"/><path d="M160 62q6 14-5 15q-7-6 0-15z" fill="#e0453a"/><circle cx="153" cy="46" r="4" fill="${NOIR}"/>`},
 lapin:{vb:COEUR_F.lapin.vb,s:COEUR_F.lapin.s},
 chat:{vb:COEUR_F.chat.vb,s:COEUR_F.chat.s},
 toi:{vb:'40 0 130 140',s:ANI.humain.replace('#e8e8ee','#5a3a2a').replace('<path d="M142 88v50" stroke="#8a5a2c" stroke-width="6" stroke-linecap="round"/>','')},
 chien:{vb:'0 0 200 140',s:ANI.chien},
 cochon:{vb:'0 0 200 140',s:`<path d="M38 72q-18-6-14 8q4 12 14 2" fill="none" stroke="#e98fa0" stroke-width="5" stroke-linecap="round"/><rect x="50" y="100" width="18" height="36" rx="7" fill="#e98fa0"/><rect x="118" y="100" width="18" height="36" rx="7" fill="#e98fa0"/><ellipse cx="96" cy="82" rx="62" ry="38" fill="#f6a9b8"/><rect x="68" y="104" width="18" height="34" rx="7" fill="#f6a9b8"/><rect x="136" y="104" width="18" height="34" rx="7" fill="#f6a9b8"/><circle cx="160" cy="66" r="30" fill="#f6a9b8"/><path d="M144 42l-6-26 22 14z" fill="#e98fa0"/><path d="M168 38l12-22 4 28z" fill="#e98fa0"/><ellipse cx="188" cy="74" rx="11" ry="15" fill="#e98fa0"/><circle cx="187" cy="69" r="2.8" fill="#b9606f"/><circle cx="187" cy="79" r="2.8" fill="#b9606f"/><circle cx="166" cy="58" r="4.2" fill="${NOIR}"/><ellipse cx="150" cy="80" rx="8" ry="5" fill="#f28aa0" opacity=".7"/>`},
 crocodile:{vb:'0 40 200 100',s:`<path d="M2 118q40-22 72-20v24q-40 2-72-4z" fill="#4f8a3a"/><rect x="68" y="116" width="15" height="20" rx="6" fill="#4f8a3a"/><rect x="112" y="116" width="15" height="20" rx="6" fill="#4f8a3a"/><ellipse cx="98" cy="108" rx="46" ry="21" fill="#5f9a46"/><ellipse cx="98" cy="120" rx="38" ry="8" fill="#a8cf7a"/><path d="M60 92l6-9 6 9 6-9 6 9 6-9 6 9 6-9 6 9" fill="none" stroke="#3f7a2e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M126 96q40-8 70 4q5 8-2 13q-34 8-68 4z" fill="#5f9a46"/><path d="M132 112q30 4 62-2" stroke="#2f5a22" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M146 113l3 5 3-5M164 112l3 5 3-5M180 111l3 5 3-5" fill="#fff6e3"/><circle cx="136" cy="88" r="10" fill="#5f9a46"/><circle cx="138" cy="86" r="4" fill="${NOIR}"/><circle cx="190" cy="99" r="2.6" fill="#2f5a22"/>`},
 dauphin:{vb:'0 0 200 140',s:`<path d="M0 134q20-10 40 0t40 0" stroke="#bfe3ff" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#bfe3ff"><circle cx="30" cy="120" r="6"/><circle cx="50" cy="114" r="4"/><circle cx="14" cy="114" r="4"/></g><g transform="rotate(-16 100 80)"><path d="M34 86l-30-22 10 24-10 20z" fill="#6f9fcf"/><path d="M96 54q4-26 26-34q-4 18 0 36z" fill="#6f9fcf"/><path d="M28 90q30-38 92-40q34-2 48 12q10 4 14 14q-2 12-20 16q-40 14-90 10q-30-2-44-12z" fill="#8fc1e8"/><circle cx="156" cy="70" r="24" fill="#8fc1e8"/><path d="M174 78q18-2 24 6q-8 8-26 4z" fill="#8fc1e8"/><path d="M60 98q60 10 118-8q-14 16-50 20q-40 4-68-12z" fill="#eef6fc"/><path d="M112 98q2 22-14 30q-2-16 4-30z" fill="#6f9fcf"/><circle cx="160" cy="66" r="5" fill="${NOIR}"/><circle cx="161.6" cy="64.4" r="1.7" fill="#ffffff"/><path d="M172 88q12 4 25-2" stroke="#4a78a8" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`},
 requin:{vb:'0 10 200 120',s:ANI.requin},
 escargot:{vb:'0 20 200 120',s:`<path d="M8 134q4-18 50-20h106q16-8 18-36q14 0 16 12q2 32-22 44z" fill="#d8b98c"/><path d="M178 82l-8-34M190 84l8-34" stroke="#d8b98c" stroke-width="6" stroke-linecap="round"/><circle cx="170" cy="46" r="7" fill="#d8b98c"/><circle cx="198" cy="48" r="7" fill="#d8b98c"/><circle cx="170" cy="46" r="3.2" fill="${NOIR}"/><circle cx="198" cy="48" r="3.2" fill="${NOIR}"/><path d="M180 104q8 6 14 0" stroke="#8a6a4a" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="96" cy="72" r="46" fill="#c9783a"/><path d="${MAC_spirale()}" fill="none" stroke="#8a4a1e" stroke-width="6" stroke-linecap="round"/><ellipse cx="78" cy="46" rx="14" ry="7" fill="#e3a06a" opacity=".7"/>`},
};
const MAC_LW=640,MAC_HM=152;   // largeur d'une rangée, hauteur réservée aux dents d'une mâchoire
function MAC_dispo(m){   // m dents sur une mâchoire → rangées r de c dents de largeur w
 if(m<=0)return {m:0,r:0,c:1,w:0,h:0};
 const ok=rr=>rr*Math.min(40,MAC_LW/Math.ceil(m/rr))*1.25<=MAC_HM;
 let r=Math.max(1,Math.ceil(m/36));if(!ok(r)){r=1;while(ok(r+1))r++;}
 const c=Math.ceil(m/r),w=Math.min(40,MAC_LW/c);return {m,r,c,w,h:w*1.25};}
SCENES.machoire={
 MX:110,MY:466,MW:860,MH:480,CW:800,AX:540,AY:1218,AW:520,AH:290,RM:40,
 init(){this.A=rythme();
  const st=this.ST=O.map((o,i)=>({t:i?T[i]:0,a:i?this.A[i]:1,n:o.n||0,f:i,dent:o.dent||'pointe',levre:o.levre||'#e8908a'}));
  if(FT.length&&D.finFig!=null){const o=O[D.finFig];st.push({t:FT[0],a:1,n:D.finN||0,f:D.finFig,dent:o.dent||'carre',levre:o.levre||'#e8908a',fin:1});}
  st.forEach((s,i)=>{s.L=[MAC_dispo(Math.ceil(s.n/2)),MAC_dispo(Math.floor(s.n/2))];s.cs=i?s.t+.47*s.a:.15;s.du=i?Math.max(.45,.85*s.a):.6;});
  O.forEach((o,i)=>{const s=st[i];evObj(i,i?s.cs+.08:0,{cs:s.cs,dur:s.du,n:s.n,de:0,suf:' DENTS',...(o.aff||{})});});
  st.forEach((s,i)=>{const a=s.a,nb=Math.max(4,Math.min(16,Math.round(s.n/3)));
   if(i)SONS.push({t:s.t,s:'whoosh',d:.3*a/V,fc:800,g:.3},{t:s.t+.25*a,s:'toc',f:240,g:.5},{t:s.t+.27*a,s:'plop',big:.05,g:.25},{t:s.t+.45*a,s:'plop',big:.2+.5*i/N,g:.5});
   else SONS.push({t:.02,s:'plop',big:.2,g:.5});
   if(s.n>0)SONS.push({t:s.cs,s:'compteur',n:nb,f:900,pas:s.du/nb,g:.13});
   if(!s.fin)SONS.push({t:s.cs+s.du+.02,s:'note',k:i,g:.26});});
 },
 build(L){const g=id=>document.getElementById(id);
  let h=`<div id="mac_m" style="width:${this.MW}px;height:${this.MH}px;filter:url(#f-clay) drop-shadow(8px 16px 10px rgba(8,8,40,.5))">
   <div id="mac_l" style="position:absolute;left:0;width:${this.MW}px"></div>
   <div id="mac_c" style="position:absolute;left:${(this.MW-this.CW)/2}px;width:${this.CW}px;overflow:hidden;background:#5b1626">
    <div id="mac_tg" style="position:absolute;left:190px;width:420px;height:220px;border-radius:50%;background:#e0607a"></div>
    <div id="mac_dh" style="position:absolute;left:0;top:26px;width:${this.CW}px;height:${MAC_HM}px;transform-origin:50% 0"></div>
    <div id="mac_db" style="position:absolute;left:0;width:${this.CW}px;height:${MAC_HM}px;transform-origin:50% 100%"></div>
    <div id="mac_gh" style="position:absolute;left:0;top:0;width:${this.CW}px;height:30px;border-radius:0 0 18px 18px;background:#f2879b"></div>
    <div id="mac_gb" style="position:absolute;left:0;width:${this.CW}px;height:30px;border-radius:18px 18px 0 0;background:#f2879b"></div>
   </div></div>`;
  const st=this.ST;st.forEach((s,i)=>{if(s.fin)return;const f=MAC_F[O[i].fig];h+=`<div id="mac_a${i}" class="clay" style="display:none;width:${this.AW}px;height:${this.AH}px"><svg viewBox="${f.vb}" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" style="overflow:visible;display:block">${f.s}</svg></div>`;});
  h+=legendeDiv('mac_lg',418);
  L.innerHTML=h;
  const row=()=>'<div style="position:absolute;display:none;background-repeat:repeat-x"></div>';
  g('mac_dh').innerHTML=row().repeat(this.RM);g('mac_db').innerHTML=row().repeat(this.RM);
  Object.assign(this,{m:g('mac_m'),l:g('mac_l'),c:g('mac_c'),tg:g('mac_tg'),dh:g('mac_dh'),db:g('mac_db'),gb:g('mac_gb'),lg:g('mac_lg'),
   a:O.map((_,i)=>g('mac_a'+i)),rh:[...g('mac_dh').children],rb:[...g('mac_db').children],tu:{}});
  for(const f in MAC_DENT)this.tu[f]=[MAC_tuile(f,0),MAC_tuile(f,1)];},
 dents(s,q,sc){   // dents de l'étape s : q = part déjà poussée (0 à 1), sc = rentrée dans la gencive
  [[this.rh,s?s.L[0]:null,0],[this.rb,s?s.L[1]:null,1]].forEach(([rows,L,bas])=>{
   const vis=L?Math.floor(L.m*q+1e-6):0;
   rows.forEach((e,j)=>{const nb=L&&j<L.r?Math.max(0,Math.min(L.c,L.m-j*L.c,vis-j*L.c)):0;
    if(!nb){e.style.display='none';return;}
    e.style.display='block';e.style.width=nb*L.w+'px';e.style.height=L.h+'px';e.style.left=(this.CW-L.c*L.w)/2+'px';
    e.style.top=(bas?MAC_HM-(j+1)*L.h:j*L.h)+'px';e.style.backgroundImage=`url('${this.tu[s.dent][bas]}')`;e.style.backgroundSize=`${L.w}px ${L.h}px`;e.style.opacity=j?.86:1;});});
  this.dh.style.transform=`scaleY(${sc})`;this.db.style.transform=`scaleY(${sc})`;},
 draw(t,bi,ev){
  const ST=this.ST,A=this.a,AX=this.AX,AY=this.AY,AW=this.AW,AH=this.AH;
  const pq=t=>eo(cl(t));
  A.forEach(e=>{if(e)e.style.display='none';});
  const put=(i,dx,dy,sx,sy)=>{const e=A[i];if(!e)return;e.style.display='block';e.style.transformOrigin='50% 100%';
   e.style.transform=`translate(${AX-AW/2+dx+jit(bi,i*7+1,1.2)}px,${AY-AH+dy+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.6)}deg) scale(${sx},${sy})`;};
  const sort=(i,q)=>{if(q<1)put(i,-760*eio(q),-130*Math.sin(Math.PI*q),1,1);};            // l'animal précédent s'en va en sautant
  const entre=(i,q)=>put(i,760*(1-q),-150*Math.sin(Math.PI*q),1,1);                         // le suivant arrive en sautant
  let open=1,s=ST[0],q=1,sc=1,lv=ST[0].levre;
  if(RB){const P=RP,last=ST[ST.length-1];
   sc=1-cl(P/.15);open=P<.1?1:P<.3?1-eio((P-.1)/.2):P<.6?0:eio(cl((P-.6)/.28));
   if(P<.3){s=last;lv=last.levre;}else{s=ST[0];q=pq((0-s.cs)/s.du);sc=1;lv=ST[0].levre;}
   sort(last.f,cl(P/.4));const qi=cl((P-.5)/.5);if(qi>0)entre(0,qi);}
  else{let k=0;for(let i=1;i<ST.length;i++)if(t>=ST[i].t)k=i;
   const S=ST[k],a=S.a,v=t-S.t;
   if(!k){const [sx,sy]=ecrase(t);put(0,0,0,sx,sy);q=pq((t-S.cs)/S.du);}
   else{const p=ST[k-1];
    open=v<.08*a?1:v<.25*a?1-eio((v-.08*a)/(.17*a)):v<.45*a?0:eio(cl((v-.45*a)/(.15*a)));
    if(v<.25*a){s=p;q=1;sc=1-cl(v/(.15*a));lv=p.levre;}else{s=S;q=pq((t-S.cs)/S.du);lv=S.levre;}
    if(p.f!==S.f)sort(p.f,cl(v/(.3*a)));
    const qi=cl((v-.08*a)/(.37*a));if(p.f===S.f||qi>=1){const [sx,sy]=ecrase(v-.45*a);put(S.f,0,0,sx,sy);}else if(qi>0)entre(S.f,qi);}}
  // la bouche : respire un peu, s'ouvre et se ferme
  open*=1+.02*Math.sin(2*Math.PI*Math.round(LT/1.3)*t/LT);
  const Hc=40+350*open,Hl=Hc+56,MH=this.MH;
  this.m.style.transform=`translate(${this.MX+jit(bi,701,1.2)}px,${this.MY+jit(bi,702,1.2)}px) rotate(${jit(bi,703,.3)}deg)`;
  Object.assign(this.l.style,{top:(MH-Hl)/2+'px',height:Hl+'px',background:lv,borderRadius:`180px/${Hl/2}px`});
  Object.assign(this.c.style,{top:(MH-Hc)/2+'px',height:Hc+'px',borderRadius:`140px/${Math.min(190,Hc/2)}px`});
  this.gb.style.top=Hc-30+'px';this.db.style.top=Hc-26-MAC_HM+'px';this.tg.style.top=Hc-84+'px';
  this.dents(s,q,sc);
  const ix=RB?(RP>.45?0:-1):ev.fin?-1:ev.i;this.lg.textContent=ix>=0?(O[ix].precis||''):(D.finPrecis||'');
  tag('');fleche(0);
 }
};
// ================= scène 22 : pousse (une journée en accéléré : le soleil puis la lune passent, l'objet pousse le long d'une toise) =================
const POU_tuile=(w,h,s)=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`);
// b : socle (cadre bw × bh, posé au sol) ; (sx, sy) : point d'où sort la pousse ; tige : largeur sw et couleur sc, ou motif t (tw × th, ancré en bas) ; p : bout (cadre pw × ph) posé sur la tige ; mer : sous l'eau
const POU_F={
 pied:{bw:360,bh:200,sx:120,sy:34,sw:50,sc:'#fff4e6',pw:50,ph:20,p:`<path d="M0 20Q0 0 25 0Q50 0 50 20z" fill="#fff4e6"/>`,
  b:`<path d="M36 200Q24 130 60 106L320 104Q352 118 344 200Z" fill="#f2c29b"/><ellipse cx="120" cy="82" rx="50" ry="62" fill="#f2c29b"/><ellipse cx="196" cy="100" rx="30" ry="38" fill="#eeb98f"/><ellipse cx="252" cy="108" rx="26" ry="32" fill="#eeb98f"/><ellipse cx="298" cy="118" rx="22" ry="27" fill="#eeb98f"/><ellipse cx="334" cy="132" rx="18" ry="22" fill="#eeb98f"/><path d="M94 40Q120 26 146 40L143 68Q120 76 97 68Z" fill="#f9dcd2"/><g fill="#f9dcd2"><ellipse cx="196" cy="76" rx="14" ry="10"/><ellipse cx="252" cy="86" rx="12" ry="9"/><ellipse cx="298" cy="98" rx="10" ry="8"/><ellipse cx="334" cy="115" rx="8" ry="7"/></g><path d="M80 170q40 10 80 0" stroke="#d99a74" stroke-width="6" fill="none" stroke-linecap="round"/>`},
 main:{bw:300,bh:230,sx:150,sy:34,sw:40,sc:'#fff4e6',pw:40,ph:16,p:`<path d="M0 16Q0 0 20 0Q40 0 40 16z" fill="#fff4e6"/>`,
  b:`<rect x="70" y="198" width="160" height="32" rx="8" fill="#5b7fd0"/><rect x="64" y="112" width="172" height="100" rx="44" fill="#f2c29b"/><rect x="122" y="22" width="56" height="130" rx="28" fill="#f2c29b"/><path d="M84 140q36-8 70 2M84 172q34-8 64 2" stroke="#d99a74" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="76" cy="150" rx="24" ry="42" fill="#eeb98f" transform="rotate(-20 76 150)"/><path d="M130 38Q150 26 170 38L167 62Q150 68 133 62Z" fill="#f9dcd2"/>`},
 cheveu:{k:.84,bw:300,bh:240,sx:150,sy:36,sw:14,sc:'#5a3a2a',pw:44,ph:34,p:`<path d="M22 34Q22 8 34 6Q44 8 38 20" stroke="#5a3a2a" stroke-width="14" fill="none" stroke-linecap="round"/>`,
  b:`<path d="M40 240Q40 186 150 182Q260 186 260 240Z" fill="#4fb56c"/><rect x="128" y="160" width="44" height="34" fill="#eeb98f"/><ellipse cx="72" cy="116" rx="11" ry="17" fill="#eeb98f"/><ellipse cx="228" cy="116" rx="11" ry="17" fill="#eeb98f"/><circle cx="150" cy="110" r="78" fill="#f2c29b"/><path d="M72 104Q70 28 150 30Q230 28 228 104Q214 70 186 64Q150 56 114 64Q86 70 72 104Z" fill="#5a3a2a"/><circle cx="124" cy="118" r="7" fill="${NOIR}"/><circle cx="176" cy="118" r="7" fill="${NOIR}"/><path d="M130 146q20 14 40 0" stroke="#b5553a" stroke-width="6" fill="none" stroke-linecap="round"/>`},
 corail:{bw:320,bh:170,sx:160,sy:96,mer:1,tw:42,th:44,t:`<rect width="42" height="44" fill="#ff8a6a"/><circle cx="12" cy="12" r="5" fill="#ffd0bf"/><circle cx="30" cy="34" r="5" fill="#ffd0bf"/>`,pw:42,ph:26,p:`<path d="M0 26Q0 0 21 0Q42 0 42 26z" fill="#ff8a6a"/><circle cx="21" cy="11" r="5" fill="#ffd0bf"/>`,
  b:`<path d="M60 112Q48 70 70 46" stroke="#ff9a7a" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M252 114Q266 80 248 56" stroke="#ffb08f" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M104 106Q92 86 106 70" stroke="#ffb08f" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M10 170Q20 110 90 104Q160 90 230 106Q300 112 310 170Z" fill="#7d8698"/><ellipse cx="160" cy="100" rx="40" ry="15" fill="#e8735a"/><path d="M196 154l12-16 12 16z" fill="#f3e2b3"/><circle cx="70" cy="150" r="9" fill="#9aa2b0"/>`},
 cerf:{k:.8,bw:320,bh:236,sx:156,sy:56,sw:24,sc:'#9a6a40',pw:84,ph:62,p:`<path d="M42 62V30M42 36Q38 12 12 4M42 36Q46 14 70 6" stroke="#9a6a40" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  b:`<path d="M70 236L96 140Q106 112 146 110L176 112L206 236Z" fill="#a8743f"/><ellipse cx="166" cy="104" rx="64" ry="50" fill="#b98250"/><path d="M206 88Q268 92 286 122Q292 144 262 148Q226 150 198 132Z" fill="#b98250"/><ellipse cx="282" cy="126" rx="12" ry="10" fill="${NOIR}"/><ellipse cx="100" cy="80" rx="36" ry="16" fill="#a8743f" transform="rotate(-30 100 80)"/><ellipse cx="100" cy="80" rx="23" ry="8" fill="#e8b8a0" transform="rotate(-30 100 80)"/><circle cx="198" cy="96" r="7" fill="${NOIR}"/><path d="M150 176q24 12 48 8" stroke="#e9d5b0" stroke-width="10" fill="none" stroke-linecap="round"/>`},
 asperge:{bw:300,bh:120,sx:150,sy:62,tw:44,th:40,t:`<rect width="44" height="40" fill="#8fbf55"/><path d="M6 38l9-15 7 15z" fill="#6f9a3f"/><path d="M24 18l9-15 7 15z" fill="#6f9a3f"/>`,pw:44,ph:72,p:`<path d="M0 72Q-2 30 22 0Q46 30 44 72z" fill="#8fbf55"/><path d="M4 62Q8 30 22 8Q14 36 20 64z" fill="#8a5aa6"/><path d="M40 62Q36 30 22 8Q30 36 24 64z" fill="#8a5aa6"/>`,
  b:`<path d="M70 84V46" stroke="#8fbf55" stroke-width="22" stroke-linecap="round"/><path d="M60 50Q70 22 80 50z" fill="#8a5aa6"/><path d="M236 92V66" stroke="#8fbf55" stroke-width="20" stroke-linecap="round"/><path d="M227 70Q236 46 245 70z" fill="#8a5aa6"/><path d="M0 120Q30 62 150 58Q270 62 300 120Z" fill="#6e4526"/><g fill="#8a5a33"><circle cx="60" cy="104" r="10"/><circle cx="120" cy="90" r="8"/><circle cx="200" cy="98" r="11"/><circle cx="256" cy="108" r="7"/></g>`},
 kudzu:{bw:340,bh:140,sx:170,sy:40,tw:120,th:120,t:`<rect x="54" y="0" width="12" height="120" fill="#6b8a2a"/><path d="M60 34L34 28M60 94L86 88" stroke="#6b8a2a" stroke-width="6"/><g fill="#5fae46"><ellipse cx="26" cy="26" rx="24" ry="14" transform="rotate(-20 26 26)"/><ellipse cx="94" cy="86" rx="24" ry="14" transform="rotate(20 94 86)"/></g><g fill="#7cc95e"><ellipse cx="22" cy="12" rx="10" ry="7"/><ellipse cx="98" cy="72" rx="10" ry="7"/></g>`,pw:60,ph:52,p:`<path d="M30 52Q30 22 44 16Q56 14 52 28Q48 36 40 30" stroke="#6b8a2a" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="14" cy="24" rx="17" ry="10" fill="#5fae46" transform="rotate(-30 14 24)"/>`,
  b:`<g fill="#4f9a3a"><ellipse cx="80" cy="104" rx="70" ry="38"/><ellipse cx="260" cy="104" rx="74" ry="40"/><ellipse cx="170" cy="80" rx="80" ry="46"/></g><g fill="#5fae46"><ellipse cx="110" cy="70" rx="30" ry="16" transform="rotate(-20 110 70)"/><ellipse cx="230" cy="68" rx="30" ry="16" transform="rotate(20 230 68)"/><ellipse cx="60" cy="96" rx="26" ry="14"/><ellipse cx="290" cy="92" rx="26" ry="14"/><ellipse cx="176" cy="104" rx="30" ry="15"/></g><rect x="0" y="128" width="340" height="12" rx="6" fill="#3f7a2e"/>`},
 kelp:{bw:320,bh:130,sx:160,sy:66,mer:1,tw:140,th:140,t:`<rect x="63" y="0" width="14" height="140" fill="#9a8a30"/><g fill="#b39a3a"><path d="M66 30Q30 8 4 28Q30 46 66 40z"/><path d="M74 100Q110 78 136 98Q110 116 74 110z"/></g><circle cx="60" cy="36" r="9" fill="#d2b84e"/><circle cx="80" cy="106" r="9" fill="#d2b84e"/>`,pw:50,ph:64,p:`<path d="M25 64Q2 32 25 0Q48 32 25 64z" fill="#b39a3a"/><path d="M25 58V12" stroke="#9a8a30" stroke-width="5"/>`,
  b:`<path d="M20 130Q30 82 110 78Q200 66 290 86Q312 100 300 130Z" fill="#6f7686"/><path d="M140 84q20-26 40 0M130 92q30-36 60 0" stroke="#8a7a2a" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="70" cy="110" r="10" fill="#8a93a6"/><circle cx="250" cy="112" r="8" fill="#8a93a6"/>`},
 bambou:{bw:340,bh:120,sx:170,sy:70,tw:60,th:84,t:`<rect width="60" height="84" fill="#6fae4a"/><rect x="0" y="0" width="60" height="10" rx="5" fill="#4f8a32"/><rect x="12" y="18" width="8" height="58" rx="4" fill="#8fcf6a"/>`,pw:60,ph:96,p:`<path d="M30 40Q62 18 96 26Q64 44 34 44z" fill="#5fae46"/><path d="M30 64Q0 44 -30 52Q2 66 28 68z" fill="#4f9a3a"/><path d="M6 96Q10 44 30 0Q50 44 54 96z" fill="#9aae55"/><path d="M30 6Q24 50 26 92" stroke="#7a8e40" stroke-width="5" fill="none"/>`,
  b:`<rect x="60" y="54" width="34" height="56" rx="8" fill="#7fbf55"/><rect x="60" y="54" width="34" height="8" rx="4" fill="#4f8a32"/><rect x="250" y="70" width="30" height="40" rx="8" fill="#7fbf55"/><path d="M0 120Q20 74 170 66Q320 74 340 120Z" fill="#5a7a3a"/><g stroke="#7fb04a" stroke-width="7" stroke-linecap="round" fill="none"><path d="M40 100l-8-22M48 100l6-24M300 104l-6-22M308 104l8-20M150 80l-4-16M190 80l4-16"/></g>`},
};
const POU_LUNE=`<path d="M70 6A64 64 0 1 0 128 96A52 52 0 1 1 70 6Z" fill="#f3efd8"/><g fill="#d8d2b4"><circle cx="54" cy="96" r="10"/><circle cx="74" cy="126" r="7"/><circle cx="40" cy="62" r="6"/></g>`;
const POU_NUAGE=`<g fill="#ffffff"><circle cx="60" cy="60" r="34"/><circle cx="104" cy="44" r="42"/><circle cx="148" cy="62" r="30"/><rect x="30" y="58" width="150" height="36" rx="18"/></g>`;
SCENES.pousse={
 OX:640,GY:1170,G:420,RX:150,CW:440,SUN:170,
 init(){this.A=rythme();
  this.F=O.map(o=>{const f=POU_F[o.fig],k=f.k||1;return {...f,VH:f.bh,BW:f.bw*k,bh:f.bh*k,sx:f.sx*k,sy:f.sy*k};});
  this.Y0=this.F.map(f=>this.GY+6-f.bh+f.sy-10-f.ph);   // haut du bout avant la pousse = zéro de la toise
  this.C=O.map((o,i)=>{const a=i?this.A[i]:this.A[0];return {cs:i?.32*a:.12,c:1.05*a};});
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,cs=t0+this.C[i].cs,c=this.C[i].c;
   evObj(i,i?t0+.3*a:0,{cs,dur:c,...(o.aff||{n:o.g})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.3*a/V,fc:500,g:.3},{t:t0+.3*a,s:'plop',big:.15+.5*i/N,g:.5});
   else SONS.push({t:.02,s:'plop',big:.15,g:.5});
   SONS.push({t:cs,s:'zip',d:c/V,f:240+35*i,g:.32},{t:cs,s:'compteur',n:12,f:900,pas:c/12,g:.09},{t:cs+c,s:'pip',g:.3},{t:cs+c+.04,s:'note',k:i,g:.26});});
  SONS.push({t:TR,s:'whoosh',d:.4,fc:500,g:.3});
 },
 build(L){const GY=this.GY,G=this.G;
  let h='';for(let j=0;j<30;j++){const r=4+rnd(j,3)*7;h+=`<div class="star pst" style="width:${r}px;height:${r}px"></div>`;}
  for(let j=0;j<2;j++)h+=`<div class="clay pnu" style="width:260px;height:130px;opacity:.85">${svgf('0 0 210 110',POU_NUAGE)}</div>`;
  h+=`<div id="psol" class="clay" style="width:${this.SUN}px;height:${this.SUN}px">${svgf('0 0 200 212',THERMO_F.soleil)}</div><div id="plu" class="clay" style="width:150px;height:150px">${svgf('0 0 140 140',POU_LUNE)}</div>`;
  for(let j=0;j<12;j++){const r=12+rnd(j,5)*22;h+=`<div class="bub pbu" style="width:${r}px;height:${r}px"></div>`;}
  h+=`<div class="clay" style="left:-40px;top:${GY}px;width:1160px;height:800px;border-radius:40px;background:#6e4a30"></div><div id="pgr" class="clay" style="left:-40px;top:${GY-4}px;width:1160px;height:44px;border-radius:22px;background:#5f9a3a"></div>`;
  h+=`<div style="left:0;top:0;width:1080px;height:${GY+6}px;overflow:hidden">`;
  O.forEach((o,i)=>{const f=this.F[i],sw=f.t?f.tw:f.sw;
   const tige=f.t?`background-image:url('${POU_tuile(f.tw,f.th,f.t)}');background-repeat:repeat-y;background-position:50% 100%;background-size:${f.tw}px ${f.th}px`:`background:${f.sc}`;
   h+=`<div id="po${i}" class="clay" style="position:absolute;left:0;top:0;display:none;width:${this.CW}px"><div class="pb" style="position:absolute;left:${this.CW/2-f.sx}px;width:${f.BW}px;height:${f.bh}px">${svgf(`0 0 ${f.bw} ${f.VH}`,f.b)}</div><div class="pt" style="position:absolute;left:${this.CW/2-sw/2}px;width:${sw}px;${tige}"></div><div class="pp" style="position:absolute;left:${this.CW/2-f.pw/2}px;width:${f.pw}px;height:${f.ph}px">${svgf(`0 0 ${f.pw} ${f.ph}`,f.p)}</div></div>`;});
  h+=`</div>`;
  // toise : graduations tous les G/20, zéro en bas (y = 40 + G)
  let gr='';for(let j=0;j<=20;j++){const y=40+G*(20-j)/20,l=j%10==0?46:j%2==0?30:18;gr+=`<path d="M0 ${y}H${l}" stroke="#5a3a2a" stroke-width="${j%10==0?7:5}"/>`;}
  h+=`<div id="pto" class="clay" style="width:70px;height:${G+80}px"><svg width="70" height="${G+80}" style="display:block"><rect width="70" height="${G+80}" rx="12" fill="#f2c94c"/>${gr}</svg></div>`;
  h+=`<svg id="pniv" width="1080" height="1920" style="position:absolute;left:0;top:0"><path id="pnl" stroke="#fff6e3" stroke-width="6" stroke-dasharray="16 14" stroke-linecap="round" fill="none" opacity=".8"/><path id="pml" stroke="#ff9a8a" stroke-width="9" stroke-linecap="round" fill="none"/></svg>`;
  const lab=(id,c)=>`<div id="${id}" class="ln" style="font-size:42px;color:${c};text-shadow:0 4px 0 rgba(0,0,0,.35),0 10px 12px rgba(0,0,0,.35)"></div>`;
  h+=lab('pl0','#fff6e3')+lab('pl1','#fff6e3')+lab('plm','#ffb1a0');
  h+=legendeDiv('plg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{o:O.map((_,i)=>g('po'+i)),sol:g('psol'),lu:g('plu'),gr:g('pgr'),to:g('pto'),nl:g('pnl'),ml:g('pml'),l0:g('pl0'),l1:g('pl1'),lm:g('plm'),st:[...L.querySelectorAll('.pst')],nu:[...L.querySelectorAll('.pnu')],bu:[...L.querySelectorAll('.pbu')]});
  this.lg=g('plg');
  this.o.forEach((e,i)=>{e._b=e.querySelector('.pb');e._t=e.querySelector('.pt');e._p=e.querySelector('.pp');});},
 etat(t){   // objets visibles {i, dy, sq, gr} ; jour : phase de la journée ; mer : part « sous l'eau » ; toise : objet courant et visibilité
  const out={obj:[],p:0,mer:0,cur:0,lab:1,y0:this.Y0[0],prev:-1};
  const M=i=>this.F[i].mer?1:0;
  if(RB){const q1=eio(cl(RP/.3)),q2=cl((RP-.22)/.78);
   if(q1<1)out.obj.push({i:N-1,dy:0,ex:q1,sq:-1,gr:1});
   if(q2>0)out.obj.push({i:0,dy:(1-eo(q2)),sq:-1,gr:0});
   const w=eio(cl((RP-.3)/.4));out.y0=lerp(this.Y0[N-1],this.Y0[0],w);out.cur=RP<.45?N-1:0;out.lab=RP<.45?1-cl(RP/.25):cl((RP-.45)/.3);out.mer=lerp(M(N-1),M(0),w);return out;}
  const {k,a,v}=sortie(t,this.A),C=this.C[k],u=cl((v-C.cs)/C.c);
  out.p=u;out.cur=k;out.prev=k-1;
  const gr=eo(u);
  if(!k){out.obj.push({i:0,dy:0,sq:t,gr});return out;}
  const qo=eio(cl(v/(.16*a))),qn=cl((v-.04*a)/(.26*a));
  if(qo<1)out.obj.push({i:k-1,dy:0,ex:qo,sq:-1,gr:1});
  if(qn>0)out.obj.push({i:k,dy:(1-eo(qn)),sq:v-.3*a,gr});
  const w=eio(cl(v/(.3*a)));out.y0=lerp(this.Y0[k-1],this.Y0[k],w);out.mer=lerp(M(k-1),M(k),w);
  out.lab=v<.15*a?1-v/(.15*a):cl((v-.15*a)/(.15*a));if(v<.15*a){out.cur=k-1;out.prev=k-2;}
  return out;},
 draw(t,bi,ev){
  const e=this.etat(t),GY=this.GY,G=this.G,RX=this.RX,OX=this.OX;
  // ciel : le soleil part de son point de repos, fait le tour, la lune le suit ; couleur selon la hauteur du soleil
  const th0=50*Math.PI/180,th=th0-2*Math.PI*e.p,el=Math.sin(th),dk=cl((el+.15)/.45),me=e.mer;
  const jour=mix('#4c86c9','#2c7c96',me),nuit=mix('#161b46','#0d2638',me);
  let ciel=mix(nuit,jour,dk);const cr=Math.exp(-Math.pow(el/.2,2))*.45;ciel=mix(ciel,'#d9785a',cr*(1-me*.6));
  E.bg.style.background=ciel;
  const ax=(a,r)=>[540+430*Math.cos(a)-r,GY-600*Math.sin(a)-r];
  const [sx0,sy0]=ax(th,this.SUN/2);this.sol.style.transform=`translate(${sx0+jit(bi,701,1)}px,${sy0+jit(bi,702,1)}px) rotate(${-e.p*360}deg)`;
  const [lx,ly]=ax(th+Math.PI,75);this.lu.style.transform=`translate(${lx+jit(bi,703,1)}px,${ly+jit(bi,704,1)}px)`;
  this.st.forEach((s,j)=>{s.style.opacity=(1-dk)*(.5+.4*Math.sin(t*3+j*1.7)**2);s.style.transform=`translate(${20+rnd(j,1)*1040}px,${470+rnd(j,2)*640}px)`;});
  const n=Math.max(1,Math.round(LT/9));
  this.nu.forEach((c,j)=>{c.style.opacity=(1-me)*(.35+.5*dk);c.style.transform=`translate(${(j?820:780)+40*Math.sin(2*Math.PI*n*t/LT+j*2)}px,${j?930:480}px) scale(${j?.85:.8})`;});
  this.bu.forEach((b,j)=>{const y=GY-((t*1500*(1+Math.floor(rnd(j,6)*2))/LT+rnd(j,7)*700)%700);b.style.opacity=me*.9;b.style.transform=`translate(${380+rnd(j,8)*560+14*Math.sin(t*4+j)}px,${y}px)`;});
  this.gr.style.background=mix('#5f9a3a','#c9a86a',me);
  // objets : socle + tige qui pousse + bout
  this.o.forEach(x=>x.style.display='none');
  for(const b of e.obj){const el2=this.o[b.i],f=this.F[b.i],h=10+G*b.gr,CH=Math.max(f.bh,f.bh-f.sy+h+f.ph)+10;
   const [qx,qy]=b.sq>=0?ecrase(b.sq):(b.i==0&&RB&&RP>.999?ecrase(0):[1,1]);
   const ex=b.ex||0;el2.style.display=ex>.97?'none':'block';el2.style.opacity=1-ex*ex;el2.style.height=CH+'px';
   el2._b.style.top=(CH-f.bh)+'px';const ys=CH-f.bh+f.sy;el2._t.style.top=(ys-h)+'px';el2._t.style.height=h+'px';el2._p.style.top=(ys-h-f.ph)+'px';
   el2.style.transformOrigin='50% 100%';
   el2.style.transform=`translate(${OX-this.CW/2+jit(bi,b.i*7+1,1.2)}px,${GY+6-CH+b.dy*(CH+40)+jit(bi,b.i*7+2,1)}px) rotate(${jit(bi,b.i*7+3,.4)}deg) scale(${qx*(1-ex)},${qy*(1-ex)})`;}
  // toise, niveau, repère de l'objet précédent
  const y0=e.y0,c=e.cur,lo=e.lab;
  this.to.style.transform=`translate(${RX-35+jit(bi,711,1)}px,${y0-G-40+jit(bi,712,1)}px)`;
  const pl=(el3,txt,y,op)=>{el3.textContent=txt;el3.style.opacity=op;el3.style.display=op>.01&&txt?'block':'none';el3.style.transform=`translate(${RX+46+jit(bi,720+y%7,1)}px,${y-58}px)`;};
  pl(this.l0,'0',y0,lo);pl(this.l1,O[c].rg,y0-G,lo);
  const cour=e.obj.find(b=>b.i==c&&b.dy<.01&&!b.ex),yn=cour?y0-G*cour.gr:y0;
  this.nl.setAttribute('d',cour&&(!RB||RP>.8)?`M${RX+40} ${yn}H${OX-60}`:'');
  let r=e.prev>=0&&!RB?O[e.prev].g/O[c].g:-1;
  if(r>.04&&r<.95){const ym=y0-G*r;this.ml.setAttribute('d',`M${RX-40} ${ym}H${RX+40}`);this.ml.style.opacity=lo;pl(this.lm,r>.12&&r<.8?O[e.prev].rg:'',ym+66,lo);}
  else{this.ml.setAttribute('d','');pl(this.lm,'',0,0);}
  const zo=O[c].zoom;this.lg.textContent=(D.legende||'')+(zo?' · ZOOM '+zo:'');this.lg.style.opacity=zo?lo:1;
  tag('');fleche(0);
 }
};
// ================= scène eclosion (chaque œuf tombe dans un nid, vacille, se fend : un oisillon sort la tête ; les œufs éclos se rangent à gauche) =================
// œuf : cadre 0 0 100 130 (pointe en haut) ; fissure en zigzag vers y = 56 ; l'oisillon est caché dans la moitié basse avant d'éclore
const ECL_OEUF='M50 2C80 2 96 54 96 84C96 112 76 128 50 128C24 128 4 112 4 84C4 54 20 2 50 2Z';
const ECL_ZIG='M-10 58L10 50L22 62L34 49L46 61L58 48L70 60L82 49L94 59L110 52';
const ECL_TACHES=(n,c,seed,r0,r1)=>{let s='';for(let k=0;k<n;k++){const x=14+rnd(seed+k,1)*72,y=12+rnd(seed+k,2)*104,r=r0+rnd(seed+k,3)*(r1-r0);s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r*.8).toFixed(1)}" fill="${c}"/>`;}return s;};
const ECL_F={   // b : couleur de la coquille ; d : décor (taches) ; p : oisillon (tête, bec long ?, rayures ?)
 colibri:{b:'#fbf8f0',d:'',p:{c:'#5fbf6a',bec:'long'}},
 moineau:{b:'#e9e4d6',d:ECL_TACHES(26,'#8a7f6e',10,1.8,4),p:{c:'#a47a52'}},
 caille:{b:'#e6d3ac',d:ECL_TACHES(16,'#5a3a22',30,3,8),p:{c:'#d9b27a',raies:'#8a5a33'}},
 poule:{b:'#e8b98a',d:'',p:{c:'#ffd84a'}},
 oie:{b:'#fbf6e9',d:'',p:{c:'#e8d75a'}},
 manchot:{b:'#eef0e2',d:'',p:{c:'#a7adb5'}},
 emeu:{b:'#2e5a46',d:ECL_TACHES(10,'#3f7058',50,4,9),p:{c:'#c9a070',raies:'#5a3a22'}},
 autruche:{b:'#f3e6c4',d:ECL_TACHES(40,'#e2cf9e',70,.8,1.6),p:{c:'#9a8a78'}},
 elephant:{b:'#e7d3a2',d:ECL_TACHES(12,'#d3b97e',90,6,14),p:{c:'#b88a5a',raies:'#7a5530'}},
};
const ECL_TETE=p=>{const r=p.raies?`<path d="M38 14q-4 24 0 50M50 10v56M62 14q4 24 0 50" stroke="${p.raies}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`:'';
 const bec=p.bec=='long'?`<path d="M76 42L112 46L76 50z" fill="${NOIR}"/>`:`<path d="M74 38L94 46L74 54z" fill="#ff9a2e"/><path d="M74 46L92 46" stroke="#c96a1a" stroke-width="2"/>`;
 return `<path d="M36 14l-6-12M50 10l0-13M64 14l7-11" stroke="${mix(p.c,'#000000',.15)}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="40" r="31" fill="${p.c}"/>${r}<ellipse cx="38" cy="56" rx="9" ry="5" fill="#ff9aa0" opacity=".55"/><circle cx="62" cy="34" r="6.5" fill="${NOIR}"/><circle cx="64" cy="32" r="2.2" fill="#ffffff"/><circle cx="40" cy="34" r="5.5" fill="${NOIR}"/><circle cx="42" cy="32" r="2" fill="#ffffff"/>${bec}`;};
const ECL_NIDB=`<ellipse cx="100" cy="30" rx="92" ry="22" fill="#6e4526"/><ellipse cx="100" cy="34" rx="74" ry="14" fill="#4f3019"/>`;
const ECL_NIDF=(()=>{let s=`<path d="M4 30Q10 78 100 80Q190 78 196 30Q150 50 100 50Q50 50 4 30Z" fill="#a8743f"/>`;
 for(let k=0;k<22;k++){const x=8+rnd(k,61)*170,y=34+rnd(k,62)*36,l=26+rnd(k,63)*40,a=(rnd(k,64)-.5)*.6;s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(l*Math.cos(a)).toFixed(1)} ${(l*Math.sin(a)).toFixed(1)}" stroke="${k%3?'#c9925a':'#7a4f28'}" stroke-width="${(3+rnd(k,65)*3).toFixed(1)}" stroke-linecap="round"/>`;}
 return s+`<path d="M6 30Q50 52 100 52Q150 52 194 30" stroke="#d7a36a" stroke-width="7" fill="none" stroke-linecap="round"/>`;})();
SCENES.eclosion={
 GY:1150,NX:650,EH:400,
 init(){this.A=rythme();
  this.W=O.map(o=>o.h*.77*1.5);   // largeur du nid (cm)
  this.S=O.map(o=>this.EH/o.h);   // pixels par cm quand l'œuf est au centre
  this.L=[];for(let c=0;c<N;c++){const x=[];x[c]=0;let cur=-this.W[c]/2-.08*this.W[c];for(let j=c-1;j>=0;j--){x[j]=cur-this.W[j]/2;cur-=this.W[j]*1.1;}this.L[c]=x;}
  O.forEach((o,i)=>{const a=this.A[i],t0=i?T[i]:0,ta=i?t0+.62*a:0;
   evObj(i,i?t0+.45*a:0,{cs:i?ta:-9,dur:.6*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:600,g:.3},{t:t0+.38*a,s:'plop',big:.05,g:.3},{t:ta,s:'plop',big:.15+.6*i/N,g:.55},{t:ta,s:'compteur',n:12,f:900,pas:.6*a/12,g:.1});
   else SONS.push({t:.02,s:'plop',big:.1,g:.5});
   const h=t0+1.2*a;SONS.push({t:h-.25*a,s:'toc',f:700,g:.25},{t:h-.12*a,s:'toc',f:760,g:.25},{t:h,s:'toc',f:1300,g:.35},{t:h+.15*a,s:'pip',g:.3},{t:h+.22*a,s:'note',k:i,g:.26});});
 },
 hatch(i,t){   // avancement de l'éclosion de l'œuf i (0 → 1) et vacillement
  const a=this.A[i],v=t-(i?T[i]:0),h=1.2*a;
  return {w:v>.85*a&&v<h?7*Math.sin((v-.85*a)/a*40)*Math.sin(Math.PI*(v-.85*a)/(h-.85*a)):0,fi:cl((v-(h-.08*a))/(.08*a)),e:eio(cl((v-h)/(.3*a)))};},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY-14}px;width:1160px;height:60px;border-radius:30px;background:#7fb069"></div>`;
  O.forEach((o,i)=>{const f=ECL_F[o.fig];
   h+=`<div id="enb${i}" class="clay" style="display:none">${svgf('0 0 200 80',ECL_NIDB)}</div>`;
   h+=`<div id="eo${i}" class="clay" style="display:none"><svg viewBox="-40 -100 180 230" width="100%" height="100%" style="overflow:visible;display:block"><defs><clipPath id="ecb${i}"><path d="${ECL_ZIG}L110 140L-10 140Z"/></clipPath><clipPath id="ect${i}"><path d="${ECL_ZIG}L110 -10L-10 -10Z"/></clipPath><clipPath id="eco${i}"><path d="${ECL_OEUF}"/></clipPath></defs>
    <g class="ept"><g transform="translate(0 0)">${ECL_TETE(f.p)}</g></g>
    <g clip-path="url(#ecb${i})"><path d="${ECL_OEUF}" fill="${f.b}"/><g clip-path="url(#eco${i})">${f.d}</g></g>
    <g class="ecap"><g clip-path="url(#ect${i})"><path d="${ECL_OEUF}" fill="${f.b}"/><g clip-path="url(#eco${i})">${f.d}</g><ellipse cx="34" cy="26" rx="9" ry="14" fill="#ffffff" opacity=".35" transform="rotate(25 34 26)"/></g></g>
    <path class="efi" d="${ECL_ZIG}" stroke="${mix(f.b,'#000000',.55)}" stroke-width="4" fill="none" stroke-linejoin="round" clip-path="url(#eco${i})"/></svg></div>`;
   h+=`<div id="enf${i}" class="clay" style="display:none">${svgf('0 0 200 80',ECL_NIDF)}</div>`;});
  h+=legendeDiv('elg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  this.e=O.map((_,i)=>{const o=g('eo'+i);return {o,nb:g('enb'+i),nf:g('enf'+i),pt:o.querySelector('.ept'),cap:o.querySelector('.ecap'),fi:o.querySelector('.efi')};});this.lg=g('elg');},
 put(i,x,s,op,dy,sq,np,t,bi,ex=0,er=0){   // ex, er : décalage et rotation de l'œuf seul (il arrive en roulant dans la boucle)   // x : centre du nid (écran) ; s : px/cm ; dy : chute de l'œuf ; np : apparition du nid (0 → 1)
  const e=this.e[i],o=O[i],GY=this.GY,nw=this.W[i]*s,nh=nw*.4,eh=o.h*s,ew=eh*100/130;
  if(nw<4||x+nw/2<-60||x-nw/2>1140||op<=.01)return;
  const ns=np==null?1:back(np);
  [[e.nb,0],[e.nf,1]].forEach(([d,j])=>{d.style.display=ns>.01?'block':'none';d.style.opacity=op;d.style.width=nw+'px';d.style.height=nh+'px';d.style.transformOrigin='50% 100%';
   d.style.transform=`translate(${x-nw/2+jit(bi,i*7+j,1)}px,${GY-nh+(j?0:-nh*.18)+jit(bi,i*7+2,1)}px) scale(${ns})`;});
  if(dy==null)return;
  const H=this.hatch(i,t),[sx,sy]=sq!=null&&sq>=0?ecrase(sq):[1,1],W=ew*1.8,Hh=eh*230/130,by=GY-nh*.62;
  e.o.style.display='block';e.o.style.opacity=op;e.o.style.width=W+'px';e.o.style.height=Hh+'px';e.o.style.transformOrigin=`${40/180*100}% ${228/230*100}%`;   // pivot = bas de l'œuf
  e.o.style.transformOrigin=`${(40+50)/180*100}% ${(100+128)/230*100}%`;   // pivot = bas de l'œuf
  e.o.style.transform=`translate(${x+ex-W*(90/180)+jit(bi,i*7+3,1.2)}px,${by-Hh*(228/230)+dy+jit(bi,i*7+4,1.2)}px) translate(0,${-eh/2}px) rotate(${er}deg) translate(0,${eh/2}px) rotate(${H.w+jit(bi,i*7+5,.5)}deg) scale(${sx},${sy})`;
  e.pt.setAttribute('transform',`translate(0 ${lerp(55,-6,H.e).toFixed(2)})`);e.pt.style.display=H.e>0?'':'none';
  e.cap.setAttribute('transform',`translate(${(4*H.e).toFixed(2)} ${(-50*H.e).toFixed(2)}) rotate(${(-16*H.e).toFixed(2)} 50 40)`);
  e.fi.style.opacity=H.e>0?0:H.fi;},
 draw(t,bi,ev){
  this.e.forEach(e=>{e.o.style.display=e.nb.style.display=e.nf.style.display='none';});
  const NX=this.NX;
  if(RB){const q1=eio(cl(RP/.42)),k=N-1,s=this.S[k];
   if(q1<1)for(let j=0;j<=k;j++)this.put(j,NX+this.L[k][j]*s+1300*q1,s,1,0,-1,null,t,bi);
   const np=cl((RP-.3)/.18),q2=cl((RP-.44)/.56);   // le nid réapparaît, puis l'œuf du colibri arrive en roulant et saute dedans (posé à t = 0)
   if(np>0)this.put(0,NX,this.S[0],1,q2>0?-160*Math.sin(Math.PI*(1-(1-q2)**2)):null,-1,np,0,bi,(1-q2)**2*680,(1-q2)**2*420);}
  else{const {k,a,v}=sortie(t,this.A);
   if(!k)this.put(0,NX,this.S[0],1,0,t,null,t,bi);
   else{const m=eio(cl(v/(.4*a))),s=llog(this.S[k-1],this.S[k],m),Lo=this.L[k-1],Ln=this.L[k];
    for(let j=0;j<k;j++)this.put(j,NX+lerp(Lo[j],Ln[j],m)*s,s,1,0,-1,null,t,bi);
    const np=cl((v-.3*a)/(.2*a)),f=cl((v-.45*a)/(.17*a));
    if(np>0)this.put(k,NX,s,1,v<.45*a?null:-(1-f*f)*1500,v>=.62*a?v-.62*a:-1,np,t,bi);}}
  const ix=ev.fin?-1:ev.i;this.lg.textContent=RB?(O[0].precis||''):ix>=0?(O[ix].precis||''):(D.finPrecis||'');
  tag('');fleche(0);
 }
};
// ================= scène 22 : nuit (roue du jour 24 h : le secteur « dodo » s'ouvre en éventail ; l'animal dort dans son lit, des Z montent) =================
const NUI_oeil=(x,y)=>`<path d="M${x-9} ${y}q9 8 18 0" stroke="${NOIR}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
const NUI_lit=(tete,couv,bosse,extra)=>{const top=150-bosse,my=(top+172)/2;return `<rect x="30" y="182" width="14" height="18" rx="4" fill="#6e4526"/><rect x="354" y="182" width="14" height="18" rx="4" fill="#6e4526"/><rect x="20" y="58" width="34" height="134" rx="14" fill="#a8744a"/><circle cx="37" cy="56" r="11" fill="#c98a4b"/><rect x="28" y="160" width="344" height="28" rx="10" fill="#8a5a33"/><rect x="40" y="140" width="322" height="28" rx="12" fill="#fff6e3"/><ellipse cx="92" cy="134" rx="46" ry="19" fill="#ffffff"/><ellipse cx="92" cy="142" rx="40" ry="8" fill="#e6e1d6"/>${tete}<path d="M114 172Q116 ${top} 190 ${top}H316Q366 ${top} 368 150V172Z" fill="${couv}"/><path d="M114 172Q116 ${top} 152 ${top+1}V172Z" fill="${mix(couv,'#ffffff',.45)}"/>${[0,1,2,3].map(j=>`<circle cx="${192+j*44}" cy="${(my+(j%2?9:-7)).toFixed(0)}" r="8" fill="${mix(couv,'#ffffff',.3)}"/>`).join('')}<rect x="350" y="112" width="26" height="80" rx="10" fill="#a8744a"/>${extra||''}`;};
const NUI_F={   // cadre 0 0 400 200, posé en bas (y = 200) ; h = position de la tête (départ des Z) ; z = sens de montée des Z (−1 gauche, 1 droite)
 elephant:{h:[96,78],z:-1,s:NUI_lit(`<ellipse cx="106" cy="102" rx="30" ry="40" fill="#7b8391"/><circle cx="78" cy="110" r="36" fill="#9aa2b0"/><path d="M52 126q-16 22 2 38q10 8 20 0" fill="none" stroke="#9aa2b0" stroke-width="17" stroke-linecap="round"/><path d="M68 140q-2 14 12 18" fill="none" stroke="#fff6e3" stroke-width="6" stroke-linecap="round"/>${NUI_oeil(72,104)}<ellipse cx="60" cy="116" rx="7" ry="4" fill="#ff9aa8" opacity=".7"/>`,'#2f80da',72,`<ellipse cx="384" cy="124" rx="15" ry="21" fill="#8d95a3"/><ellipse cx="370" cy="118" rx="14" ry="20" fill="#9aa2b0"/><path d="M362 106h14M376 112h14" stroke="#fff6e3" stroke-width="4" stroke-linecap="round"/>`)},
 cheval:{h:[100,74],z:-1,s:NUI_lit(`<path d="M104 112q22-30 18 20z" fill="#3b2618"/><path d="M92 84l4-30 16 24z" fill="#8a5530"/><g transform="rotate(-28 82 116)"><ellipse cx="88" cy="114" rx="44" ry="25" fill="#a0673a"/><ellipse cx="48" cy="118" rx="21" ry="20" fill="#c08a5a"/><circle cx="38" cy="113" r="3.5" fill="${NOIR}"/><circle cx="40" cy="126" r="3" fill="${NOIR}"/><path d="M96 92q14 0 22 10" stroke="#3b2618" stroke-width="9" fill="none" stroke-linecap="round"/></g>${NUI_oeil(84,108)}`,'#4fb56c',44,`<rect x="368" y="122" width="18" height="26" rx="5" fill="#a0673a"/><rect x="368" y="142" width="18" height="9" rx="3" fill="#3b2618"/>`)},
 vache:{h:[98,74],z:-1,s:NUI_lit(`<path d="M70 88q-12-14 0-26M108 86q12-14 26-10" fill="none" stroke="#e9d5b0" stroke-width="8" stroke-linecap="round"/><ellipse cx="54" cy="104" rx="17" ry="8" fill="#f4f0e8" transform="rotate(24 54 104)"/><ellipse cx="88" cy="112" rx="34" ry="30" fill="#f8f6f0"/><ellipse cx="104" cy="100" rx="13" ry="11" fill="#2a2a33"/><ellipse cx="76" cy="134" rx="26" ry="15" fill="#f4b6c4"/><circle cx="68" cy="134" r="3.5" fill="#b05a6a"/><circle cx="84" cy="134" r="3.5" fill="#b05a6a"/>${NUI_oeil(80,110)}`,'#e0453a',44,`<rect x="368" y="122" width="18" height="26" rx="5" fill="#f8f6f0"/><rect x="368" y="142" width="18" height="9" rx="3" fill="#3b2618"/>`)},
 humain:{h:[104,76],z:-1,s:NUI_lit(`<circle cx="88" cy="116" r="30" fill="#f2c29b"/><path d="M58 110Q60 70 104 76Q130 80 148 62Q152 92 118 102Q100 94 78 100Z" fill="#7a5bd0"/><circle cx="150" cy="60" r="11" fill="#fff6e3"/><rect x="58" y="98" width="58" height="12" rx="6" fill="#fff6e3"/>${NUI_oeil(78,120)}${NUI_oeil(98,120)}<path d="M82 132q6 5 12 0" stroke="#c0705a" stroke-width="3" fill="none" stroke-linecap="round"/>`,'#ffb11f',30)},
 chien:{h:[98,78],z:-1,s:NUI_lit(`<circle cx="92" cy="114" r="30" fill="#c98a4b"/><ellipse cx="62" cy="124" rx="22" ry="15" fill="#e2b580"/><ellipse cx="44" cy="118" rx="8" ry="7" fill="${NOIR}"/><ellipse cx="110" cy="118" rx="13" ry="26" fill="#8a5a2c" transform="rotate(-18 110 118)"/>${NUI_oeil(86,106)}<path d="M54 135q8 6 16 0" stroke="#8a5a2c" stroke-width="3" fill="none" stroke-linecap="round"/>`,'#7fd4ff',36,`<path d="M372 124q22-6 24-32" fill="none" stroke="#c98a4b" stroke-width="12" stroke-linecap="round"/>`)},
 chat:{h:[140,70],z:-1,s:`<path d="M56 150Q62 200 122 200H278Q338 200 344 150Z" fill="#a8744a"/><path d="M80 166h240M92 184h216" stroke="#8a5a33" stroke-width="5"/><ellipse cx="200" cy="150" rx="146" ry="30" fill="#c98a4b"/><ellipse cx="200" cy="148" rx="126" ry="20" fill="#e0453a"/><ellipse cx="214" cy="124" rx="94" ry="38" fill="#f0a04a"/><path d="M200 92v22M226 90v24M252 94v20" stroke="#c97a30" stroke-width="7" stroke-linecap="round"/><path d="M304 128q34 26-14 38q-60 10-120 2" fill="none" stroke="#f0a04a" stroke-width="18" stroke-linecap="round"/><path d="M104 90l-6-34 30 20zM146 82l12-30 12 32z" fill="#f0a04a"/><path d="M108 82l-2-16 12 9zM150 76l7-14 6 16z" fill="#ffc8b0"/><circle cx="132" cy="112" r="37" fill="#f0a04a"/>${NUI_oeil(118,110)}${NUI_oeil(146,110)}<path d="M128 124l4 5 4-5z" fill="#e0606a"/><path d="M146 126h26M146 131l24 6M118 126h-26M118 131l-24 6" stroke="#fff6e3" stroke-width="2.5"/>`},
 tatou:{h:[150,96],z:-1,s:`<path d="M0 200Q30 52 200 44Q370 52 400 200Z" fill="#8a5a33"/><path d="M60 88q4-16 10 0M300 76q4-16 10 0M330 92q4-14 9 0" stroke="#4fb56c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 200Q50 102 200 100Q350 102 350 200Z" fill="#2e1d12"/><path d="M88 186Q96 108 204 102Q306 108 310 186Z" fill="#b8a58c"/>${[0,1,2,3,4,5,6,7].map(j=>`<path d="M${122+j*24} ${186}Q${118+j*24} ${130} ${130+j*24} ${108}" stroke="#8a7a62" stroke-width="5" fill="none"/>`).join('')}<path d="M306 176q40 6 56-8" fill="none" stroke="#c9b89c" stroke-width="11" stroke-linecap="round"/><path d="M100 166Q62 158 44 172Q60 186 100 186Z" fill="#c9b89c"/><ellipse cx="106" cy="154" rx="8" ry="13" fill="#c9b89c"/>${NUI_oeil(84,168)}`},
 chauvesouris:{h:[232,150],z:1,s:`<path d="M20 42Q200 18 380 46" stroke="#6e4526" stroke-width="18" fill="none" stroke-linecap="round"/><g fill="#7fae7a"><ellipse cx="40" cy="30" rx="20" ry="9" transform="rotate(-20 40 30)"/><ellipse cx="362" cy="34" rx="20" ry="9" transform="rotate(24 362 34)"/><ellipse cx="320" cy="26" rx="16" ry="7" transform="rotate(-10 320 26)"/></g><path d="M190 40v18M210 40v18" stroke="#3b2618" stroke-width="6" stroke-linecap="round"/><path d="M200 56C140 72 144 156 200 178C256 156 260 72 200 56Z" fill="#5a3a2a"/><path d="M200 62C176 96 178 140 200 172M200 62C224 96 222 140 200 172" stroke="#3f2818" stroke-width="5" fill="none"/><path d="M180 180l-10 24 22-12zM220 180l10 24-22-12z" fill="#7a5232"/><circle cx="200" cy="178" r="25" fill="#7a5232"/><path d="M182 172q9-8 18 0M200 172q9-8 18 0" stroke="${NOIR}" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="200" cy="186" rx="6" ry="4" fill="#3b2618"/>`},
 koala:{h:[252,76],z:1,s:`<path d="M168 200L182 124Q160 86 112 66L122 52Q174 72 196 104Q214 66 268 42L278 56Q228 84 216 126L230 200Z" fill="#8a6a4a"/><g fill="#7fae7a"><ellipse cx="104" cy="58" rx="24" ry="10" transform="rotate(30 104 58)"/><ellipse cx="96" cy="76" rx="20" ry="8" transform="rotate(-10 96 76)"/><ellipse cx="290" cy="40" rx="24" ry="10" transform="rotate(-30 290 40)"/><ellipse cx="292" cy="60" rx="20" ry="8" transform="rotate(14 292 60)"/></g><ellipse cx="200" cy="124" rx="48" ry="42" fill="#9aa2b0"/><ellipse cx="200" cy="134" rx="28" ry="24" fill="#d8dce3"/><circle cx="160" cy="70" r="24" fill="#9aa2b0"/><circle cx="160" cy="70" r="13" fill="#e8e8ee"/><circle cx="240" cy="70" r="24" fill="#9aa2b0"/><circle cx="240" cy="70" r="13" fill="#e8e8ee"/><circle cx="200" cy="88" r="36" fill="#aab1bd"/><ellipse cx="200" cy="98" rx="12" ry="16" fill="#2a2a33"/>${NUI_oeil(182,84)}${NUI_oeil(218,84)}<path d="M160 130q-16 10-6 26M240 130q16 10 6 26" stroke="#9aa2b0" stroke-width="14" fill="none" stroke-linecap="round"/>`},
};
SCENES.nuit={
 DX:540,DY:680,FX:556,GY:1195,FW:680,FH:340,
 init(){this.A=rythme();this.ZP=LT/Math.max(1,Math.round(LT/2.4));this.BP=LT/Math.max(1,Math.round(LT/1.7));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.35*a:0,{cs:i?t0+.35*a:-9,dur:.8*a,de:i?O[i-1].h:0,n:o.h,pre:'≈ ',suf:' H',...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'pip',g:.2},{t:t0+.05*a,s:'whoosh',d:.28*a/V,fc:900,g:.3},{t:t0+.3*a,s:'plop',big:.15+.5*i/N,g:.55},{t:t0+.35*a,s:'compteur',n:12,f:700,pas:.8*a/12,g:.12},{t:t0+1.2*a,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.3,g:.5},{t:.6,s:'note',k:0,g:.26});});
  if(D.finRetour&&FT.length){const f=FT[0];SONS.push({t:f,s:'pip',g:.2},{t:f+.05,s:'whoosh',d:.28/V,fc:900,g:.3},{t:f+.3,s:'plop',big:.3,g:.5},{t:f+.35,s:'zip',d:.8/V,f:600,g:.3});}
  for(let tz=0;tz<TR-.5;tz+=this.ZP)SONS.push({t:tz+.25,s:'whoosh',d:.9,fc:240,g:.07});   // petit ronflement
 },
 etat(t){   // cur : dormeur posé ; prev : celui qui s'en va ; v, a : temps depuis le changement ; h : heures de sommeil sur la roue
  const H=i=>O[i].h;
  if(RB)return {cur:0,prev:-1,v:9,a:1,h:H(0),hop:cl((RP-.25)/.75)};   // l'écran de fin a déjà ramené le premier dormeur
  if(D.finRetour&&FT.length&&t>=FT[0]){const v=t-FT[0];return {cur:0,prev:N-1,v,a:1,h:lerp(H(N-1),H(0),eio(cl((v-.35)/.8)))};}
  const {k,a,v}=sortie(t,this.A);if(!k)return {cur:0,prev:-1,v:t,a:1,h:H(0),start:1};
  return {cur:k,prev:k-1,v,a,h:lerp(H(k-1),H(k),eio(cl((v-.35*a)/(.8*a))))};},
 build(L){
  let ticks='';for(let j=0;j<24;j++){const a=j*Math.PI/12,l=j%6?11:22,r1=178-l;ticks+=`<path d="M${(r1*Math.sin(a)).toFixed(1)} ${(-r1*Math.cos(a)).toFixed(1)}L${(178*Math.sin(a)).toFixed(1)} ${(-178*Math.cos(a)).toFixed(1)}" stroke="#fff6e3" stroke-width="${j%6?4:8}" stroke-linecap="round"/>`;}
  let stars='';for(let j=0;j<16;j++){const a=rnd(j,61)*Math.PI*2,r=45+rnd(j,62)*115;stars+=`<circle class="nst" cx="${(r*Math.sin(a)).toFixed(1)}" cy="${(-r*Math.cos(a)).toFixed(1)}" r="${(3+rnd(j,63)*4).toFixed(1)}" fill="#fff3c9"/>`;}
  let rays='';for(let j=0;j<8;j++){const a=j*Math.PI/4;rays+=`<path d="M${(31*Math.cos(a)).toFixed(1)} ${(128+31*Math.sin(a)).toFixed(1)}L${(43*Math.cos(a)).toFixed(1)} ${(128+43*Math.sin(a)).toFixed(1)}" stroke="#ffc23d" stroke-width="7" stroke-linecap="round"/>`;}
  const nuage=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#ffffff"/><circle cx="-12" cy="-8" r="14" fill="#ffffff"/><circle cx="10" cy="-12" r="17" fill="#ffffff"/></g>`;
  let h=`<div id="nrou" class="clay" style="width:440px;height:440px;filter:url(#f-clay) drop-shadow(0 0 30px #7fb6ff55) drop-shadow(8px 16px 10px rgba(8,8,40,.5))"><svg viewBox="-220 -220 440 440" width="440" height="440" style="display:block;overflow:visible"><defs><clipPath id="nclp"><path id="ncp"/></clipPath><mask id="nmsk"><rect x="-220" y="-220" width="440" height="440" fill="#000"/><circle cx="0" cy="-128" r="31" fill="#fff"/><circle cx="14" cy="-137" r="26" fill="#000"/></mask></defs>`+
   `<circle r="200" fill="#fff6e3"/><circle r="186" fill="#8fd0ff"/>${nuage(-112,30,1.2)}${nuage(108,64,1)}<path id="nsp" fill="#1d2557" stroke="#fff6e3" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#nclp)">${stars}</g>${ticks}<rect x="-220" y="-220" width="440" height="440" fill="#ffe08a" mask="url(#nmsk)"/>${rays}<circle cx="0" cy="128" r="25" fill="#ffc23d"/><circle r="17" fill="#fff6e3"/><circle r="8" fill="#c9a86a"/></svg></div>`;
  O.forEach((o,i)=>h+=`<div id="nf${i}" class="clay" style="display:none;width:${this.FW}px;height:${this.FH}px">${svgf('0 0 400 200',NUI_F[o.fig].s)}</div>`);
  for(let j=0;j<3;j++)h+=`<div class="ln nz" style="color:#fff6e3;text-shadow:0 4px 0 #8c8168,0 10px 12px rgba(0,0,0,.45)">Z</div>`;
  h+=legendeDiv('nlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{rou:g('nrou'),sp:g('nsp'),cp:g('ncp'),st:[...L.querySelectorAll('.nst')],f:O.map((_,i)=>g('nf'+i)),z:[...L.querySelectorAll('.nz')]});g('nlg').textContent=D.legende||'';},
 draw(t,bi,ev){
  const e=this.etat(t),FW=this.FW,FH=this.FH,GY=this.GY,FX=this.FX;
  // la roue : le secteur nuit s'ouvre en éventail autour de minuit
  const A=e.h/24*Math.PI,r=186,x=r*Math.sin(A),y=-r*Math.cos(A),d=`M0 0L${(-x).toFixed(1)} ${y.toFixed(1)}A${r} ${r} 0 ${2*A>Math.PI?1:0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z`;
  this.sp.setAttribute('d',d);this.cp.setAttribute('d',d);
  const pv=e.start||e.hop!=null?-1:e.v-1.15*e.a,pu=pv>=0?.05*Math.exp(-pv*7)*Math.cos(pv*20):0;
  this.rou.style.transform=`translate(${this.DX-220+jit(bi,701,1.2)}px,${this.DY-220+jit(bi,702,1.2)}px) rotate(${jit(bi,703,.4)}deg) scale(${1+pu})`;
  const m=Math.max(1,Math.round(LT/2));this.st.forEach((s,j)=>s.setAttribute('opacity',(.45+.55*Math.sin(2*Math.PI*m*t/LT+j*1.9)**2).toFixed(2)));
  // les dormeurs
  this.f.forEach(x=>x.style.display='none');
  const br=1+.018*Math.sin(2*Math.PI*t/this.BP);   // respiration
  const put=(i,dy,sx,sy,op,rot)=>{const el=this.f[i];el.style.display='block';el.style.opacity=op;el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${FX-FW/2+jit(bi,i*7+1,1.2)}px,${GY-FH+dy+jit(bi,i*7+2,1.2)}px) rotate(${(rot||0)+jit(bi,i*7+3,.4)}deg) scale(${sx},${sy})`;};
  let zo=1;
  if(e.prev>=0){const q=eio(cl(e.v/(.25*e.a)));if(q<1)put(e.prev,-70*Math.sin(Math.PI*q),1-q,1-q,1,12*q);}
  if(e.start){const [sx,sy]=ecrase(t);put(0,0,sx,sy*br,1);}
  else if(e.hop!=null){const q=e.hop;put(0,q>0?-90*Math.sin(Math.PI*q):0,1,br,1);}   // fin de boucle : petit saut qui retombe sur l'image 0
  else{const q=cl(e.v/(.3*e.a)),dy=e.v<.3*e.a?-(1-q*q)*900:0,[sx,sy]=e.v>=.3*e.a?ecrase(e.v-.3*e.a):[1,1];put(e.cur,dy,sx,sy*br,1);zo=cl((e.v-.5*e.a)/(.25*e.a));}
  // les Z qui montent de la tête
  const F=NUI_F[O[e.cur].fig],hx=FX-FW/2+F.h[0]*FW/400,hy=GY-FH+F.h[1]*FH/200,zd=F.z||-1;
  this.z.forEach((el,j)=>{const ph=((t/this.ZP+j/3)%1+1)%1,op=Math.min(1,ph/.15)*Math.min(1,(1-ph)/.3)*zo;
   if(op<=.01){el.style.display='none';return;}el.style.display='block';el.style.opacity=op;el.style.fontSize=(40+ph*46)+'px';
   el.style.transform=`translate(${hx-20+zd*(14+ph*150)+12*Math.sin(ph*7+j)}px,${hy-50-ph*190}px) rotate(${-12*zd}deg)`;});
  tag('');fleche(0);
 }
};
// ================= scène 23 : train (1 wagon = 1 mois : le train sort du tunnel, 1 rangée = 1 an, l'animal voyage sur la locomotive) =================
const TRN_F={   // cadre 0 0 240 200, posé en bas, regarde vers la droite
 souris:TFIG.souris.s,lion:TFIG.lion.s,hippo:TFIG.hippo.s,girafe:TFIG.girafe.s,elephant:TFIG.elephant.s,baleine:TFIG.baleine.s,
 lapin:`<g transform="translate(20 60)">${COEUR_F.lapin.s}</g>`,
 chat:`<g transform="translate(20 60)">${COEUR_F.chat.s}</g>`,
 bebe:`<ellipse cx="112" cy="168" rx="46" ry="30" fill="#f6f2ea"/><path d="M70 160q42 26 84 0" stroke="#e2dccf" stroke-width="5" fill="none"/><ellipse cx="112" cy="138" rx="40" ry="30" fill="#f2c29b"/><rect x="58" y="150" width="22" height="34" rx="10" fill="#f2c29b" transform="rotate(30 69 167)"/><rect x="146" y="150" width="22" height="34" rx="10" fill="#f2c29b" transform="rotate(-30 157 167)"/><circle cx="118" cy="74" r="46" fill="#f2c29b"/><path d="M104 32q14-18 26 0" stroke="#c98a4b" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="104" cy="76" r="5" fill="${NOIR}"/><circle cx="134" cy="76" r="5" fill="${NOIR}"/><ellipse cx="96" cy="92" rx="8" ry="5" fill="#ff9aa8" opacity=".7"/><ellipse cx="142" cy="92" rx="8" ry="5" fill="#ff9aa8" opacity=".7"/><path d="M110 98q9 7 18 0" stroke="#c0705a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="72" cy="76" r="9" fill="#f2c29b"/><circle cx="164" cy="76" r="9" fill="#f2c29b"/>`,
 salamandre:`<path d="M40 176Q8 172 4 150Q18 166 44 162Z" fill="#26262e"/><path d="M36 168Q60 140 120 146Q170 150 196 160Q210 168 196 178Q150 190 100 186Q60 184 36 168Z" fill="#2e2e38"/><path d="M76 178l-14 20h18zM140 182l-8 18h18zM96 150l-18-14h20zM160 154l6-16 10 18z" fill="#2e2e38"/><ellipse cx="200" cy="166" rx="30" ry="18" fill="#353542"/><circle cx="208" cy="158" r="5" fill="#fff6e3"/><circle cx="209" cy="158" r="2.5" fill="${NOIR}"/><path d="M80 158q40-10 90 0" stroke="#4a4a5a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M212 174q10 4 16 0" stroke="#15151c" stroke-width="3" fill="none" stroke-linecap="round"/>`,
};
const TRN_ROUE=(x,y,r)=>`<g transform="translate(${x} ${y})"><g class="whl"><circle r="${r}" fill="#2b2f3a"/><circle r="${r*.62}" fill="#4a4f5e"/><path d="M${-r*.62} 0H${r*.62}M0 ${-r*.62}V${r*.62}" stroke="#2b2f3a" stroke-width="${r*.22}"/><circle r="${r*.25}" fill="#ffd23d"/></g></g>`;
const TRN_LOCO=`<rect x="2" y="64" width="156" height="14" rx="6" fill="#3b3550"/><path d="M146 66l14 22h-26z" fill="#ffd23d"/><rect x="48" y="28" width="104" height="40" rx="18" fill="#e0453a"/><rect x="60" y="40" width="80" height="6" rx="3" fill="#ff8a6a"/><rect x="122" y="4" width="18" height="28" rx="4" fill="#3b3550"/><rect x="115" y="0" width="32" height="10" rx="5" fill="#2b2f3a"/><circle cx="94" cy="28" r="10" fill="#ffd23d"/><rect x="6" y="8" width="50" height="60" rx="8" fill="#2f80da"/><rect x="0" y="0" width="62" height="12" rx="6" fill="#23417a"/><rect x="16" y="18" width="28" height="22" rx="5" fill="#bfe8ff"/>${TRN_ROUE(28,84,16)}${TRN_ROUE(80,86,14)}${TRN_ROUE(124,86,14)}`;
const TRN_COUL=['#ffb11f','#4fb56c','#7a5bd0','#2f80da','#ff7fc8','#7fd4ff'];
const TRN_WAG=c=>`<rect x="-6" y="56" width="14" height="7" rx="3" fill="#3b3550"/><rect x="3" y="24" width="69" height="38" rx="8" fill="${c}"/><rect x="0" y="18" width="75" height="11" rx="5" fill="${mix(c,'#000000',.25)}"/><rect x="12" y="34" width="51" height="14" rx="6" fill="${mix(c,'#ffffff',.35)}"/>${TRN_ROUE(19,71,9)}${TRN_ROUE(56,71,9)}`;
SCENES.train={
 U:75,X0:90,R:[800,1140],LW:150,LH:94,AW:290,AH:230,
 init(){this.A=rythme();this.NW=Math.ceil(Math.max(...O.map(o=>o.n)))+1;
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.4*a:0,{cs:i?t0+.45*a:-9,dur:.7*a,de:i?Math.round(O[i-1].n):0,n:o.n,pre:'≈ ',suf:' MOIS',...(o.aff||{})});
   if(i){const d=o.n-O[i-1].n,nc=Math.max(2,Math.min(12,Math.round(d*2)));
    SONS.push({t:t0,s:'pip',g:.22},{t:t0+.05*a,s:'whoosh',d:.3*a/V,fc:900,g:.28},{t:t0+.42*a,s:'plop',big:.1+.55*i/N,g:.5},{t:t0+1.2*a,s:'note',k:i,g:.24});
    for(let j=0;j<nc;j++)SONS.push({t:t0+.15*a+.75*a*(j+.5)/nc,s:'toc',f:420+(j%2)*90,g:.2});}
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.24});});
  if(FT.length){const f=FT[0];SONS.push({t:f,s:'whoosh',d:.3/V,fc:900,g:.28},{t:f+.42,s:'plop',big:.2,g:.45});}
  SONS.push({t:TR,s:'pip',g:.2});for(let j=0;j<10;j++)SONS.push({t:TR+.1+.6*(j+.5)/10,s:'toc',f:420+(j%2)*90,g:.16});
 },
 etat(t){   // n : mois (longueur du train) ; cur/prev : figurine sur la loco ; dc : chute de la nouvelle (0 posée, 1 en haut) ; sq : temps depuis l'atterrissage ; dp : départ de l'ancienne (0 → 1)
  const n=i=>O[i].n,fig=i=>O[i].fig;
  if(RB){const q=eio(cl((RP-.1)/.55)),c=cl((RP-.6)/.28);return {n:lerp(n(N-1),n(0),q),cur:fig(0),dc:1-c*c,prev:FT.length?'salamandre':fig(N-1),dp:cl(RP/.25)};}
  if(FT.length&&t>=FT[0]){const v=t-FT[0],c=cl((v-.2)/.22);return {n:n(N-1),cur:'salamandre',dc:1-c*c,sq:v-.42,prev:fig(N-1),dp:cl(v/.25)};}
  const {k,a,v}=sortie(t,this.A);if(!k)return {n:n(0),cur:fig(0),dc:0,sq:t,prev:null,dp:1};
  const c=cl((v-.2*a)/(.22*a));
  return {n:lerp(n(k-1),n(k),eio(cl((v-.12*a)/(.75*a)))),cur:fig(k),dc:1-c*c,sq:v-.42*a,prev:fig(k-1),dp:cl(v/(.25*a))};},
 build(L){const U=this.U;let h='';
  const figs=[...new Set([...O.map(o=>o.fig),'salamandre'])];this.figs=figs;
  this.R.forEach((R,r)=>{
   let sl='';for(let x=-20;x<1100;x+=36)sl+=`<rect x="${x}" y="8" width="20" height="22" rx="4" fill="#8a5a33"/>`;
   h+=`<div class="clay" style="left:-20px;top:${R-6}px;width:1120px;height:110px"><svg width="1120" height="110" style="display:block"><path d="M0 34Q280 22 560 30T1120 30V110H0Z" fill="#6fae58"/>${sl}<rect x="0" y="4" width="1120" height="8" rx="4" fill="#b9c0cc"/></svg></div>`;
   h+=`<div id="trc${r}" style="left:${this.X0}px;top:0px;width:${12*U}px;height:${R+4}px;overflow:hidden">`;
   for(let j=0;j<this.NW;j++)h+=`<div class="clay trw${r}" style="position:absolute;left:0;top:0;width:${U}px;height:80px;display:none">${svgf('0 0 75 80',TRN_WAG(TRN_COUL[j%TRN_COUL.length]))}</div>`;
   h+=`<div class="clay" id="trl${r}" style="position:absolute;left:0;top:0;width:${this.LW}px;height:${this.LH}px;display:none">${svgf('0 0 160 100',TRN_LOCO)}</div>`;
   figs.forEach(f=>h+=`<div class="clay tra${r}" data-f="${f}" style="position:absolute;left:0;top:0;width:${this.AW}px;height:${this.AH}px;display:none"><svg viewBox="0 0 240 200" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" style="overflow:visible;display:block">${TRN_F[f]}</svg></div>`);
   h+=`</div>`;});
  const tun=(x,y,flip)=>`<div class="clay" style="left:${x}px;top:${y-150}px;width:150px;height:170px"><svg viewBox="0 0 150 170" width="150" height="170" style="display:block;overflow:visible"><g ${flip?'transform="translate(150 0) scale(-1 1)"':''}><path d="M-30 170Q-20 20 60 10Q130 6 150 170Z" fill="#8f8a7e"/><path d="M10 60q20-30 50-34" stroke="#a9a397" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M70 170V96Q70 58 110 58Q150 58 150 96V170Z" fill="#1d1a24"/><path d="M62 170V94Q62 50 110 50Q158 50 158 94" stroke="#6e695f" stroke-width="12" fill="none"/></g></svg></div>`;
  h+=tun(this.X0-120,this.R[0]+14,0)+tun(this.X0+12*U-30,this.R[0]+14,1)+tun(this.X0-120,this.R[1]+14,0);
  const pan=(x,y,txt)=>`<div class="clay" style="left:${x}px;top:${y}px;width:120px;height:120px"><svg viewBox="0 0 96 110" width="120" height="138" style="display:block"><rect x="44" y="40" width="8" height="70" fill="#8a5a33"/><rect x="2" y="0" width="92" height="46" rx="10" fill="#fff6e3"/><text x="48" y="32" font-family="Fredoka" font-weight="700" font-size="26" text-anchor="middle" fill="#3b3550">${txt}</text></svg></div>`;
  h+=pan(this.X0+12*U-30,this.R[0]-290,'1 AN')+pan(955,this.R[1]-150,'2 ANS');
  for(let j=0;j<4;j++)h+=`<div class="trf" style="width:44px;height:44px;border-radius:50%;background:#f4f1ea;opacity:.9;filter:url(#f-clay);display:none"></div>`;
  h+=legendeDiv('trlg',418);
  L.innerHTML=h;
  this.c=[0,1].map(r=>({w:[...L.querySelectorAll('.trw'+r)],l:document.getElementById('trl'+r),a:Object.fromEntries([...L.querySelectorAll('.tra'+r)].map(e=>[e.dataset.f,e]))}));
  this.f=[...L.querySelectorAll('.trf')];document.getElementById('trlg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),U=this.U,n=e.n,ang=n*U/15*57.3;
  // position (en unités de wagon) → [rangée, x local] ; s ∈ [0, 12) rangée 1, [12, 24] rangée 2
  const put=(el,s,len,y,r,extra)=>{const x=(s-12*r)*U;if(x+len*U<-5||x>12*U+5){el.style.display='none';return;}
   el.style.display='block';el.style.transform=`translate(${x}px,${y}px)${extra||''}`;};
  for(let r=0;r<2;r++){const c=this.c[r],CH=this.R[r];
   c.w.forEach((w,j)=>{const s=n-j-1;if(s+1<=0){w.style.display='none';return;}put(w,s,1,CH-80+jit(bi,j*3+r,1),r);});
   put(c.l,n,2,CH-this.LH+jit(bi,300+r,1),r);
   c.l.querySelectorAll('.whl').forEach((w,j)=>w.setAttribute('transform',`rotate(${(ang*(j?1.15:1)).toFixed(1)})`));
   c.w.forEach(w=>w.querySelectorAll('.whl').forEach(x=>x.setAttribute('transform',`rotate(${(ang*1.7).toFixed(1)})`)));
   Object.values(c.a).forEach(x=>x.style.display='none');
   const ay=CH-this.LH-this.AH+34,ax=n+1-this.AW/U/2;
   if(e.prev&&e.dp<1){const q=e.dp;put(c.a[e.prev],ax-.6*q,this.AW/U,ay-220*Math.sin(Math.PI*q*.8)-60*q,r,` scale(${1-q})`);c.a[e.prev].style.transformOrigin='50% 100%';}
   const el=c.a[e.cur];const [sx,sy]=e.dc<=0&&e.sq!=null?ecrase(e.sq):[1,1];el.style.transformOrigin='50% 100%';
   if(e.dc<1)put(el,ax,this.AW/U,ay-e.dc*1000+jit(bi,400+r,1),r,` rotate(${jit(bi,410,.6)}deg) scale(${sx},${sy})`);}
  // fumée : seulement quand le train roule
  const sp=Math.abs(n-this.etat(t-.05).n)/.05,hs=n+2,r=hs>12.05?1:0,cx=this.X0+(n+1.65-12*r)*U,cy=this.R[r]-this.LH;
  this.f.forEach((f,j)=>{const ph=((t*1.6+j/4)%1+1)%1,op=cl(sp/1.5)*(1-ph);
   if(op<.03||cx<this.X0+10||cx>this.X0+12*U-10){f.style.display='none';return;}
   f.style.display='block';f.style.opacity=op;f.style.transform=`translate(${cx-22-ph*70}px,${cy-30-ph*150}px) scale(${.6+ph*1.2})`;});
  tag('');fleche(0);
 }
};
// ================= scène 24 : saut (un astronaute saute sur chaque astre ; la toise se resserre, la caméra recule, le sol change sous ses pieds) =================
const SAU_SOL={   // b : couleur de base, f : taches (cratères, bandes…), g : halo
 soleil:{b:'#ffb11f',g:'#ff9a2e',t:'fl',c:['#ffd23d','#ff7a1f']},
 jupiter:{b:'#e3bd8e',t:'bd',c:['#b9774a','#f3e0c3']},
 neptune:{b:'#3a5ee0',t:'bd',c:['#2743ad','#7693f5']},
 terre:{b:'#4fb56c',t:'gr',c:['#3f9a58','#ffd23d','#ff7fc8']},
 venus:{b:'#e2a85a',t:'cr',c:['#c08540','#f0c88a']},
 mars:{b:'#dd6238',t:'cr',c:['#a8421f','#f39062']},
 lune:{b:'#b9bcc4',t:'cr',c:['#8f939c','#dcdee3']},
 pluton:{b:'#d9c3a0',t:'pl',c:['#b49a76','#f6efe2']},
 ceres:{b:'#8f8a84',t:'cr',c:['#6d6964','#b3aea8']},
 comete:{b:'#4a4846',t:'cr',c:['#33312f','#6e6b68']},
};
function sauSol(k,id){const P=SAU_SOL[k],c=P.c;let f='';
 if(P.t=='bd')for(let j=0;j<9;j++)f+=`<ellipse cx="0" cy="${30+j*70}" rx="1700" ry="${14+rnd(j,7)*16}" fill="${c[j%2]}"/>`;
 if(P.t=='cr'||P.t=='pl')for(let j=0;j<26;j++){const x=-1000+rnd(j,11)*2000,y=30+rnd(j,12)*420,r=18+rnd(j,13)*50;f+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r*.42).toFixed(0)}" fill="${c[0]}"/><ellipse cx="${x.toFixed(0)}" cy="${(y-r*.12).toFixed(0)}" rx="${(r*.8).toFixed(0)}" ry="${(r*.28).toFixed(0)}" fill="${mix(c[0],'#000000',.15)}"/>`;}
 if(P.t=='pl')f+=`<path d="M300 140q60-70 120-10q60-60 110 10q-40 80-115 120q-80-50-115-120z" fill="${c[1]}"/>`;
 if(P.t=='gr'){for(let j=0;j<40;j++){const x=-1000+rnd(j,21)*2000,y=20+rnd(j,22)*400;f+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-8-22l10 12l6-26l6 24l10-12l-6 24z" fill="${c[0]}"/>`;if(j%3==0)f+=`<circle cx="${(x+20).toFixed(0)}" cy="${(y-6).toFixed(0)}" r="7" fill="${c[1+j%2]}"/>`;}
  f+=`<ellipse cx="-620" cy="120" rx="230" ry="50" fill="#2f80da"/>`;}
 if(P.t=='fl')for(let j=0;j<22;j++){const x=-1000+rnd(j,31)*2000,y=30+rnd(j,32)*420,r=30+rnd(j,33)*60;f+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r*.45).toFixed(0)}" fill="${c[j%2]}"/>`;}
 return `<svg viewBox="-1600 -60 3200 760" width="100%" height="100%" style="overflow:visible;display:block"><defs><clipPath id="sc${id}"><circle cx="0" cy="1600" r="1600"/></clipPath></defs><circle cx="0" cy="1600" r="1600" fill="${P.b}"/><g clip-path="url(#sc${id})">${f}</g>${P.t=='fl'?[...Array(9)].map((_,j)=>{const x=-900+j*225;return `<path class="sflm" d="M${x-40} ${Math.round(Math.pow(x/1600,2)*800)+10}q10-70 40-90q30 20 40 90z" fill="#ffd23d"/>`;}).join(''):''}</svg>`;}
const SAU_ASTRO=`<rect x="16" y="60" width="22" height="50" rx="8" fill="#c9ced8"/><rect x="35" y="110" width="14" height="46" rx="6" fill="#eef1f5"/><rect x="55" y="110" width="14" height="46" rx="6" fill="#eef1f5"/><rect x="30" y="150" width="22" height="20" rx="7" fill="#8a8f99"/><rect x="52" y="150" width="22" height="20" rx="7" fill="#8a8f99"/><g class="sbb"><path d="M32 72q-16 16-12 40M74 72q16 16 12 40" fill="none" stroke="#eef1f5" stroke-width="13" stroke-linecap="round"/></g><g class="sbh" style="display:none"><path d="M32 72q-18-14-16-40M74 72q18-14 16-40" fill="none" stroke="#eef1f5" stroke-width="13" stroke-linecap="round"/></g><rect x="28" y="58" width="50" height="62" rx="18" fill="#f6f8fb"/><rect x="44" y="76" width="18" height="12" rx="3" fill="#ff7d5c"/><circle cx="56" cy="38" r="30" fill="#f6f8fb"/><ellipse cx="62" cy="38" rx="19" ry="15" fill="#2f80da"/><ellipse cx="56" cy="32" rx="6" ry="4" fill="#ffffff" opacity=".6"/>`;
SCENES.saut={
 GY:1160,AX:600,TX:190,
 init(){this.A=rythme();
  this.S=O.map(o=>Math.min(210,Math.max(120,620/(1.7+o.h))));this.Sf=this.S[N-1];
  this.J=O.map(o=>Math.max(.32,Math.min(2.5,.5*Math.sqrt(o.h/.5))));   // durée d'un saut (temps de scène)
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.5*a:0,{cs:i?t0+.5*a:-9,dur:.6*a,n:o.h,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.5*a/V,fc:500,g:.35},{t:t0+.5*a,s:'plop',big:.15+.4*i/N,g:.5},{t:t0+.6*a,s:'note',k:i,g:.24});
   else SONS.push({t:.02,s:'plop',big:.15,g:.5},{t:.6,s:'note',k:0,g:.24});
   const t1=i<N-1?T[i+1]:(FT.length?FT[0]:TR);for(const [ta,tb] of this.sauts(i,t1))SONS.push({t:ta,s:'zip',d:Math.min(.3,(tb-ta)*.4)/V,f:500+300*Math.min(1,i/N),g:.16},{t:tb,s:'toc',f:380,g:.22});});
  if(FT.length){const f=FT[0];SONS.push({t:f,s:'whoosh',d:.5/V,fc:500,g:.35},{t:f+.5,s:'plop',big:.2,g:.4},{t:f+.9,s:'zip',d:1.4/V,f:400,g:.3});}
  SONS.push({t:TR+.1,s:'whoosh',d:.6/V,fc:420,g:.3});
 },
 sauts(i,t1){   // sauts successifs sur l'astre i (début, atterrissage), jusqu'à t1
  const a=i?this.A[i]:1,t0=i?T[i]+.5*a:-.25,J=this.J[i],P=J+.28,out=[];for(let ta=t0+.25;ta+J<t1-.05;ta+=P)out.push([ta,ta+J]);return out;},
 etat(t){   // sol / ancien sol, échelle, hauteur du saut (m), écrasement
  const fin=FT.length&&t>=FT[0];
  if(RB){const q=eio(cl((RP-.05)/.5)),c=cl((RP-.45)/.45);return {sol:O[0].sol,ps:'comete',pq:q,nq:q,s:llog(this.Sf,this.S[0],q),y:(1-c*c)*2400/llog(this.Sf,this.S[0],q),air:1,i:0};}
  if(fin){const v=t-FT[0],q=eio(cl(v/.5)),u=cl((v-.9)/3.4);return {sol:'comete',ps:O[N-1].sol,pq:q,nq:q,s:this.Sf,y:u>0?u*u*25+u*1.5:0,air:u>0,sq:v-.5,i:N-1};}
  const {k,a,v}=sortie(t,this.A),t1=k<N-1?T[k+1]:(FT.length?FT[0]:TR);
  let y=0,air=0,sq=k?v-.5*a:t;
  for(const [ta,tb] of this.sauts(k,t1)){if(t>=ta&&t<tb){const u=(t-ta)/(tb-ta);y=O[k].h*4*u*(1-u);air=1;}else if(t>=tb)sq=t-tb;}
  if(!k)return {sol:O[0].sol,s:this.S[0],y,air,sq,i:0};
  const q=eio(cl(v/(.5*a))),z=eio(cl(v/(.6*a)));
  if(v<.5*a){y=O[k-1].h*.3+(1-q)*.6;air=1;}
  return {sol:O[k].sol,ps:O[k-1].sol,pq:q,nq:q,s:llog(this.S[k-1],this.S[k],z),y,air,sq,i:k};},
 build(L){let h='';this.sols=[...new Set([...O.map(o=>o.sol),'comete'])];
  for(let j=0;j<14;j++)h+=`<div class="stk2" style="width:400px;height:40px;display:none"><div style="position:absolute;left:0;top:18px;width:30px;height:6px;border-radius:3px;background:#fff6e3"></div><div class="ln" style="position:absolute;left:40px;top:0;font-size:32px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div></div>`;
  h+=`<div id="spole" class="clay" style="width:14px;border-radius:7px;background:#fff6e3"></div><div id="spk" style="height:0;border-top:6px dashed #ffe08a;opacity:.85"></div>`;
  this.sols.forEach((k,j)=>h+=`<div class="clay" data-s="${k}" style="display:none;width:3200px;height:760px;${SAU_SOL[k].g?`filter:url(#f-clay) drop-shadow(0 0 60px ${SAU_SOL[k].g})`:''}">${sauSol(k,j)}</div>`);
  h+=`<div id="sombre" style="width:1080px;height:900px;background:linear-gradient(rgba(14,10,40,0),rgba(14,10,40,.72) 110px,rgba(14,10,40,.78))"></div><div id="sast" class="clay" style="width:100px;height:170px">${svgf('0 0 100 170',SAU_ASTRO)}</div>`;
  for(let j=0;j<20;j++){const r=4+rnd(j,51)*8;h+=`<div class="star sst" style="width:${r}px;height:${r}px"></div>`;}
  h+=legendeDiv('slg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{sb:g('sombre'),tk:[...L.querySelectorAll('.stk2')],pole:g('spole'),pk:g('spk'),so:Object.fromEntries([...L.querySelectorAll('[data-s]')].map(e=>[e.dataset.s,e])),as:g('sast'),st:[...L.querySelectorAll('.sst')]});
  this.bb=this.as.querySelector('.sbb');this.bh=this.as.querySelector('.sbh');g('slg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),s=e.s,fin=FT.length&&t>=FT[0];
  const top0=this.GY-1.7*s-e.y*s,cam=RB||fin?0:Math.max(0,560-top0),GY=this.GY+cam;   // la caméra suit l'astronaute quand il monte trop haut
  this.st.forEach((x,j)=>x.style.transform=`translate(${30+rnd(j,52)*1020}px,${((470+rnd(j,53)*560+cam*.3)%700+470).toFixed(1)}px)`);
  // sols : l'ancien s'enfonce, le nouveau monte
  Object.values(this.so).forEach(x=>x.style.display='none');
  const sol=(k,dy)=>{const el=this.so[k];el.style.display='block';el.style.transform=`translate(${540-1600+jit(bi,700,1)}px,${GY-60+dy+jit(bi,701,1)}px)`;};
  if(e.ps&&e.pq<1)sol(e.ps,900*e.pq*e.pq);
  sol(e.sol,e.ps?900*(1-e.nq)*(1-e.nq):0);
  const fl=this.so.soleil;if(fl)fl.querySelectorAll('.sflm').forEach((p,j)=>p.setAttribute('transform',`translate(0 ${(8*Math.sin(t*9+j*1.7)).toFixed(1)})`));
  this.sb.style.transform=`translate(0,${GY+30}px)`;
  // toise graduée
  const steps=[.01,.02,.05,.1,.2,.5,1,2,5,10],st=steps.find(x=>x*s>=70)||10;let j=0;
  const m0=Math.max(0,Math.floor((cam/s)/st)*st);for(let m=m0;j<this.tk.length;m+=st,j++){const y=GY-m*s,el=this.tk[j];if(y<480||y>1200){el.style.display='none';continue;}
   el.style.display='block';el.style.transform=`translate(${this.TX-8}px,${y-21}px)`;el.lastChild.textContent=m<1-1e-9?fr(Math.round(m*100))+' CM':(m%1?m.toFixed(1).replace('.',','):fr(m))+' M';}
  this.pole.style.height=(Math.min(GY,1200)-470)+'px';this.pole.style.transform=`translate(${this.TX-7}px,470px)`;
  // astronaute
  const H=1.7*s,W=H*100/170,[sx,sy]=!e.air&&e.sq!=null?ecrase(e.sq):[1,1],y=GY-H-e.y*s;
  this.as.style.width=W+'px';this.as.style.height=H+'px';this.as.style.transformOrigin='50% 100%';
  this.as.style.transform=`translate(${this.AX-W/2+jit(bi,710,1)}px,${y+jit(bi,711,1)}px) rotate(${jit(bi,712,.6)}deg) scale(${sx},${sy})`;
  this.bb.style.display=e.air?'none':'';this.bh.style.display=e.air?'':'none';
  // repère du plus haut point
  const hk=O[e.i].h,py=GY-hk*s;const pv=!RB&&!fin&&py>480&&py<1150;
  this.pk.style.display=pv?'block':'none';if(pv){this.pk.style.width='380px';this.pk.style.transform=`translate(${this.AX-190}px,${py-3}px)`;}
  tag('');fleche(0);
 }
};
// ================= scène 25 : ballons (une grappe de ballons d'hélium gonfle au-dessus de chaque objet jusqu'à le soulever ; vraie échelle, la caméra recule) =================
const BAL_F={   // vb : cadre ; a : point d'attache des ficelles (coordonnées du cadre)
 colibri:{vb:[0,30,240,170],a:[150,70],s:TFIG.colibri.s},
 bouteille:{vb:[0,0,80,200],a:[40,2],s:`<rect x="26" y="0" width="28" height="18" rx="5" fill="#2f80da"/><path d="M30 18h20v10q20 10 20 34v-0H10q0-24 20-34z" fill="#cfefff"/><rect x="8" y="50" width="64" height="148" rx="18" fill="#cfefff"/><rect x="12" y="78" width="56" height="116" rx="14" fill="#7fd4ff"/><rect x="8" y="106" width="64" height="34" fill="#4fb56c"/><rect x="18" y="60" width="10" height="120" rx="5" fill="#ffffff" opacity=".55"/>`},
 personne:{vb:[44,0,112,200],a:[100,8],s:BFIG.personne},
 chat:{vb:[0,10,200,190],a:[104,60],s:BFIG.chat},
 camion:{vb:[0,30,200,132],a:[90,40],s:GFIG.camion.s},
 voiture:{vb:[0,44,200,118],a:[110,62],s:GFIG.voiture.s},
 elephant:{vb:[0,40,240,124],a:[120,52],s:GFIG.elephant.s},
 baleine:{vb:[0,40,200,124],a:[100,52],s:GFIG.baleine.s},
 eiffel:{vb:[52,4,96,196],a:[100,6],s:REP.eiffel},
};
const BAL_COUL=['#e0453a','#ffd23d','#2f80da','#4fb56c','#ff7fc8','#ff9a3d','#7a5bd0','#7fd4ff'];
let BAL_TUILE=null;
function balTuile(){if(BAL_TUILE)return BAL_TUILE;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const cx=32+i*64+(j%2)*10-5,cy=32+j*64,col=BAL_COUL[(i*3+j*5)%8];
  x.fillStyle=mix(col,'#000000',.25);x.beginPath();x.ellipse(cx+2,cy+3,29,32,0,0,7);x.fill();
  x.fillStyle=col;x.beginPath();x.ellipse(cx,cy,28,31,0,0,7);x.fill();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cx-10,cy-12,7,10,-.5,0,7);x.fill();}
 return BAL_TUILE=c.toDataURL('image/png');}
const BAL_UN=`<path d="M50 112q-4 8 2 12" stroke="#fff6e3" stroke-width="3" fill="none"/><ellipse cx="50" cy="52" rx="42" ry="50" fill="#e0453a"/><path d="M44 100l6 10 6-10z" fill="#b8352c"/><ellipse cx="34" cy="30" rx="10" ry="16" fill="#ffffff" opacity=".5" transform="rotate(-25 34 30)"/>`;
SCENES.ballons={
 GY:1150,HT:640,
 dims(i){const o=O[i],f=BAL_F[o.fig],r=f.vb[2]/f.vb[3],bh=o.w?o.w/r:o.h,bw=bh*r,D=.28*Math.cbrt(o.n);
  const one=o.n<2,ch=one?.34:D/1.587,cw=one?.28:1.26*D,gap=one?.15:.08*ch+.15*bh;return {bh,bw,ch,cw,gap,tot:bh+gap+ch};},
 init(){this.A=rythme();this.Dm=O.map((_,i)=>this.dims(i));this.S=this.Dm.map(d=>Math.min(1400,this.HT/d.tot));
  this.fi=D.finObj??-1;this.BP=LT/Math.max(1,Math.round(LT/2.2));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.5*a:0,{cs:i?t0+.5*a:-9,dur:.6*a,de:0,n:o.n,pre:'≈ ',suf:' BALLONS',...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.45*a/V,fc:700,g:.3},{t:t0+.45*a,s:'plop',big:.1+.55*i/N,g:.5},{t:t0+.5*a,s:'zip',d:.6*a/V,f:260,g:.25},{t:t0+.5*a,s:'compteur',n:14,f:1100,pas:.6*a/14,g:.1},{t:t0+1.1*a,s:'pip',g:.22},{t:t0+1.15*a,s:'note',k:i,g:.25});
   else SONS.push({t:.3,s:'pip',g:.2},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length){const f=FT[0];SONS.push({t:f,s:'whoosh',d:.5/V,fc:700,g:.3},{t:f+.3,s:'whoosh',d:.6/V,fc:400,g:.25});}
  SONS.push({t:TR,s:'whoosh',d:.6/V,fc:600,g:.3});},
 etat(t){   // groupes à dessiner : {i, dy (objet seul, chute), f (gonflage 0→1), l (envol 0→1), up (décalage vers le haut, px)}
  const fin=FT.length&&t>=FT[0];
  if(RB){const q=cl(RP/.5),c=eio(cl((RP-.25)/.62)),last=this.fi>=0?this.fi:N-1;
   return {s:llog(this.S[last],this.S[0],eio(cl(RP/.55))),g:[{i:last,f:1,l:1,up:1500*q*q},{i:0,f:1,l:1,up:(1-c)*1300}]};}
  if(fin){const v=t-FT[0],q=cl(v/.5),c=eio(cl((v-.25)/.6)),z=eio(cl(v/.6));
   return {s:llog(this.S[N-1],this.S[this.fi],z),g:[{i:N-1,f:1,l:1,up:1500*q*q},{i:this.fi,f:1,l:1,up:(1-c)*1300}]};}
  const {k,a,v}=sortie(t,this.A);if(!k)return {s:this.S[0],g:[{i:0,f:1,l:1,up:0}]};
  const q=cl(v/(.45*a)),z=eio(cl(v/(.45*a))),d=cl((v-.3*a)/(.15*a));
  return {s:llog(this.S[k-1],this.S[k],z),g:[{i:k-1,f:1,l:1,up:1500*q*q},{i:k,dy:v<.45*a?-(1-d*d)*1500:0,sq:v-.45*a,f:eio(cl((v-.5*a)/(.6*a))),l:eio(cl((v-1.0*a)/(.45*a))),up:0}]};},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY-8}px;width:1160px;height:900px;border-radius:40px;background:#6fae58"></div><svg id="bstr" width="1080" height="1920" style="position:absolute;left:0;top:0"></svg>`;
  for(let j=0;j<4;j++)h+=`<div class="clay bnu" style="width:260px;height:90px"><svg viewBox="0 0 260 90" width="260" height="90" style="display:block"><ellipse cx="130" cy="60" rx="120" ry="30" fill="#ffffff"/><circle cx="90" cy="46" r="34" fill="#ffffff"/><circle cx="150" cy="38" r="40" fill="#ffffff"/></svg></div>`;
  O.forEach((o,i)=>{const f=BAL_F[o.fig];h+=`<div id="bob${i}" class="clay" style="display:none">${svgf(f.vb.join(' '),f.s)}</div>`;
   h+=o.n<2?`<div id="bcl${i}" class="clay" style="display:none">${svgf('0 0 100 125',BAL_UN)}</div>`:`<div id="bcl${i}" class="clay" style="display:none;border-radius:50%;background-image:url('${balTuile()}');background-color:${mix('#ff9a3d','#ffffff',.2)}"></div>`;});
  h+=legendeDiv('blg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{ob:O.map((_,i)=>g('bob'+i)),cl:O.map((_,i)=>g('bcl'+i)),str:g('bstr'),nu:[...L.querySelectorAll('.bnu')]});g('blg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),GY=this.GY,bob=8*Math.sin(2*Math.PI*t/this.BP);
  this.nu.forEach((n,j)=>n.style.transform=`translate(${((j*310+1400*t/LT)%1400)-260}px,${500+j*150+jit(bi,800+j,1)}px) scale(${.7+.15*j})`);
  this.ob.forEach(x=>x.style.display='none');this.cl.forEach(x=>x.style.display='none');let paths='';
  for(const gq of e.g){const i=gq.i,s=this.S[i],d=this.Dm[i],o=O[i],F=BAL_F[o.fig],ob=this.ob[i],cl=this.cl[i];
   const bw=d.bw*s,bh=d.bh*s,lift=gq.l*(.035*d.tot*s+bob*Math.min(1,gq.l*3)),oy=GY-bh-lift-gq.up+(gq.dy||0);
   if(oy>2000||oy+bh<-900)continue;
   const [sx,sy]=gq.sq!=null&&gq.sq>=0&&gq.l==0?ecrase(gq.sq):[1,1];
   ob.style.display='block';ob.style.width=bw+'px';ob.style.height=bh+'px';ob.style.transformOrigin='50% 100%';
   ob.style.transform=`translate(${540-bw/2+jit(bi,i*7+1,1)}px,${oy+jit(bi,i*7+2,1)}px) rotate(${jit(bi,i*7+3,.5)+(gq.l?2*Math.sin(2*Math.PI*t/this.BP+1):0)}deg) scale(${sx},${sy})`;
   if(gq.f<=.01||gq.dy)continue;
   const ax=540+(F.a[0]-F.vb[0]-F.vb[2]/2)/F.vb[2]*bw,ay=oy+(F.a[1]-F.vb[1])/F.vb[3]*bh;
   const k=o.n<2?1:Math.cbrt(gq.f),cw=d.cw*s*k,ch=d.ch*s*k,cy=oy-d.gap*s-d.ch*s+ch*(o.n<2?1:.5)+(o.n<2?0:-ch*.5)+(1-k)*d.ch*s*.5,cx=540+3*Math.sin(2*Math.PI*t/this.BP+2);
   const top=oy-d.gap*s-d.ch*s*(o.n<2?gq.f:1)-(o.n<2?0:0);
   cl.style.display='block';
   if(o.n<2){const w=d.cw*s*gq.f,hh=d.ch*s*gq.f*1.25;cl.style.width=w+'px';cl.style.height=hh+'px';cl.style.transform=`translate(${cx-w/2}px,${ay-d.gap*s-d.ch*s*gq.f+jit(bi,900+i,1)}px)`;
    paths+=`<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}Q${(cx+12).toFixed(1)} ${((ay+ay-d.gap*s)/2).toFixed(1)} ${cx.toFixed(1)} ${(ay-d.gap*s+d.ch*s*gq.f*.25).toFixed(1)}" stroke="#fff6e3" stroke-width="3" fill="none"/>`;}
   else{const by=oy-d.gap*s,y0=by-ch,b=Math.max(40,.28*s*.85);cl.style.width=cw+'px';cl.style.height=ch+'px';cl.style.backgroundSize=`${4*b}px ${4*b}px`;cl.style.backgroundPosition=`${cw/2}px ${ch/2}px`;
    cl.style.transform=`translate(${cx-cw/2+jit(bi,900+i,1)}px,${y0+jit(bi,901+i,1)}px)`;
    for(let j=0;j<5;j++){const px=cx+(j-2)*cw*.16,py=by-ch*.06*(1-Math.abs(j-2)/2);paths+=`<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#fff6e3" stroke-width="${Math.max(1.5,Math.min(4,s*.02)).toFixed(1)}" fill="none" opacity=".9"/>`;}}}
  this.str.innerHTML=paths;
  tag('');fleche(0);
 }
};
// ================= scène 26 : pompe (une pompe à vélo gonfle chaque fruit ou légume jusqu'à sa taille record ; l'ancien recule, la caméra s'éloigne) =================
const POM_F={   // cadre 0 0 200 200, posé en bas
 fraise:`<path d="M100 196C46 170 22 110 34 74C46 42 80 40 100 52C120 40 154 42 166 74C178 110 154 170 100 196Z" fill="#e0303a"/>${[[70,80],[100,74],[130,80],[58,110],[86,108],[114,108],[142,110],[74,140],[100,138],[126,140],[90,166],[110,166]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="6" fill="#ffe08a"/>`).join('')}<path d="M100 58L70 40l18-4-22-18 30 8 4-24 8 24 30-8-22 18 18 4z" fill="#3f9a58"/><ellipse cx="66" cy="96" rx="10" ry="18" fill="#ff7a7a" opacity=".5" transform="rotate(20 66 96)"/>`,
 patate:`<path d="M30 150C20 110 50 70 100 66C150 62 186 96 180 140C176 180 130 198 96 196C58 194 36 178 30 150Z" fill="#c9995c"/>${[[70,110],[120,96],[150,140],[96,160],[60,160]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#8a6234"/>`).join('')}<ellipse cx="74" cy="92" rx="22" ry="9" fill="#e2bb84" opacity=".7" transform="rotate(-20 74 92)"/>`,
 citron:`<path d="M14 130Q14 70 100 62Q186 70 186 130Q186 194 100 196Q14 194 14 130Z" fill="#ffd23d"/><path d="M6 130l14-10v20zM194 130l-14-10v20z" fill="#ffc21a"/><path d="M100 64q20-30 54-26q-14 30-54 26z" fill="#4fb56c"/><ellipse cx="66" cy="100" rx="26" ry="10" fill="#fff3a0" opacity=".7" transform="rotate(-15 66 100)"/>${[[60,140],[100,120],[140,150],[120,174],[80,170]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#e6b400"/>`).join('')}`,
 tomate:`<path d="M100 196C40 196 12 160 14 124C16 84 52 62 100 62C148 62 184 84 186 124C188 160 160 196 100 196Z" fill="#e0453a"/><path d="M72 66Q80 120 76 196M128 66Q120 120 124 196" stroke="#c4362c" stroke-width="5" fill="none"/><path d="M100 70l-34-6 22-10-14-20 26 12 0-24 10 24 24-12-12 20 24 10-34 6z" fill="#3f9a58"/><rect x="96" y="30" width="8" height="18" rx="4" fill="#3f9a58"/><ellipse cx="56" cy="104" rx="20" ry="10" fill="#ff8a7a" opacity=".6" transform="rotate(-25 56 104)"/>`,
 betterave:`<path d="M100 196q-6-30 0-40" stroke="#7a1f4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M100 170C50 170 34 136 38 110C42 82 70 68 100 68C130 68 158 82 162 110C166 136 150 170 100 170Z" fill="#8a2556"/><path d="M90 72Q60 30 40 10Q80 16 98 66M104 70Q110 20 140 4Q148 40 108 72M112 74Q150 40 180 40Q166 72 116 78" fill="#4fb56c"/><path d="M90 72Q74 40 60 22M104 70Q114 34 132 14M112 74Q140 52 166 46" stroke="#b03070" stroke-width="4" fill="none"/><ellipse cx="68" cy="102" rx="16" ry="8" fill="#c0508a" opacity=".6" transform="rotate(-25 68 102)"/>`,
 choufleur:`<path d="M10 150Q20 90 60 120Q50 60 100 96Q150 60 140 120Q180 90 190 150Q170 196 100 196Q30 196 10 150Z" fill="#5fa84a"/>${[[60,122,26],[100,108,30],[140,122,26],[80,140,26],[120,140,26],[100,150,22],[56,150,18],[144,150,18]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f6efdc"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#fffaf0"/>`).join('')}`,
 courge:`<path d="M10 150Q10 104 60 100H150Q194 104 194 150Q194 196 150 196H60Q10 196 10 150Z" fill="#a9cf6a"/>${[0,1,2,3].map(j=>`<path d="M24 ${118+j*20}Q100 ${110+j*20} 182 ${118+j*20}" stroke="#4f8a3a" stroke-width="7" fill="none"/>`).join('')}<path d="M192 146l8-10v24z" fill="#8a6234"/><ellipse cx="60" cy="118" rx="30" ry="7" fill="#9fd07a" opacity=".6"/>`,
 pasteque:`<path d="M100 196C40 196 8 168 8 130C8 92 44 66 100 66C156 66 192 92 192 130C192 168 160 196 100 196Z" fill="#3f8a3a"/>${[0,1,2,3,4].map(j=>{const x=30+j*35;return `<path d="M${x} 74Q${x-14} 130 ${x} 192" stroke="#255e28" stroke-width="10" fill="none"/>`;}).join('')}<ellipse cx="60" cy="100" rx="26" ry="10" fill="#7fc070" opacity=".5" transform="rotate(-20 60 100)"/>`,
 citrouille:`<rect x="92" y="34" width="16" height="34" rx="6" fill="#6b8a3a" transform="rotate(10 100 50)"/><path d="M100 196C30 196 4 166 6 130C8 90 40 66 100 66C160 66 192 90 194 130C196 166 170 196 100 196Z" fill="#ff8a1e"/><path d="M100 70C70 72 58 120 66 196M100 70C130 72 142 120 134 196M60 76C30 90 24 150 40 190M140 76C170 90 176 150 160 190" stroke="#d96a0e" stroke-width="7" fill="none"/><ellipse cx="54" cy="104" rx="16" ry="8" fill="#ffb060" opacity=".7" transform="rotate(-30 54 104)"/>`,
};
const POM_POMPE=`<rect x="10" y="282" width="100" height="16" rx="8" fill="#3b3550"/><rect x="40" y="110" width="40" height="176" rx="12" fill="#2f80da"/><rect x="46" y="120" width="10" height="150" rx="5" fill="#7fb6ff"/><circle cx="60" cy="210" r="22" fill="#fff6e3"/><circle cx="60" cy="210" r="16" fill="#ffffff"/><path class="paig" d="M60 210l0-12" stroke="#e0453a" stroke-width="4" stroke-linecap="round"/><g class="ptige"><rect x="54" y="20" width="12" height="100" rx="4" fill="#b9c0cc"/><rect x="8" y="8" width="104" height="22" rx="11" fill="#e0453a"/></g><rect x="36" y="104" width="48" height="12" rx="5" fill="#23417a"/>`;
SCENES.pompe={
 GY:1150,XC:530,DM:580,PX:880,
 init(){this.A=rythme();this.d=O.map(o=>Math.cbrt(o.kg));this.S=this.d.map(d=>this.DM/d);
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.45*a:0,{cs:i?t0+.45*a:-9,dur:.85*a,...(o.aff||{})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:600,g:.3},{t:t0+.4*a,s:'plop',big:.1+.5*i/N,g:.45},{t:t0+1.32*a,s:'pip',g:.22},{t:t0+1.35*a,s:'note',k:i,g:.25});
    for(let j=0;j<4;j++)SONS.push({t:t0+(.45+.2*j+.1)*a,s:'whoosh',d:.12*a/V,fc:2200,g:.28},{t:t0+(.45+.2*j+.18)*a,s:'toc',f:520,g:.18});}
   else SONS.push({t:.02,s:'plop',big:.1,g:.5},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});
  SONS.push({t:TR+.05,s:'whoosh',d:.5/V,fc:1800,g:.3},{t:TR+.55,s:'plop',big:.1,g:.4});},
 etat(t){   // s : px par unité ; cur : fruit au centre, f : gonflage (0,4 → 1) ; prev : fruit qui recule ; ps : position (0 centre → 1 à gauche) ; st : phase de pompage
  const fin=FT.length&&t>=FT[0];
  if(RB){const q=eio(cl((RP-.05)/.4)),c=cl((RP-.25)/.42);return {s:llog(this.S[N-1],this.S[0],q),prev:N-1,ps:0,pup:q,cur:0,f:1,dy:c<1?-(1-c*c)*850:0,sq:RP>=.7?(RP-.7)*RW:null,st:0};}
  if(fin)return {s:this.S[N-1],cur:N-1,f:1,prev:-1,st:0};
  const {k,a,v}=sortie(t,this.A);if(!k)return {s:this.S[0],cur:0,f:1,prev:-1,sq:t,st:0};
  const z=eio(cl(v/(.35*a))),d=cl((v-.25*a)/(.15*a)),p=(v-.45*a)/(.2*a);
  let f=0;if(p>0){const j=Math.min(4,Math.floor(p)),u=p-j;f=j>=4?1:(j+eio(cl((u-.4)/.5)))/4;}
  return {s:llog(this.S[k-1],this.S[k],z),cur:k,f,prev:k-1,ps:z,dy:v<.4*a?-(1-d*d)*1500:0,sq:v-.4*a,st:p>0&&p<4?p%1:0,fv:v-1.25*a};},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.GY-6}px;width:1160px;height:900px;border-radius:40px;background:#8a6a44"></div><div class="clay" style="left:-40px;top:${this.GY-14}px;width:1160px;height:40px;border-radius:20px;background:#6fae58"></div>`;
  h+=`<svg id="ptu" width="1080" height="1920" style="position:absolute;left:0;top:0"><path id="ptp" fill="none" stroke="#3b3550" stroke-width="14" stroke-linecap="round"/><path id="ptp2" fill="none" stroke="#5a5470" stroke-width="5" stroke-linecap="round"/></svg>`;
  O.forEach((o,i)=>h+=`<div id="pf${i}" class="clay" style="display:none">${svgf('0 0 200 200',POM_F[o.fig])}</div>`);
  h+=`<div id="ppo" class="clay" style="left:${this.PX}px;top:${this.GY-300}px;width:120px;height:300px">${svgf('0 0 120 300',POM_POMPE)}</div>`;
  h+=legendeDiv('plg2',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{f:O.map((_,i)=>g('pf'+i)),po:g('ppo'),tu:g('ptp'),tu2:g('ptp2')});this.tg=this.po.querySelector('.ptige');this.ai=this.po.querySelector('.paig');g('plg2').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),s=e.s,GY=this.GY,XC=this.XC;
  this.f.forEach(x=>x.style.display='none');
  const put=(i,x,w,dy,sx,sy,op)=>{const el=this.f[i];el.style.display='block';el.style.width=el.style.height=w+'px';el.style.opacity=op??1;el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${x-w/2+jit(bi,i*7+1,1.2)}px,${GY-w+(dy||0)+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.5)}deg) scale(${sx},${sy})`;};
  const wc=this.d[e.cur]*s*(.4+.6*e.f);
  if(e.prev>=0){const wp=this.d[e.prev]*(e.pup!=null?this.S[e.prev]:s);
   if(e.pup!=null){const q=e.pup;put(e.prev,XC+900*q*q,wp,0,1,1);}
   else{const xl=XC-this.d[e.cur]*s/2-wp/2-30;put(e.prev,lerp(XC,xl,e.ps),wp,0,1,1);}}
  // le fruit qu'on gonfle : petit rebond à chaque coup de pompe
  let [sx,sy]=e.sq!=null&&e.sq>=0&&e.f==0?ecrase(e.sq):[1,1];
  if(e.fv!=null&&e.fv>=0)[sx,sy]=ecrase(e.fv*.8);
  const pf=e.st>.4&&e.st<.9?.04*Math.sin(Math.PI*(e.st-.4)/.5):0;
  put(e.cur,XC,wc,e.dy,sx*(1+pf),sy*(1+pf));
  // pompe : la poignée descend à chaque coup ; l'aiguille suit le gonflage
  const u=e.st,hy=u<.4?-60*eio(u/.4):-60*(1-eio((u-.4)/.5));this.tg.setAttribute('transform',`translate(0 ${(60+hy).toFixed(1)})`);
  this.ai.setAttribute('transform',`rotate(${(-60+120*e.f).toFixed(1)} 60 210)`);
  this.po.style.transform=`translate(${jit(bi,950,1)}px,${jit(bi,951,1)}px)`;
  // tuyau : de la pompe jusqu'au flanc du fruit
  const hx=XC+wc*.42,hyy=GY-wc*.38+(e.dy||0),x0=this.PX+20,y0=GY-12;
  const dd=`M${x0} ${y0}C${x0-60} ${y0+10} ${hx+40} ${hyy+60} ${hx.toFixed(1)} ${hyy.toFixed(1)}`;
  this.tu.setAttribute('d',e.dy?'':dd);this.tu2.setAttribute('d',e.dy?'':dd);
  tag('');fleche(0);
 }
};
// ================= scène 27 : ruban (un oiseau plane ailes déployées au-dessus d'un mètre ruban de couturière qui se déroule) =================
// oiseau vu de face, cadre -200 -90 400 180 : bouts des ailes à x = ±200
function oiseauFace(p){
 const W=p.type,ty=p.tipY||0;
 let aile;
 if(W=='membrane')aile=`<path d="M-16 -10L-200 ${ty-30}Q-170 0 -150 6Q-130 -6 -110 10Q-90 0 -70 16Q-50 6 -18 22Z" fill="${p.w}"/><path d="M-16 -10L-200 ${ty-30}" stroke="${p.t}" stroke-width="8" stroke-linecap="round"/>`;
 else{const th=W=='pointu'?14:W=='court'?34:26,tip=`-200 ${ty}`;
  aile=`<path d="M-16 -8C-70 ${-th-14} -150 ${-th} ${tip.replace(' ',' ')}C-150 ${th*.7} -80 ${th+6} -16 18Z" fill="${p.w}"/><path d="M-130 ${-th*.9}C-160 ${-th*.7} -185 -10 -200 ${ty}C-170 ${th*.5} -150 ${th*.6} -128 ${th*.7}Z" fill="${p.t}"/>`+
   (W=='large'?[0,1,2,3].map(j=>`<path d="M${-190+j*12} ${ty-4+j*5}l-16 ${3+j*3}" stroke="${p.t}" stroke-width="7" stroke-linecap="round"/>`).join(''):'')+
   (p.pan?`<path d="M-120 ${-th*.2}C-90 ${th*.3} -60 ${th*.6} -30 ${th*.6}" stroke="${p.pan}" stroke-width="10" fill="none" stroke-linecap="round"/>`:'');}
 const bec=p.bl?`<path d="M-6 -30L0 ${-30+p.bl}L6 -30Z" fill="${p.bk}"/>`:`<path d="M-7 -30L0 -16L7 -30Z" fill="${p.bk}"/>`;
 return `<g class="ral">${aile}</g><g class="rar" transform="scale(-1 1)">${aile}</g><path d="M-14 46L0 76L14 46Z" fill="${p.q||p.w}"/><ellipse cx="0" cy="12" rx="24" ry="40" fill="${p.b}"/>${p.v?`<ellipse cx="0" cy="${-14}" rx="20" ry="9" fill="${p.v}"/>`:''}<circle cx="0" cy="-36" r="${p.hr||18}" fill="${p.h}"/>${p.cr?`<path d="M0 -50Q-30 -90 -40 -60Q-14 -58 0 -50Z" fill="${p.cr}"/>`:''}${bec}<circle cx="-8" cy="-40" r="3.5" fill="${NOIR}"/><circle cx="8" cy="-40" r="3.5" fill="${NOIR}"/>`;}
const RUB_F={
 moineau:{type:'court',w:'#a87a52',t:'#5a3a22',b:'#c9a27a',h:'#8a8f99',bk:'#3b3550',v:'#f2efe6',q:'#7a5232'},
 pigeon:{type:'court',w:'#9aa2b0',t:'#3b3550',b:'#b6a0b0',h:'#8d95a3',bk:'#ffb3c0',v:'#ffffff',q:'#7b8391'},
 buse:{type:'large',w:'#a87a52',t:'#3b2618',b:'#e9d5b0',h:'#8a5a33',bk:'#ffd23d',q:'#8a5a33',tipY:-8},
 milan:{type:'large',w:'#c0603a',t:'#2b2f3a',b:'#d9824a',h:'#e9e4dc',bk:'#ffd23d',q:'#e0453a',tipY:-10},
 aigle:{type:'large',w:'#5a3a22',t:'#2b1d12',b:'#6e4526',h:'#c98a4b',bk:'#ffd23d',q:'#3b2618',tipY:-12},
 marabout:{type:'large',w:'#3b3550',t:'#22222e',b:'#f2f2ee',h:'#f4b6c4',bk:'#d9c7a8',bl:46,hr:15,q:'#3b3550',tipY:-6},
 condor:{type:'large',w:'#2b2f3a',t:'#1b1b2e',pan:'#f2f2ee',b:'#2b2f3a',h:'#d9604a',bk:'#e9e4dc',v:'#ffffff',q:'#2b2f3a',tipY:-14},
 albatros:{type:'pointu',w:'#3b3550',t:'#22222e',b:'#ffffff',h:'#ffffff',bk:'#f4c18a',bl:30,q:'#e9e4dc',tipY:6},
 quetzal:{type:'membrane',w:'#d9a066',t:'#8a5a33',b:'#a8744a',h:'#c98a4b',bk:'#e9d5b0',bl:70,hr:16,cr:'#e0453a',q:'#a8744a',tipY:-10},
};
SCENES.ruban={
 X0:110,SP:860,BY:780,RY:1010,
 init(){this.A=rythme();this.S=O.map(o=>this.SP/o.m);this.FP=LT/Math.max(1,Math.round(LT/.9));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.45*a:0,{cs:i?t0+.45*a:-9,dur:.65*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:800,g:.3},{t:t0+.35*a,s:'whoosh',d:.3*a/V,fc:1400,g:.22},{t:t0+.45*a,s:'zip',d:.65*a/V,f:420,g:.3},{t:t0+.45*a,s:'compteur',n:14,f:1000,pas:.65*a/14,g:.1},{t:t0+1.12*a,s:'toc',f:900,g:.3},{t:t0+1.15*a,s:'note',k:i,g:.25});
   else SONS.push({t:.05,s:'whoosh',d:.3,fc:1400,g:.2},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});
  SONS.push({t:TR,s:'zip',d:.7/V,f:900,g:.25},{t:TR+.5,s:'whoosh',d:.4/V,fc:1400,g:.22});},
 etat(t){   // cur/prev oiseaux, s : px par mètre, L : longueur déroulée (m), arrivée de l'oiseau (y), départ du précédent
  if(RB){const q=eio(cl(RP/.55)),c=eio(cl((RP-.15)/.65));return {s:llog(this.S[N-1],this.S[0],q),L:lerp(O[N-1].m,O[0].m,q),cur:0,cy:-(1-c)*700,prev:N-1,pq:cl(RP/.4)};}
  if(FT.length&&t>=FT[0])return {s:this.S[N-1],L:O[N-1].m,cur:N-1,cy:0,prev:-1};
  const {k,a,v}=sortie(t,this.A);if(!k)return {s:this.S[0],L:O[0].m,cur:0,cy:0,prev:-1};
  const z=eio(cl(v/(.4*a))),c=eio(cl((v-.15*a)/(.35*a))),u=eo(cl((v-.45*a)/(.65*a)));
  return {s:llog(this.S[k-1],this.S[k],z),L:lerp(O[k-1].m,O[k].m,u),cur:k,cy:-(1-c)*1100,prev:k-1,pq:cl(v/(.4*a))};},
 build(L){let h=`<svg id="rsv" width="1080" height="1920" style="position:absolute;left:0;top:0;filter:url(#f-clay) drop-shadow(4px 8px 6px rgba(8,8,40,.45))"><path id="rgd" fill="none" stroke="#fff6e3" stroke-width="5" stroke-dasharray="14 12" opacity=".8"/><rect id="rtp" y="${this.RY}" height="74" rx="8" fill="#ffd23d"/><path id="rtk" fill="none" stroke="#5a4a1a" stroke-width="4"/>`;
  for(let j=0;j<14;j++)h+=`<text class="rtx" y="${this.RY+64}" font-family="Fredoka" font-weight="700" font-size="30" text-anchor="middle" fill="#5a4a1a"></text>`;
  h+=`<rect id="rbt" y="${this.RY-4}" width="24" height="82" rx="6" fill="#b9c0cc"/><circle cx="62" cy="${this.RY+37}" r="66" fill="#e0453a"/><circle cx="62" cy="${this.RY+37}" r="40" fill="#ff7a6a"/><circle cx="62" cy="${this.RY+37}" r="14" fill="#fff6e3"/></svg>`;
  for(let j=0;j<4;j++)h+=`<div class="clay rnu" style="width:240px;height:84px"><svg viewBox="0 0 260 90" width="240" height="84" style="display:block"><ellipse cx="130" cy="60" rx="120" ry="30" fill="#ffffff"/><circle cx="90" cy="46" r="34" fill="#ffffff"/><circle cx="150" cy="38" r="40" fill="#ffffff"/></svg></div>`;
  O.forEach((o,i)=>h+=`<div id="rb${i}" class="clay" style="display:none">${svgf('-200 -90 400 180',oiseauFace(RUB_F[o.fig]))}</div>`);
  h+=legendeDiv('rlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{b:O.map((_,i)=>g('rb'+i)),tp:g('rtp'),tk:g('rtk'),gd:g('rgd'),bt:g('rbt'),tx:[...L.querySelectorAll('.rtx')],nu:[...L.querySelectorAll('.rnu')]});g('rlg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),s=e.s,X0=this.X0,RY=this.RY;
  this.nu.forEach((n,j)=>n.style.transform=`translate(${((j*330+1400*t/LT)%1400)-260}px,${500+j*60+(j%2)*30}px) scale(${.7+.08*j})`);
  // ruban : longueur déroulée, graduations qui se resserrent quand la caméra recule
  const len=Math.max(30,e.L*s);this.tp.setAttribute('x',X0-10);this.tp.setAttribute('width',len+10);this.bt.setAttribute('x',X0+len-6);
  const steps=[.01,.02,.05,.1,.2,.5,1,2,5],st=steps.find(x=>x*s>=110)||5;let d='',j=0;
  for(let m=0;m*s<=len+1;m+=st/5){const x=X0+m*s,maj=Math.abs(m/st-Math.round(m/st))<1e-6;d+=`M${x.toFixed(1)} ${RY}v${maj?34:18}`;
   if(maj&&j<this.tx.length&&m>0){const el=this.tx[j++];el.setAttribute('x',x.toFixed(1));el.textContent=m<1-1e-9?fr(Math.round(m*100))+' CM':(Math.abs(m-Math.round(m))<1e-9?fr(Math.round(m)):m.toFixed(1).replace('.',','))+' M';}}
  for(;j<this.tx.length;j++)this.tx[j].textContent='';
  this.tk.setAttribute('d',d);
  // oiseaux : battements d'ailes réguliers (boucle parfaite)
  this.b.forEach(x=>x.style.display='none');
  const fl=Math.sin(2*Math.PI*t/this.FP);
  const put=(i,sc,dx,dy,op)=>{const el=this.b[i],w=O[i].m*sc,hh=w*180/400;el.style.display='block';el.style.width=w+'px';el.style.height=hh+'px';el.style.opacity=op??1;
   el.style.transform=`translate(${X0+w/2+dx-w/2+jit(bi,i*7+1,1.2)}px,${this.BY-hh/2+dy+jit(bi,i*7+2,1.2)}px) rotate(${jit(bi,i*7+3,.5)}deg)`;
   el.querySelectorAll('.ral,.rar').forEach((g,k)=>g.setAttribute('transform',`${k?'scale(-1 1) ':''}rotate(${(7*fl).toFixed(2)} -16 0)`));};
  if(e.prev>=0&&e.pq<1){const q=e.pq;put(e.prev,this.S[e.prev],0,-1200*q*q-20*fl);}
  put(e.cur,s,0,e.cy-10*fl);
  // repères pointillés : bouts des ailes → ruban
  const w=O[e.cur].m*s,gy=this.BY+e.cy;this.gd.setAttribute('d',e.cy<-5?'':`M${X0} ${gy}V${RY}M${X0+w} ${gy}V${RY}`);
  tag('');fleche(0);
 }
};
// ================= scène 28 : toupie (chaque astre tourne comme une toupie, à sa vraie cadence relative ; l'ancienne vacille et tombe) =================
// texture qui défile : bande de 300 unités répétée deux fois, vue à travers un disque de 100 unités
const TOU_P={
 jupiter:{b:'#e3bd8e',k:'bd',c:['#b9774a','#f3e0c3'],sp:'#c8553a'},
 saturne:{b:'#ead6a6',k:'bd',c:['#cfb27a','#f5e9c8'],an:1},
 neptune:{b:'#3a5ee0',k:'bd',c:['#2743ad','#7693f5'],sp:'#1f3790'},
 uranus:{b:'#9fe3e6',k:'bd',c:['#86d3d8','#c4f1f2']},
 terre:{b:'#2f80da',k:'te',c:['#4fb56c','#2f9f5e']},
 mars:{b:'#dd6238',k:'cr',c:['#a8421f','#f39062']},
 pluton:{b:'#d9c3a0',k:'cr',c:['#b49a76','#f6efe2'],co:1},
 lune:{b:'#b9bcc4',k:'cr',c:['#8f939c','#dcdee3']},
 mercure:{b:'#a09a94',k:'cr',c:['#7d7771','#c4beb8']},
 venus:{b:'#f0c06a',k:'nu',c:['#e0a24a','#fbe0a6']},
};
function touTex(k,s0){const P=TOU_P[k],c=P.c;let f=`<rect x="0" y="-10" width="300" height="120" fill="${P.b}"/>`;
 if(P.k=='bd'){for(let j=0;j<8;j++)f+=`<rect x="0" y="${6+j*12+rnd(j,s0)*4}" width="300" height="${4+rnd(j,s0+1)*5}" fill="${c[j%2]}"/>`;if(P.sp)f+=`<ellipse cx="200" cy="64" rx="16" ry="8" fill="${P.sp}"/>`;}
 if(P.k=='cr'||P.k=='te'||P.k=='nu')for(let j=0;j<14;j++){const x=rnd(j,s0+3)*300,y=12+rnd(j,s0+4)*76,r=P.k=='te'?14+rnd(j,s0+5)*14:4+rnd(j,s0+5)*9;
  f+=P.k=='te'?`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r*.7).toFixed(0)}" fill="${c[j%2]}"/>`:P.k=='nu'?`<path d="M${(x-30).toFixed(0)} ${y.toFixed(0)}q15-${(r).toFixed(0)} 30 0t30 0" stroke="${c[j%2]}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${c[0]}"/><circle cx="${(x-r*.25).toFixed(0)}" cy="${(y-r*.25).toFixed(0)}" r="${(r*.6).toFixed(0)}" fill="${mix(c[0],'#000000',.15)}"/>`;}
 if(P.co)f+=`<path d="M210 52q8-10 16-2q8-8 16 2q-4 12-16 20q-12-8-16-20z" fill="${c[1]}"/>`;
 if(k=='mars')f+=`<ellipse cx="150" cy="2" rx="300" ry="9" fill="#fff3e6"/>`;
 if(k=='terre')f+=`<ellipse cx="150" cy="0" rx="300" ry="8" fill="#ffffff"/><ellipse cx="150" cy="100" rx="300" ry="8" fill="#ffffff"/>`;
 f+=`<path d="M90 50V24" stroke="#3b3550" stroke-width="2.4"/><path d="M90 24l14 5-14 5z" fill="#e0453a"/>`;   // petit drapeau : repère de rotation
 return f;}
SCENES.toupie={
 GY:1150,R:280,XC:540,
 init(){this.A=rythme();
  this.P=O.map(o=>{const p=.25*Math.sqrt(o.h/9.9);return LT/Math.max(1,Math.round(LT/p));});   // durée visible d'un tour (s de scène), réglée pour boucler
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.4*a:0,{cs:i?t0+.4*a:-9,dur:.5*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:500,g:.3},{t:t0+.15*a,s:'toc',f:300,g:.25},{t:t0+.4*a,s:'plop',big:.2,g:.45},{t:t0+.45*a,s:'zip',d:.5*a/V,f:Math.max(180,900-60*i),g:.18},{t:t0+.9*a,s:'note',k:i,g:.24});
   else SONS.push({t:.3,s:'note',k:0,g:.22});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});
  for(let i=0;i<N;i++){const a=i?T[i]:0,b=i<N-1?T[i+1]:TR;if(this.P[i]<.6)for(let tt=a+.6;tt<b-.2;tt+=.45)SONS.push({t:tt,s:'whoosh',d:.4/V,fc:2600,g:.05});}
 },
 etat(t){const fin=FT.length&&t>=FT[0];
  if(RB||fin)return {cur:N-1,prev:-1};
  const {k,a,v}=sortie(t,this.A);if(!k)return {cur:0,prev:-1};
  const d=cl((v-.2*a)/(.2*a));return {cur:k,prev:k-1,fq:eio(cl(v/(.4*a))),dy:v<.4*a?-(1-d*d)*1500:0,sq:v-.4*a};},
 build(L){const R=this.R;let h=`<div class="clay" style="left:-40px;top:${this.GY-10}px;width:1160px;height:900px;border-radius:40px;background:#a8744a"></div><div class="clay" style="left:-40px;top:${this.GY-10}px;width:1160px;height:26px;border-radius:13px;background:#c98a4b"></div>`;
  for(let j=0;j<16;j++){const r=4+rnd(j,71)*8;h+=`<div class="star" style="width:${r}px;height:${r}px;transform:translate(${30+rnd(j,72)*1020}px,${470+rnd(j,73)*560}px)"></div>`;}
  O.forEach((o,i)=>{const P=TOU_P[o.fig];
   h+=`<div id="tq${i}" class="clay" style="display:none;width:${2*R}px;height:${2*R+120}px;filter:url(#f-clay) drop-shadow(10px 18px 12px rgba(8,8,40,.5))"><svg viewBox="-20 -24 140 152" width="${2*R+56}" height="${2*R+120}" style="overflow:visible;display:block;margin-left:-28px"><defs><clipPath id="tqc${i}"><circle cx="50" cy="50" r="50"/></clipPath><radialGradient id="tqh${i}" cx="33%" cy="27%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient></defs>`+
    `<path d="M44 96L50 124L56 96Z" fill="#8a5a33"/><rect x="46" y="-22" width="8" height="26" rx="4" fill="#8a5a33"/><circle cx="50" cy="-22" r="6" fill="#e0453a"/>`+
    (P.an?`<ellipse cx="50" cy="50" rx="78" ry="16" fill="none" stroke="#d9c08a" stroke-width="9"/>`:'')+
    `<circle cx="50" cy="50" r="50" fill="${P.b}"/><g clip-path="url(#tqc${i})"><g class="tqt">${touTex(o.fig,o.fig.length*7)}<g transform="translate(300 0)">${touTex(o.fig,o.fig.length*7)}</g></g></g><circle cx="50" cy="50" r="50" fill="url(#tqh${i})"/>`+
    (P.an?`<path d="M-28 50A78 16 0 0 0 128 50" fill="none" stroke="#e8d3a0" stroke-width="9"/>`:'')+`</svg></div>`;});
  for(let j=0;j<4;j++)h+=`<div class="tqv" style="width:80px;height:12px;border-radius:6px;background:#fff6e3;opacity:.7"></div>`;
  h+=legendeDiv('tqlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{q:O.map((_,i)=>g('tq'+i)),tx:O.map((_,i)=>g('tq'+i).querySelector('.tqt')),vl:[...L.querySelectorAll('.tqv')]});g('tqlg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),R=this.R,GY=this.GY,XC=this.XC;
  this.q.forEach(x=>x.style.display='none');
  const put=(i,x,dy,rot,sx,sy)=>{const el=this.q[i],P=this.P[i],sens=O[i].envers?-1:1,ph=((t/P)%1+1)%1;
   this.tx[i].setAttribute('transform',`translate(${(-sens*ph*300+(sens<0?0:0)).toFixed(2)} 0)${sens<0?'':''}`);
   if(sens<0)this.tx[i].setAttribute('transform',`translate(${(-300+ph*300).toFixed(2)} 0)`);
   el.style.display='block';el.style.transformOrigin=`50% ${(124+24)/152*100}%`;
   const wob=2.2*Math.sin(2*Math.PI*t/(LT/Math.max(1,Math.round(LT/1.3)))+O[i].fig.length);
   el.style.transform=`translate(${x-R+jit(bi,i*7+1,1)}px,${GY-(2*R+120)+12+dy+jit(bi,i*7+2,1)}px) rotate(${(rot+wob).toFixed(2)}deg) scale(${sx||1},${sy||1})`;};
  if(e.prev>=0){const q=e.fq;put(e.prev,XC+700*q*q,0,75*eio(cl(q*1.6)));}
  const [sx,sy]=e.sq!=null&&e.sq>=0?ecrase(e.sq):[1,1];
  put(e.cur,XC,e.dy||0,0,sx,sy);
  // traits de vitesse pour les toupies rapides
  const P=this.P[e.cur],fast=P<.7&&!e.dy;
  this.vl.forEach((v,j)=>{if(!fast){v.style.display='none';return;}const ph=((t/.4+j/4)%1+1)%1;v.style.display='block';v.style.opacity=.7*(1-ph);
   v.style.transform=`translate(${XC+(j%2?R+30:-R-110)+(j%2?1:-1)*ph*40}px,${GY-R-160+j*60}px)`;});
  tag('');fleche(0);
 }
};
// ================= scène 29 : marathon (l'histoire de l'univers = 42,195 km ; le coureur reste au même endroit de l'écran, la route défile et la caméra zoome vers l'arrivée) =================
const MAR_F={   // icônes des repères, cadre 0 0 200 200
 bigbang:`${[...Array(12)].map((_,j)=>{const a=j*Math.PI/6;return `<path d="M${(100+30*Math.cos(a)).toFixed(0)} ${(100+30*Math.sin(a)).toFixed(0)}L${(100+(j%2?70:92)*Math.cos(a)).toFixed(0)} ${(100+(j%2?70:92)*Math.sin(a)).toFixed(0)}" stroke="${j%2?'#ff7a1f':'#ffd23d'}" stroke-width="14" stroke-linecap="round"/>`;}).join('')}<circle cx="100" cy="100" r="40" fill="#fff3c9"/>`,
 terre:svgObj({look:'terre'},81).replace('<svg viewBox="0 0 100 100" width="100%" height="100%"','<svg x="20" y="20" width="160" height="160" viewBox="0 0 100 100"'),
 cellule:`<ellipse cx="100" cy="110" rx="80" ry="62" fill="#9bd14a"/><ellipse cx="86" cy="100" rx="26" ry="22" fill="#5f9e2e"/><circle cx="140" cy="130" r="9" fill="#c4ec86"/><circle cx="60" cy="140" r="7" fill="#c4ec86"/><ellipse cx="70" cy="70" rx="22" ry="8" fill="#dff7b0" opacity=".7"/>`,
 dino:`<path d="M20 120q-10-30 30-30h70q20-50 50-50q24 0 20 24q-4 16-30 16l-14 34q-6 26-40 26H60z" fill="#4fb56c"/><rect x="62" y="140" width="22" height="50" rx="9" fill="#3f9a58"/><rect x="104" y="140" width="22" height="50" rx="9" fill="#3f9a58"/><circle cx="172" cy="56" r="6" fill="${NOIR}"/><path d="M70 94l10-20 10 20zM96 94l10-22 10 22z" fill="#ffd23d"/>`,
 meteore:`<path d="M40 40L120 110" stroke="#ff9a3d" stroke-width="30" stroke-linecap="round" opacity=".7"/><path d="M20 70L110 130" stroke="#ffd23d" stroke-width="16" stroke-linecap="round" opacity=".7"/><circle cx="135" cy="135" r="45" fill="#7a6a5e"/><circle cx="120" cy="124" r="12" fill="#5e5048"/><circle cx="150" cy="150" r="8" fill="#5e5048"/>`,
 humain:`<rect x="78" y="130" width="16" height="60" rx="7" fill="#c98a4b"/><rect x="106" y="130" width="16" height="60" rx="7" fill="#c98a4b"/><path d="M68 70h64l8 70H60z" fill="#a8744a"/><path d="M60 100l-20 30M140 100l20 30" stroke="#f2c29b" stroke-width="13" stroke-linecap="round"/><circle cx="100" cy="46" r="28" fill="#f2c29b"/><path d="M70 40q0-34 30-32q32 0 30 34q-14-14-30-12q-16-2-30 10z" fill="#5a3a22"/><circle cx="92" cy="50" r="3.5" fill="${NOIR}"/><circle cx="110" cy="50" r="3.5" fill="${NOIR}"/>`,
 pyramide:`<path d="M10 190L100 40l90 150z" fill="#e2c57f"/><path d="M100 40l90 150h-70z" fill="#cfae63"/><g stroke="#c4a058" stroke-width="4">${[80,110,140,170].map(y=>`<path d="M${100-(y-40)*.6} ${y}H${100+(y-40)*.6}"/>`).join('')}</g>`,
 toi:`<rect x="80" y="128" width="16" height="62" rx="7" fill="#3b3550"/><rect x="104" y="128" width="16" height="62" rx="7" fill="#3b3550"/><rect x="72" y="70" width="56" height="70" rx="20" fill="#e0453a"/><path d="M74 86l-24-30M126 86l24-30" stroke="#f2c29b" stroke-width="13" stroke-linecap="round"/><circle cx="100" cy="44" r="27" fill="#f2c29b"/><path d="M73 40q2-30 28-28q26 2 26 30q-12-10-26-10q-14 0-28 8z" fill="#2b2f3a"/><circle cx="91" cy="48" r="3.5" fill="${NOIR}"/><circle cx="109" cy="48" r="3.5" fill="${NOIR}"/><path d="M92 58q8 7 16 0" stroke="#c0705a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
};
const MAR_COUREUR=(p)=>`<g transform="translate(0 ${p?-4:0})"><path d="M48 104L${p?30:62} 150L${p?16:60} 160" stroke="#3b3550" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 104L${p?72:40} 146L${p?86:30} 140" stroke="#2b2f3a" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="34" y="52" width="40" height="58" rx="16" fill="#2f80da" transform="rotate(10 54 80)"/><rect x="42" y="66" width="22" height="14" rx="3" fill="#fff6e3" transform="rotate(10 54 80)"/><path d="M56 62L${p?80:36} ${p?84:90}M50 62L${p?30:76} ${p?88:82}" stroke="#f2c29b" stroke-width="10" stroke-linecap="round"/><circle cx="64" cy="34" r="20" fill="#f2c29b"/><path d="M44 30q4-22 24-20q18 2 16 20z" fill="#e0453a"/><circle cx="72" cy="36" r="3" fill="${NOIR}"/></g>`;
SCENES.marathon={
 FX:840,RX:250,RY:1070,MX:42195,
 init(){this.A=rythme();this.S=O.map(o=>(this.FX-this.RX)/o.d);
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.55*a:0,{cs:i?t0+.55*a:-9,dur:.5*a,...(o.aff||{})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.6*a/V,fc:600,g:.32},{t:t0+.55*a,s:'plop',big:.2,g:.4},{t:t0+.62*a,s:'pip',g:.22},{t:t0+.65*a,s:'note',k:i,g:.24});
    for(let j=0;j<6;j++)SONS.push({t:t0+.05*a+j*.08*a,s:'toc',f:380+(j%2)*60,g:.14});}
   else SONS.push({t:.3,s:'note',k:0,g:.22});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});
  SONS.push({t:TR+.1,s:'whoosh',d:.7/V,fc:500,g:.3});},
 etat(t){const fin=FT.length&&t>=FT[0];
  if(RB){const q=eio(cl((RP-.05)/.7));return {d:llog(O[N-1].d,O[0].d,q),cur:q<.5?N-1:0,mv:q>0&&q<1};}
  if(fin)return {d:O[N-1].d,cur:N-1};
  const {k,a,v}=sortie(t,this.A);if(!k)return {d:O[0].d,cur:0};
  const q=eio(cl(v/(.55*a)));return {d:llog(O[k-1].d,O[k].d,q),cur:k,prev:k-1,q,mv:q>0&&q<1};},
 build(L){let h=`<div class="clay" style="left:-40px;top:${this.RY+60}px;width:1160px;height:900px;border-radius:40px;background:#6fae58"></div><div class="clay" style="left:-40px;top:${this.RY-40}px;width:1160px;height:110px;border-radius:24px;background:#5a5470"></div>`;
  h+=`<svg id="msv" width="1080" height="1920" style="position:absolute;left:0;top:0"><path id="mdash" stroke="#fff6e3" stroke-width="8" fill="none" stroke-linecap="round"/><path id="mtk" stroke="#fff6e3" stroke-width="5" fill="none"/>`;
  for(let j=0;j<12;j++)h+=`<text class="mtx" y="${this.RY+122}" font-family="Fredoka" font-weight="700" font-size="34" text-anchor="middle" fill="#fff6e3"></text>`;
  h+=`</svg>`;
  O.forEach((o,i)=>h+=`<div id="mk${i}" class="clay" style="display:none;width:290px;height:478px"><svg viewBox="0 0 200 330" width="290" height="478" style="display:block;overflow:visible"><rect x="94" y="190" width="12" height="140" rx="5" fill="#8a5a33"/><g>${MAR_F[o.fig]}</g></svg></div>`);
  h+=`<div class="clay" style="left:${this.FX-20}px;top:${this.RY-560}px;width:40px;height:600px"><svg viewBox="0 0 40 600" width="40" height="600" style="display:block"><rect x="12" y="0" width="16" height="600" rx="6" fill="#e9e4dc"/></svg></div>`;
  let dam='';for(let y=0;y<4;y++)for(let x=0;x<16;x++)if((x+y)%2)dam+=`<rect x="${x*20}" y="${y*20}" width="20" height="20" fill="#22222e"/>`;
  h+=`<div class="clay" style="left:${this.FX-185}px;top:${this.RY-560}px;width:200px;height:160px"><svg viewBox="0 0 170 160" width="200" height="188" style="display:block"><rect x="0" y="0" width="170" height="80" fill="#fff6e3"/><g transform="scale(.53 1)">${dam}</g><rect x="0" y="86" width="170" height="60" rx="10" fill="#e0453a"/><text x="85" y="128" font-family="Fredoka" font-weight="700" font-size="25" text-anchor="middle" fill="#fff6e3">AUJOURD'HUI</text></svg></div>`;
  h+=`<div id="mcou" class="clay" style="width:200px;height:310px"></div>`;
  h+=legendeDiv('mlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{mk:O.map((_,i)=>g('mk'+i)),dash:g('mdash'),tk:g('mtk'),tx:[...L.querySelectorAll('.mtx')],cou:g('mcou')});
  this.cp=[0,1].map(p=>svgf('0 0 110 170',MAR_COUREUR(p)));g('mlg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),s=(this.FX-this.RX)/e.d,FX=this.FX,RY=this.RY;
  // marquage au sol : il défile quand le coureur avance (échelle logarithmique)
  const ph=(Math.log(e.d)*1.7%1+1)%1;let dd='';for(let j=-1;j<9;j++){const x=(j+ph)*140-60;dd+=`M${x.toFixed(1)} ${RY+15}h70`;}this.dash.setAttribute('d',dd);
  // graduations : distance restante jusqu'à l'arrivée
  const steps=[];for(let p=-5;p<=4;p++)for(const m of [1,2,5])steps.push(m*Math.pow(10,p));
  const st=steps.find(x=>x*s>=150)||10000;let d='',j=0;
  for(let m=0;FX-m*s>-40&&j<this.tx.length;m+=st){const x=FX-m*s;d+=`M${x.toFixed(1)} ${RY+52}v18`;const el=this.tx[j++];el.setAttribute('x',x.toFixed(1));
   el.textContent=m==0?'0':m>=1000?fr(+(m/1000).toFixed(1))+' KM':m>=1?fr(+m.toFixed(1))+' M':m>=.01?fr(+(m*100).toFixed(1))+' CM':fr(+(m*1000).toFixed(2))+' MM';}
  for(;j<this.tx.length;j++)this.tx[j].textContent='';this.tk.setAttribute('d',d);
  // repères : chaque événement planté à sa distance de l'arrivée
  this.mk.forEach((m,i)=>{const x=FX-O[i].d*s;if(x<-300||O[i].d<e.d*.999||(i==0&&e.cur!=0&&!RB)||(RB&&i!=0&&i!=N-1)){m.style.display='none';return;}
   m.style.display='block';m.style.transform=`translate(${x-145+jit(bi,i*7+1,1)}px,${RY-470+jit(bi,i*7+2,1)}px) rotate(${jit(bi,i*7+3,.6)}deg)`;});
  // coureur : toujours au même endroit, il court quand la route défile
  const run=e.mv,p=run?bi%2:(Math.floor(bi/2)%2);this.cou.innerHTML=this.cp[p];
  this.cou.style.transform=`translate(${this.RX+40+jit(bi,900,1)}px,${RY-290+(run?-6*Math.abs(Math.sin(t*14)):-4*Math.abs(Math.sin(t*7)))+jit(bi,901,1)}px)`;
  tag('');fleche(0);
 }
};
// ================= scène 30 : boulier (chaque nombre s'écrit sur un boulier géant : une tige par chiffre, le boulier s'élargit) =================
const BOU_F={   // icônes, cadre 0 0 100 100
 dentlait:`<path d="M30 30q20-14 40 0q8 20 0 40q-4 20-10 22q-6-12-10-12q-4 0-10 12q-6-2-10-22q-8-20 0-40z" fill="#fffaf0" transform="translate(10 10) scale(.8)"/>`,
 dent:`<path d="M24 22q26-16 52 0q10 24 0 46q-4 24-12 26q-6-16-14-16q-8 0-14 16q-8-2-12-26q-10-22 0-46z" fill="#fffaf0"/><ellipse cx="38" cy="32" rx="8" ry="5" fill="#ffffff"/>`,
 os:`<g transform="rotate(-30 50 50)"><rect x="22" y="42" width="56" height="16" rx="8" fill="#f6efdc"/><circle cx="22" cy="40" r="12" fill="#f6efdc"/><circle cx="22" cy="60" r="12" fill="#f6efdc"/><circle cx="78" cy="40" r="12" fill="#f6efdc"/><circle cx="78" cy="60" r="12" fill="#f6efdc"/></g>`,
 osbebe:`<g transform="translate(18 18) scale(.64) rotate(-30 50 50)"><rect x="22" y="42" width="56" height="16" rx="8" fill="#f6efdc"/><circle cx="22" cy="40" r="12" fill="#f6efdc"/><circle cx="22" cy="60" r="12" fill="#f6efdc"/><circle cx="78" cy="40" r="12" fill="#f6efdc"/><circle cx="78" cy="60" r="12" fill="#f6efdc"/></g><circle cx="80" cy="22" r="12" fill="#f2c29b"/><path d="M74 20q6-8 12 0" stroke="#c98a4b" stroke-width="3" fill="none"/>`,
 neurone:`<g stroke="#ff9ad0" stroke-width="5" stroke-linecap="round" fill="none"><path d="M50 50L18 22M50 50L14 58M50 50L36 88M50 50L84 20M50 50l40 40l8-6M90 90l-10 8"/><path d="M18 22l-8-4M18 22l-2-10M14 58l-10 4M36 88l-6 8"/></g><circle cx="50" cy="50" r="15" fill="#ff7ab8"/><circle cx="50" cy="50" r="6" fill="#c0407a"/>`,
 cellule:`<circle cx="50" cy="50" r="42" fill="#ffb3c0"/><circle cx="50" cy="50" r="42" fill="none" stroke="#e0607a" stroke-width="4"/><circle cx="46" cy="46" r="15" fill="#a0406a"/><ellipse cx="70" cy="68" rx="8" ry="4" fill="#e0607a"/><ellipse cx="28" cy="70" rx="6" ry="3" fill="#e0607a"/>`,
 bacterie:ZFIG.bacterie.s,atome:ZFIG.atome.s,
};
SCENES.boulier={
 XR:1000,XL:80,Y0:770,Y1:1125,MAXR:28,
 init(){this.A=rythme();this.D=O.map(o=>{const s=o.chiffres||String(Math.round(o.n));return [...s].reverse().map(Number);});
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.45*a:0,{cs:i?t0+.45*a:-9,dur:.5*a,...(o.aff||{})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:700,g:.28},{t:t0+.15*a,s:'plop',big:.1,g:.35},{t:t0+.95*a,s:'note',k:i,g:.24});
    const nb=Math.min(16,4+this.D[i].length);for(let j=0;j<nb;j++)SONS.push({t:t0+(.35+.5*j/nb)*a,s:'toc',f:900+(j%3)*140,g:.2});}
   else SONS.push({t:.3,s:'note',k:0,g:.22});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});},
 etat(t){const fin=FT.length&&t>=FT[0];
  if(RB||fin)return {a:N-1,b:N-1,q:1,ic:N-1};
  const {k,a,v}=sortie(t,this.A);if(!k)return {a:0,b:0,q:1,ic:0};
  return {a:k-1,b:k,q:cl((v-.3*a)/(.6*a)),w:eio(cl(v/(.4*a))),ic:k,iq:cl((v-.1*a)/(.25*a)),v,a2:a};},
 build(L){let h=`<svg id="bsv" width="1080" height="1920" style="position:absolute;left:0;top:0;filter:url(#f-clay) drop-shadow(6px 12px 8px rgba(8,8,40,.45))"><rect id="bfr" rx="26" fill="none" stroke="#8a5a33" stroke-width="34"/><rect id="bbar" height="16" rx="8" fill="#6e4526"/><g id="brods"></g><g id="bbeads"></g></svg>`;
  O.forEach((o,i)=>h+=`<div id="bic${i}" class="clay" style="display:none;width:240px;height:240px">${svgf('0 0 100 100',BOU_F[o.fig])}</div>`);
  h+=`<div id="bnd" class="ln" style="top:1172px;width:1080px;text-align:center;font-size:40px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)"></div>`;
  h+=legendeDiv('blg2',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  let r='',bd='';for(let j=0;j<this.MAXR;j++){r+=`<rect class="brd" width="8" rx="4" fill="#d9c7a8"/>`;for(let k=0;k<9;k++)bd+=`<rect class="bbd" rx="10"/>`;}
  g('brods').innerHTML=r;g('bbeads').innerHTML=bd;
  Object.assign(this,{fr:g('bfr'),bar:g('bbar'),rd:[...L.querySelectorAll('.brd')],bd:[...L.querySelectorAll('.bbd')],ic:O.map((_,i)=>g('bic'+i)),nd:g('bnd')});g('blg2').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),Da=this.D[e.a],Db=this.D[e.b],na=Da.length,nb=Db.length,w=e.w??1,n=lerp(na,nb,w),nr=Math.max(na,nb);
  const sp=Math.min(110,(this.XR-this.XL)/Math.max(3,n)),XR=540+n*sp/2,Y0=this.Y0,Y1=this.Y1,H=Y1-Y0,bh=Math.min(H/12.5,sp*.62),bw=Math.min(sp*.86,90);
  const left=XR-n*sp;
  this.fr.setAttribute('x',left-24);this.fr.setAttribute('y',Y0-40);this.fr.setAttribute('width',n*sp+48);this.fr.setAttribute('height',H+80);
  this.bar.setAttribute('x',left-10);this.bar.setAttribute('width',n*sp+20);this.bar.setAttribute('y',Y0+H*.3-8);
  this.rd.forEach((r,j)=>{if(j>=Math.ceil(n)){r.setAttribute('height',0);return;}const x=XR-(j+.5)*sp;r.setAttribute('x',x-4);r.setAttribute('y',Y0-20);r.setAttribute('height',H+40);});
  // perles : le chiffre de chaque tige = nombre de perles poussées vers le haut (au-dessus de la barre)
  for(let j=0;j<this.MAXR;j++){const x=XR-(j+.5)*sp,da=Da[j]||0,db=Db[j]||0,vis=j<Math.ceil(n)-(n%1&&j>=Math.min(na,nb)?0:0),grp=Math.floor(j/3)%2;
   const lag=cl((e.q*1.6-(j/Math.max(1,nr))*.6)),dq=eio(lag),col=grp?'#2f80da':'#ffb11f';
   for(let k=0;k<9;k++){const el=this.bd[j*9+k];if(!vis||j>=Math.ceil(n)){el.setAttribute('width',0);continue;}
    const upA=k<da,upB=k<db,yu=Y0+k*bh*1.02,yd=Y1-(9-k)*bh*1.02,ya=upA?yu:yd,yb=upB?yu:yd,y=lerp(ya,yb,dq);
    const on=lerp(upA?1:0,upB?1:0,dq);
    el.setAttribute('x',(x-bw/2+jit(bi,j*9+k,.6)).toFixed(1));el.setAttribute('y',(y+jit(bi,j*9+k+300,.6)).toFixed(1));el.setAttribute('width',bw.toFixed(1));el.setAttribute('height',(bh*.92).toFixed(1));
    el.setAttribute('rx',(Math.min(bw,bh)*.45).toFixed(1));el.setAttribute('fill',on>.5?col:'#cfc8bc');}}
  // icône de l'objet compté
  this.ic.forEach(x=>x.style.display='none');
  const ic=this.ic[e.ic],iq=e.iq??1;ic.style.display='block';const [sx,sy]=e.v!=null?ecrase(e.v-.35*e.a2):(t<1?ecrase(t):[1,1]);
  ic.style.transformOrigin='50% 100%';ic.style.transform=`translate(${540-120+jit(bi,950,1)}px,${470+(1-iq)*(-700)+jit(bi,951,1)}px) scale(${sx},${sy}) rotate(${4*Math.sin(2*Math.PI*t/(LT/Math.max(1,Math.round(LT/1.6))))}deg)`;
  if(e.v!=null&&e.iq<1&&e.a!=e.b){const p=this.ic[e.a];p.style.display='block';const q=cl(e.v/(.2*e.a2));p.style.transform=`translate(${540-120-900*q*q}px,470px)`;}
  const nd=Math.round(n);this.nd.textContent=nd>1?fr(nd)+' CHIFFRES':'';
  tag('');fleche(0);
 }
};
// ================= intro : écran d'accroche (2 à 3 s) posé par-dessus une scène existante (D.base), puis il glisse vers le haut =================
SCENES.intro={
 init(){this.B=SCENES[D.base];this.B.init.call(this.B);const I=D.intro,d=I.dur;
  SONS.push({t:.02,s:'plop',big:.7,g:.7},{t:.05,s:'accord',g:.22},{t:d-.35,s:'whoosh',d:.4/V,fc:900,g:.35});
  if(I.type=='face')SONS.push({t:.45,s:'plop',big:.8,g:.6},{t:.9,s:'pip',g:.3});
  if(D.rythme)O.forEach((o,i)=>{if(o.info)SONS.push({t:(i?T[i]:d)+(o.infoA||1.3),s:'toc',f:1500,g:.28},{t:(i?T[i]:d)+(o.infoA||1.3)+.02,s:'pip',g:.16});if(i)SONS.push({t:T[i]+.45,s:'plop',big:.35,g:.3});});
  if(I.type=='quiz'){const L5=d>=4;for(let j=0;j<3;j++)SONS.push({t:.3+j*.4,s:'plop',big:.2,g:.45});if(L5)for(let j=0;j<7;j++)SONS.push({t:1.6+j*.55,s:'toc',f:900+j*80,g:.3+j*.03});else for(let j=0;j<3;j++)SONS.push({t:1.4+j*.35,s:'toc',f:900+j*200,g:.35});}
  if(D.musique){const bt=.6*V,seq=[5,7,9,7,6,8,10,8,4,7,9,7,5,7,9,10];for(let k=0,tt=0;tt<TR-.2;k++,tt+=bt){SONS.push({t:tt,s:'note',k:seq[k%16],g:.075,d:.9});if(k%2)SONS.push({t:tt,s:'toc',f:2400,g:.05});if(k%4==0)SONS.push({t:tt,s:'plop',big:.9,g:.16});}}
  if(I.type=='toi')SONS.push({t:1.15,s:'plop',big:.9,g:.7},{t:1.2,s:'pip',g:.3});
  if(I.type=='choc')SONS.push({t:.5,s:'plop',big:.5,g:.55});},
 build(L){this.B.build.call(this.B,L);const I=D.intro,F=TRN_F,fig=(k,w)=>`<div class="clay" style="width:${w}px;height:${w*200/240}px">${svgf('0 0 240 200',F[k])}</div>`;
  const tx=(t,sz,col,sh)=>`<div class="ln" style="font-size:${sz}px;color:${col};text-shadow:0 ${sz/14}px 0 ${sh},0 ${sz/6}px ${sz/5}px rgba(0,0,0,.4);text-align:center;line-height:1.05">${t}</div>`;
  const Y='#ffe08a',YS='#b8892b',W='#fff6e3',WS='#8c8168',R='#ff7d5c',RS='#a83f25';let h='';
  if(I.type=='choc')h=`<div class="ib" data-y="330">${tx('22 MOIS',220,Y,YS)}</div><div class="ib" data-y="590" data-t=".5">${tx('DANS LE VENTRE ?!',100,W,WS)}</div><div class="ib" data-y="700" data-t=".2" data-b="1">${fig('elephant',900)}</div>`;
  if(I.type=='face')h=`<div class="ib" data-y="300">${tx('33 FOIS PLUS<br>LONGTEMPS ?!',104,Y,YS)}</div><div class="ib" data-y="640" data-x="-270" data-b="1">${fig('souris',520)}</div><div class="ib" data-y="560" data-x="170" data-t=".45" data-b="1">${fig('elephant',660)}</div><div class="ib" data-y="830" data-t=".7"><div class="clay" style="width:150px;height:150px;border-radius:50%;background:#e0453a;display:flex;align-items:center;justify-content:center">${tx('VS',74,W,RS)}</div></div><div class="ib" data-y="1140" data-x="-270">${tx('20 JOURS',96,W,WS)}</div><div class="ib" data-y="1140" data-x="230" data-t=".45">${tx('22 MOIS',96,R,RS)}</div>`;
  const L5=I.dur>=4;
  const QC=I.c?I.c.map(k=>QFIG[k]):['girafe','baleine','elephant'].map(k=>({vb:'0 0 240 200',s:F[k]})),qf=(o,w)=>`<div class="clay" style="width:${w}px;height:${w*o.vb.split(' ')[3]/o.vb.split(' ')[2]}px">${svgf(o.vb,o.s)}</div>`;
  if(I.type=='quiz')h=`<div class="ib" data-y="320">${tx(I.q||'DEVINE LE RECORD :',92,Y,YS)}</div><div class="ib" data-y="430" data-t="${L5?.4:0}">${tx(I.sq||'QUI RESTE LE PLUS LONGTEMPS<br>DANS LE VENTRE ?',62,W,WS)}</div>`+QC.map((qo,j)=>`<div class="ib" data-y="${L5?560+j*235:600+j*250}" data-x="-40" data-t="${L5?.3+j*.4:.3+j*.35}" data-b="1"><div style="display:flex;align-items:center;gap:30px"><div class="clay" style="width:110px;height:110px;border-radius:24px;background:${['#2f80da','#4fb56c','#e0453a'][j]};display:flex;align-items:center;justify-content:center">${tx('ABC'[j],80,W,'#22222e')}</div>${qf(qo,Math.min(330,200*qo.vb.split(' ')[2]/qo.vb.split(' ')[3]))}</div></div>`).join('')+`<div class="ib" data-y="${L5?1335:1380}" data-t="${L5?1.4:1.3}">${tx('RÉPONSE À LA FIN…',72,R,RS)}</div>`+(L5?`<div class="ib" data-y="1440" data-t="1.5" data-bar="1"><div class="clay" style="width:700px;height:30px;border-radius:15px;background:#ffd23d"></div></div>`:'');
  if(I.type=='toi')h=`<div class="ib" data-y="300">${tx('TOI : 9 MOIS<br>DANS LE VENTRE…',96,W,WS)}</div><div class="ib" data-y="640" data-x="-240" data-b="1">${fig('bebe',560)}</div><div class="ib" data-y="560" data-x="210" data-t="1.1" data-d="1" data-b="1">${fig('elephant',720)}</div><div class="ib" data-y="1170" data-t="1.25">${tx('LUI : 22 MOIS ?!',110,R,RS)}</div>`;
  const st=document.getElementById('stage');
  if(D.rythme){const fi=document.createElement('div');fi.className='ln';fi.id='itinf';fi.style.cssText='position:absolute;left:0;top:1163px;width:1080px;text-align:center;color:#ffe08a;text-shadow:0 4px 0 #b8892b,0 10px 12px rgba(0,0,0,.45)';st.appendChild(fi);
   const cp=document.createElement('div');cp.className='ln';cp.id='itcpt';cp.style.cssText='position:absolute;left:0;top:0;font-size:40px;color:#fff6e3;background:rgba(0,0,0,.35);padding:4px 20px;border-radius:30px';st.appendChild(cp);this.fi=fi;this.cp=cp;}
  const ov=document.createElement('div');ov.id='ito';ov.style.cssText=`position:absolute;left:0;top:0;width:1080px;height:1920px;background:linear-gradient(${D.fond[0]},${D.fond[2]})`;ov.innerHTML=h;st.appendChild(ov);
  this.ov=ov;this.it=[...ov.querySelectorAll('.ib')].map(e=>{e.style.position='absolute';e.style.left='0';e.style.top='0';return {e,y:+e.dataset.y,x:+(e.dataset.x||0),t:+(e.dataset.t||0),b:!!e.dataset.b,d:!!e.dataset.d,bar:!!e.dataset.bar};});},
 draw(t,bi,ev){this.B.draw.call(this.B,t,bi,ev);const d=D.intro.dur,on=t<d&&!RB;
  if(D.rythme){const fin=FT.length&&t>=FT[0],i=ev.i,o=O[i],ti=(i?T[i]:d)+(o.infoA||1.3),show=!RB&&!fin&&!on&&o.info&&t>=ti;
   this.fi.style.display=show?'block':'none';if(show){fit(this.fi,o.info,48,.6);this.fi.style.transform=`translate(${jit(bi,990,1)}px,${jit(bi,991,1)}px) scale(${1+.18*Math.exp(-(t-ti)*9)})`;}
   this.cp.style.display=!RB&&!fin&&!on?'block':'none';this.cp.textContent=`${i+1}/${N}`;this.cp.style.transform=`translate(40px,470px)`;
   const tv=ev.t>0&&!ev.fin?t-ev.t:9;E.sc.style.transformOrigin='50% 45%';E.sc.style.transform=tv<.5?`scale(${(1+.035*Math.exp(-tv*8)*Math.cos(tv*18)).toFixed(4)})`:'';}
  if(RB&&D.intro.retour!==false){const q=cl((RP-.4)/.6);this.ov.style.display=q>0?'block':'none';this.ov.style.transform=`translate(0,${-1920*(1-q)*(1-q)}px)`;
   this.it.forEach((o,j)=>{o.e.style.visibility=o.t==0?'visible':'hidden';if(o.t==0){const w=o.e.offsetWidth;o.e.style.transform=`translate(${540+o.x-w/2}px,${o.y}px)`;}});
   E.title.style.visibility=E.label.style.visibility=q>0?'hidden':'visible';if(this.fi){this.fi.style.display='none';this.cp.style.display='none';}return;}
  E.title.style.visibility=E.label.style.visibility=on&&t<d-.35?'hidden':'visible';
  if(!on){this.ov.style.display='none';return;}
  this.ov.style.display='block';const q=cl((t-(d-.35))/.35);this.ov.style.transform=`translate(0,${-1920*q*q}px)`;
  this.it.forEach((o,j)=>{const u=t-o.t;if(u<0){o.e.style.visibility='hidden';return;}o.e.style.visibility='visible';const w=o.e.offsetWidth;
   let dy=0,sc=1+.12*Math.exp(-u*10)*Math.cos(u*22);if(o.d){const f=cl(u/.18);dy=-(1-f*f)*1400;sc=f<1?1:sc;}
   const [sx,sy]=o.b&&!o.d?ecrase(u):o.d&&u>=.18?ecrase(u-.18):[1,1];
   if(o.bar){const k=cl(u/(d-.4-o.t));o.e.firstChild.style.width=(700*(1-k)).toFixed(1)+'px';o.e.firstChild.style.background=k>.66?'#e0453a':'#ffd23d';o.e.style.transform=`translate(190px,${o.y}px)`;return;}
   o.e.style.transformOrigin='50% 100%';o.e.style.transform=`translate(${540+o.x-w/2+jit(bi,700+j,1.2)}px,${o.y+dy+jit(bi,720+j,1.2)}px) scale(${(o.b||o.d?sx:sc).toFixed(3)},${(o.b||o.d?sy:sc).toFixed(3)})`;});}
};
// ================= figurines des quiz et des scènes 31 à 33 =================
const CACHALOT=`<path d="M206 60l32-30-4 32 6 26z" fill="#4a5568"/><path d="M8 34Q10 10 60 10H140Q200 14 214 60Q200 100 140 104H40Q8 100 8 70Z" fill="#5f6b7d"/><path d="M14 80Q60 96 150 98" stroke="#4a5568" stroke-width="6" fill="none"/><path d="M20 92q30 10 70 8" stroke="#cfd6df" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="56" cy="46" r="5" fill="${NOIR}"/><path d="M70 24q20-6 40 0" stroke="#7b8799" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const BALLE={
 foot:`<circle cx="50" cy="50" r="44" fill="#ffffff"/><path d="M50 32l17 12-6 20H39l-6-20z" fill="#22222e"/><path d="M50 32V8M67 44l22-8M61 64l12 20M39 64L27 84M33 44l-22-8" stroke="#22222e" stroke-width="4"/>`,
 cricket:`<circle cx="50" cy="50" r="44" fill="#c0303a"/><path d="M14 30q36 20 72 0M14 70q36-20 72 0" stroke="#f6e7c8" stroke-width="4" fill="none" stroke-dasharray="4 4"/><ellipse cx="36" cy="32" rx="10" ry="6" fill="#e06a70" opacity=".7"/>`,
 sliotar:`<circle cx="50" cy="50" r="44" fill="#f6efdc"/><path d="M8 50q42-24 84 0" stroke="#c9b28c" stroke-width="7" fill="none"/>`,
 squash:`<circle cx="50" cy="50" r="44" fill="#22222e"/><circle cx="40" cy="40" r="6" fill="#ffd23d"/><circle cx="54" cy="40" r="6" fill="#ffd23d"/><ellipse cx="34" cy="30" rx="10" ry="6" fill="#4a4f5e"/>`,
 pingpong:`<circle cx="50" cy="50" r="44" fill="#ffffff"/><ellipse cx="36" cy="34" rx="12" ry="8" fill="#ffffff" opacity=".9"/><circle cx="50" cy="50" r="44" fill="none" stroke="#e9e4dc" stroke-width="4"/>`,
 baseball:`<circle cx="50" cy="50" r="44" fill="#fbf8f2"/><path d="M22 18q18 32 0 64M78 18q-18 32 0 64" stroke="#e0453a" stroke-width="4" fill="none" stroke-dasharray="5 4"/>`,
 tennis:`<circle cx="50" cy="50" r="44" fill="#d7f04a"/><path d="M14 30q36 20 0 44M86 30q-36 20 0 44" stroke="#ffffff" stroke-width="6" fill="none"/>`,
 pelote:`<circle cx="50" cy="50" r="44" fill="#f2efe6"/><path d="M8 50h84M50 8v84" stroke="#b8a888" stroke-width="4"/><circle cx="50" cy="50" r="44" fill="none" stroke="#b8a888" stroke-width="4"/>`,
 golf:`<circle cx="50" cy="50" r="44" fill="#ffffff"/>${[...Array(14)].map((_,j)=>`<circle cx="${(50+30*Math.cos(j*2.4)*Math.sqrt((j+1)/14)).toFixed(0)}" cy="${(50+30*Math.sin(j*2.4)*Math.sqrt((j+1)/14)).toFixed(0)}" r="4" fill="#e3e3e8"/>`).join('')}`,
 volant:`<path d="M10 22L70 40V60L10 78Q0 50 10 22Z" fill="#ffffff"/><path d="M14 30L70 44M12 50H70M14 70L70 56" stroke="#d9d4c8" stroke-width="3"/><ellipse cx="82" cy="50" rx="16" ry="14" fill="#e9c28a"/><rect x="66" y="38" width="8" height="24" rx="3" fill="#e0453a"/>`,
};
const ECLAIR=`<path d="M58 4L22 56h24L34 96l44-58H54z" fill="#ffd23d" stroke="#e6a800" stroke-width="3" stroke-linejoin="round"/>`;
const SEISME=`<rect x="6" y="20" width="88" height="60" rx="10" fill="#fff6e3"/><path d="M12 50h18l6-16 8 32 8-40 8 44 6-20h22" stroke="#e0453a" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
const ABEILLE=`<g class="aw1"><ellipse cx="80" cy="34" rx="34" ry="20" fill="#dff4ff" opacity=".85" transform="rotate(-25 80 34)"/><ellipse cx="116" cy="32" rx="30" ry="18" fill="#dff4ff" opacity=".85" transform="rotate(20 116 32)"/></g><g class="aw2" style="display:none"><ellipse cx="78" cy="66" rx="34" ry="16" fill="#dff4ff" opacity=".85" transform="rotate(15 78 66)"/><ellipse cx="118" cy="64" rx="30" ry="15" fill="#dff4ff" opacity=".85" transform="rotate(-15 118 64)"/></g><path d="M28 70l-14 6" stroke="#22222e" stroke-width="5" stroke-linecap="round"/><ellipse cx="96" cy="74" rx="56" ry="34" fill="#ffc21a"/><path d="M76 42q-8 32 0 64M100 40q-8 34 0 68M124 44q-8 30 0 60" stroke="#22222e" stroke-width="12" fill="none"/><circle cx="156" cy="68" r="22" fill="#22222e"/><circle cx="162" cy="62" r="5" fill="#ffffff"/><path d="M164 48q10-24 22-26M156 48q0-24 8-30" stroke="#22222e" stroke-width="3" fill="none"/>`;
const QFIG={
 elephant:{vb:'0 0 240 200',s:TFIG.elephant.s},humain:{vb:'44 0 112 200',s:BFIG.personne},cachalot:{vb:'0 0 240 110',s:CACHALOT},
 tennis:{vb:'0 0 100 100',s:BALLE.tennis},golf:{vb:'0 0 100 100',s:BALLE.golf},volant:{vb:'0 0 100 100',s:BALLE.volant},
 bebe:{vb:'40 20 160 180',s:TRN_F.bebe},eclair:{vb:'0 0 100 100',s:ECLAIR},seisme:{vb:'0 0 100 100',s:SEISME},
};
// ================= scène 31 : radar (chaque balle traverse le terrain à sa vitesse relative, le radar flashe) =================
const RAD_T={   // terrain : cadre 0 0 1080 460
 foot:`<rect x="0" y="0" width="1080" height="460" fill="#4fb56c"/>${[0,1,2,3,4,5].map(j=>`<rect x="${j*180}" y="0" width="90" height="460" fill="#5fc27a"/>`).join('')}<path d="M0 420H1080M300 140V460" stroke="#ffffff" stroke-width="6" fill="none"/><path d="M940 160h120v240" stroke="#ffffff" stroke-width="12" fill="none"/><path d="M950 170h104v220h-104z" fill="none" stroke="#e9e4dc" stroke-width="2" stroke-dasharray="6 6"/>`,
 cricket:`<rect x="0" y="0" width="1080" height="460" fill="#6fae58"/><rect x="80" y="240" width="920" height="120" fill="#d9c08a"/><path d="M180 240V360M900 240V360" stroke="#ffffff" stroke-width="6"/>${[0,1,2].map(j=>`<rect x="${940+j*16}" y="170" width="9" height="110" rx="3" fill="#f2e3c6"/>`).join('')}<rect x="936" y="164" width="50" height="8" rx="3" fill="#c98a4b"/>`,
 hurling:`<rect x="0" y="0" width="1080" height="460" fill="#4fb56c"/><path d="M0 420H1080" stroke="#ffffff" stroke-width="6"/><path d="M960 40V420M1060 40V420M960 300H1060" stroke="#ffffff" stroke-width="12"/><path d="M965 305h90v110h-90z" fill="none" stroke="#e9e4dc" stroke-width="2" stroke-dasharray="6 6"/>`,
 squash:`<rect x="0" y="0" width="1080" height="460" fill="#e9c58a"/>${[0,1,2,3,4,5,6,7].map(j=>`<path d="M${j*140} 300V460" stroke="#d4ac6c" stroke-width="4"/>`).join('')}<rect x="900" y="0" width="180" height="460" fill="#f6f2ea"/><path d="M900 90H1080M900 300H1080" stroke="#e0453a" stroke-width="8"/><path d="M0 300H900" stroke="#c99d5c" stroke-width="5"/>`,
 pingpong:`<rect x="0" y="0" width="1080" height="460" fill="#4a3a6a"/><rect x="40" y="200" width="1000" height="160" rx="10" fill="#2f6fb5"/><path d="M40 280H1040M40 200V360M1040 200V360" stroke="#ffffff" stroke-width="6"/><rect x="532" y="150" width="16" height="130" fill="#e9e4dc"/><path d="M540 160V280" stroke="#ffffff" stroke-width="22" stroke-dasharray="4 6" opacity=".7"/>`,
 baseball:`<rect x="0" y="0" width="1080" height="460" fill="#4fb56c"/><path d="M0 300Q540 230 1080 300V460H0Z" fill="#c98a4b"/><rect x="980" y="270" width="60" height="30" fill="#ffffff"/><path d="M0 380H1080" stroke="#ffffff" stroke-width="6" opacity=".6"/>`,
 tennis:`<rect x="0" y="0" width="1080" height="460" fill="#d9824a"/><path d="M40 220H1040V420H40ZM40 320H1040M540 220V420" stroke="#ffffff" stroke-width="7" fill="none"/><rect x="530" y="150" width="20" height="170" fill="#3b3550"/><path d="M540 160V320" stroke="#22222e" stroke-width="18" stroke-dasharray="3 5"/>`,
 pelote:`<rect x="0" y="0" width="1080" height="460" fill="#5fa84a"/><rect x="900" y="0" width="180" height="460" fill="#e9dcc0"/>${[0,1,2,3,4].map(j=>`<path d="M900 ${60+j*80}H1080" stroke="#d0c2a2" stroke-width="5"/>`).join('')}<path d="M0 330H900" stroke="#e0453a" stroke-width="8"/>`,
 golf:`<rect x="0" y="0" width="1080" height="460" fill="#7fc66a"/><ellipse cx="860" cy="340" rx="220" ry="70" fill="#9ad682"/><ellipse cx="900" cy="340" rx="16" ry="8" fill="#22222e"/><path d="M900 340V160" stroke="#e9e4dc" stroke-width="7"/><path d="M904 162l70 24-70 24z" fill="#e0453a"/>`,
 badminton:`<rect x="0" y="0" width="1080" height="460" fill="#2f9f5e"/><path d="M40 230H1040V420H40ZM40 330H1040M540 230V420M200 230V420M880 230V420" stroke="#ffffff" stroke-width="6" fill="none"/><rect x="532" y="110" width="16" height="200" fill="#e9e4dc"/><path d="M540 120V250" stroke="#ffffff" stroke-width="26" stroke-dasharray="3 5" opacity=".75"/>`,
};
const RADAR=`<rect x="30" y="60" width="210" height="110" rx="22" fill="#3b3550"/><rect x="230" y="84" width="60" height="60" rx="10" fill="#22222e"/><circle cx="290" cy="114" r="24" fill="#4a4f5e"/><rect x="100" y="160" width="40" height="80" rx="10" fill="#3b3550"/><rect x="50" y="76" width="150" height="72" rx="10" fill="#10241c"/><text class="rdn" x="125" y="128" font-family="Fredoka" font-weight="700" font-size="40" text-anchor="middle" fill="#6dff9a">0</text>`;
SCENES.radar={
 TY:700,BY:960,GX:600,GYY:455,
 init(){this.A=rythme();this.P=O.map(o=>{const p=Math.max(.32,1.5*149/o.v);return p;});
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.45*a:0,{cs:i?t0+.45*a:-9,dur:.5*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.4*a/V,fc:500,g:.3},{t:t0+.45*a,s:'note',k:i,g:.24});
   const tA=i?t0+.4*a:0,tB=i<N-1?T[i+1]:(FT.length?FT[0]:TR);for(let tt=tA;tt<tB-.1;tt+=this.P[i]+.25){SONS.push({t:tt+.05,s:'whoosh',d:Math.min(.5,this.P[i]*.7)/V,fc:900+2*o.v,g:.22},{t:tt+this.P[i]*.5,s:'pip',g:.18});}});},
 etat(t){const fin=FT.length&&t>=FT[0];if(RB)return {cur:N-1,prev:-1,t0:FT[0]||0};if(fin)return {cur:N-1,prev:-1,t0:T[N-1]+.4};
  const {k,a,v}=sortie(t,this.A);if(!k)return {cur:0,prev:-1,t0:0};return {cur:k,prev:k-1,q:eio(cl(v/(.4*a))),t0:T[k]+.4*a};},
 build(L){const ty=this.TY;let h='';
  O.forEach((o,i)=>h+=`<div id="rt${i}" class="clay" style="display:none;top:0;width:1080px;height:460px;filter:url(#f-clay)">${svgf('0 0 1080 460',RAD_T[o.sport])}</div>`);
  O.forEach((o,i)=>h+=`<div id="rbl${i}" class="clay" style="display:none;width:${(o.taille||70)*1.5}px;height:${(o.taille||70)*1.5}px">${svgf('0 0 100 100',BALLE[o.balle])}</div>`);
  h+=`<div id="rtr" style="height:${24}px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.85))"></div>`;
  h+=`<div id="rfl" style="width:220px;height:220px;border-radius:50%;background:radial-gradient(#ffffff,rgba(255,255,255,0) 70%)"></div>`;
  h+=`<div id="rgun" class="clay" style="left:${this.GX}px;top:${this.GYY}px;width:420px;height:331px">${svgf('0 0 330 260',RADAR)}</div>`;
  h+=legendeDiv('rlg3',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{tr:O.map((_,i)=>g('rt'+i)),bl:O.map((_,i)=>g('rbl'+i)),trail:g('rtr'),fl:g('rfl'),gun:g('rgun')});this.num=this.gun.querySelector('.rdn');g('rlg3').textContent=D.legende||'';},
 draw(t,bi){const e=this.etat(t),ty=this.TY;
  this.tr.forEach(x=>x.style.display='none');this.bl.forEach(x=>x.style.display='none');
  const put=(i,dx)=>{const el=this.tr[i];el.style.display='block';el.style.transform=`translate(${dx+jit(bi,800+i,1)}px,${ty+jit(bi,810+i,1)}px)`;};
  if(e.prev>=0&&e.q<1){put(e.prev,-1100*e.q);put(e.cur,1100*(1-e.q));}else put(e.cur,0);
  // la balle : traversées successives, traînée proportionnelle à la vitesse
  const i=e.cur,P=this.P[i],u=t-e.t0,cyc=P+.25,ph=u>=0?(u%cyc)/P:-1,o=O[i],sz=(o.taille||70)*1.5;
  if(ph>=0&&ph<=1&&(e.q==null||e.q>=1)){const x=-100+ph*1280,y=this.BY-60*Math.sin(Math.PI*ph)-sz/2;const b=this.bl[i];b.style.display='block';
   b.style.transform=`translate(${x-sz/2}px,${y}px) rotate(${o.balle=='volant'?0:ph*720}deg)`;
   const L=Math.min(700,o.v*1.1);this.trail.style.display='block';this.trail.style.width=L+'px';this.trail.style.transform=`translate(${x-L}px,${y+sz/2-12}px)`;}
  else this.trail.style.display='none';
  const fx=ph>.45&&ph<.62&&(e.q==null||e.q>=1);this.fl.style.display=fx?'block':'none';this.fl.style.transform=`translate(${this.GX+290*420/330-110}px,${this.GYY+114*420/330-110}px)`;
  this.num.textContent=u>0&&ph>=.5||u>P?fr(o.v):'…';
  this.gun.style.transform=`translate(${jit(bi,820,1)}px,${jit(bi,821,1)}px)`;
  tag('');fleche(0);}
};
// ================= scène 32 : seconde (une seule seconde rejouée au ralenti : le sablier coule, les événements apparaissent) =================
SCENES.seconde={
 GX:620,GY:850,GR:300,
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.3*a:0,{cs:i?t0+.3*a:-9,dur:.9*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.3*a/V,fc:700,g:.3},{t:t0+.1*a,s:'toc',f:500,g:.3},{t:t0+1.25*a,s:'note',k:i,g:.24});
   const n=Math.min(o.icones||0,14);for(let j=0;j<n;j++)SONS.push({t:(i?t0:0)+(.3+.9*(j+.5)/n)*a,s:o.mode=='eclair'?'pip':'plop',big:.05,g:o.mode=='eclair'?.12:.25});
   if(o.mode=='abeille')SONS.push({t:(i?t0:0)+.3*a,s:'zip',d:.9*a/V,f:230,g:.2});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});},
 etat(t){const fin=FT.length&&t>=FT[0];if(RB||fin)return {cur:N-1,u:1,flip:0};
  const {k,a,v}=sortie(t,this.A);return {cur:k,u:k?cl((v-.3*a)/(.9*a)):1,flip:k?cl(v/(.2*a)):0,v,a};},
 build(L){let h=`<div id="ssa" class="clay" style="left:40px;top:${this.GY-230}px;width:200px;height:320px"><svg viewBox="0 0 100 160" width="200" height="320" style="display:block;overflow:visible"><rect x="4" y="0" width="92" height="10" rx="5" fill="#8a5a33"/><rect x="4" y="150" width="92" height="10" rx="5" fill="#8a5a33"/><path d="M14 10Q14 60 50 80Q86 60 86 10Z M14 150Q14 100 50 80Q86 100 86 150Z" fill="#dff4ff" opacity=".55"/><path id="ssh" fill="#ffd27a"/><path id="ssb" fill="#ffd27a"/><path id="sss" stroke="#ffd27a" stroke-width="3"/></svg></div>`;
  h+=`<div id="slab" class="ln" style="left:40px;top:${this.GY+110}px;width:200px;text-align:center;font-size:36px;color:#fff6e3;text-shadow:0 3px 0 rgba(0,0,0,.4)">1 SECONDE</div>`;
  const R=this.GR;h+=`<div id="sglo" class="clay" style="width:${2*R}px;height:${2*R}px;filter:url(#f-clay) drop-shadow(0 0 30px #7fb6ff66)">${svgObj({look:'terre'},90)}</div>`;
  h+=`<div id="sabe" class="clay" style="width:${2*R}px;height:${2*R*120/200}px">${svgf('0 0 200 120',ABEILLE)}</div>`;
  h+=`<div id="ssol" class="clay" style="width:${2*R}px;height:${2*R}px;filter:url(#f-clay) drop-shadow(0 0 50px #ff9a2e)">${svgf('0 0 200 212',THERMO_F.soleil)}</div>`;
  h+=`<div id="ssei" class="clay" style="width:300px;height:300px">${svgf('0 0 100 100',SEISME)}</div>`;
  for(let j=0;j<44;j++)h+=`<div class="sic" style="width:70px;height:70px"></div>`;
  h+=`<div id="scoe" class="clay" style="width:${1.6*R}px;height:${1.6*R*.95}px;filter:url(#f-clay) drop-shadow(0 0 30px #ff3b3b88)">${svgf('0 0 200 190',COEUR)}</div>`;
  h+=`<div id="siss" class="clay" style="width:220px;height:220px">${svgf('0 0 200 200',EFIG.iss)}</div>`;
  h+=`<div id="ssol2" class="clay" style="width:280px;height:280px;filter:url(#f-clay) drop-shadow(0 0 40px #ff9a2e)">${svgf('0 0 200 212',THERMO_F.soleil)}</div>`;
  h+=`<div id="sray" style="width:600px;height:40px;border-radius:20px;background:linear-gradient(90deg,rgba(255,246,200,0),#fff6c8 80%,#ffffff);filter:drop-shadow(0 0 20px #fff3a0)"></div>`;
  h+=legendeDiv('slg3',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{sa:g('ssa'),sh:g('ssh'),sb:g('ssb'),ss:g('sss'),glo:g('sglo'),abe:g('sabe'),sol:g('ssol'),sei:g('ssei'),coe:g('scoe'),iss:g('siss'),sol2:g('ssol2'),ray:g('sray'),ic:[...L.querySelectorAll('.sic')]});
  this.icS={bebe:svgf('40 20 160 180',TRN_F.bebe),eclair:svgf('0 0 100 100',ECLAIR)};g('slg3').textContent=D.legende||'';},
 draw(t,bi){const e=this.etat(t),o=O[e.cur],R=this.GR,GX=this.GX,GY=this.GY;
  // sablier : il se retourne au début de chaque seconde, puis coule
  const u=e.u,fl=e.flip;this.sa.style.transformOrigin='50% 50%';this.sa.style.transform=`rotate(${(fl<1?180*eio(fl):0)+jit(bi,830,.6)}deg)`;
  const top=1-u,bot=u;this.sh.setAttribute('d',`M${50-34*top} ${78-60*top}Q50 ${78-60*top-6} ${50+34*top} ${78-60*top}L50 78Z`);
  this.sb.setAttribute('d',`M16 150Q16 ${150-60*bot} 50 ${150-64*bot}Q84 ${150-60*bot} 84 150Z`);this.ss.setAttribute('d',u>0&&u<1?'M50 78V150':'');
  // la scène de la seconde
  [this.glo,this.abe,this.sol,this.sei,this.coe,this.iss,this.sol2,this.ray].forEach(x=>x.style.display='none');
  const pulse=1+.02*Math.sin(t*6);
  if(o.mode=='coeur'){const el=this.coe,q=u>.45&&u<.62?Math.sin(Math.PI*(u-.45)/.17):0;el.style.display='block';el.style.transformOrigin='50% 55%';el.style.transform=`translate(${GX-R*.8}px,${GY-R*.76}px) scale(${1+.22*q})`;}
  else if(o.mode=='iss'){const g=this.glo;g.style.display='block';g.style.transform=`translate(${GX-R*.8}px,${GY-R*.8}px) scale(.8)`;const a=-Math.PI*.9+u*Math.PI*.5,el=this.iss;el.style.display='block';el.style.transform=`translate(${GX+R*1.0*Math.cos(a)-110}px,${GY+R*1.0*Math.sin(a)-110}px) rotate(${a*57.3+90}deg)`;}
  else if(o.mode=='terre'){const so=this.sol2;so.style.display='block';so.style.transform=`translate(${GX-140}px,${GY-140}px)`;const a=-2.2+u*1.2,g=this.glo,ex=GX+300*Math.cos(a),ey=GY+260*Math.sin(a);g.style.display='block';g.style.transformOrigin='50% 50%';g.style.transform=`translate(${ex-R}px,${ey-R}px) scale(.36)`;}
  else if(o.mode=='lumiere'){const g=this.glo;g.style.display='block';g.style.transformOrigin='50% 50%';g.style.transform=`translate(${GX-R}px,${GY-R}px) scale(.75)`;const el=this.ray,ph=((t*1.4)%1);el.style.display='block';el.style.transform=`translate(${-700+ph*2000}px,${GY-140}px)`;}
  else if(o.mode=='abeille'){const el=this.abe;el.style.display='block';el.style.transform=`translate(${GX-R+jit(bi,840,1)}px,${GY-R*.6+6*Math.sin(t*9)}px)`;
   el.querySelector('.aw1').style.display=bi%2?'none':'';el.querySelector('.aw2').style.display=bi%2?'':'none';}
  else if(o.mode=='soleil'){const el=this.sol;el.style.display='block';el.style.transformOrigin='50% 50%';el.style.transform=`translate(${GX-R}px,${GY-R}px) rotate(${t*8}deg) scale(${pulse})`;}
  else{const el=this.glo;el.style.display='block';el.style.transform=`translate(${GX-R+(o.mode=='seisme'?6*Math.sin(t*40)*(u>.6&&u<.75?1:0):0)+jit(bi,841,1)}px,${GY-R+jit(bi,842,1)}px) scale(${pulse})`;
   if(o.mode=='seisme'){const s=this.sei;s.style.display='block';s.style.opacity=.9;s.style.transform=`translate(${GX+R-190}px,${GY-R-90}px) scale(.75)`;}}
  // icônes qui apparaissent pendant la seconde
  const n=o.icones||0,kind=o.mode=='eclair'?'eclair':'bebe';
  this.ic.forEach((c,j)=>{if(j>=n||u<=0){c.style.display='none';return;}const tj=(j+.5)/n,q=cl((u-tj*.95)/.05);if(q<=0){c.style.display='none';return;}
   if(c.dataset.k!==kind){c.innerHTML=this.icS[kind];c.dataset.k=kind;c.className='sic clay';}
   const ang=rnd(j,91)*Math.PI*2,rr=Math.sqrt(rnd(j,92))*R*.85,sz=n>10?64:110;c.style.width=c.style.height=sz+'px';
   c.style.display='block';c.style.transform=`translate(${GX+rr*Math.cos(ang)-sz/2}px,${GY+rr*Math.sin(ang)-sz/2}px) scale(${back(q)})`;});
  tag('');fleche(0);}
};
// ================= scène 33 : épicerie (chaque cerveau est pesé sur une balance de cuisine à aiguille, l'animal regarde à côté) =================
const CERVEAU=`<path d="M20 70Q10 40 34 26Q44 8 66 14Q84 2 104 14Q128 8 140 28Q164 38 158 64Q170 84 150 98Q140 116 112 112Q96 124 76 114Q50 122 38 104Q14 98 20 70Z" fill="#f4a3b5"/><path d="M40 52q14-10 26 0t26 0M44 80q16 10 30 0t30 0M100 40q14 8 30-2M112 74q14-8 28 4M82 22q-4 20 6 34M60 96q6-10 20-8" stroke="#d9728a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="34" rx="12" ry="6" fill="#ffd0dc" opacity=".7"/>`;
const ORQUE=`<path d="M206 56l30-28-4 30 6 26z" fill="#1f2230"/><path d="M110 30l10-28 18 32z" fill="#1f2230"/><path d="M8 62Q20 22 90 24H150Q200 30 214 58Q196 96 130 98H60Q10 96 8 62Z" fill="#22252f"/><path d="M20 76Q60 98 140 94Q100 80 60 82Z" fill="#f6f2ea"/><ellipse cx="58" cy="46" rx="16" ry="8" fill="#f6f2ea"/><path d="M150 60q16 10 36 8q-10 14-36 4z" fill="#8a8f99" opacity=".5"/><circle cx="40" cy="54" r="4" fill="#ffffff"/>`;
const EPI_A={rat:{vb:'0 0 240 200',s:TFIG.souris.s},chien:{vb:'0 0 200 140',s:COEUR_F.chien.s},hippo:{vb:'0 0 240 200',s:TFIG.hippo.s},girafe:{vb:'0 0 240 200',s:TFIG.girafe.s},orque:{vb:'0 0 240 110',s:ORQUE},chat:{vb:'0 0 200 140',s:COEUR_F.chat.s},lion:{vb:'0 0 240 200',s:TFIG.lion.s},humain:{vb:'44 0 112 200',s:BFIG.personne},
 dauphin:{vb:'0 0 200 140',s:MAC_F.dauphin.s},elephant:{vb:'0 0 240 200',s:TFIG.elephant.s},cachalot:{vb:'0 0 240 110',s:CACHALOT}};
SCENES.epicerie={
 SX:700,PY:820,CY:1110,AX:200,BMAX:420,
 init(){this.A=rythme();this.MX=Math.max(...O.map(o=>o.g));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.45*a:0,{cs:i?t0+.45*a:-9,dur:.7*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:600,g:.3},{t:t0+.4*a,s:'plop',big:.1+.6*Math.log10(o.g)/4,g:.55},{t:t0+.45*a,s:'zip',d:.6*a/V,f:300+100*Math.log10(o.g),g:.25},{t:t0+1.1*a,s:'pip',g:.22},{t:t0+1.15*a,s:'note',k:i,g:.24});
   else SONS.push({t:.02,s:'plop',big:.1,g:.4});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});},
 ang(g){return -125+250*cl(Math.log10(Math.max(1,g))/4);},
 etat(t){const fin=FT.length&&t>=FT[0];if(RB||fin)return {cur:N-1,prev:-1,ga:O[N-1].g};
  const {k,a,v}=sortie(t,this.A);if(!k)return {cur:0,prev:-1,ga:O[0].g,sq:t};
  const d=cl((v-.25*a)/(.15*a)),n=eio(cl((v-.45*a)/(.6*a)));
  return {cur:k,prev:k-1,pq:cl(v/(.3*a)),dy:v<.4*a?-(1-d*d)*1300:0,sq:v-.4*a,ga:v<.4*a?Math.max(1,O[k-1].g*(1-cl(v/(.3*a)))):llog(1,O[k].g,n),wob:v-.45*a};},
 build(L){const SX=this.SX,PY=this.PY,CY=this.CY;let ticks='';[0,1,2,3,4].forEach(j=>{const a=(-125+250*j/4)*Math.PI/180;ticks+=`<path d="M${(150+108*Math.sin(a)).toFixed(1)} ${(150-108*Math.cos(a)).toFixed(1)}L${(150+128*Math.sin(a)).toFixed(1)} ${(150-128*Math.cos(a)).toFixed(1)}" stroke="#3b3550" stroke-width="7" stroke-linecap="round"/><text x="${(150+82*Math.sin(a)).toFixed(1)}" y="${(160-82*Math.cos(a)).toFixed(1)}" font-family="Fredoka" font-weight="700" font-size="22" text-anchor="middle" fill="#3b3550">${['1 G','10 G','100 G','1 KG','10 KG'][j]}</text>`;});
  let h=`<div class="clay" style="left:-40px;top:${CY}px;width:1160px;height:800px;border-radius:30px;background:#a8744a"></div><div class="clay" style="left:-40px;top:${CY-8}px;width:1160px;height:30px;border-radius:15px;background:#c98a4b"></div>`;
  h+=`<div class="clay" style="left:${SX-230}px;top:${PY+10}px;width:460px;height:${CY-PY-10}px"><svg viewBox="0 0 460 290" width="460" height="${CY-PY-10}" preserveAspectRatio="none" style="display:block"><rect x="180" y="0" width="100" height="40" fill="#b9c0cc"/><path d="M40 40H420L440 290H20Z" fill="#e0453a"/></svg></div>`;
  h+=`<div class="clay" style="left:${SX-260}px;top:${PY-14}px;width:520px;height:34px;border-radius:17px;background:#d9dde5"></div>`;
  h+=`<div class="clay" style="left:${SX-150}px;top:${PY+70}px;width:300px;height:300px"><svg viewBox="0 0 300 300" width="300" height="300" style="display:block"><circle cx="150" cy="150" r="146" fill="#fff6e3"/><circle cx="150" cy="150" r="146" fill="none" stroke="#b8352c" stroke-width="10"/>${ticks}<g id="eai"><path d="M150 150L150 34" stroke="#22222e" stroke-width="8" stroke-linecap="round"/></g><circle cx="150" cy="150" r="16" fill="#22222e"/></svg></div>`;
  O.forEach((o,i)=>{const A=EPI_A[o.fig],r=A.vb.split(' '),aw=Math.min(380,300*r[2]/r[3]);h+=`<div id="ea${i}" class="clay" style="display:none;width:${aw}px;height:${aw*r[3]/r[2]}px">${svgf(A.vb,A.s)}</div><div id="eb${i}" class="clay" style="display:none">${svgf('0 0 180 130',CERVEAU)}</div>`;});
  h+=legendeDiv('elg3',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{an:O.map((_,i)=>g('ea'+i)),br:O.map((_,i)=>g('eb'+i)),ai:g('eai')});g('elg3').textContent=D.legende||'';},
 bw(i){return this.BMAX*Math.cbrt(O[i].g/this.MX);},
 draw(t,bi){const e=this.etat(t),SX=this.SX,PY=this.PY,CY=this.CY;
  this.an.forEach(x=>x.style.display='none');this.br.forEach(x=>x.style.display='none');
  // aiguille
  const wob=e.wob!=null&&e.wob>.6*(this.A[e.cur]||1)?6*Math.exp(-(e.wob-.6)*6)*Math.sin((e.wob-.6)*25):0;
  this.ai.setAttribute('transform',`rotate(${(this.ang(e.ga)+wob).toFixed(2)} 150 150)`);
  // animal : à gauche, sur le comptoir
  const animal=(i,dx,op)=>{const el=this.an[i];el.style.display='block';el.style.opacity=op;const h=el.offsetHeight;el.style.transform=`translate(${this.AX-el.offsetWidth/2+dx+jit(bi,i*7+1,1)}px,${CY-h+jit(bi,i*7+2,1)}px)`;};
  const brain=(i,dx,dy,sx,sy)=>{const el=this.br[i],w=this.bw(i),h=w*130/180;el.style.display='block';el.style.width=w+'px';el.style.height=h+'px';el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${SX-w/2+dx+jit(bi,i*7+3,1)}px,${PY-14-h+dy+jit(bi,i*7+4,1)}px) scale(${sx},${sy})`;};
  if(e.prev>=0&&e.pq<1){const q=eio(e.pq);animal(e.prev,-500*q,1-q);brain(e.prev,700*q*q,-200*Math.sin(Math.PI*q),1,1);}
  animal(e.cur,e.prev>=0&&e.pq<1?-500*(1-eio(e.pq)):0,e.prev>=0?eio(cl(e.pq)):1);
  const [sx,sy]=e.sq!=null&&e.sq>=0?ecrase(e.sq):[1,1];brain(e.cur,0,e.dy||0,sx,sy);
  // petite flèche pour les tout petits cerveaux
  const w=this.bw(e.cur);fleche(w<90&&!e.dy,SX,PY-14-w*130/180-10,t-(e.cur?T[e.cur]+.5*(this.A[e.cur]):-.3),bi,0);
  tag('');}
};
// ================= scène 39 : globe (solstice : une épingle descend du nord au sud sur un globe éclairé par le Soleil ; le cercle de latitude de la ville s'allume pour la part de la journée passée au jour) =================
const GLO_F={   // cadre 0 0 200 200, posé en bas (y ≈ 196)
 renne:`<path d="M58 70q-6-26-24-34M58 70q-20-10-30-4M46 52q-12 0-16-8M78 66q6-26 24-36M78 66q20-12 32-6M92 46q12-2 14-10" fill="none" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/><rect x="84" y="140" width="14" height="54" rx="6" fill="#7a5232"/><rect x="150" y="140" width="14" height="54" rx="6" fill="#7a5232"/><ellipse cx="128" cy="126" rx="56" ry="32" fill="#a8744a"/><rect x="104" y="146" width="14" height="50" rx="6" fill="#a8744a"/><rect x="166" y="146" width="14" height="50" rx="6" fill="#a8744a"/><path d="M84 120q-14-30-12-50" stroke="#a8744a" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="72" rx="24" ry="18" fill="#a8744a"/><ellipse cx="48" cy="80" rx="12" ry="9" fill="#e9d5b0"/><circle cx="40" cy="78" r="6" fill="#e0453a"/><circle cx="64" cy="66" r="4" fill="${NOIR}"/><ellipse cx="128" cy="110" rx="30" ry="10" fill="#c99a6a" opacity=".6"/>`,
 geyser:`<path d="M100 196q-30-60-6-120q10-26 6-50q-4 24 6 50q24 60-6 120z" fill="#dff4ff"/><path d="M100 196q-12-60 0-150q12 90 0 150z" fill="#ffffff"/><circle cx="86" cy="30" r="16" fill="#ffffff"/><circle cx="110" cy="22" r="20" fill="#ffffff"/><circle cx="96" cy="12" r="12" fill="#f2f8ff"/><ellipse cx="100" cy="190" rx="90" ry="12" fill="#8a8f99"/><ellipse cx="100" cy="188" rx="40" ry="6" fill="#7fd4ff"/>`,
 maison:`<rect x="40" y="100" width="120" height="94" rx="6" fill="#c4362c"/><path d="M28 104l72-62 72 62z" fill="#3b3550"/><path d="M30 102l70-58 70 58" fill="none" stroke="#ffffff" stroke-width="10" stroke-linejoin="round"/><rect x="88" y="140" width="26" height="54" rx="4" fill="#fff6e3"/><rect x="54" y="120" width="24" height="22" rx="3" fill="#ffe08a"/><rect x="124" y="120" width="24" height="22" rx="3" fill="#ffe08a"/><path d="M54 131h24M66 120v22M124 131h24M136 120v22" stroke="#c4362c" stroke-width="3"/>`,
 eiffel:REP.eiffel,
 bateau:`<path d="M100 30v118" stroke="#8a5a33" stroke-width="6"/><path d="M104 36q50 40 0 104z" fill="#fff6e3"/><path d="M96 54q-38 30 0 86z" fill="#ffe08a"/><path d="M20 150h160l-22 40H44z" fill="#2f80da"/><rect x="20" y="146" width="160" height="10" rx="5" fill="#ffd23d"/><path d="M10 196q30-10 60 0t60 0t60 0" stroke="#7fd4ff" stroke-width="8" fill="none" stroke-linecap="round"/>`,
 baobab:`<path d="M70 196q10-60 4-110h52q-6 50 4 110z" fill="#a8744a"/><path d="M74 90q-30-20-44-40M78 86q-6-30-20-54M100 86v-56M122 86q6-30 22-52M126 90q30-20 46-36" stroke="#8a5a33" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="30" cy="44" r="22" fill="#5f8a3a"/><circle cx="58" cy="26" r="22" fill="#6f9a44"/><circle cx="100" cy="22" r="24" fill="#5f8a3a"/><circle cx="144" cy="28" r="22" fill="#6f9a44"/><circle cx="172" cy="40" r="22" fill="#5f8a3a"/><path d="M90 120q10-6 20 0" stroke="#8a5a33" stroke-width="4" fill="none"/>`,
 volcan:`<path d="M6 196l70-140h48l70 140z" fill="#7d6a5a"/><path d="M76 56h48l18 36q-14 10-26 0q-10 12-22 2q-12 12-24 0q-10 8-22-2z" fill="#ffffff"/><ellipse cx="100" cy="56" rx="24" ry="6" fill="#5a4a3e"/><path d="M40 160q30-20 60-6q30 14 60-4" stroke="#5f8a3a" stroke-width="14" fill="none" stroke-linecap="round"/>`,
 table:`<path d="M4 196l30-96q6-10 16-12h100q10 2 16 12l30 96z" fill="#8a7a6a"/><path d="M50 88h100l-6 14H56z" fill="#a09080"/><path d="M40 90q20-18 40-8q20-14 40-4q20-12 40 2" fill="#ffffff" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/><path d="M4 196q40-14 96-4q56 10 96-4v8H4z" fill="#2f80da"/>`,
 phare:`<path d="M70 196l12-140h36l12 140z" fill="#ffffff"/><path d="M76 120h48l3 36H73zM80 64h40l2 26H78z" fill="#e0453a"/><rect x="76" y="36" width="48" height="24" rx="4" fill="#3b3550"/><rect x="84" y="40" width="32" height="16" rx="3" fill="#ffe08a"/><path d="M72 36l28-22 28 22z" fill="#e0453a"/><ellipse cx="100" cy="192" rx="80" ry="10" fill="#5a4a3e"/><path d="M128 46l60-16v34z" fill="#ffe08a" opacity=".6"/>`,
 manchot:`<ellipse cx="100" cy="120" rx="48" ry="72" fill="#20232e"/><ellipse cx="100" cy="132" rx="32" ry="56" fill="#ffffff"/><ellipse cx="100" cy="86" rx="22" ry="14" fill="#ffd23d" opacity=".75"/><circle cx="100" cy="58" r="30" fill="#20232e"/><path d="M118 60l26 8-26 6z" fill="#ffa62b"/><circle cx="110" cy="52" r="4.5" fill="#fff"/><ellipse cx="54" cy="120" rx="10" ry="36" fill="#20232e" transform="rotate(14 54 120)"/><ellipse cx="146" cy="120" rx="10" ry="36" fill="#20232e" transform="rotate(-14 146 120)"/><ellipse cx="84" cy="192" rx="16" ry="6" fill="#ffa62b"/><ellipse cx="116" cy="192" rx="16" ry="6" fill="#ffa62b"/>`,
};
SCENES.globe={
 CX:560,CY:800,R:305,TI:23.44*Math.PI/180,K:.3,
 init(){this.A=rythme();this.SP=LT/Math.max(1,Math.round(LT/9));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.65*a:0,{});
   if(i)SONS.push({t:t0,s:'whoosh',d:.5*a/V,fc:900,g:.3},{t:t0+.05,s:'zip',d:.55*a/V,f:500-20*i,g:.22},{t:t0+.4*a,s:'whoosh',d:.3*a/V,fc:1500,g:.22},{t:t0+.62*a,s:'plop',big:.15+.04*i,g:.45},{t:t0+.66*a,s:'pip',g:.2},{t:t0+.7*a,s:'note',k:i,g:.25});
   else SONS.push({t:.02,s:'plop',big:.15,g:.5},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'pip',g:.2});
  SONS.push({t:TR,s:'zip',d:.7/V,f:700,g:.25},{t:TR+.85,s:'plop',big:.15,g:.4});},
 etat(t){   // lat, f (part du jour), cur : icône posée ; prev : icône qui s'envole (pq 0→1) ; dq : chute de la nouvelle (0→1) ; sq : temps depuis l'atterrissage
  if(RB){const q=eio(cl(RP/.6));return {lat:lerp(O[N-1].lat,O[0].lat,q),f:lerp(O[N-1].h,O[0].h,q)/24,cur:0,prev:N-1,pq:cl(RP/.35),dq:cl((RP-.6)/.25),sq:(RP-.85)*RW};}
  if(FT.length&&t>=FT[0])return {lat:O[N-1].lat,f:O[N-1].h/24,cur:N-1,prev:-1,dq:1,sq:9};
  const {k,a,v}=sortie(t,this.A);if(!k)return {lat:O[0].lat,f:O[0].h/24,cur:0,prev:-1,dq:1,sq:t+.15};
  const m=eio(cl(v/(.6*a)));
  return {lat:lerp(O[k-1].lat,O[k].lat,m),f:lerp(O[k-1].h,O[k].h,m)/24,cur:k,prev:k-1,pq:cl(v/(.35*a)),dq:cl((v-.3*a)/(.3*a)),sq:v-.6*a};},
 build(L){const CX=this.CX,CY=this.CY,R=this.R;let h='';
  for(let j=0;j<26;j++){const r=4+rnd(j,3)*8;h+=`<div class="star gst" style="width:${r}px;height:${r}px"></div>`;}
  // soleil (à gauche) et ses rayons
  h+=`<div id="gsun" class="clay" style="left:-250px;top:${CY-250}px;width:500px;height:500px">${svgf('-250 -250 500 500',`<g id="gray">${Array.from({length:14},(_,j)=>`<path d="M0 -236L18 -190H-18Z" fill="#ffd23d" transform="rotate(${j*360/14})"/>`).join('')}</g><circle r="170" fill="#ffc21a"/><circle r="128" fill="#ffd95a"/><circle cx="-40" cy="-50" r="34" fill="#ffe99a"/>`)}</div>`;
  // terre : océan, taches de terre qui défilent, nuit à droite
  let land='';for(let j=0;j<9;j++){const x=rnd(j,5)*600,y=-260+rnd(j,6)*520,rx=40+rnd(j,7)*70,ry=30+rnd(j,8)*60;land+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="${j%3?'#4fb56c':'#6fbf6a'}"/><ellipse cx="${(x+600).toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="${j%3?'#4fb56c':'#6fbf6a'}"/>`;}
  h+=`<div class="clay" style="left:${CX-R-40}px;top:${CY-R-40}px;width:${2*R+80}px;height:${2*R+80}px">${svgf(`${-R-40} ${-R-40} ${2*R+80} ${2*R+80}`,
   `<defs><clipPath id="gclip"><circle r="${R}"/></clipPath></defs><circle r="${R}" fill="#2f80da"/><g clip-path="url(#gclip)"><g transform="rotate(${(this.TI*180/Math.PI).toFixed(2)})"><g id="gland">${land}</g><ellipse cx="0" cy="${-R}" rx="${R*.75}" ry="${R*.22}" fill="#ffffff"/><ellipse cx="0" cy="${R}" rx="${R*.75}" ry="${R*.22}" fill="#ffffff"/></g>
    <rect x="0" y="${-R}" width="${R}" height="${2*R}" fill="#0a0d2e" opacity=".62"/><rect x="-14" y="${-R}" width="14" height="${2*R}" fill="#0a0d2e" opacity=".25"/></g>
    <path d="M${(-(R+34)*Math.sin(this.TI)).toFixed(1)} ${((R+34)*Math.cos(this.TI)).toFixed(1)}L${((R+34)*Math.sin(this.TI)).toFixed(1)} ${(-(R+34)*Math.cos(this.TI)).toFixed(1)}" stroke="#fff6e3" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 16"/>`)}</div>`;
  h+=`<svg id="gring" width="1080" height="1920" style="position:absolute;left:0;top:0;filter:url(#f-clay) drop-shadow(3px 6px 4px rgba(8,8,40,.5))"><path id="grb" fill="none" stroke-width="11" stroke-linecap="round" opacity=".5"/><path id="grbl" fill="none" stroke="#ffd23d" stroke-width="11" stroke-linecap="round" opacity=".55"/><path id="grf" fill="none" stroke="#1b2350" stroke-width="20" stroke-linecap="round"/><path id="grfl" fill="none" stroke="#ffd23d" stroke-width="22" stroke-linecap="round"/><circle id="grp" r="0" fill="#ffd23d"/></svg>`;
  h+=`<div id="gpin" class="clay" style="width:70px;height:110px">${svgf('0 0 70 110',`<path d="M35 108L29 50h12z" fill="#b9c0cc"/><circle cx="35" cy="32" r="28" fill="#e0453a"/><circle cx="26" cy="22" r="9" fill="#ff8a7a"/>`)}</div>`;
  O.forEach((o,i)=>h+=`<div id="gic${i}" class="clay" style="display:none;width:250px;height:250px"><div style="position:absolute;inset:0;border-radius:36px;background:#8fd0ff"></div><div style="position:absolute;left:25px;top:22px;width:200px;height:200px">${svgf('0 0 200 200',GLO_F[o.fig])}</div></div>`);
  h+=legendeDiv('glg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{st:[...L.querySelectorAll('.gst')],ray:g('gray'),land:g('gland'),rb:g('grb'),rbl:g('grbl'),rf:g('grf'),rfl:g('grfl'),rp:g('grp'),pin:g('gpin'),ic:O.map((_,i)=>g('gic'+i))});g('glg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),CX=this.CX,CY=this.CY,R=this.R,TI=this.TI,K=this.K;
  this.st.forEach((s,j)=>{s.style.opacity=.5+.5*Math.abs(Math.sin(2*Math.PI*t*(1+j%3)/LT*Math.round(LT/4)+j));s.style.transform=`translate(${20+rnd(j,1)*1040}px,${440+rnd(j,2)*720}px)`;});
  this.ray.setAttribute('transform',`rotate(${(360*t/this.SP).toFixed(2)})`);
  this.land.setAttribute('transform',`translate(${(-600*((t/this.SP)%1)).toFixed(1)} 0)`);
  // cercle de latitude : ellipse autour de l'axe incliné ; partie au jour (côté Soleil, à gauche) en jaune
  const ph=e.lat*Math.PI/180,ax=[Math.sin(TI),-Math.cos(TI)],bx=[-Math.cos(TI),-Math.sin(TI)],cx=CX+R*Math.sin(ph)*ax[0],cy=CY+R*Math.sin(ph)*ax[1],rr=R*Math.cos(ph);
  const P=th=>[cx+rr*Math.cos(th)*bx[0]-K*rr*Math.sin(th)*ax[0],cy+rr*Math.cos(th)*bx[1]-K*rr*Math.sin(th)*ax[1]];   // th = 0 : midi (face au Soleil) ; th = π/2 : devant
  const arc=(a0,a1)=>{if(a1-a0<1e-3)return '';let d='';const n=Math.max(2,Math.ceil((a1-a0)/.06));for(let j=0;j<=n;j++){const p=P(a0+(a1-a0)*j/n);d+=(j?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);}return d;};
  const f=cl(e.f),hf=Math.PI*f,PI=Math.PI;
  // moitié arrière (th entre -π et 0) ; moitié avant (th entre 0 et π)
  this.rb.setAttribute('stroke','#1b2350');this.rb.setAttribute('d',rr>3?arc(-PI,0):'');this.rbl.setAttribute('d',rr>3?arc(-hf,0):'');
  this.rf.setAttribute('d',rr>3?arc(0,PI):'');this.rfl.setAttribute('d',rr>3?arc(0,hf):'');
  this.rp.setAttribute('r',rr<=3?18+4*Math.sin(t*6):0);this.rp.setAttribute('cx',cx);this.rp.setAttribute('cy',cy);
  // épingle : sur le devant du cercle
  const pp=rr>3?P(PI/2):[cx,cy];this.pin.style.transform=`translate(${pp[0]-35+jit(bi,401,1)}px,${pp[1]-108+jit(bi,402,1)}px) rotate(${jit(bi,403,1)}deg)`;
  // icônes de la ville : la nouvelle tombe, l'ancienne s'envole
  this.ic.forEach(x=>x.style.display='none');
  const put=(i,dy,sx,sy,rot)=>{const el=this.ic[i];el.style.display='block';el.style.transformOrigin='50% 100%';el.firstChild.style.background=mix('#1b2350','#8fd0ff',cl(O[i].h/6));
   el.style.transform=`translate(${800+jit(bi,i*7+1,1.2)}px,${940+dy+jit(bi,i*7+2,1.2)}px) rotate(${rot+jit(bi,i*7+3,.6)}deg) scale(${sx},${sy})`;};
  if(e.prev>=0&&e.pq<1){const q=e.pq;put(e.prev,-1300*q*q,1,1,-14*q);}
  if(e.dq>0){const d=e.dq;const [sx,sy]=e.sq>=0?ecrase(e.sq):[1,1];put(e.cur,e.dq<1?-(1-d*d)*1300:0,sx,sy,0);}
  tag('');fleche(0);
 }
};
// ================= scène 40 : dominos (une chaîne de dominos, chacun 1,5 fois plus grand que le précédent ; la caméra recule à mesure que la chaîne tombe) =================
const DOM_F={   // cadre : largeur variable × 200 de haut, posé en bas (y = 200) ; w = largeur du cadre
 toi:{w:100,s:`<rect x="30" y="128" width="17" height="72" rx="7" fill="#3b3550"/><rect x="53" y="128" width="17" height="72" rx="7" fill="#3b3550"/><rect x="24" y="62" width="52" height="76" rx="20" fill="#2f80da"/><path d="M28 74q-16 20-10 48M72 74q16 20 10 48" stroke="#2f80da" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="50" cy="36" r="25" fill="#f2c29b"/><path d="M25 34q2-28 26-27q24 1 24 27q-10-12-25-11q-14-1-25 11z" fill="#5a3a2a"/><circle cx="42" cy="38" r="3.2" fill="${NOIR}"/><circle cx="58" cy="38" r="3.2" fill="${NOIR}"/><path d="M43 48q7 6 14 0" stroke="${NOIR}" stroke-width="3" fill="none" stroke-linecap="round"/>`},
 girafe:{w:150,s:`<rect x="52" y="130" width="11" height="70" rx="5" fill="#d9a44a"/><rect x="104" y="130" width="11" height="70" rx="5" fill="#d9a44a"/><rect x="66" y="134" width="11" height="66" rx="5" fill="#e8b85a"/><rect x="118" y="134" width="11" height="66" rx="5" fill="#e8b85a"/><ellipse cx="92" cy="122" rx="46" ry="24" fill="#e8b85a"/><path d="M60 116L40 34" stroke="#e8b85a" stroke-width="20" stroke-linecap="round"/><ellipse cx="34" cy="26" rx="20" ry="11" fill="#e8b85a" transform="rotate(-20 34 26)"/><path d="M36 14l-2-12M44 12l2-12" stroke="#8a5a2c" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="21" r="3" fill="${NOIR}"/>${[[80,114],[100,128],[112,112],[70,130],[54,90],[48,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#a8642a"/>`).join('')}<path d="M138 116q12 20 6 40" stroke="#d9a44a" stroke-width="4" fill="none"/>`},
 statue:{w:90,s:`<path d="M14 200l6-70h50l6 70z" fill="#c9b48a"/><rect x="10" y="124" width="70" height="12" rx="4" fill="#b8a27a"/><path d="M30 124l4-60h22l4 60z" fill="#6fb59a"/><circle cx="45" cy="52" r="11" fill="#6fb59a"/><path d="M33 46l-6-8M39 42l-2-10M45 41v-11M51 42l2-10M57 46l6-8" stroke="#6fb59a" stroke-width="3.5" stroke-linecap="round"/><path d="M56 70l12-50" stroke="#6fb59a" stroke-width="8" stroke-linecap="round"/><path d="M64 20l8 0l-2-8q-2-8-4 0z" fill="#ffd23d"/><rect x="26" y="82" width="10" height="16" rx="2" fill="#5a9a80"/>`},
 eiffel:{w:120,vb:'40 0 120 200',s:REP.eiffel},
 burj:{w:70,s:`<path d="M35 0v40" stroke="#b9c0cc" stroke-width="3"/><path d="M28 40h14l4 40h-22zM20 80h30l6 50H14zM10 130h50l8 70H2z" fill="#cfd8e3"/><path d="M35 40v160" stroke="#9aa6b6" stroke-width="3"/><path d="M14 150h42M10 175h50M20 100h30" stroke="#9aa6b6" stroke-width="2"/>`},
 everest:{w:420,s:`<path d="M0 200L120 70l40 30L230 4l90 92l30-20l70 124z" fill="#7d7a8a"/><path d="M230 4l-36 40l18 6l18-14l20 16l22-6z" fill="#ffffff"/><path d="M120 70l-20 22l16 2l10-8l12 6l4-14z" fill="#ffffff"/><path d="M350 76l-14 12l12 2l6-6z" fill="#ffffff"/><path d="M230 4L190 200M120 70L100 200" stroke="#6a6676" stroke-width="5" fill="none"/>`},
};
const DOM_ISS=`<rect x="6" y="20" width="40" height="22" rx="3" fill="#2f5fd0"/><rect x="114" y="20" width="40" height="22" rx="3" fill="#2f5fd0"/><path d="M46 31h68" stroke="#b9c0cc" stroke-width="6"/><rect x="62" y="22" width="36" height="18" rx="8" fill="#eef1f5"/><rect x="74" y="12" width="12" height="38" rx="5" fill="#d9dee6"/><path d="M14 20v22M22 20v22M30 20v22M38 20v22M122 20v22M130 20v22M138 20v22M146 20v22" stroke="#1f3f9a" stroke-width="2"/>`;
const domSvg=j=>{const pa=1+(j*3)%6,pb=1+(j*5+2)%6,P={1:[[50,50]],2:[[28,28],[72,72]],3:[[28,28],[50,50],[72,72]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]};
 const pips=(n,oy)=>P[n].map(([x,y])=>`<circle cx="${x}" cy="${y+oy}" r="9" fill="${NOIR}"/>`).join('');
 return svgf('0 0 100 222',`<rect x="2" y="2" width="96" height="218" rx="14" fill="#fff6e3"/><rect x="2" y="2" width="96" height="218" rx="14" fill="none" stroke="#d9cdb0" stroke-width="5"/><rect x="12" y="108" width="76" height="6" rx="3" fill="${NOIR}"/>${pips(pa,6)}${pips(pb,116)}`);};
SCENES.dominos={
 GY:1140,XS:400,HP:500,H0:.005,G:1.5,WR:.45,
 h(f){return this.H0*Math.pow(this.G,f-1);},
 X(f){return (this.WR+.6)*this.H0*(Math.pow(this.G,f-1)-1)/(this.G-1);},
 init(){this.A=rythme();this.NM=O[N-1].n+1;
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,nb=i?o.n-O[i-1].n:0,run=i?this.run(i):0;
   evObj(i,i?t0+.05:0,{cs:i?t0+.05:-9,dur:i?run:.5,...(o.aff||{n:o.n,de:i?O[i-1].n:1,suf:o.n>1?' DOMINOS':' DOMINO'})});
   if(i){SONS.push({t:t0,s:'toc',f:500,g:.35},{t:t0+.03,s:'compteur',n:Math.min(18,nb),f:420,pas:run/Math.min(18,nb),g:.22},{t:t0+.05,s:'whoosh',d:run/V,fc:500,g:.25},{t:t0+run,s:'plop',big:.2+.6*i/N,g:.55},{t:t0+run+.1,s:'note',k:i,g:.25});}
   else SONS.push({t:.02,s:'plop',big:.05,g:.45},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length){const f0=FT[0];SONS.push({t:f0+.1,s:'zip',d:1.4/V,f:900,g:.25},{t:f0+.1,s:'compteur',n:16,f:1300,pas:1.4/16,g:.12},{t:f0+1.6,s:'plop',big:.05,g:.45},{t:f0+1.7,s:'pip',g:.2});}},
 run(i){return Math.min(1.25,.12+.09*(O[i].n-O[i-1].n))*this.A[i];},
 front(t){   // position continue du front de la chaîne (numéro du domino debout)
  if(RB)return 1;
  if(FT.length&&t>=FT[0]){const u=eio(cl((t-FT[0]-.1)/1.5));return u>=1?1:Math.exp(lerp(Math.log(O[N-1].n),0,u));}
  const {k,v}=sortie(t,this.A);if(!k)return 1;
  const r=this.run(k),u=cl(v/r);return lerp(O[k-1].n,O[k].n,u<1?u*(1-.35*(1-u)):1);},
 frac(t){return cl((this.front(t)-1)/60);},
 build(L){let h=`<svg id="dsv" width="1080" height="1920" style="position:absolute;left:0;top:0;z-index:0;filter:url(#f-clay) drop-shadow(4px 8px 6px rgba(8,8,40,.45))"><path id="dsol"/><ellipse id="dpat" fill="#4fb56c"/></svg>`;
  for(let j=0;j<20;j++){const r=4+rnd(j,13)*7;h+=`<div class="star dst" style="width:${r}px;height:${r}px"></div>`;}
  O.forEach((o,i)=>{const F=DOM_F[o.fig];if(F)h+=`<div id="dob${i}" class="clay" style="display:none">${svgf(F.vb||`0 0 ${F.w} 200`,F.s)}</div>`;});
  h+=`<div id="diss" class="clay" style="display:none;z-index:3;width:240px;height:93px">${svgf('0 0 160 62',DOM_ISS)}</div><div id="dlune" class="clay" style="display:none;z-index:3;width:150px;height:150px;filter:${filtreBoule({look:'lune'},90)}">${svgObj({look:'lune'},90)}</div>`;
  for(let j=1;j<=this.NM;j++)h+=`<div id="dd${j}" class="clay" style="display:none">${domSvg(j)}</div>`;
  h+=legendeDiv('dlg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{d:[null,...Array.from({length:this.NM},(_,j)=>g('dd'+(j+1)))],ob:O.map((_,i)=>g('dob'+i)),sol:g('dsol'),pat:g('dpat'),iss:g('diss'),lune:g('dlune'),st:[...L.querySelectorAll('.dst')]});g('dlg').innerHTML=`<span style="background:rgba(20,22,60,.5);padding:4px 24px;border-radius:30px">${D.legende||''}</span>`;g('dlg').style.zIndex=5;},
 draw(t,bi){
  const f=this.front(t),s=this.HP/this.h(f),XS=this.XS,GY=this.GY,xf=this.X(f),sx=x=>XS+(x-xf)*s;
  const night=cl((f-36)/10);this.st.forEach((e,j)=>{e.style.opacity=night;e.style.transform=`translate(${rnd(j,11)*1060}px,${430+rnd(j,12)*700}px)`;});
  // sol : plat, puis la Terre devient une boule quand la caméra s'éloigne
  const RE_=6.371e6*s,cxE=XS+this.WR*this.h(Math.round(f))*s*.5,col=mix('#6fae58','#2f80da',cl((f-46)/6));let gp='';
  if(RE_>540){gp='M-60 2000';for(let x=-60;x<=1140;x+=20){const dx=x-cxE,y=RE_>1e7?GY:(Math.abs(dx)<RE_?GY+RE_-Math.sqrt(RE_*RE_-dx*dx):2000);gp+=`L${x} ${Math.min(2000,y).toFixed(1)}`;}gp+='L1140 2000Z';}
  else{const r=Math.max(16,RE_);gp=`M${cxE-r} ${GY+r}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;}
  this.sol.setAttribute('d',gp);this.sol.setAttribute('fill',col);
  if(RE_<540&&RE_>14){this.pat.setAttribute('cx',cxE-RE_*.25);this.pat.setAttribute('cy',GY+RE_*.8);this.pat.setAttribute('rx',RE_*.35);this.pat.setAttribute('ry',RE_*.25);}else this.pat.setAttribute('rx',0);
  // dominos : le n° j tombe quand le front passe de j à j+1 ; il reste penché sur le suivant
    for(let j=1;j<=this.NM;j++){const el=this.d[j],hj=this.h(j)*s,wj=this.WR*this.h(j)*s,x=sx(this.X(j));
   if(j<f-8||x>1200||hj<2||hj>9000){el.style.display='none';continue;}
   const q1=eio(cl(f-j)),q2=eio(cl(f-j-1)),th=36.9*q1+40*q2;
   let sxx=1,syy=1;if(j==1&&f<=1&&!RB){[sxx,syy]=ecrase(t+.15);}
   if(RB&&j==1){[sxx,syy]=RP>.82?ecrase((RP-.85)*RW):[1,1];}
   el.style.display='block';el.style.zIndex=2;el.style.width=wj+'px';el.style.height=hj+'px';el.style.transformOrigin='100% 100%';
   el.style.transform=`translate(${x+jit(bi,j*7+1,1)}px,${GY-hj+jit(bi,j*7+2,1)}px) rotate(${th+jit(bi,j*7+3,.4)}deg) scale(${sxx},${syy})`;}
  // l'objet comparé : à gauche du domino debout, à la même échelle
  this.ob.forEach(x=>x&&(x.style.display='none'));this.iss.style.display=this.lune.style.display='none';
  let cur=-1;if(!RB){if(FT.length&&t>=FT[0])cur=f>O[N-1].n-.5?N-1:-1;else{const {k,v}=sortie(t,this.A);if(!k||v>=this.run(k))cur=k;else if(v<.25*this.A[k])cur=-(k-1)-2;}}
  const show=(i,op)=>{const o=O[i],F=DOM_F[o.fig];
   if(o.fig=='iss'){const y=GY-o.alt*s;this.iss.style.display='block';this.iss.style.opacity=op;this.iss.style.transform=`translate(${XS-300+jit(bi,501,1)}px,${y-46+6*Math.sin(t*3)}px) rotate(-8deg)`;return;}
   if(o.fig=='lune'){const y=GY-o.alt*s;this.lune.style.display='block';this.lune.style.opacity=op;this.lune.style.transform=`translate(${XS-240+jit(bi,502,1)}px,${y-75}px)`;return;}
   if(!F)return;const el=this.ob[i],hh=o.hm*s,ww=hh*F.w/200,dl=sortie(t,this.A);
   let [ex,ey]=[1,1];if(i==dl.k&&!RB&&!(FT.length&&t>=FT[0]))[ex,ey]=ecrase(dl.v-this.run(i));
   el.style.display='block';el.style.zIndex=o.fig=='everest'?1:3;el.style.opacity=op;el.style.width=ww+'px';el.style.height=hh+'px';el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${XS-40-ww+(o.fig=='everest'?ww*.35:0)+jit(bi,i*7+4,1)}px,${GY-hh+jit(bi,i*7+5,1)}px) scale(${ex},${ey})`;};
  if(cur>=0)show(cur,1);else if(cur<-1){const i=-cur-2,{k,v}=sortie(t,this.A);show(i,1-cl(v/(.25*this.A[k])));}
  if(RE_<60)tag('LA TERRE',cxE-170,GY-6,bi);else tag('');
  fleche(0);
 }
};
// ================= scène 41 : yeux (dans le noir, des yeux s'ouvrent ; la lumière dévoile l'animal ; son œil roule sur l'étagère, à la vraie taille relative) =================
const YEU_F={   // portraits, cadre 0 0 400 300 ; e = yeux [x, y, rayon] ; ir = couleur de l'iris, ip = part de l'iris
 tarse:{ir:'#d9921e',ip:.82,e:[[150,138,56],[250,138,56]],s:`<path d="M80 300q-10-80 60-110h120q70 30 60 110z" fill="#a8825a"/><ellipse cx="200" cy="150" rx="128" ry="112" fill="#b48a5e"/><ellipse cx="78" cy="70" rx="40" ry="52" fill="#b48a5e" transform="rotate(-25 78 70)"/><ellipse cx="322" cy="70" rx="40" ry="52" fill="#b48a5e" transform="rotate(25 322 70)"/><ellipse cx="80" cy="74" rx="22" ry="34" fill="#e2a98a" transform="rotate(-25 80 74)"/><ellipse cx="320" cy="74" rx="22" ry="34" fill="#e2a98a" transform="rotate(25 320 74)"/><ellipse cx="200" cy="210" rx="30" ry="18" fill="#c9a074"/><ellipse cx="200" cy="200" rx="9" ry="6" fill="#5a3a2a"/><path d="M186 224q14 8 28 0" stroke="#5a3a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 290h280" stroke="#6e4526" stroke-width="22" stroke-linecap="round"/><ellipse cx="130" cy="282" rx="22" ry="14" fill="#c9a074"/><ellipse cx="270" cy="282" rx="22" ry="14" fill="#c9a074"/>`},
 humain:{ir:'#7a5232',ip:.5,e:[[165,148,24],[235,148,24]],s:`<path d="M90 300q0-60 110-60t110 60z" fill="#e0453a"/><ellipse cx="200" cy="150" rx="100" ry="112" fill="#f2c29b"/><path d="M100 128q-8-96 100-96q108 0 100 96q-30-50-100-48q-70-2-100 48z" fill="#5a3a2a"/><ellipse cx="98" cy="156" rx="14" ry="22" fill="#e8b088"/><ellipse cx="302" cy="156" rx="14" ry="22" fill="#e8b088"/><path d="M200 160q-10 26 0 32" stroke="#d99a72" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M168 214q32 24 64 0" stroke="#a8442a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="140" cy="194" rx="16" ry="9" fill="#ff9a8a" opacity=".5"/><ellipse cx="260" cy="194" rx="16" ry="9" fill="#ff9a8a" opacity=".5"/><path d="M140 116q24-12 46-2M214 114q22-10 46 2" stroke="#5a3a2a" stroke-width="7" fill="none" stroke-linecap="round"/>`},
 cheval:{ir:'#3a2416',ip:.78,e:[[236,104,26]],s:`<path d="M250 40q60 10 90 80q20 60 20 180H190q10-70-10-110z" fill="#8a5a33"/><path d="M262 30q-80-10-150 70q-50 56-80 110q-12 30 18 44q40 16 74-10q34-26 70-40q40-16 60-64z" fill="#a8744a"/><ellipse cx="46" cy="230" rx="34" ry="26" fill="#8a5a33"/><ellipse cx="36" cy="226" rx="7" ry="5" fill="#3b2618"/><path d="M28 254q20 10 40 2" stroke="#3b2618" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M246 26l16-30 14 34z" fill="#a8744a"/><path d="M270 40q40 10 60 60q20 60 30 120" stroke="#3b2618" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M262 30q-20 4-40 20" stroke="#3b2618" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M150 150q20-4 34 10" stroke="#8a5a33" stroke-width="5" fill="none"/>`},
 autruche:{ir:'#7a4a1e',ip:.62,e:[[214,96,32]],s:`<path d="M220 140q-10 80 10 160h40q-30-70-16-160z" fill="#f2c4b0"/><ellipse cx="224" cy="104" rx="62" ry="54" fill="#f2c4b0"/><path d="M168 104q-60-8-110 14q50 22 110 6z" fill="#e9b65a"/><path d="M58 118q50 0 110-6" stroke="#b8862a" stroke-width="4"/><path d="M200 56q-4-30 14-40M226 52q4-32 22-38M250 60q12-28 30-28" stroke="#5a5050" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M190 150q0 10 6 20M250 148q4 12 0 24" stroke="#d9a898" stroke-width="4" fill="none"/><path d="M120 300q30-60 110-62q80 2 110 62z" fill="#2b2b33"/><path d="M150 270q30-20 60-10M250 262q30-10 60 10" stroke="#ffffff" stroke-width="10" fill="none" stroke-linecap="round"/>`},
 espadon:{ir:'#24406e',ip:.6,e:[[150,148,34]],s:`<path d="M0 150l120-14v26z" fill="#7d8aa0"/><path d="M110 150q20-70 140-76q100 0 150 40v150q-50 30-150 26q-120-6-140-140z" fill="#4a6c92"/><path d="M118 168q40 64 150 74q80 6 132-14v40q-60 14-140 8q-110-10-142-108z" fill="#cdd8e6"/><path d="M236 80q30-60 70-80q-10 50-20 86z" fill="#3a587a"/><path d="M220 120q20 30 20 70" stroke="#3a587a" stroke-width="6" fill="none"/><path d="M114 160q20 8 40 6" stroke="#2b3f5a" stroke-width="5" fill="none" stroke-linecap="round"/>`},
 requin:{ir:'#151a26',ip:.7,e:[[160,124,38]],s:`<path d="M300 120q60-80 100-120q-20 80-40 150z" fill="#6f7f96"/><path d="M60 150q40-80 170-80q110 0 170 60q-60 60-170 64q-130 4-170-44z" fill="#7f8fa6"/><path d="M80 170q60 40 150 40q90 0 150-40q-70 50-150 50q-90 0-150-50z" fill="#dfe6ee"/><path d="M200 74q20-50 50-64q-6 40 0 70z" fill="#6f7f96"/><path d="M190 190q0 40-30 60q50-10 70-50z" fill="#6f7f96"/><path d="M220 120v50M236 118v54M252 118v54" stroke="#5a687c" stroke-width="5" stroke-linecap="round"/><path d="M60 156q20 6 40 0" stroke="#3b4658" stroke-width="5" fill="none" stroke-linecap="round"/>`},
 baleine:{ir:'#1b1b2e',ip:.72,e:[[262,166,20]],s:`<path d="M0 150Q30 40 210 34Q330 32 400 90V300H0z" fill="#5b7fa6"/><path d="M0 214Q140 250 300 222Q360 210 400 190V300H0z" fill="#9fb6cf"/>${[0,1,2,3,4].map(j=>`<path d="M${10+j*44} ${232+j*3}q80 16 ${190-j*20} 6" stroke="#7d96b4" stroke-width="5" fill="none"/>`).join('')}<path d="M0 196Q150 222 320 182" stroke="#3a587a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M300 230q60 10 90 60q-60 6-100-30z" fill="#4a6c92"/>${[[70,90],[110,70],[160,58],[60,130],[120,110],[200,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#7d9cc0"/>`).join('')}<ellipse cx="250" cy="50" rx="14" ry="6" fill="#3a587a"/>`},
 calmar:{ir:'#1f2236',ip:.6,e:[[178,140,64]],s:`<path d="M90 150q40-8 70-4M90 170q-30 30-80 40M90 130q-40-30-80-20M100 180q-20 50-60 90M100 120q-10-50-40-90M110 190q10 50 0 100M110 110q20-50 10-100" stroke="#c4364a" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="180" cy="148" rx="96" ry="86" fill="#d9465a"/><path d="M240 80q120-40 160-10v170q-40 30-160-10z" fill="#e05a6c"/><path d="M380 70l20-60v120zM380 230l20 60v-120z" fill="#c4364a"/>${[[290,110],[330,150],[280,180],[350,100],[310,200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#b02a3e"/>`).join('')}`},
};
const yeuOeil=(F,u)=>{const rr=40*F.ip;return `<circle cx="50" cy="50" r="48" fill="${u?'#f6f2e8':'#f6f2e8'}"/><circle cx="50" cy="50" r="${rr}" fill="${F.ir}"/><circle cx="50" cy="50" r="${rr*.62}" fill="${mix(F.ir,'#ffffff',.18)}" opacity=".35"/><circle cx="50" cy="50" r="${rr*.48}" fill="#0b0b14"/><circle cx="${50-rr*.35}" cy="${50-rr*.4}" r="${Math.max(4,rr*.22)}" fill="#ffffff"/><circle cx="${50+rr*.3}" cy="${50+rr*.3}" r="${Math.max(2,rr*.09)}" fill="#ffffff" opacity=".7"/>`;};
const YEU_BALLON=`<circle cx="50" cy="50" r="48" fill="#ff8a1e"/><path d="M2 50h96M50 2v96M16 16q24 34 0 68M84 16q-24 34 0 68" stroke="#3b2618" stroke-width="3.5" fill="none"/>`;
SCENES.yeux={
 PX:540,PY:700,PS:1.62,SY:1150,XC:740,DC:210,
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   const u_=o.aff&&/CM/.test(o.aff.suf||'')?10:1;evObj(i,i?t0+.62*a:0,{cs:i?t0+.62*a:-9,dur:.5,de:i?O[i-1].mm/u_:0,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.3*a/V,fc:500,g:.25},{t:t0+.28*a,s:'pip',g:.18},{t:t0+.33*a,s:'toc',f:1200,g:.22},{t:t0+.48*a,s:'whoosh',d:.35*a/V,fc:1400,g:.22},{t:t0+.6*a,s:'zip',d:.35*a/V,f:500,g:.2},{t:t0+.95*a,s:'plop',big:.1+.5*i/N,g:.5},{t:t0+1.0*a,s:'note',k:i,g:.25});
   else SONS.push({t:.02,s:'plop',big:.1,g:.45},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length)SONS.push({t:FT[0]+.1,s:'whoosh',d:.4/V,fc:700,g:.25},{t:FT[0]+.45,s:'plop',big:.45,g:.5},{t:FT[0]+.6,s:'pip',g:.2});
  SONS.push({t:TR,s:'whoosh',d:.5/V,fc:600,g:.25},{t:TR+.45,s:'pip',g:.18},{t:TR+.85,s:'plop',big:.1,g:.4});},
 // état : p = portrait affiché, sp = rayon du projecteur (0→1), op = ouverture des yeux (0→1), k = dernier œil, z = rescale de l'étagère, fl = vol de l'œil (0→1)
 etat(t){
  if(RB){const z=eio(cl((RP-.3)/.5));return {p:RP<.32?N-1:0,sp:RP<.32?1-cl(RP/.25):cl((RP-.5)/.3),op:RP<.32?1:cl((RP-.35)/.15),k:N-1,rb:1,z,fl:1,drop:cl(RP/.4),ball:cl(RP/.3),sq:(RP-.85)*RW};}
  if(FT.length&&t>=FT[0])return {p:N-1,sp:1,op:1,k:N-1,z:1,fl:1,ballIn:cl((t-FT[0]-.1)/.35),bsq:t-FT[0]-.45};
  const {k,a,v}=sortie(t,this.A);if(!k)return {p:0,sp:1,op:1,k:0,z:1,fl:1,sq:t+.15};
  if(v<.25*a)return {p:k-1,sp:1-cl(v/(.22*a)),op:1-cl((v-.1*a)/(.12*a)),k:k-1,z:1,fl:1};
  return {p:k,sp:cl((v-.45*a)/(.25*a)),op:cl((v-.27*a)/(.15*a)),k,z:eio(cl((v-.6*a)/(.3*a))),fl:cl((v-.6*a)/(.35*a)),sq:v-.95*a,kN:1};},
 build(L){let h=`<div id="yhalo" style="width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.42),rgba(255,236,170,.12) 55%,rgba(255,236,170,0) 70%)"></div>`;
  O.forEach((o,i)=>{const F=YEU_F[o.fig];h+=`<div id="yp${i}" class="clay" style="display:none;left:${this.PX-200*this.PS}px;top:${this.PY-150*this.PS}px;width:${400*this.PS}px;height:${300*this.PS}px">${svgf('0 0 400 300',F.s)}</div>`;
   F.e.forEach((e,j)=>h+=`<div id="ye${i}_${j}" class="clay yeye" style="display:none;width:${2*e[2]*this.PS}px;height:${2*e[2]*this.PS}px">${svgf('0 0 100 100',yeuOeil(F))}</div>`);});
  h+=`<div class="clay" style="left:20px;top:${this.SY}px;width:1040px;height:34px;border-radius:12px;background:#8a5a33"></div><div class="clay" style="left:60px;top:${this.SY+30}px;width:26px;height:60px;border-radius:6px;background:#6e4526"></div><div class="clay" style="left:994px;top:${this.SY+30}px;width:26px;height:60px;border-radius:6px;background:#6e4526"></div>`;
  O.forEach((o,i)=>h+=`<div id="yb${i}" class="clay" style="display:none">${svgf('0 0 100 100',yeuOeil(YEU_F[o.fig],1))}</div>`);
  h+=`<div id="yball" class="clay" style="display:none">${svgf('0 0 100 100',YEU_BALLON)}</div>`+legendeDiv('ylg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{halo:g('yhalo'),p:O.map((_,i)=>g('yp'+i)),e:O.map((o,i)=>YEU_F[o.fig].e.map((_,j)=>g(`ye${i}_${j}`))),b:O.map((_,i)=>g('yb'+i)),ball:g('yball')});g('ylg').textContent=D.legende||'';},
 pos(k,ss){const x=[];x[k]=this.XC;for(let j=k-1;j>=0;j--)x[j]=x[j+1]-(O[j].mm+O[j+1].mm)/2*ss-16;return x;},
 draw(t,bi){
  const e=this.etat(t),PS=this.PS,PX=this.PX,PY=this.PY,SY=this.SY;
  // portrait dévoilé par le projecteur ; les yeux brillent dans le noir
  this.p.forEach(x=>x.style.display='none');this.e.forEach(a=>a.forEach(x=>x.style.display='none'));
  const BP=LT/Math.max(1,Math.round(LT/3.1)),R=360*eo(e.sp),blink=(t%BP)>BP-.15?.85:0;
  this.halo.style.opacity=e.sp;this.halo.style.transform=`translate(${PX-450}px,${PY-450}px) scale(${.4+.6*e.sp})`;
  const P=this.p[e.p];P.style.display=R>2?'block':'none';P.style.clipPath=`circle(${R}px at 50% 50%)`;P.style.transform=`translate(${jit(bi,700,1)}px,${jit(bi,701,1)}px)`;
  YEU_F[O[e.p].fig].e.forEach((a,j)=>{const el=this.e[e.p][j],r=a[2]*PS,o=cl(e.op-blink);if(o<=.02)return;
   el.style.display='block';el.style.filter=`url(#f-clay) drop-shadow(0 0 ${(18*(1-e.sp)).toFixed(1)}px rgba(255,240,190,.9))`;
   el.style.transform=`translate(${PX+(a[0]-200)*PS-r+jit(bi,710+j,1)}px,${PY+(a[1]-150)*PS-r+jit(bi,712+j,1)}px) scale(1,${o.toFixed(3)})`;});
  // étagère : les yeux à la même échelle
  this.b.forEach(x=>x.style.display='none');
  const k=e.k,ss1=this.DC/O[k].mm;let ss=ss1,X=this.pos(k,ss1),off=0;
  if(e.rb){const s0=this.DC/O[0].mm;ss=llog(ss1,s0,e.z);X=this.pos(N-1,ss);X[0]=lerp(this.pos(N-1,ss1)[0],this.XC,e.z);}
  else if(e.kN&&k>0){const s0=this.DC/O[k-1].mm;ss=llog(s0,ss1,e.z);X=this.pos(k,ss);off=(this.XC-this.pos(k,s0)[k-1])*(1-e.z);}
  for(let j=0;j<=k;j++){const el=this.b[j],d=O[j].mm*ss;let x=X[j]+off-d/2,y=SY-d,sx=1,sy=1,op=1;
   if(e.rb&&j>0){const q=e.drop;y+=1400*q*q;op=1-q;}
   if(x+d<-20||d<3){continue;}
   if(j==k&&e.kN&&e.fl<1){// l'œil s'envole du portrait vers l'étagère
    const a=YEU_F[O[j].fig].e[0],x0=PX+(a[0]-200)*PS,y0=PY+(a[1]-150)*PS,r0=a[2]*PS,q=eio(e.fl);if(e.fl<=0)continue;
    const dd=lerp(2*r0,d,q);x=lerp(x0,X[j]+off,q)-dd/2;y=lerp(y0,SY-dd/2,q)-dd/2-260*Math.sin(Math.PI*q);el.style.display='block';el.style.opacity=1;el.style.width=el.style.height=dd+'px';
    el.style.transform=`translate(${x}px,${y}px) rotate(${360*q}deg)`;continue;}
   if(j==k&&e.sq!=null&&e.sq>=0)[sx,sy]=ecrase(e.sq);
   if(e.rb&&j==0&&e.sq!=null)[sx,sy]=e.sq>=0?ecrase(e.sq):[1,1];
   el.style.display='block';el.style.opacity=op;el.style.width=el.style.height=d+'px';el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${x+jit(bi,j*7+1,1)}px,${y+jit(bi,j*7+2,1)}px) rotate(${jit(bi,j*7+3,1)}deg) scale(${sx},${sy})`;}
  // ballon de basket (fin) : à côté du plus gros œil, à la même échelle
  const bl=this.ball;bl.style.display='none';
  if(e.ballIn!=null||(e.rb&&e.ball<1)){const d=(D.ballon||240)*ss,x=X[N-1]+O[N-1].mm*ss/2+16;let y=SY-d,[sx,sy]=[1,1];
   if(e.ballIn!=null){const q=e.ballIn;y-=(1-q*q)*1300;if(e.bsq>=0)[sx,sy]=ecrase(e.bsq);}else{const q=e.ball;y-=1400*q*q;}
   bl.style.display='block';bl.style.width=bl.style.height=d+'px';bl.style.transformOrigin='50% 100%';bl.style.transform=`translate(${x}px,${y}px) scale(${sx},${sy})`;}
  tag('');fleche(0);
 }
};
// ================= scène 42 : souche (un déchet tombe à côté d'une souche ; le temps file : 1 cerne = 1 an, les cernes s'ajoutent pendant que le déchet vieillit) =================
const SOU_F={   // cadre 0 0 200 200, posé en bas
 journal:`<g transform="rotate(-8 100 150)"><path d="M20 120h160v74H20z" fill="#eeeae0"/><path d="M20 120l80-18 80 18" fill="#dcd6c8"/><rect x="32" y="130" width="70" height="14" rx="3" fill="#3b3550"/>${[0,1,2,3].map(j=>`<rect x="32" y="${152+j*10}" width="${60+(j%2)*20}" height="5" rx="2" fill="#9a96a0"/><rect x="118" y="${132+j*14}" width="50" height="6" rx="2" fill="#9a96a0"/>`).join('')}</g>`,
 pomme:`<path d="M84 196q-24-10-18-40q4-20-4-40q-8-22 20-26h36q28 4 20 26q-8 20-4 40q6 30-18 40z" fill="#f4ecd2"/><path d="M70 96q30 8 60 0q10-12 0-20q-30-10-60 0q-10 8 0 20zM74 190q26 10 52 0" fill="#e0453a"/><ellipse cx="100" cy="150" rx="6" ry="10" fill="#5a3a2a"/><path d="M100 76q2-20 12-30" stroke="#6e4526" stroke-width="6" fill="none" stroke-linecap="round"/>`,
 brique:`<path d="M62 80l38-24 38 24v116H62z" fill="#ffffff"/><path d="M62 80l38-24 38 24z" fill="#e9e4dc"/><rect x="62" y="110" width="76" height="40" fill="#2f80da"/><ellipse cx="100" cy="130" rx="18" ry="12" fill="#ffffff"/><rect x="92" y="44" width="16" height="14" rx="3" fill="#ffd23d"/>`,
 chaussette:`<path d="M80 30h50v100q0 20 20 34q20 16 6 30q-12 8-40-6l-40-22q-20-12-16-40z" fill="#c4362c"/><rect x="78" y="30" width="54" height="22" rx="6" fill="#fff6e3"/><path d="M80 80h50M80 100h50" stroke="#fff6e3" stroke-width="8"/>`,
 sac:`<path d="M50 90q0-60 20-60h8q4 26 0 40M150 90q0-60-20-60h-8q-4 26 0 40" fill="none" stroke="#e9e4dc" stroke-width="12" stroke-linecap="round"/><path d="M40 80h120l12 112q-72 12-144 0z" fill="#f2f2ee" opacity=".92"/><path d="M60 100q10 40 0 86M140 100q-6 40 4 86M100 96v92" stroke="#d6d6cf" stroke-width="4" fill="none"/>`,
 gobelet:`<path d="M58 50h84l-14 146H72z" fill="#fbfaf6"/><rect x="52" y="40" width="96" height="16" rx="8" fill="#ffffff"/><path d="M62 90h76M66 130h68" stroke="#e2dfd6" stroke-width="5"/>`,
 canette:`<rect x="64" y="40" width="72" height="156" rx="12" fill="#cfd4dc"/><rect x="64" y="70" width="72" height="96" fill="#e0453a"/><path d="M64 118h72" stroke="#ffffff" stroke-width="10"/><rect x="70" y="32" width="60" height="14" rx="6" fill="#b9c0cc"/><ellipse cx="100" cy="36" rx="12" ry="4" fill="#8a8f99"/><rect x="72" y="80" width="10" height="70" rx="5" fill="#ff8a7a" opacity=".6"/>`,
 bouteille:`<rect x="88" y="14" width="24" height="16" rx="4" fill="#2f80da"/><path d="M90 30h20v22q30 14 30 44v94q0 6-6 6H66q-6 0-6-6V96q0-30 30-44z" fill="#bfe6f5" opacity=".9"/><rect x="60" y="110" width="80" height="34" fill="#4fb56c"/><path d="M72 60q-6 40 0 120" stroke="#ffffff" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>`,
 fil:`<ellipse cx="100" cy="150" rx="70" ry="40" fill="none" stroke="#9fe3e6" stroke-width="5"/><ellipse cx="96" cy="146" rx="56" ry="32" fill="none" stroke="#9fe3e6" stroke-width="5"/><ellipse cx="104" cy="154" rx="44" ry="24" fill="none" stroke="#9fe3e6" stroke-width="5"/><path d="M160 150q30-10 30-40" stroke="#9fe3e6" stroke-width="5" fill="none"/><path d="M186 110q6-10-2-16" stroke="#cfd4dc" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 verre:`<path d="M90 10h20v34q24 12 24 40v106q0 6-6 6H72q-6 0-6-6V84q0-28 24-40z" fill="#4fae7a" opacity=".85"/><rect x="88" y="6" width="24" height="10" rx="4" fill="#3f8a5a"/><path d="M76 70q-4 50 0 110" stroke="#c4f0d4" stroke-width="7" fill="none" stroke-linecap="round"/>`,
};
SCENES.souche={
 CX:660,CY:860,RX:280,RY:106,HB:215,OX:205,GY:1160,
 ans(i){return i<N?O[i].ans:(D.finAns||1e6);},
 init(){this.A=rythme();
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.32*a:0,{cs:i?t0+.35*a:-9,dur:.65*a,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.3*a/V,fc:700,g:.25},{t:t0+.3*a,s:'plop',big:.15,g:.45},{t:t0+.35*a,s:'zip',d:.65*a/V,f:300,g:.22},{t:t0+.35*a,s:'compteur',n:12,f:700,pas:.65*a/12,g:.12},{t:t0+1.0*a,s:'toc',f:900,g:.3},{t:t0+1.02*a,s:'note',k:i,g:.25});
   else SONS.push({t:.02,s:'plop',big:.15,g:.45},{t:.6,s:'note',k:0,g:.25});});
  if(FT.length){const f=FT[0];SONS.push({t:f,s:'whoosh',d:.3/V,fc:700,g:.25},{t:f+.3,s:'plop',big:.2,g:.45},{t:f+.35,s:'zip',d:1.0/V,f:250,g:.25},{t:f+.35,s:'compteur',n:18,f:600,pas:1.0/18,g:.12},{t:f+1.4,s:'pip',g:.2});}
  SONS.push({t:TR,s:'whoosh',d:.5/V,fc:500,g:.25},{t:TR+.85,s:'plop',big:.15,g:.4});},
 // état : n = années écoulées (cernes), cur = déchet posé (dq chute, sq temps depuis l'atterrissage), vu = vieillissement (0→1), prev = déchet qui s'efface (pq)
 etat(t){
  if(RB){const z=eio(cl((RP-.1)/.6));return {n:llog(this.ans(N),this.ans(0),z),cur:0,dq:cl((RP-.6)/.25),sq:(RP-.85)*RW,vu:0,prev:N,pq:cl(RP/.4)};}
  if(FT.length&&t>=FT[0]){const v=t-FT[0];return {n:llog(this.ans(N-1),this.ans(N),eio(cl((v-.35)/1.0))),cur:N,dq:cl(v/.3),sq:v-.3,vu:cl((v-.35)/1.0),prev:N-1,pq:cl(v/.35)};}
  const {k,a,v}=sortie(t,this.A);if(!k)return {n:this.ans(0),cur:0,dq:1,sq:t+.15,vu:0,prev:-1};
  return {n:llog(this.ans(k-1),this.ans(k),eio(cl((v-.35*a)/(.65*a)))),cur:k,dq:cl(v/(.3*a)),sq:v-.3*a,vu:cl((v-.35*a)/(.65*a)),prev:k-1,pq:cl(v/(.35*a))};},
 build(L){const CX=this.CX,CY=this.CY,RX=this.RX,RY=this.RY,HB=this.HB;
  let h=`<div class="clay" style="left:-40px;top:${this.GY-130}px;width:1160px;height:1000px;border-radius:30px;background:#2f6fb8"></div><div class="clay" style="left:-60px;top:${this.GY-40}px;width:1200px;height:70px;border-radius:0 0 50% 50%;background:#d9c08a"></div>`;
  for(let j=0;j<5;j++)h+=`<div class="clay svag" style="width:200px;height:30px"><svg viewBox="0 0 200 30" width="200" height="30" style="display:block"><path d="M5 20q25-16 50 0t50 0t50 0t40 0" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></svg></div>`;
  // souche : écorce (côté), dessus en bois avec les cernes (dessinés à chaque image)
  h+=`<div class="clay" style="left:${CX-RX-20}px;top:${CY-RY-20}px;width:${2*RX+40}px;height:${2*RY+HB+60}px">${svgf(`${-RX-20} ${-RY-20} ${2*RX+40} ${2*RY+HB+60}`,
   `<path d="M${-RX} 0V${HB}q${RX} ${RY*1.1} ${2*RX} 0V0z" fill="#7a5232"/>${Array.from({length:14},(_,j)=>{const x=-RX+20+j*(2*RX-40)/13;const sb=(x+RX)/(2*RX),y0=Math.sqrt(Math.max(0,1-x*x/RX/RX))*RY+6,y1=HB+2.2*RY*sb*(1-sb)-12;return `<path d="M${x.toFixed(0)} ${y0.toFixed(0)}V${y1.toFixed(0)}" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>`;}).join('')}<path d="M${-RX-14} ${HB+10}q-30 20-50 10M${RX+14} ${HB+10}q30 20 50 10" stroke="#7a5232" stroke-width="22" stroke-linecap="round" fill="none"/>
   <ellipse rx="${RX}" ry="${RY}" fill="#e9c48a"/><ellipse rx="${RX}" ry="${RY}" fill="none" stroke="#8a5a33" stroke-width="16"/><g id="scer"></g><path id="spie" fill="#c98a4b" opacity=".75"/><circle r="9" fill="#8a5a33"/>`)}</div>`;
  h+=`<div id="slab" class="ln" style="left:${CX-170}px;width:340px;top:${CY+RY+56}px;text-align:center;font-size:44px;color:#fff6e3;text-shadow:0 4px 0 #5a3a22"></div>`;
  for(let i=0;i<=N;i++){const f=i<N?O[i].fig:(D.finFig||'verre');h+=`<div id="sd${i}" class="clay" style="display:none;width:380px;height:380px"><div class="sin" style="width:100%;height:100%">${svgf('0 0 200 200',SOU_F[f])}</div></div>`;}
  for(let j=0;j<10;j++)h+=`<div class="clay smi" style="width:22px;height:22px;border-radius:40%;background:#b9b2a0"></div>`;
  h+=legendeDiv('slg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{cer:g('scer'),pie:g('spie'),lab:g('slab'),d:Array.from({length:N+1},(_,i)=>g('sd'+i)),mi:[...L.querySelectorAll('.smi')],vag:[...L.querySelectorAll('.svag')]});g('slg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),RX=this.RX-10,RY=this.RY-4,GY=this.GY;
  this.vag.forEach((v,j)=>v.style.transform=`translate(${((j*260+520*t/LT*Math.round(LT/4))%1300)-200}px,${GY-90+(j%2)*26}px)`);
  // cernes : 1 par an, les plus jeunes à l'extérieur ; moins d'un an : une part de « tarte » qui tourne
  const n=e.n,full=Math.floor(n+1e-9);let c='';
  if(full>=1){const step=Math.max(1,Math.ceil(full*3/RX));for(let j=step;j<=full;j+=step){const r=j/n;c+=`<ellipse rx="${(RX*r).toFixed(1)}" ry="${(RY*r).toFixed(1)}" fill="none" stroke="${j%(5*step)?'#c49a62':'#a87a46'}" stroke-width="${step>1?1.6:Math.min(5,1.5+RX/full*.12).toFixed(1)}"/>`;}}
  this.cer.innerHTML=c;
  const fr_=n-full,rr=full>=1?1/n:1,a=fr_*2*Math.PI-1e-4,R1=(full>=1?RX/n*(full+1):RX)*.98;   // part de l'année en cours, au centre si moins d'un an
  if(full<1&&fr_>.002){const x=Math.sin(a)*RX*.96,y=-Math.cos(a)*RY*.96;this.pie.setAttribute('d',`M0 0L0 ${-RY*.96}A${RX*.96} ${RY*.96} 0 ${a>Math.PI?1:0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z`);}else this.pie.setAttribute('d','');
  this.lab.textContent=n<1?(n<1.9/12?fr(Math.round(n*52))+' SEMAINES':fr(Math.round(n*12))+' MOIS'):fr(Math.round(n))+(Math.round(n)>1?' CERNES':' CERNE');
  // déchets
  this.d.forEach(x=>x.style.display='none');
  const put=(i,dy,sx,sy,op,age,rot)=>{const el=this.d[i];el.style.display='block';el.style.opacity=op;el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${this.OX-190+jit(bi,i*7+1,1.2)}px,${GY-366+dy+jit(bi,i*7+2,1.2)}px) rotate(${(rot||0)+jit(bi,i*7+3,.6)}deg) scale(${sx},${sy})`;
   el.firstChild.style.filter=`saturate(${1-.35*age}) brightness(${1-.1*age})`;};
  if(e.prev>=0&&e.pq<1){const q=e.pq;put(e.prev,40*q,1-.5*q,1-.85*q,1-q,1,0);
   this.mi.forEach((m,j)=>{const ang=-Math.PI*(.15+.7*rnd(j,21)),sp=120+160*rnd(j,22);m.style.display='block';m.style.opacity=1-q;m.style.transform=`translate(${this.OX+Math.cos(ang)*sp*q}px,${GY-60+Math.sin(ang)*sp*q+300*q*q}px) rotate(${400*q*rnd(j,23)}deg)`;});}
  else this.mi.forEach(m=>m.style.display='none');
  if(e.dq>0){const d=e.dq,[sx,sy]=e.sq>=0?ecrase(e.sq):[1,1];put(e.cur,d<1?-(1-d*d)*1300:0,sx,sy,1,e.vu,e.cur%2?-6:5);}
  tag('');fleche(0);
 }
};
// ================= scène 43 : cadeau (un paquet cadeau tombe, le nœud saute, le couvercle s'envole et un mini-animal en sort ; une pièce de 1 centime donne l'échelle) =================
const CAD_F={   // cadre 0 0 200 140, posé en bas (y = 140) ; 200 unités ≈ la longueur annoncée
 grenouille:`<ellipse cx="96" cy="100" rx="70" ry="40" fill="#e0782a"/><ellipse cx="150" cy="76" rx="40" ry="32" fill="#e88a3a"/><circle cx="160" cy="54" r="14" fill="#e88a3a"/><circle cx="162" cy="52" r="7" fill="${NOIR}"/><circle cx="164" cy="49" r="2.5" fill="#fff"/><path d="M182 84q10 4 14-2" stroke="#9a4a18" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 120q-30 4-36 18h44z" fill="#d06a20"/><ellipse cx="60" cy="112" rx="34" ry="22" fill="#d06a20"/><path d="M140 108l6 30h-20z" fill="#d06a20"/>${[[70,86],[100,96],[120,80],[84,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#b85a18"/>`).join('')}`,
 poisson:`<ellipse cx="100" cy="74" rx="96" ry="64" fill="#bfe6f5" opacity=".55"/><ellipse cx="80" cy="44" rx="30" ry="12" fill="#ffffff" opacity=".6"/><path d="M150 76l38-24v48z" fill="#f2d6a0" opacity=".9"/><ellipse cx="96" cy="76" rx="60" ry="20" fill="#f6e2b8" opacity=".9"/><circle cx="48" cy="72" r="7" fill="${NOIR}"/><path d="M80 68h40M84 84h34" stroke="#e0b878" stroke-width="3"/>`,
 cameleon:`<path d="M150 100q40 0 40 20q0 14-14 14q-12 0-12-10q0-8 8-8" stroke="#6fa83a" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="96" cy="94" rx="64" ry="34" fill="#8a6a3a"/><path d="M40 94q-10-40 26-48q-4 22 4 34z" fill="#7a5a30"/><circle cx="46" cy="84" r="14" fill="#c4a060"/><circle cx="44" cy="84" r="6" fill="${NOIR}"/><path d="M70 122l-6 18M100 126v14M128 122l6 18" stroke="#6e5028" stroke-width="7" stroke-linecap="round"/><path d="M60 70q40-20 90 4" stroke="#a8844a" stroke-width="6" fill="none"/>`,
 chauvesouris:`<path d="M100 70q-40-40-96-24q20 10 18 26q16-6 26 6q10-10 22 0q10-10 30-8z" fill="#5a4a5e"/><path d="M100 70q40-40 96-24q-20 10-18 26q-16-6-26 6q-10-10-22 0q-10-10-30-8z" fill="#5a4a5e"/><ellipse cx="100" cy="96" rx="26" ry="34" fill="#8a7a6e"/><circle cx="100" cy="64" r="20" fill="#9a8a7e"/><path d="M84 52l-6-22 16 14zM116 52l6-22-16 14z" fill="#9a8a7e"/><ellipse cx="100" cy="72" rx="8" ry="6" fill="#e2a0a8"/><circle cx="92" cy="60" r="3.5" fill="${NOIR}"/><circle cx="108" cy="60" r="3.5" fill="${NOIR}"/><path d="M90 128v12M110 128v12" stroke="#6e5e62" stroke-width="6" stroke-linecap="round"/>`,
 hippocampe:`<ellipse cx="100" cy="72" rx="80" ry="66" fill="#bfe6f5" opacity=".55"/><ellipse cx="74" cy="34" rx="26" ry="10" fill="#ffffff" opacity=".6"/><path d="M96 30q-26 0-26 22q0 18 16 24q-14 16-8 34q8 22 28 18q-18-6-14-22q4-14 20-18q18-6 16-30q-2-26-32-28z" fill="#e07a6a"/><path d="M78 38l-26 4l26 6z" fill="#e07a6a"/><circle cx="88" cy="40" r="4" fill="${NOIR}"/>${[[100,52],[108,66],[96,80],[90,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#f4b0a0"/>`).join('')}`,
 musaraigne:`<path d="M40 112q-30 0-36 20" stroke="#8a7a70" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="92" cy="104" rx="56" ry="32" fill="#9a8a80"/><ellipse cx="94" cy="120" rx="40" ry="14" fill="#c8bcb2"/><path d="M140 86q36 8 58 26q-30 10-62 4z" fill="#a89a90"/><circle cx="196" cy="112" r="5" fill="#e2a0a8"/><circle cx="150" cy="92" r="4" fill="${NOIR}"/><ellipse cx="132" cy="78" rx="10" ry="8" fill="#b8aaa0"/><path d="M76 132v8M118 132v8" stroke="#e2a0a8" stroke-width="6" stroke-linecap="round"/><path d="M190 110l10-6M190 114l10 2" stroke="#6e5e56" stroke-width="2"/>`,
 colibri:`<path d="M60 90l-56-6 4 12z" fill="#2b2f3a"/><ellipse cx="110" cy="92" rx="48" ry="26" fill="#3fa86a"/><ellipse cx="96" cy="104" rx="30" ry="14" fill="#e8f0e0"/><circle cx="150" cy="74" r="20" fill="#3fa86a"/><path d="M150 82q10 10 6 22q-14-4-18-16z" fill="#e0306a"/><path d="M166 72l34-4-34 8z" fill="#2b2f3a"/><circle cx="156" cy="68" r="4" fill="${NOIR}"/><path d="M72 104l-30 22 34-12zM90 112l-10 26 20-20z" fill="#2f8a58"/><g class="caile"><path d="M110 80q-10-60-50-76q10 50 40 82z" fill="#cfe8d8" opacity=".9"/></g>`,
 microcebe:`<path d="M60 110q-30 10-40 40q-4 20 10 26" stroke="#a8744a" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="100" rx="46" ry="40" fill="#b88a5a"/><ellipse cx="104" cy="112" rx="26" ry="22" fill="#efe0c8"/><circle cx="140" cy="62" r="30" fill="#c49a6a"/><circle cx="122" cy="40" r="12" fill="#c49a6a"/><circle cx="158" cy="40" r="12" fill="#c49a6a"/><circle cx="122" cy="40" r="6" fill="#e2b0a0"/><circle cx="158" cy="40" r="6" fill="#e2b0a0"/><circle cx="130" cy="62" r="10" fill="#2b1d12"/><circle cx="152" cy="62" r="10" fill="#2b1d12"/><circle cx="127" cy="58" r="3" fill="#fff"/><circle cx="149" cy="58" r="3" fill="#fff"/><ellipse cx="142" cy="76" rx="5" ry="3.5" fill="#5a3a2a"/><path d="M84 134v6M120 134v6" stroke="#a8744a" stroke-width="10" stroke-linecap="round"/>`,
 serpent:`<path d="M14 128q22-44 46-4t46-4t44-8q18-30 34-18" stroke="#7a6a4a" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M14 128q22-44 46-4t46-4t44-8" stroke="#b8a47a" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 9"/><ellipse cx="186" cy="94" rx="14" ry="11" fill="#7a6a4a"/><circle cx="190" cy="90" r="3" fill="${NOIR}"/><path d="M198 98l8 2" stroke="#e0453a" stroke-width="3" stroke-linecap="round"/>`,
};
const CAD_C=[['#e0453a','#ffd23d'],['#2f9f5e','#e0453a'],['#2f80da','#fff6e3'],['#ffd23d','#c4362c'],['#8a5bd0','#ffd23d'],['#e0306a','#fff6e3'],['#e88a1e','#2f80da'],['#3fa8a0','#ffd23d']];
const cadBoite=(c,r)=>`<rect x="0" y="0" width="100" height="85" rx="6" fill="${c}"/><rect x="0" y="0" width="100" height="85" rx="6" fill="#000" opacity=".08"/><rect x="43" y="0" width="14" height="85" fill="${r}"/><rect x="0" y="0" width="100" height="6" fill="#000" opacity=".12"/>`;
const cadCouv=(c,r)=>`<rect x="-4" y="0" width="108" height="20" rx="5" fill="${mix(c,'#ffffff',.15)}"/><rect x="43" y="0" width="14" height="20" fill="${r}"/><path d="M50 2q-34-34-38-6q4 14 38 6zM50 2q34-34 38-6q-4 14-38 6z" fill="${r}"/><circle cx="50" cy="2" r="7" fill="${mix(r,'#000000',.15)}"/>`;
const CAD_PIECE=`<ellipse cx="50" cy="56" rx="50" ry="22" fill="#8a4a24"/><ellipse cx="50" cy="50" rx="50" ry="22" fill="#c8743a"/><ellipse cx="50" cy="50" rx="42" ry="17" fill="none" stroke="#e0965a" stroke-width="3"/><text x="50" y="58" font-family="Fredoka" font-weight="700" font-size="22" text-anchor="middle" fill="#8a4a24" transform="scale(1 .9)" transform-origin="50 50">1 C</text>`;
SCENES.cadeau={
 TY:1140,XC:540,BW:300,PC:16.25,
 init(){this.A=rythme();this.bs=O.map(o=>1.3*o.mm);this.S=this.bs.map(b=>this.BW/b);
  const X=this.X=[0];for(let i=1;i<N;i++)X[i]=X[i-1]+(this.bs[i-1]+this.bs[i])/2*1.18;
  this.FP=LT/Math.max(1,Math.round(LT/.12));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   const u_=o.aff&&/CM/.test(o.aff.suf||'')?10:1;evObj(i,i?t0+.8*a:0,{cs:i?t0+.8*a:-9,dur:.5,de:i?O[i-1].mm/u_:0,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:700,g:.28},{t:t0+.35*a,s:'plop',big:.15+.04*i,g:.5},{t:t0+.45*a,s:'zip',d:.12*a/V,f:900,g:.2},{t:t0+.5*a,s:'pip',g:.28},{t:t0+.52*a,s:'whoosh',d:.25*a/V,fc:1800,g:.22},{t:t0+.8*a,s:'plop',big:.05,g:.4},{t:t0+.84*a,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.05,g:.45},{t:.6,s:'note',k:0,g:.26});});
  if(FT.length){const f=FT[0];for(let j=1;j<N;j++)SONS.push({t:f+.08*(N-1-j),s:'whoosh',d:.3/V,fc:900+j*80,g:.16});SONS.push({t:f+1.3,s:'plop',big:.05,g:.4},{t:f+1.35,s:'accord',g:.15});}
  SONS.push({t:TR+.55,s:'whoosh',d:.25/V,fc:1600,g:.2},{t:TR+.85,s:'plop',big:.05,g:.4});},
 // état : s (px/mm), C (centre du monde à l'écran), k (dernier paquet), dq/lid/an pour le paquet k, fin : envol des paquets j ≥ 1
 etat(t){
  if(RB){const q=cl((RP-.55)/.3);return {s:this.S[0],C:this.X[0],k:0,an:1,hop:q>0&&q<1?Math.sin(Math.PI*q):0,sq:(RP-.85)*RW,coin:0};}
  if(FT.length&&t>=FT[0]){const v=t-FT[0],z=eio(cl((v-.25)/1.0));return {s:llog(this.S[N-1],this.S[0],z),C:lerp(this.X[N-1],this.X[0],z),k:N-1,an:1,fly:v,coin:z,ck:N-1};}
  const {k,a,v}=sortie(t,this.A);if(!k)return {s:this.S[0],C:this.X[0],k:0,an:1,sq:t+.15,coin:0};
  const z=eio(cl(v/(.35*a)));
  return {s:llog(this.S[k-1],this.S[k],z),C:lerp(this.X[k-1],this.X[k],z),k,dq:cl((v-.05*a)/(.3*a)),bq:v-.35*a,lid:cl((v-.5*a)/(.3*a)),an:cl((v-.55*a)/(.25*a)),sq:v-.8*a,coin:z,ck:k-1,a};},
 build(L){let h='';
  for(let j=0;j<22;j++){const r=30+rnd(j,51)*60,c=['#ffd23d','#ff7a6a','#7fd4ff','#fff3c9'][j%4];h+=`<div class="cbk" style="width:${r}px;height:${r}px;border-radius:50%;background:radial-gradient(circle,${c},rgba(0,0,0,0) 70%)"></div>`;}
  h+=`<div class="clay" style="left:-40px;top:${this.TY-12}px;width:1160px;height:900px;border-radius:30px;background:#7a4a2a"></div><div class="clay" style="left:-40px;top:${this.TY-12}px;width:1160px;height:26px;border-radius:13px;background:#9a6a3a"></div>`;
  O.forEach((o,i)=>{const [c,r]=CAD_C[i%CAD_C.length];
   h+=`<div id="ca${i}" class="clay" style="display:none">${svgf('0 0 200 140',CAD_F[o.fig])}</div>`;
   h+=`<div id="cb${i}" class="clay" style="display:none">${svgf('0 0 100 85',cadBoite(c,r))}</div><div id="cl${i}" class="clay" style="display:none">${svgf('-4 -40 108 60',cadCouv(c,r))}</div>`;});
  h+=`<div id="cpc" class="clay" style="display:none">${svgf('0 0 100 80',CAD_PIECE)}</div>`+legendeDiv('clg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{an:O.map((_,i)=>g('ca'+i)),bx:O.map((_,i)=>g('cb'+i)),lid:O.map((_,i)=>g('cl'+i)),pc:g('cpc'),bk:[...L.querySelectorAll('.cbk')]});g('clg').textContent=D.legende||'';},
 draw(t,bi){
  const e=this.etat(t),s=e.s,TY=this.TY,XC=this.XC,sx=x=>XC+(x-e.C)*s;
  this.bk.forEach((b,j)=>{b.style.opacity=.35+.35*Math.sin(2*Math.PI*t/LT*Math.round(LT/2)*(1+j%2)+j);b.style.transform=`translate(${rnd(j,52)*1080-40}px,${440+rnd(j,53)*620}px)`;});
  this.an.forEach(x=>x.style.display='none');this.bx.forEach(x=>x.style.display='none');this.lid.forEach(x=>x.style.display='none');
  for(let j=0;j<=e.k;j++){const bw=this.bs[j]*s,bh=bw*.85,x=sx(this.X[j]);let dy=0,op=1;
   if(bw<3||x+bw/2<-40||x-bw/2>1120)continue;
   if(e.fly!=null&&j>0){const q=cl((e.fly-.08*(N-1-j))/.5);dy=-1500*q*q;if(q>=1)continue;}
   const cur=j==e.k&&e.dq!=null;
   if(cur&&e.dq<1){const d=e.dq;dy=-(1-d*d)*1400;}
   let [bx,by]=cur&&e.bq>=0&&e.bq<.6?ecrase(e.bq):[1,1];
   const B=this.bx[j];B.style.display='block';B.style.width=bw+'px';B.style.height=bh+'px';B.style.transformOrigin='50% 100%';
   B.style.transform=`translate(${x-bw/2+jit(bi,j*7+1,1)}px,${TY-bh+dy+jit(bi,j*7+2,1)}px) scale(${bx},${by})`;
   // couvercle : en place, puis il saute et s'envole
   const lq=cur?e.lid:1;if(lq<1){const Lw=bw*1.08,Lh=Lw*60/108,lx=x-Lw/2+Lw*4/108,ly=TY-bh*by+dy-Lh*40/60;const el=this.lid[j];el.style.display='block';el.style.width=Lw+'px';el.style.height=Lh+'px';
    const sh=cur&&e.bq>0&&lq==0?Math.sin(e.bq*40)*3*cl(e.bq/.1):0;el.style.transform=`translate(${lx+700*lq*lq+jit(bi,j*7+4,1)}px,${ly-900*lq+jit(bi,j*7+5,1)}px) rotate(${sh+120*lq}deg)`;}
   // animal : sort du paquet puis s'assoit dessus
   const aq=cur?e.an:1;if(aq>0){const aw=O[j].mm*s*(200/170),ah=aw*.7,el=this.an[j];let ay=TY-bh+dy-ah*(O[j].fig=='serpent'?1.02:.96)*eo(aq)+ah*.6*(1-aq),[ax,ayy]=[1,1];
    if(cur&&e.sq>=0)[ax,ayy]=ecrase(e.sq);
    if(j==0&&e.hop!=null){ay-=e.hop*Math.min(160,ah*.9);if(e.sq>=0)[ax,ayy]=ecrase(e.sq);}
    if(O[j].fig=='colibri')ay-=bh*.25+8*Math.sin(2*Math.PI*t/LT*Math.round(LT/1.2));
    el.style.display='block';el.style.zIndex=0;el.style.width=aw+'px';el.style.height=ah+'px';el.style.transformOrigin='50% 100%';
    el.style.transform=`translate(${x-aw/2+jit(bi,j*7+6,1)}px,${ay+jit(bi,j*7+3,1)}px) scale(${ax},${ayy})`;
    const w=el.querySelector('.caile');if(w)w.setAttribute('transform',`rotate(${(25*Math.sin(2*Math.PI*t/this.FP)).toFixed(1)} 110 84)`);}
  }
  // pièce de 1 centime : à droite du paquet en cours, à la même échelle
  const cw=this.PC*s,ch=cw*.8,ck=e.ck??0,cxw=k=>this.X[k]+this.bs[k]/2+3+this.PC/2;
  const cX=e.coin?lerp(sx(cxw(ck)),sx(cxw(e.fly!=null?0:e.k)),e.coin):sx(cxw(e.k));
  const P=this.pc;P.style.display=cw>2?'block':'none';P.style.zIndex=4;P.style.width=cw+'px';P.style.height=ch+'px';P.style.transform=`translate(${cX-cw/2+jit(bi,901,1)}px,${TY-ch*.78+jit(bi,902,1)}px)`;
  if(cw>150)tag('1 CENTIME',Math.min(1000,cX),TY-ch*.78-70,bi);else tag(cw>6?'1 CENTIME':'',cX+cw/2+120,TY-60,bi);fleche(0);
 }
};
// ================= scène 44 : piste (une descente enneigée vue de côté ; le décor défile à la vraie vitesse relative, compteur à aiguille) =================
const PIS_F={   // cadre 0 0 240 160, tourné vers la droite, posé en bas (y = 160)
 flocon:`<g transform="translate(120 80)">${[0,1,2,3,4,5].map(j=>`<g transform="rotate(${j*60})"><path d="M0 0V-66" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/><path d="M0 -40l-16-14M0 -40l16-14M0 -58l-10-9M0 -58l10-9" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/></g>`).join('')}<circle r="14" fill="#dff4ff"/></g>`,
 chien:`<path d="M6 150h84l10-30" stroke="#8a5a33" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="10" y="112" width="70" height="30" rx="8" fill="#c4362c"/><path d="M84 126L132 118" stroke="#3b3550" stroke-width="4"/><path d="M148 130l-12 28M164 130l6 28M196 128l-14 30M210 126l10 30" stroke="#8a8f99" stroke-width="9" stroke-linecap="round"/><ellipse cx="178" cy="116" rx="40" ry="20" fill="#9aa2b0"/><ellipse cx="180" cy="126" rx="28" ry="10" fill="#f2f2ee"/><path d="M140 108q-16-14-12-30" stroke="#9aa2b0" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="218" cy="98" r="18" fill="#9aa2b0"/><path d="M210 82l4-16 10 12zM222 82l8-14 4 16z" fill="#7b8391"/><ellipse cx="234" cy="104" rx="10" ry="7" fill="#f2f2ee"/><circle cx="240" cy="102" r="4" fill="${NOIR}"/><circle cx="222" cy="94" r="3" fill="#7fd4ff"/><path d="M146 112q-6 4-8 10" stroke="#e0453a" stroke-width="5"/>`,
 patineur:`<path d="M30 158h70M150 158h70" stroke="#b9c0cc" stroke-width="6" stroke-linecap="round"/><path d="M60 150L104 112M190 150L150 112" stroke="#2f80da" stroke-width="16" stroke-linecap="round"/><path d="M48 154h28M180 154h28" stroke="#22222e" stroke-width="10" stroke-linecap="round"/><path d="M96 116Q130 84 176 92" stroke="#2f80da" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M110 94L60 104" stroke="#2f80da" stroke-width="12" stroke-linecap="round"/><circle cx="196" cy="86" r="20" fill="#f2c29b"/><path d="M178 80q6-18 24-16q14 2 14 14z" fill="#e0453a"/><circle cx="204" cy="84" r="3" fill="${NOIR}"/>`,
 renne:`<path d="M200 70q-6-30 10-46M200 70q16-22 34-24M208 44q10-6 16-18M196 66q-20-20-16-44M190 44q-12-4-14-14" stroke="#8a5a33" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M70 120l-34 34M86 124l-6 34M148 122l26 34M162 118l44 26" stroke="#7a5232" stroke-width="12" stroke-linecap="round"/><ellipse cx="116" cy="108" rx="64" ry="30" fill="#a8744a"/><ellipse cx="112" cy="120" rx="44" ry="12" fill="#e9d5b0"/><path d="M166 98q20-16 26-34" stroke="#a8744a" stroke-width="24" stroke-linecap="round" fill="none"/><ellipse cx="204" cy="72" rx="24" ry="16" fill="#a8744a"/><ellipse cx="222" cy="78" rx="12" ry="9" fill="#e9d5b0"/><circle cx="232" cy="76" r="6" fill="#e0453a"/><circle cx="204" cy="66" r="4" fill="${NOIR}"/><path d="M52 100q-16-6-20 4" stroke="#e9d5b0" stroke-width="10" stroke-linecap="round"/>`,
 luge:`<path d="M20 150h170q30 0 40-16" stroke="#b9c0cc" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="40" y="124" width="140" height="18" rx="8" fill="#e0453a"/><path d="M60 128Q130 104 210 112" stroke="#ffd23d" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M206 112h24" stroke="#22222e" stroke-width="12" stroke-linecap="round"/><circle cx="52" cy="112" r="20" fill="#2f80da"/><rect x="34" y="106" width="22" height="12" rx="5" fill="#7fd4ff"/><path d="M90 112l-26 18" stroke="#ffd23d" stroke-width="9" stroke-linecap="round"/>`,
 descente:`<path d="M10 154h200q20 0 28-10" stroke="#e0453a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M94 150L120 116M140 150L124 116" stroke="#3b3550" stroke-width="16" stroke-linecap="round"/><path d="M84 150h26M130 150h26" stroke="#22222e" stroke-width="12" stroke-linecap="round"/><path d="M110 112Q130 76 178 86" stroke="#2f9f5e" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M150 92L104 110L60 140" stroke="#8a8f99" stroke-width="5" stroke-linecap="round"/><circle cx="192" cy="90" r="20" fill="#ffd23d"/><rect x="194" y="84" width="18" height="10" rx="4" fill="#ff7a6a"/>`,
 snowboard:`<path d="M30 154q10 6 160 0q20-2 24-10" stroke="#8a5bd0" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M80 150L108 104M150 150L126 104" stroke="#3b3550" stroke-width="18" stroke-linecap="round"/><path d="M116 104Q112 70 130 50" stroke="#ff8a1e" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M118 70L70 84M132 66L180 60" stroke="#ff8a1e" stroke-width="11" stroke-linecap="round"/><circle cx="138" cy="34" r="20" fill="#f2c29b"/><path d="M118 32q2-22 22-22q18 0 20 20z" fill="#3b3550"/><rect x="138" y="28" width="22" height="9" rx="4" fill="#7fd4ff"/>`,
 vtt:`<circle cx="60" cy="128" r="30" fill="none" stroke="#22222e" stroke-width="9"/><circle cx="180" cy="128" r="30" fill="none" stroke="#22222e" stroke-width="9"/><path d="M60 128L102 92H160L180 128M102 92L120 128L160 92M150 76l10 16" stroke="#e0453a" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M114 84Q132 46 168 52" stroke="#2f80da" stroke-width="28" stroke-linecap="round" fill="none"/><path d="M120 86L118 124M160 58L154 82" stroke="#2f80da" stroke-width="11" stroke-linecap="round"/><path d="M168 40q20-6 36 8q-18 10-38 2z" fill="#ffd23d"/><circle cx="174" cy="46" r="14" fill="#ffd23d"/>`,
 kl:`<path d="M0 154h226q12 0 14-8" stroke="#ffd23d" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M88 150L118 128M138 150L124 128" stroke="#e0453a" stroke-width="16" stroke-linecap="round"/><path d="M90 126l-22-6v16z" fill="#c4362c"/><path d="M80 150h26M128 150h26" stroke="#22222e" stroke-width="12" stroke-linecap="round"/><path d="M112 124Q140 100 190 112" stroke="#e0453a" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M200 96q34 4 38 20q-20 10-44 4z" fill="#ffffff"/><path d="M196 100q-18 0-20 14q14 8 30 4z" fill="#ffffff"/><rect x="208" y="104" width="20" height="8" rx="3" fill="#2f80da"/><path d="M150 112L100 114" stroke="#8a8f99" stroke-width="5" stroke-linecap="round"/>`,
};
const PIS_SAPIN=`<rect x="44" y="150" width="12" height="30" fill="#6e4526"/><path d="M50 10L90 80H70L96 130H72L100 160H0L28 130H4L30 80H10Z" fill="#2f7a4a"/><path d="M50 10L66 38H34ZM30 80q20 10 40 0M22 128q28 12 56 0" stroke="#ffffff" stroke-width="7" fill="#ffffff" stroke-linecap="round" opacity=".9"/>`;
SCENES.piste={
 XC:430,GY:960,AN:-9,K:8,VMAX:260,
 init(){this.A=rythme();const d=D.intro?D.intro.dur:0;this.d0=d;
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.5*a:0,{cs:i?t0+.5*a:-9,dur:.5,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.35*a/V,fc:700+3*O[i-1].v,g:.3},{t:t0+.3*a,s:'zip',d:.55*a/V,f:200+3*o.v,g:.28},{t:t0+.88*a,s:'pip',g:.2},{t:t0+.9*a,s:'note',k:i,g:.24});
   const tA=i?t0+.45*a:d,tB=i<N-1?T[i+1]:(FT.length?FT[0]:TR),per=Math.max(.18,1.6-o.v/170);if(o.v>30)for(let tt=tA;tt<tB-.2;tt+=per)SONS.push({t:tt,s:'whoosh',d:Math.min(.5,per*.8)/V,fc:400+4*o.v,g:.08+.0006*o.v});});
  // position du décor (intégrale de la vitesse), précalculée tous les 1/100 s
  const P=this.P=[0],dt=.01;let x=0;for(let j=1;j*dt<=LT+.05;j++){x+=this.K*this.vit((j-.5)*dt)*dt;P[j]=x;}},
 vit(t){if(RB)return lerp(O[N-1].v,O[0].v,eio(cl(RP/.7)));const fin=FT.length&&t>=FT[0];if(fin)return O[N-1].v;
  const {k,a,v}=sortie(t,this.A);if(!k)return O[0].v;return lerp(O[k-1].v,O[k].v,eio(cl((v-.3*a)/(.55*a))));},
 pos(t){const j=t/.01,i=Math.min(this.P.length-2,Math.floor(j));return lerp(this.P[i],this.P[i+1],j-i);},
 etat(t){if(RB)return {cur:N-1,prev:-1};if(FT.length&&t>=FT[0])return {cur:N-1,prev:-1};
  const {k,a,v}=sortie(t,this.A);if(!k)return {cur:0,prev:-1};return {cur:k,prev:k-1,q:eio(cl(v/(.4*a))),pq:cl(v/(.35*a))};},
 build(L){const GY=this.GY;let h=`<div id="pmo" style="left:0;top:560px;width:3240px;height:420px"><svg viewBox="0 0 3240 420" width="3240" height="420" style="display:block">${[0,1,2].map(r=>`<path d="M${r*1080} 420L${r*1080+160} 140L${r*1080+300} 260L${r*1080+470} 60L${r*1080+680} 300L${r*1080+840} 170L${r*1080+1080} 420Z" fill="#3e5590"/><path d="M${r*1080+470} 60l-56 70 30-6 26 26 24-30 34 10z" fill="#ffffff"/><path d="M${r*1080+160} 140l-30 44 24-4 14 14 20-20z" fill="#ffffff"/>`).join('')}</svg></div>`;
  h+=`<div id="pwo" class="full" style="transform-origin:540px ${GY}px;transform:rotate(${-this.AN}deg)"><div class="clay" style="left:-600px;top:${GY}px;width:2400px;height:1400px;background:#6f8fc4;border-radius:20px"></div><div class="clay" style="left:-600px;top:${GY-10}px;width:2400px;height:34px;border-radius:17px;background:#e6eff9"></div>`;
  for(let j=0;j<9;j++)h+=`<div class="clay psa" style="width:${130+rnd(j,61)*80}px;height:${(130+rnd(j,61)*80)*1.8}px">${svgf('0 0 100 180',PIS_SAPIN)}</div>`;
  for(let j=0;j<7;j++)h+=`<div class="pli" style="height:7px;border-radius:4px;background:rgba(255,255,255,.85)"></div>`;
  O.forEach((o,i)=>h+=`<div id="pob${i}" class="clay" style="display:none;width:470px;height:313px">${svgf('0 0 240 160',PIS_F[o.fig])}</div>`);
  for(let j=0;j<12;j++)h+=`<div class="ptr" style="height:6px;border-radius:3px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.9))"></div>`;
  h+=`</div>`;
  for(let j=0;j<26;j++){const r=6+rnd(j,71)*10;h+=`<div class="star pfl" style="width:${r}px;height:${r}px;background:#ffffff"></div>`;}
  // compteur de vitesse
  let tk='';for(let j=0;j<=13;j++){const a=(-120+240*j/13)*Math.PI/180,maj=j%2==0;tk+=`<path d="M${(150+(maj?100:110)*Math.sin(a)).toFixed(1)} ${(150-(maj?100:110)*Math.cos(a)).toFixed(1)}L${(150+124*Math.sin(a)).toFixed(1)} ${(150-124*Math.cos(a)).toFixed(1)}" stroke="#3b3550" stroke-width="${maj?7:4}" stroke-linecap="round"/>`+(maj?`<text x="${(150+74*Math.sin(a)).toFixed(1)}" y="${(158-74*Math.cos(a)).toFixed(1)}" font-family="Fredoka" font-weight="700" font-size="22" text-anchor="middle" fill="#3b3550">${j*20}</text>`:'');}
  h+=`<div id="pcp" class="clay" style="left:770px;top:470px;width:270px;height:270px"><svg viewBox="0 0 300 300" width="270" height="270" style="display:block"><circle cx="150" cy="150" r="146" fill="#fff6e3"/><circle cx="150" cy="150" r="146" fill="none" stroke="#2f80da" stroke-width="12"/><path d="M${(150+130*Math.sin(1.4)).toFixed(1)} ${(150-130*Math.cos(1.4)).toFixed(1)}A130 130 0 0 1 ${(150+130*Math.sin(2.094)).toFixed(1)} ${(150-130*Math.cos(2.094)).toFixed(1)}" stroke="#e0453a" stroke-width="10" fill="none"/>${tk}<text x="150" y="228" font-family="Fredoka" font-weight="700" font-size="24" text-anchor="middle" fill="#8a8f99">KM/H</text><g id="pai"><path d="M150 150L150 44" stroke="#e0453a" stroke-width="8" stroke-linecap="round"/></g><circle cx="150" cy="150" r="16" fill="#22222e"/></svg></div>`;
  h+=legendeDiv('plg4',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  g('pwo').querySelectorAll(':scope>*').forEach(x=>{x.style.position='absolute';if(!x.style.left)x.style.left='0px';if(!x.style.top)x.style.top='0px';});
  Object.assign(this,{mo:g('pmo'),ob:O.map((_,i)=>g('pob'+i)),sa:[...L.querySelectorAll('.psa')],li:[...L.querySelectorAll('.pli')],tr:[...L.querySelectorAll('.ptr')],fl:[...L.querySelectorAll('.pfl')],ai:g('pai'),cp:g('pcp')});g('plg4').textContent=D.legende||'';},
 draw(t,bi){const e=this.etat(t),GY=this.GY,X=this.pos(t),v=this.vit(t);
  this.mo.style.transform=`translate(${-((X*.08)%1080)}px,0)`;
  // sapins et bosses : ils défilent à la vitesse du décor
  const SP=330,W=9*SP;this.sa.forEach((s,j)=>{const w=s.offsetWidth,x=((j*SP-X)%W+W)%W-300;s.style.transform=`translate(${x}px,${GY-w*1.8+16}px)`;});
  this.li.forEach((l,j)=>{const x=((j*420+180-X*1.0)%2940+2940)%2940-300;l.style.width=Math.min(260,30+v*.9)+'px';l.style.transform=`translate(${x}px,${GY+40+(j%3)*70}px)`;});
  const fast=cl((v-60)/120);this.tr.forEach((l,j)=>{l.style.display=fast>0?'block':'none';l.style.opacity=fast;const ln=200+v*1.6;l.style.width=ln+'px';const x=((j*271-X*1.6)%1600+1600)%1600-500;l.style.transform=`translate(${x}px,${GY-360+rnd(j,77)*330}px)`;});
  this.fl.forEach((f,j)=>{const y=((t*(60+30*(j%3))+rnd(j,72)*1400)%1400)+380,x=((rnd(j,73)*1300-X*.5-t*20)%1300+1300)%1300-110;f.style.transform=`translate(${x}px,${y}px)`;});
  // l'objet : le précédent file vers la droite, le nouveau arrive de la gauche
  this.ob.forEach(o=>o.style.display='none');
  const put=(i,x)=>{const o=O[i],el=this.ob[i],fl=o.fig=='flocon',bob=fl?14*Math.sin(t*2.2):(o.v<100?Math.abs(Math.sin(t*(4+o.v/12)))*-12:jit(bi,600+i,2));
   el.style.display='block';el.style.transformOrigin='50% 100%';el.style.transform=`translate(${x-235}px,${GY-306+(fl?-150:0)+bob}px) rotate(${fl?t*25:0}deg)`;};
  if(e.prev>=0&&e.pq<1)put(e.prev,this.XC+1300*e.pq*e.pq);
  put(e.cur,e.q!=null?lerp(-450,this.XC,e.q):this.XC);
  // aiguille
  this.ai.setAttribute('transform',`rotate(${(-120+240*cl(v/this.VMAX)+(v>20?jit(bi,610,1.2):0)).toFixed(2)} 150 150)`);
  this.cp.style.transform=`translate(${jit(bi,611,1)}px,${jit(bi,612,1)}px)`;
  tag('');fleche(0);}
};
QFIG.luge={vb:'0 50 240 110',s:PIS_F.luge};QFIG.vtt={vb:'40 30 180 130',s:PIS_F.vtt};QFIG.kl={vb:'0 80 240 80',s:PIS_F.kl};
// ================= scène 45 : guirlande (chaque record de Noël tombe à côté du précédent ; une guirlande lumineuse s'enroule de bas en haut, l'étoile se pose au sommet ; un personnage de 1,7 m donne l'échelle) =================
const GUI_F={   // w : largeur / hauteur ; p(y) : demi-largeur relative du profil à la hauteur y (0 bas → 1 haut) pour la guirlande
 boule:{w:.71,p:y=>y>.9?.12:Math.sqrt(Math.max(0,1-Math.pow((y-.43)/.45,2)))*.48,s:`<rect x="58" y="0" width="26" height="22" rx="4" fill="#e8c14a"/><circle cx="71" cy="114" r="70" fill="#c4362c"/><path d="M8 100q63 30 126 0M4 128q67 30 134 0" stroke="#ffd23d" stroke-width="7" fill="none"/><ellipse cx="44" cy="80" rx="16" ry="26" fill="#ff8a7a" opacity=".6" transform="rotate(25 44 80)"/>`,vb:'0 0 142 200'},
 sucre:{w:.42,p:y=>y>.75?.45:.14,s:`<path d="M30 200V60Q30 10 60 10Q84 10 84 40" stroke="#ffffff" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M30 200V60Q30 10 60 10Q84 10 84 40" stroke="#e0453a" stroke-width="20" fill="none" stroke-linecap="round" stroke-dasharray="12 12"/>`,vb:'10 0 84 200'},
 pyramide:{w:.6,p:y=>.42-.22*y,s:`<rect x="10" y="176" width="100" height="24" fill="#8a5a33"/>${[0,1,2,3,4].map(j=>`<rect x="${18+j*8}" y="${150-j*28}" width="${84-j*16}" height="8" fill="#a8744a"/><path d="M${22+j*8} ${150-j*28}v-20M${98-j*8} ${150-j*28}v-20" stroke="#6e4526" stroke-width="4"/><circle cx="60" cy="${140-j*28}" r="7" fill="${['#e0453a','#2f80da','#4fb56c','#ffd23d','#8a5bd0'][j]}"/>`).join('')}<path d="M60 30V8M30 12h60" stroke="#6e4526" stroke-width="5"/><path d="M30 12l-12 6M90 12l12-6" stroke="#c98a4b" stroke-width="7" stroke-linecap="round"/>`,vb:'0 0 120 200'},
 calendrier:{w:3.1,p:y=>.5,s:`<rect x="0" y="0" width="620" height="200" rx="10" fill="#c4362c"/>${Array.from({length:24},(_,j)=>{const c=j%8,r=Math.floor(j/8);return `<rect x="${22+c*75}" y="${20+r*60}" width="62" height="48" rx="6" fill="#fff6e3"/><text x="${53+c*75}" y="${55+r*60}" font-family="Fredoka" font-weight="700" font-size="28" text-anchor="middle" fill="#c4362c">${j+1}</text>`;}).join('')}`,vb:'0 0 620 200'},
 bonhomme:{w:.62,p:y=>y<.45?.45:y<.75?.32:y<.92?.22:.2,s:`<circle cx="62" cy="158" r="44" fill="#ffffff"/><circle cx="62" cy="96" r="32" fill="#ffffff"/><circle cx="62" cy="48" r="24" fill="#ffffff"/><path d="M40 70q22 10 44 0l2 10q-24 10-48 0z" fill="#e0453a"/><path d="M82 72l14 26-12 4z" fill="#e0453a"/><rect x="42" y="2" width="40" height="22" rx="4" fill="#22222e"/><rect x="34" y="22" width="56" height="7" rx="3" fill="#22222e"/><circle cx="54" cy="44" r="3.5" fill="${NOIR}"/><circle cx="70" cy="44" r="3.5" fill="${NOIR}"/><path d="M62 50l18 4-18 3z" fill="#ff8a1e"/><circle cx="62" cy="96" r="4" fill="#22222e"/><circle cx="62" cy="150" r="4" fill="#22222e"/><circle cx="62" cy="170" r="4" fill="#22222e"/>`,vb:'0 0 124 200'},
 chaussette:{w:.55,p:y=>y<.25?.5:.3,s:`<path d="M34 34h56v104q0 20 10 30q10 14-2 24q-16 10-42 0l-38-22q-14-10-8-28q8-16 24-20z" fill="#c4362c"/><rect x="28" y="6" width="68" height="34" rx="8" fill="#ffffff"/><path d="M34 70h56M34 100h56" stroke="#ffffff" stroke-width="8"/><path d="M84 18q16-20 6-14" stroke="#e8c14a" stroke-width="6" fill="none"/>`,vb:'0 0 110 200'},
 sapin:{w:.55,p:y=>.5*(1-y)+.03,s:`<rect x="48" y="176" width="14" height="24" fill="#6e4526"/><path d="M55 0L82 52H68L96 110H76L108 180H2L34 110H14L42 52H28Z" fill="#2f7a4a"/>`,vb:'0 0 110 200'},
 artificiel:{w:.3,p:y=>.48*(1-y)+.02,s:`<rect x="26" y="186" width="8" height="14" fill="#8a8f99"/>${Array.from({length:8},(_,j)=>{const y0=186-j*22,w=28-j*3.2;return `<path d="M${30-w} ${y0}L30 ${y0-40}L${30+w} ${y0}Z" fill="${j%2?'#3f9a58':'#2f7a4a'}"/>`;}).join('')}<path d="M30 6v-6" stroke="#8a8f99" stroke-width="3"/>`,vb:'0 0 60 200'},
 gubbio:{w:1.6,p:y=>.32*(1-y)+.01,s:`<path d="M0 200L70 90L120 120L170 30L230 100L260 80L320 200Z" fill="#4a5a3a"/><path d="M170 30l-20 26 10-2 10 10 8-14 12 4z" fill="#6a7a5a"/>${Array.from({length:28},(_,j)=>{const r=Math.floor(Math.sqrt(j*2)),y=36+r*22;const c=j-r*(r+1)/2;return `<circle cx="${160+(c-r/2)*16}" cy="${y}" r="4" fill="#fff3a0"/>`;}).join('')}`,vb:'0 0 320 200'},
};
const GUI_PERSO=`<rect x="34" y="128" width="14" height="72" rx="6" fill="#3b3550"/><rect x="52" y="128" width="14" height="72" rx="6" fill="#3b3550"/><rect x="28" y="62" width="44" height="76" rx="18" fill="#2f80da"/><circle cx="50" cy="36" r="24" fill="#f2c29b"/><path d="M26 32q4-28 26-26q20 2 22 26q-10-12-24-10q-14-2-24 10z" fill="#e0453a"/><circle cx="74" cy="12" r="8" fill="#ffffff"/>`;
const GUI_ETOILE=`<path d="M50 4l12 30 32 3-24 21 8 32-28-17-28 17 8-32L6 37l32-3z" fill="#ffd23d" stroke="#e6a800" stroke-width="3" stroke-linejoin="round"/>`;
SCENES.guirlande={
 GY:1120,XC:560,HP:560,WP:880,
 init(){this.A=rythme();
  this.S=O.map(o=>{const F=GUI_F[o.fig];return Math.min(this.HP/o.h,this.WP/(o.h*F.w));});
  const X=this.X=[0];for(let i=1;i<N;i++){const wa=O[i-1].h*GUI_F[O[i-1].fig].w,wb=O[i].h*GUI_F[O[i].fig].w;X[i]=X[i-1]+wa/2+wb/2+.12*Math.max(wa,wb);}
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.4*a:0,{cs:i?t0+.4*a:-9,dur:.6*a,de:i?O[i-1].h:0,...(o.aff||{})});
   if(i){SONS.push({t:t0,s:'whoosh',d:.3*a/V,fc:600,g:.28},{t:t0+.35*a,s:'plop',big:.2+.5*i/N,g:.5},{t:t0+.95*a,s:'pip',g:.25},{t:t0+.98*a,s:'note',k:i,g:.25});
    for(let j=0;j<8;j++)SONS.push({t:t0+(.42+.5*j/8)*a,s:'toc',f:1400+j*90,g:.12});}
   else SONS.push({t:.02,s:'plop',big:.2,g:.45});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'accord',g:.15});},
 etat(t){if(RB||(FT.length&&t>=FT[0]))return {s:this.S[N-1],C:this.X[N-1],k:N-1,gq:1};
  const {k,a,v}=sortie(t,this.A);if(!k)return {s:this.S[0],C:this.X[0],k:0,gq:1,sq:t+.15};
  const z=eio(cl(v/(.35*a)));return {s:llog(this.S[k-1],this.S[k],z),C:lerp(this.X[k-1],this.X[k],z),k,dq:cl((v-.05*a)/(.3*a)),sq:v-.35*a,gq:cl((v-.42*a)/(.5*a)),stq:v-.95*a};},
 build(L){const GY=this.GY;let h='';
  for(let j=0;j<24;j++){const r=4+rnd(j,81)*8;h+=`<div class="star gst2" style="width:${r}px;height:${r}px"></div>`;}
  h+=`<div class="clay" style="left:-40px;top:${GY-10}px;width:1160px;height:900px;border-radius:30px;background:#4e66a3"></div><div class="clay" style="left:-40px;top:${GY-14}px;width:1160px;height:30px;border-radius:15px;background:#e6eff9"></div>`;
  O.forEach((o,i)=>{const F=GUI_F[o.fig];h+=`<div id="gob${i}" class="clay" style="display:none">${svgf(F.vb,F.s)}</div>`;});
  h+=`<svg id="ggu" width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible"></svg>`;
  h+=`<div id="get" class="clay" style="display:none">${svgf('0 0 100 100',GUI_ETOILE)}</div><div id="gpe" class="clay">${svgf('0 0 100 200',GUI_PERSO)}</div>`;
  h+=legendeDiv('glg2',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{ob:O.map((_,i)=>g('gob'+i)),gu:g('ggu'),et:g('get'),pe:g('gpe'),st:[...L.querySelectorAll('.gst2')]});g('glg2').textContent=D.legende||'';},
 draw(t,bi){const e=this.etat(t),s=e.s,GY=this.GY,XC=this.XC;
  this.st.forEach((x,j)=>{x.style.opacity=.4+.6*Math.abs(Math.sin(2*Math.PI*t/LT*Math.round(LT/3)*(1+j%2)+j));x.style.transform=`translate(${rnd(j,82)*1060}px,${440+rnd(j,83)*560}px)`;});
  this.ob.forEach(x=>x.style.display='none');let g='';
  for(let j=0;j<=e.k;j++){const o=O[j],F=GUI_F[o.fig],hh=o.h*s,ww=hh*F.w,x=XC+(this.X[j]-e.C)*s;
   if(hh<2||x+ww/2<-30||x-ww/2>1110)continue;
   let dy=0,[sx,sy]=[1,1];const cur=j==e.k;
   if(cur&&e.dq!=null&&e.dq<1)dy=-(1-e.dq*e.dq)*1400;
   if(cur&&e.sq!=null&&e.sq>=0)[sx,sy]=ecrase(e.sq);
   const el=this.ob[j];el.style.display='block';el.style.width=ww+'px';el.style.height=hh+'px';el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${x-ww/2+jit(bi,j*7+1,1)}px,${GY-hh+dy+jit(bi,j*7+2,1)}px) scale(${sx},${sy})`;
   // guirlande : zigzag de bas en haut autour du profil, ampoules qui s'allument
   const gq=cur?e.gq:1;if(gq>0&&!dy&&hh>30){const tours=o.fig=='calendrier'?4:7,n=tours*16,m=Math.floor(n*gq);let d='',bulbs='';
    for(let q=0;q<=m;q++){const u=q/n,y=GY-hh*(.04+.9*u),ang=u*tours*2*Math.PI,px=x+Math.sin(ang)*F.p(.04+.9*u)*ww;d+=(q?'L':'M')+px.toFixed(1)+' '+(y+6*Math.cos(ang)).toFixed(1);
     if(q%4==2){const c=['#ffd23d','#e0453a','#7fd4ff','#4fb56c'][(q>>2)%4],on=(Math.floor(t*4)+(q>>2))%3?1:.45;bulbs+=`<circle cx="${px.toFixed(1)}" cy="${(y+6*Math.cos(ang)+5).toFixed(1)}" r="${Math.max(2.5,Math.min(9,hh/60)).toFixed(1)}" fill="${c}" opacity="${on}"/>`;}}
    g+=`<path d="${d}" stroke="#2f5a2a" stroke-width="${Math.max(1.5,Math.min(4,hh/150)).toFixed(1)}" fill="none" opacity=".85"/>${bulbs}`;}
  }
  this.gu.innerHTML=g;
  // étoile au sommet du record en cours
  const o=O[e.k],hh=o.h*s,st=this.et,sq=e.stq!=null?e.stq:9;if((e.gq>=1&&e.dq==null)||sq>=0){const w=Math.max(60,Math.min(150,hh*.18)),[ex,ey]=sq<.6?ecrase(sq):[1,1];st.style.display='block';st.style.width=st.style.height=w+'px';st.style.transformOrigin='50% 100%';
   st.style.transform=`translate(${XC-w/2+jit(bi,901,1)}px,${GY-hh-w*.78+jit(bi,902,1)}px) scale(${ex*back(cl(sq/.3))},${ey*back(cl(sq/.3))}) rotate(${4*Math.sin(t*3)}deg)`;}else st.style.display='none';
  // personnage de 1,7 m, à droite du record, à la même échelle
  const ph=1.7*s,pw=ph/2,wcur=o.h*s*GUI_F[o.fig].w;this.pe.style.display=ph>3?'block':'none';this.pe.style.width=pw+'px';this.pe.style.height=ph+'px';this.pe.style.transform=`translate(${Math.min(1040,XC+wcur/2+12)}px,${GY-ph}px)`;
  tag(ph<40?'TOI':'',Math.min(1000,XC+wcur/2+12+pw/2),GY-ph-60,bi);fleche(0);}
};
QFIG.bonhomme={vb:'0 0 124 200',s:GUI_F.bonhomme.s};QFIG.chaussette={vb:'0 0 110 200',s:GUI_F.chaussette.s};QFIG.sapin={vb:'0 0 110 200',s:GUI_F.sapin.s};

// ================= scène 46 : apnee (chaque animal plonge et retient son souffle ; 1 bulle = 1 minute : les bulles s'enroulent en spirale autour de lui ; à la relève, l'animal et sa spirale remontent à la surface) =================
const APN_F={   // cadre 0 0 240 160, l'animal nage vers la droite
 toi:`<path d="M66 72L18 60M66 92L20 104" stroke="#f2c29b" stroke-width="15" stroke-linecap="round"/><path d="M20 60l-12-6M20 104l-12 6" stroke="#f2c29b" stroke-width="10" stroke-linecap="round"/><rect x="54" y="58" width="96" height="46" rx="22" fill="#e0453a"/><rect x="54" y="84" width="40" height="20" rx="9" fill="#2f80da"/><path d="M136 96q30 18 64 0" stroke="#f2c29b" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="174" cy="80" r="32" fill="#f2c29b"/><path d="M142 76q0-36 34-36q32 0 32 34q-32-14-66 2z" fill="#2f80da"/><circle cx="186" cy="96" r="13" fill="#f4a59a"/><circle cx="160" cy="98" r="9" fill="#f4a59a" opacity=".8"/><path d="M168 72q6 5 13 0M190 70q5 4 10 0" stroke="${NOIR}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M194 108h9" stroke="#b8352c" stroke-width="4" stroke-linecap="round"/><circle cx="205" cy="84" r="10" fill="#f2c29b"/><path d="M200 78q8 2 9 8" stroke="#d9a47c" stroke-width="3" fill="none"/>`,
 hippo:`<path d="M34 92q-14 2-18 12" stroke="#7a6a86" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="52" y="112" width="24" height="34" rx="10" fill="#7a6a86"/><rect x="132" y="112" width="24" height="34" rx="10" fill="#7a6a86"/><ellipse cx="104" cy="90" rx="76" ry="46" fill="#8a7a96"/><ellipse cx="108" cy="116" rx="54" ry="16" fill="#c8a0b4"/><rect x="80" y="116" width="24" height="32" rx="10" fill="#8a7a96"/><rect x="152" y="112" width="22" height="32" rx="10" fill="#8a7a96"/><ellipse cx="180" cy="76" rx="40" ry="32" fill="#9a8aa6"/><ellipse cx="208" cy="90" rx="30" ry="26" fill="#a898b2"/><ellipse cx="222" cy="78" rx="5" ry="4" fill="#4a3a56"/><ellipse cx="208" cy="76" rx="5" ry="4" fill="#4a3a56"/><circle cx="172" cy="58" r="10" fill="#9a8aa6"/><circle cx="173" cy="60" r="5" fill="${NOIR}"/><path d="M164 52q9-6 18 0" stroke="#6a5a76" stroke-width="4" fill="none"/><ellipse cx="154" cy="46" rx="7" ry="10" fill="#7a6a86"/><path d="M196 108q14 6 28-2" stroke="#6a5a76" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 loutre:`<path d="M44 96Q20 100 4 118q24 4 46-12z" fill="#5e3e24"/><ellipse cx="104" cy="92" rx="72" ry="26" fill="#7a5232"/><ellipse cx="110" cy="106" rx="52" ry="11" fill="#c8a07a"/><path d="M70 112l-10 22M150 112l8 22" stroke="#6a4428" stroke-width="10" stroke-linecap="round"/><ellipse cx="180" cy="82" rx="32" ry="25" fill="#7a5232"/><ellipse cx="202" cy="92" rx="18" ry="13" fill="#c8a07a"/><ellipse cx="216" cy="86" rx="7" ry="5" fill="#2b1d12"/><circle cx="182" cy="72" r="5" fill="${NOIR}"/><circle cx="183" cy="70" r="1.6" fill="#fff"/><circle cx="164" cy="64" r="7" fill="#6a4428"/><path d="M204 96l24 -4M204 100l24 4" stroke="#e8dccb" stroke-width="2"/>`,
 castor:`<ellipse cx="38" cy="100" rx="38" ry="15" fill="#3b2e2a"/><path d="M14 94l48 0M10 104l52 0M30 88l-4 26M46 88l-4 26" stroke="#2a201d" stroke-width="2.5"/><ellipse cx="118" cy="88" rx="62" ry="38" fill="#8a5a33"/><ellipse cx="124" cy="108" rx="42" ry="14" fill="#a8744a"/><path d="M92 120l-6 20M146 120l8 20" stroke="#6e4526" stroke-width="12" stroke-linecap="round"/><circle cx="184" cy="80" r="30" fill="#9a6a3e"/><ellipse cx="206" cy="90" rx="16" ry="13" fill="#b8865a"/><ellipse cx="216" cy="82" rx="7" ry="5" fill="#2b1d12"/><rect x="200" y="98" width="13" height="15" rx="3" fill="#ffb11f"/><path d="M206.5 98v15" stroke="#c98a1e" stroke-width="2"/><circle cx="188" cy="68" r="5" fill="${NOIR}"/><circle cx="189" cy="66" r="1.6" fill="#fff"/><circle cx="168" cy="56" r="8" fill="#7a4a2a"/>`,
 manchot:`<path d="M34 82L6 70l6 26z" fill="#ff8a2b"/><ellipse cx="116" cy="84" rx="86" ry="30" fill="#20232e"/><ellipse cx="122" cy="98" rx="70" ry="15" fill="#ffffff"/><ellipse cx="194" cy="76" rx="30" ry="22" fill="#20232e"/><ellipse cx="190" cy="90" rx="14" ry="8" fill="#ffb11f"/><path d="M220 70l22 7-22 7z" fill="#ff8a2b"/><circle cx="204" cy="70" r="4.5" fill="#fff"/><circle cx="205" cy="70" r="2.5" fill="${NOIR}"/><path d="M128 82q-14 30-52 44q34-2 64-34z" fill="#2c303d"/>`,
 cachalot:`<path d="M46 92L4 62l12 30-12 32z" fill="#4a5060"/><path d="M40 92q2-42 74-46h80q34 0 38 32v30q-4 26-42 26H104q-62-2-64-42z" fill="#5a6070"/><path d="M150 132q44 4 74-10" stroke="#cfd4dc" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M120 60q40-6 90 4M120 74q30-4 60 2" stroke="#4a5060" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="174" cy="104" r="5" fill="${NOIR}"/><path d="M120 118q-10 22-34 30q28 0 44-22z" fill="#4a5060"/><path d="M226 54q4-8 10-6" stroke="#cfe8f5" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 elephantmer:`<path d="M26 104L2 88l6 20-6 18z" fill="#6a5a4a"/><path d="M20 108q20-42 92-52q62-8 98 22q18 16 8 38q-60 16-140 10q-42-4-58-18z" fill="#8a7a6a"/><path d="M60 122q60 10 140-2" stroke="#a8988a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M196 66q36 0 36 32q0 22-16 20q-6-14-20-16z" fill="#7a6a5a"/><circle cx="186" cy="74" r="8" fill="${NOIR}"/><circle cx="188" cy="71" r="2.5" fill="#fff"/><path d="M130 110q-6 24-30 34q26 2 42-24z" fill="#6a5a4a"/><path d="M204 100l20 8M202 106l18 12" stroke="#d8ccbc" stroke-width="2"/>`,
 phoque:`<path d="M30 96L4 78l6 22-6 20z" fill="#5a6270"/><path d="M24 98q24-40 100-42q60-2 88 20q16 14 6 32q-56 18-132 10q-44-4-62-20z" fill="#7a8494"/><path d="M60 116q60 10 140-4" stroke="#aab2be" stroke-width="10" fill="none" stroke-linecap="round"/>${[[80,76,7],[110,70,5],[140,82,6],[96,96,5],[160,72,4],[124,98,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#5e6878"/>`).join('')}<ellipse cx="206" cy="80" rx="26" ry="22" fill="#7a8494"/><ellipse cx="226" cy="86" rx="12" ry="10" fill="#9aa2b0"/><ellipse cx="232" cy="82" rx="4" ry="3" fill="#2b2f3a"/><circle cx="208" cy="72" r="6" fill="${NOIR}"/><circle cx="210" cy="70" r="2" fill="#fff"/><path d="M222 92l18 2M222 96l16 8" stroke="#dfe4ea" stroke-width="2"/><path d="M140 108q-4 24-28 34q26 2 40-24z" fill="#5e6878"/>`,
 baleinebec:`<path d="M26 84L0 62l8 22-8 24z" fill="#6e604e"/><path d="M20 84q40-32 130-30q52 2 70 24l20 4-20 7q-20 22-72 22q-90 0-128-27z" fill="#8a7a66"/><path d="M40 92q80 22 176-6" stroke="#b8aa96" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M72 58l22-20 6 20z" fill="#7a6c58"/><path d="M190 62q20 6 30 16" stroke="#c8bcaa" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="196" cy="78" r="5" fill="${NOIR}"/><path d="M90 66l30 8M110 62l26 10M70 78l20 3M140 70l22 4" stroke="#e8dfd2" stroke-width="3" stroke-linecap="round"/><path d="M146 98q-8 20-30 28q24 0 40-20z" fill="#7a6c58"/>`,
};
SCENES.apnee={
 CX:540,CY:858,R0:186,R1:368,AW:372,AH:248,
 lay(n){const cnt=Math.max(1,Math.ceil(n-1e-6));
  for(let d=100;d>=10;d--){const p=[],b=d*1.12/(2*Math.PI);let th=0,ok=true;
   for(let j=0;j<cnt;j++){const r=this.R0+d/2+b*th;if(r>this.R1-d/2){ok=false;break;}p.push([r*Math.cos(th-Math.PI/2),r*Math.sin(th-Math.PI/2)]);th+=d*1.12/r;}
   if(ok)return {d,p};}
  return {d:10,p:[]};},
 init(){this.A=rythme();this.L=O.map(o=>this.lay(o.min));
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0,nb=Math.ceil(o.min-1e-6);
   evObj(i,i?t0+.45*a:0,{cs:i?t0+.45*a:-9,dur:.85*a,de:0,n:o.min,...(o.aff||{})});
   if(i)SONS.push({t:t0,s:'whoosh',d:.5*a/V,fc:1500,g:.22},{t:t0+.08*a,s:'whoosh',d:.35*a/V,fc:600,g:.3},{t:t0+.45*a,s:'plop',big:.12+.05*i,g:.5},{t:t0+.45*a,s:'bulles',n:Math.min(22,4+Math.round(nb/8)),g:.2},{t:t0+.45*a,s:'compteur',n:12,f:900,pas:.85*a/12,g:.1},{t:t0+1.32*a,s:'note',k:i,g:.26});
   else SONS.push({t:.02,s:'plop',big:.12,g:.45},{t:.1,s:'bulles',n:5,g:.2},{t:.6,s:'note',k:0,g:.26});});
  if(FT.length){const f=FT[0];SONS.push({t:f+.05,s:'whoosh',d:.4/V,fc:900,g:.2},{t:f+.4,s:'whoosh',d:.3/V,fc:700,g:.25},{t:f+.75,s:'plop',big:.12,g:.45},{t:f+.8,s:'bulles',n:4,g:.2});}
  SONS.push({t:TR,s:'whoosh',d:.6/V,fc:1300,g:.22},{t:TR+.2,s:'bulles',n:14,g:.16});},
 // groupe = un animal + sa spirale : centre (x, y), échelle sc, nombre de bulles cnt, montée (0 → 1)
 etat(t){
  if(RB)return {mode:'rb',q:RE};
  if(FT.length&&t>=FT[0])return {mode:'fin',v:t-FT[0]};
  const {k,a,v}=sortie(t,this.A);
  if(!k)return {mode:'obj',k:0,din:1,sq:9,cnt:O[0].min,pq:1};
  return {mode:'obj',k,a,din:cl((v-.1*a)/(.35*a)),sq:v-.45*a,cnt:O[k].min*eo(cl((v-.45*a)/(.85*a))),prev:k-1,pq:cl(v/(.6*a))};},
 build(L){let h='';
  for(let j=0;j<5;j++)h+=`<div class="arai" style="left:${80+j*220}px;top:0;width:160px;height:1500px;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0));transform-origin:50% 0"></div>`;
  for(let j=0;j<20;j++){const r=6+rnd(j,61)*10;h+=`<div class="apl" style="width:${r}px;height:${r}px;border-radius:50%;background:rgba(220,245,255,.35)"></div>`;}
  [[-30,'#2f7a4a',1],[60,'#3f9a58',.8],[930,'#2f7a4a',1],[1010,'#4fb56c',.75]].forEach(([x,c,s],j)=>{h+=`<div class="clay aalg" style="left:${x}px;top:${1500-520*s}px;width:110px;height:${560*s}px;transform-origin:50% 100%">${svgf('0 0 110 560',`<path d="M55 560C20 460 90 380 50 280C14 190 80 110 50 10" stroke="${c}" stroke-width="30" fill="none" stroke-linecap="round"/><ellipse cx="78" cy="200" rx="26" ry="12" fill="${c}"/><ellipse cx="28" cy="360" rx="26" ry="12" fill="${c}"/>`)}</div>`;});
  h+=`<div id="abu" class="clay full" style="filter:url(#f-clay) drop-shadow(2px 5px 4px rgba(8,8,40,.35))"></div>`;
  O.forEach((o,i)=>h+=`<div id="aan${i}" class="clay" style="display:none;width:${this.AW}px;height:${this.AH}px">${svgf('0 0 240 160',APN_F[o.fig])}</div>`);
  h+=legendeDiv('alg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{bu:g('abu'),an:O.map((_,i)=>g('aan'+i)),rai:[...L.querySelectorAll('.arai')],pl:[...L.querySelectorAll('.apl')],alg:[...L.querySelectorAll('.aalg')]});g('alg').textContent=D.legende||'';},
 bob(t,i){return 9*Math.sin(2*Math.PI*t/LT*Math.round(LT/1.8)+i*1.3);},
 // dessine le groupe i ; up : montée vers la surface (0 → 1), sq : temps depuis l'arrivée (écrasement)
 groupe(i,x,y,sc,cnt,up,din,sq,t,bi){
  const Lk=this.L[i],d=Lk.d*sc;let s='';
  for(let j=0;j<Lk.p.length;j++){const f=cl(cnt-j);if(f<=0)break;
   const q=up>0?cl(up*1.35-.35*rnd(j,71)):0,r=d/2*.92*Math.sqrt(f)*(1+.25*q);
   const bx=x+Lk.p[j][0]*sc+(q?30*Math.sin(q*9+j):0)+jit(bi,j*3+400,.8),by=y+Lk.p[j][1]*sc-1500*q*q+jit(bi,j*3+401,.8);
   if(by<-60)continue;
   s+=`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r.toFixed(1)}" fill="#d8f3ff" fill-opacity=".36" stroke="#f2fbff" stroke-width="${Math.max(2,r*.13).toFixed(1)}"/><ellipse cx="${(bx-r*.36).toFixed(1)}" cy="${(by-r*.38).toFixed(1)}" rx="${(r*.28).toFixed(1)}" ry="${(r*.17).toFixed(1)}" fill="#ffffff" opacity=".85"/>`;}
  const el=this.an[i],uy=up>0?-1400*up*up:0,dy=din<1?-(1-din*din)*1300:0,[sx,sy]=sq>=0?ecrase(sq):[1,1],rot=(up>0?-18*up:0)+3*Math.sin(2*Math.PI*t/LT*Math.round(LT/2.4)+i)+jit(bi,i*7+3,.5);
  el.style.display='block';el.style.transformOrigin='50% 50%';
  el.style.transform=`translate(${x-this.AW/2+jit(bi,i*7+1,1.2)}px,${y-this.AH/2+uy+dy+(din>=1&&up==0?this.bob(t,i):0)+jit(bi,i*7+2,1.2)}px) rotate(${rot}deg) scale(${sc*sx},${sc*sy})`;
  return s;},
 draw(t,bi){
  const e=this.etat(t),CX=this.CX,CY=this.CY;let s='';
  this.rai.forEach((r,j)=>{r.style.opacity=.5+.3*Math.sin(2*Math.PI*t/LT*Math.round(LT/5)+j*1.7);r.style.transform=`skewX(${-14+6*Math.sin(2*Math.PI*t/LT*Math.round(LT/7)+j)}deg)`;});
  this.pl.forEach((p,j)=>{const y=1600-((rnd(j,62)*1700+1700*t/LT*Math.round(LT/9)*(1+Math.floor(rnd(j,63)*2)))%1700);p.style.transform=`translate(${40+rnd(j,64)*1000+14*Math.sin(2*Math.PI*t/LT*Math.round(LT/3)+j)}px,${y}px)`;});
  this.alg.forEach((a,j)=>a.style.transform=`rotate(${4*Math.sin(2*Math.PI*t/LT*Math.round(LT/3.5)+j*1.9)}deg)`);
  this.an.forEach(a=>a.style.display='none');
  if(e.mode=='obj'){
   if(e.prev!=null&&e.pq<1)s+=this.groupe(e.prev,CX,CY,1,O[e.prev].min,e.pq,1,-1,t,bi);
   s+=this.groupe(e.k,CX,CY,1,e.cnt,0,e.din,e.din>=1?e.sq:-1,t,bi);}
  else{const K=N-1,FX=370,FY=750,FS=.6,TX=820,TY=1040,TS=.78;
   if(e.mode=='fin'){const z=eio(cl(e.v/.6)),dq=cl((e.v-.4)/.35);
    s+=this.groupe(K,lerp(CX,FX,z),lerp(CY,FY,z),lerp(1,FS,z),O[K].min,0,1,-1,t,bi);
    if(dq>0)s+=this.groupe(0,TX,TY,TS,O[0].min,0,dq,dq>=1?e.v-.75:-1,t,bi);
    tag(dq>=1?'TOI':'',TX,TY+70,bi);}
   else{const q=e.q,z=eio(cl(RP/.3));
    if(z<1)s+=this.groupe(K,FX,FY,FS,O[K].min,z,1,-1,t,bi);
    s+=this.groupe(0,lerp(TX,CX,q),lerp(TY,CY,q),lerp(TS,1,q),O[0].min,0,1,-1,t,bi);tag('');}
  }
  if(e.mode=='obj')tag('');
  this.bu.innerHTML=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="display:block">${s}</svg>`;
  fleche(0);
 }
};

// ================= scène 47 : orbite (chaque planète fait un tour complet du Soleil = 1 de ses années ; feu d'artifice « bonne année » à l'arrivée ; la caméra recule, les anciennes planètes continuent de tourner à leur vraie vitesse relative) =================
SCENES.orbite={
 CX:540,CY:835,RX:405,EY:.46,TF:Math.PI/2,
 init(){this.A=rythme();this.S=O.map(o=>this.RX/o.dist);
  const DS=this.DS=[0];for(let i=1;i<N;i++)DS[i]=DS[i-1]+O[i-1].P;this.DE=DS[N-1]+O[N-1].P;
  O.forEach((o,i)=>{const a=i?this.A[i]:1,t0=i?T[i]:0;
   evObj(i,i?t0+.4*a:0,{cs:i?t0+.4*a:-9,dur:1.2*a,de:0,...(o.aff||{})});
   const fin=i?t0+1.6*a:1.25;
   if(i)SONS.push({t:t0,s:'whoosh',d:.5*a/V,fc:600,g:.3},{t:t0+.38*a,s:'plop',big:.1+.05*i,g:.5},{t:t0+.4*a,s:'zip',d:1.2*a/V,f:260+40*i,g:.18},{t:t0+.4*a,s:'compteur',n:14,f:800,pas:1.2*a/14,g:.1});
   else SONS.push({t:.02,s:'plop',big:.1,g:.45},{t:.05,s:'zip',d:1.2/V,f:300,g:.18});
   SONS.push({t:fin,s:'pip',g:.3},{t:fin+.05,s:'pieces',n:8,pas:.04,g:.12},{t:fin+.1,s:'note',k:i,g:.26});});
  if(FT.length)SONS.push({t:FT[0]+.3,s:'whoosh',d:.4/V,fc:1400,g:.2});
  SONS.push({t:TR,s:'whoosh',d:.7/V,fc:500,g:.25},{t:TR+.85,s:'plop',big:.1,g:.4});},
 // état : s (px par million de km), D (jours écoulés depuis le départ de Mercure), k (planète en cours), din (arrivée), sq, q (tour), fw (feu d'artifice 0 → 1)
 etat(t){
  if(RB)return {rb:1,s:llog(this.S[N-1],this.S[0],RE),D:this.DE,k:N-1,din:1,sq:9,q:1,fw:-1};
  if(FT.length&&t>=FT[0]){const v=t-FT[0];return {s:this.S[N-1],D:this.DE+2500*v,k:N-1,din:1,sq:9,q:1,fw:-1,fin:v};}
  const {k,a,v}=sortie(t,this.A);
  if(!k){const q=cl((t-.05)/1.2);return {s:this.S[0],D:O[0].P*eo(q),k:0,din:1,sq:9,q,fw:cl((t-1.25)/.7)};}
  const q=cl((v-.4*a)/(1.2*a));
  return {s:llog(this.S[k-1],this.S[k],eio(cl(v/(.5*a)))),D:this.DS[k]+O[k].P*eo(q),k,din:cl(v/(.38*a)),sq:v-.38*a,q,fw:cl((v-1.6*a)/(.7*a))};},
 build(L){let h='';
  for(let k=0;k<26;k++){const r=4+rnd(k,81)*10;h+=`<div class="star" style="width:${r}px;height:${r}px"></div>`;}
  h+=`<div id="oor" class="full"></div>`;
  h+=`<div id="osun" style="z-index:4;filter:url(#f-clay) drop-shadow(0 0 40px #ffb11fcc) drop-shadow(0 0 90px #ff7a1e88)">${svgObj({couleur:'#ffb11f'},90)}</div>`;
  O.forEach((o,i)=>{h+=`<div id="opl${i}" style="display:none;filter:${filtreBoule(o,i)}">${svgObj(o,i)}</div>`;
   if(o.anneau)h+=`<div id="oan${i}" style="display:none;filter:url(#f-clay)">${svgf('0 0 220 100',`<path d="M10 50A100 30 0 0 0 210 50" fill="none" stroke="#c9b27a" stroke-width="12" stroke-linecap="round"/><path d="M28 50A82 22 0 0 0 192 50" fill="none" stroke="#efe0b0" stroke-width="6" stroke-linecap="round"/>`)}</div><div id="oab${i}" style="display:none;filter:url(#f-clay)">${svgf('0 0 220 100',`<path d="M10 50A100 30 0 0 1 210 50" fill="none" stroke="#a8925e" stroke-width="12" stroke-linecap="round"/>`)}</div>`;});
  h+=`<div id="ofw" class="full" style="z-index:8;filter:url(#f-clay)"></div>`+legendeDiv('olg',418);
  L.innerHTML=h;const g=id=>document.getElementById(id);
  Object.assign(this,{or:g('oor'),sun:g('osun'),fw:g('ofw'),pl:O.map((_,i)=>g('opl'+i)),an:O.map((_,i)=>g('oan'+i)),ab:O.map((_,i)=>g('oab'+i)),st:[...L.querySelectorAll('.star')]});g('olg').textContent=D.legende||'';[E.tp,E.title,E.label].forEach(x=>x.style.zIndex=20);},
 ang(j,D){return this.TF-2*Math.PI*(D-this.DS[j])/O[j].P;},
 draw(t,bi){
  const e=this.etat(t),s=e.s,CX=this.CX,CY=this.CY,EY=this.EY;
  const e0=this.etat(Math.max(0,t-V/FPS));   // image précédente : vitesse apparente
  this.st.forEach((x,j)=>x.style.transform=`translate(${20+rnd(j,82)*1040+jit(bi,300+j,.8)}px,${420+rnd(j,83)*860+jit(bi,340+j,.8)}px)`);
  const z=s/this.S[0],sunR=Math.max(22,80*Math.pow(z,.35));
  this.sun.style.width=this.sun.style.height=2*sunR+'px';this.sun.style.transform=`translate(${CX-sunR+jit(bi,1,1)}px,${CY-sunR+jit(bi,2,1)}px)`;
  let orb='',fw='';const out=e.rb?RE:0;
  for(let j=0;j<N;j++){const el=this.pl[j];el.style.display='none';if(this.an[j]){this.an[j].style.display=this.ab[j].style.display='none';}
   if(j>e.k)continue;
   const rx=O[j].dist*s,ry=rx*EY;if(rx<sunR*1.15)continue;
   const cur=j==e.k&&!e.rb,arr=cur?e.din:1,op=j&&e.rb?1-cl(out*3.2):1;if(op<=0)continue;
   orb+=`<ellipse cx="${CX}" cy="${CY}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="#ffffff" stroke-opacity="${(.32*op*(cur?Math.min(1,arr*1.5):1)).toFixed(2)}" stroke-width="3" stroke-dasharray="3 12" stroke-linecap="round"/>`;
   let th=this.ang(j,e.D);
   if(e.rb&&j==0){const th1=this.ang(0,this.DE),tg=this.TF-2*Math.PI*Math.ceil((this.TF-th1)/(2*Math.PI)-1e-9);th=lerp(th1,tg,RE);}
   const dth=Math.abs(th-this.ang(j,e0.D)),col=O[j].couleur||({terre:'#2f80da',mars:'#dd6238',jupiter:'#e3bd8e',neptune:'#3a5ee0'})[O[j].look]||'#ffffff';
   const size=O[j].taille*Math.min(1,Math.pow(s/this.S[j],.7))*(j==0&&e.rb?1:1);
   if(cur&&e.q>0&&e.q<1){const a0=this.TF,a1=this.ang(j,e.D),n=40;let d='';for(let m=0;m<=n;m++){const a=lerp(a0,a1,m/n);d+=(m?'L':'M')+(CX+rx*Math.cos(a)).toFixed(1)+' '+(CY+ry*Math.sin(a)).toFixed(1);}
    orb+=`<path d="${d}" fill="none" stroke="${col}" stroke-opacity=".75" stroke-width="${Math.max(5,size*.12).toFixed(1)}" stroke-linecap="round"/>`;}
   if(dth>.55&&!cur&&!(e.rb&&j==0)){orb+=`<ellipse cx="${CX}" cy="${CY}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${col}" stroke-opacity="${(.55*op).toFixed(2)}" stroke-width="${Math.max(4,size*.55).toFixed(1)}"/>`;continue;}
   let x=CX+rx*Math.cos(th),y=CY+ry*Math.sin(th),dy=arr<1?-(1-arr*arr)*1300:0,[sx,sy]=cur&&e.sq>=0?ecrase(e.sq):[1,1];
   el.style.display='block';el.style.opacity=op;el.style.zIndex=Math.sin(th)>0?6:2;el.style.width=el.style.height=size+'px';el.style.transformOrigin='50% 100%';
   el.style.transform=`translate(${x-size/2+jit(bi,j*7+1,1)}px,${y-size/2+dy+jit(bi,j*7+2,1)}px) rotate(${jit(bi,j*7+3,.6)}deg) scale(${sx},${sy})`;
   if(this.an[j]){const w=size*2.3,hh=w*100/220,zi=Math.sin(th)>0?6:2;[[this.an[j],zi+1],[this.ab[j],zi-1]].forEach(([r,zz])=>{r.style.display='block';r.style.opacity=op;r.style.zIndex=zz;r.style.width=w+'px';r.style.height=hh+'px';r.style.transform=`translate(${x-w/2}px,${y-hh/2+dy}px) rotate(-12deg) scale(${sx},${sy})`;});el.style.zIndex=zi;}
   if(cur&&e.fw>0&&e.fw<1){const f=e.fw;for(let m=0;m<16;m++){const a=m*Math.PI/8+rnd(m,j)*.3,R=(size*.6+150*eo(f))*(m%2?.75:1),c=['#ffd23d','#ff7a6a','#7fd4ff','#b9f27a'][m%4];
     fw+=`<circle cx="${(x+R*Math.cos(a)).toFixed(1)}" cy="${(y+R*Math.sin(a)+60*f*f).toFixed(1)}" r="${(12*(1-f)+4).toFixed(1)}" fill="${c}" opacity="${(1-f*f).toFixed(2)}"/>`;}}
   if(cur)this.pos=[x,y,size,e.fw];
   if(e.fin!=null&&O[j].neptune){const p=.5+.5*Math.sin(e.fin*7);fw+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(size*.75+10*p).toFixed(1)}" fill="none" stroke="#ffd23d" stroke-width="8" opacity="${(.6+.4*p).toFixed(2)}"/>`;this.npos=[x,y,size];}
  }
  this.or.innerHTML=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="display:block">${orb}</svg>`;
  this.fw.innerHTML=fw?`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="display:block">${fw}</svg>`:'';
  if(e.fin!=null&&this.npos)tag('NEPTUNE',this.npos[0],this.npos[1]>CY?this.npos[1]+this.npos[2]*.75+18:this.npos[1]-this.npos[2]*.75-74,bi);
  else if(!e.rb&&e.fw>0&&e.fw<1&&this.pos)tag('BONNE ANNÉE !',this.pos[0],this.pos[1]>CY?this.pos[1]+this.pos[2]/2+30+30*e.fw:this.pos[1]-this.pos[2]/2-80-30*e.fw,bi);
  else tag('');
  fleche(0);
 }
};
