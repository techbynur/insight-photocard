const $=i=>document.getElementById(i),c=$('c'),W=1080;
const L=['গ্রেডিয়েন্ট','ছবি ওপরে','লেখা ওপরে','ব্রেকিং','উদ্ধৃতি','পাশাপাশি','ইনসেট','দুই ছবি','দুই বক্তব্য','শোক','ফ্রেম','ভাসমান কার্ড','তির্যক','টিভি বার','পোলারয়েড','বৃত্ত','পূর্ণ ছবি','বামে ছবি','উক্তি ব্যানার','উক্তি গ্রিড'];
const T=[['#012a09','#0d6b1c','#d5fc0a'],['#140000','#800d0d','#ffe23a'],['#020a24','#14399c','#5fe1ff'],['#000000','#262016','#f2c14e'],['#ffffff','#e6ece6','#d5142b']];
const o=document.createElement('canvas');
const fresh=()=>({dx:0,dy:0,s:1,r:0,flip:false,cr:[0,0,0,0]});
let ly=[{id:1,k:'main',...fresh()},{id:2,k:'name',...fresh()}],sel=null,hits=[],uid=3,p1,p2,l=0,t=0,ox=0,oy=0,best=[];
const logo=new Image;logo.src='logo.png';
function img(x,m,r,px=0,py=0,z=1,f=''){const[a,b,w,h]=r;x.save();x.beginPath();x.rect(a,b,w,h);x.clip();
if(!m){x.fillStyle='#456';x.fillRect(a,b,w,h)}else{const s=Math.max(w/m.width,h/m.height)*z,dw=m.width*s,dh=m.height*s;x.filter=f||'none';
x.drawImage(m,a+(w-dw)*Math.min(1,Math.max(0,.5+px)),b+(h-dh)*Math.min(1,Math.max(0,.35+py)),dw,dh)}x.restore()}
function grad(x,y0,y1,col){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,col+'00');g.addColorStop(.45,col+'ee');g.addColorStop(1,col);x.fillStyle=g;x.fillRect(0,y0,W,y1-y0)}
function text(x,str,[a,b,w,h],col,hi,al='center',max=72){let s=max,lines;
for(;s>18;s-=2){x.font=`800 ${s}px 'Baloo Da 2'`;lines=[[]];let on=false,len=0;
for(const para of str.split('\n')){for(let word of para.split(/\s+/).filter(Boolean)){if(word[0]=='*')on=true;const q=word.replace(/\*/g,''),n=x.measureText(q+' ').width;if(len+n>w&&len){lines.push([]);len=0}lines.at(-1).push([q,on,n]);len+=n;if(word.slice(1).includes('*'))on=false}lines.push([]);len=0}
lines=lines.filter(v=>v.length);if(lines.length*s*1.35<=h&&lines.every(v=>v.reduce((n,k)=>n+k[2],0)<=w+s))break}
x.textAlign='left';x.textBaseline='middle';let y=b+(h-lines.length*s*1.35)/2+s*.68;
for(const v of lines){let X=al=='left'?a:a+(w-v.reduce((n,k)=>n+k[2],0))/2;for(const[q,on,n]of v){x.fillStyle=on?hi:col;x.fillText(q,X,y);X+=n}y+=s*1.35}return lines.length*s*1.35}
function draw(cv,L_,Ti,H,k=1){if(cv.width!=W*k||cv.height!=Math.round(H*k)){cv.width=W*k;cv.height=H*k}const x=cv.getContext('2d');x.setTransform(k,0,0,k,0,0);
const[A,B,hi]=T[Ti],ink=Ti==4?'#111111':'#ffffff',z=Math.max(1,+$('zoom').value),f=`brightness(${$('bright').value}%)`+(L_==9?' grayscale(1)':'');
const head=$('head').value,who=$('who').value;const bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,B);bg.addColorStop(1,A);x.fillStyle=bg;x.fillRect(0,0,W,H);
const fade=(m,r,s,px,py,zz)=>{o.width=W*k;o.height=H*k;const y=o.getContext('2d');y.scale(k,k);img(y,m,r,px,py,zz,f);y.globalCompositeOperation='destination-out';const[a,b,w,h]=r;
for(const[side,n]of Object.entries(s)){const g=y.createLinearGradient(...{t:[0,b,0,b+n],b:[0,b+h,0,b+h-n],l:[a,0,a+n,0],r:[a+w,0,a+w-n,0]}[side]);[1,.84,.5,.16,0].forEach((v,i)=>g.addColorStop(i/4,`rgba(0,0,0,${v})`));y.fillStyle=g;y.fillRect(a-1,b-1,w+2,h+2)}x.drawImage(o,0,0,W,H)};
if(L_>=18){layers(cv,x,L_,H,f,qcard(x,L_,Ti,H,k,f));return}
const main=(r,s)=>s?fade(p1,r,s,ox,oy,z):img(x,p1,r,ox,oy,z,f);let box=[70,H*.66,940,H*.23];
if(L_==0||L_==3||L_==9)main([0,0,W,H*.82],{b:H*.36});
if(L_==1)main([0,0,W,H*.7],{b:H*.18});
if(L_==2){main([0,H*.34,W,H*.66],{t:H*.22});box=[70,150,940,H*.42-170]}
if(L_==4){main([0,0,W,H*.72],{b:H*.3});x.fillStyle=hi;x.font='800 200px serif';x.textAlign='left';x.fillText('“',60,H*.64)}
if(L_==5){main([400,0,680,H],{l:340});box=[50,180,480,H-400]}
if(L_==6){main([0,0,W,H*.74],{b:H*.26});x.save();x.beginPath();x.arc(870,H*.47,170,0,7);x.clip();img(x,p2||p1,[700,H*.47-170,340,340]);x.restore();x.strokeStyle=hi;x.lineWidth=10;x.beginPath();x.arc(870,H*.47,170,0,7);x.stroke()}
if(L_==7){fade(p1,[0,0,620,H*.7],{b:H*.2},0,0,1);fade(p2,[460,0,620,H*.7],{l:160,b:H*.2},0,0,1)}
const P=(q,col)=>{x.fillStyle=col;x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()};let tc=ink,hc=hi;
const under=()=>grad(x,H-230,H,'#000000');
if(L_==10){x.fillStyle=hi;x.fillRect(40,160,1000,H*.48);main([48,168,984,H*.48-16])}
if(L_==11){main([0,0,W,H]);under();x.fillStyle='#fff';x.beginPath();x.roundRect(45,H*.59,990,H*.28,36);x.fill();x.fillStyle=hi;x.fillRect(440,H*.59-5,200,12);box=[85,H*.61,910,H*.24];tc='#111111';hc='#c4001a'}
if(L_==12){main([0,0,W,H*.68]);P([[0,H*.64],[W,H*.53],[W,H],[0,H]],A);P([[0,H*.64],[W,H*.53],[W,H*.545],[0,H*.655]],hi)}
if(L_==13){main([0,0,W,H]);under();x.fillStyle=A+'ee';x.fillRect(0,H*.66,W,H*.24);x.fillStyle=hi;x.fillRect(0,H*.66,22,H*.24);x.fillRect(0,H*.9,W,6);x.fillStyle=A;x.fillRect(0,H*.9+6,W,H*.1)}
if(L_==14){x.save();x.translate(540,H*.37);x.rotate(-.04);x.shadowColor='#0008';x.shadowBlur=30*k;x.fillStyle='#fff';x.fillRect(-400,-H*.25,800,H*.53);x.shadowBlur=0;main([-370,-H*.25+30,740,H*.53-110]);x.restore();box=[70,H*.68,940,H*.2]}
if(L_==15){const r=H*.23,cy=H*.36;x.save();x.beginPath();x.arc(540,cy,r,0,7);x.clip();main([540-r,cy-r,2*r,2*r]);x.restore();x.strokeStyle=hi;x.lineWidth=14;x.beginPath();x.arc(540,cy,r+18,0,7);x.stroke();box=[70,H*.66,940,H*.21]}
if(L_==16){main([0,0,W,H]);grad(x,H*.45,H,'#000000');tc='#ffffff';if(Ti==4)hc='#ffd21f'}
if(L_==17){main([0,0,680,H],{r:340});box=[550,180,480,H-400]}
if(L_==8){[[p1,head,30],[p2,$('head2').value,555]].forEach(([m,s,a],i)=>{x.fillStyle=i?'#5c0703':'#024a68';x.fillRect(a,150,495,H-270);text(x,s,[a+30,180,435,H-700],'#ffffff','#ffd21f','center',60);x.save();x.beginPath();x.arc(a+247,H-320,165,0,7);x.clip();img(x,m,[a+82,H-485,330,330],i?0:ox,i?0:oy,i?1:z,f);x.restore()})}
else text(x,head,box,tc,hc,L_==5?'left':'center');
x.textAlign='center';x.textBaseline='middle';
if($('badge').value||L_==3||L_==9){const b=L_==9?'শোক সংবাদ':$('badge').value||'ব্রেকিং নিউজ';x.font="800 36px 'Baloo Da 2'";const w=x.measureText(b).width+50,y=L_==2?H*.42:L_==8?H-95:box[1]-40,cx=L_==8?W/2:box[0]+box[2]/2;x.fillStyle=L_==9?'#222':'#d5142b';x.fillRect(cx-w/2,y-30,w,60);x.fillStyle='#fff';x.fillText(b,cx,y)}
x.font="600 32px 'Hind Siliguri'";x.fillStyle=[2,11,13,16].includes(L_)?(L_==13&&Ti==4?'#111':'#fff'):ink;if(L_==2)grad(x,H-200,H,'#000000'),x.fillStyle='#fff';
const d=new Date().toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}).replace(',','');
x.textAlign='left';x.fillText($('foot').value,45,H-45);x.textAlign='right';x.fillText(d,W-45,H-45);
if($('src').value){x.font="400 24px 'Hind Siliguri'";x.textAlign='center';x.fillText('সূত্র: '+$('src').value,W/2,H-90)}
if(logo.width){const q=Math.min(225/logo.width,130/logo.height),w=logo.width*q,h=logo.height*q;x.shadowColor='#0009';x.shadowBlur=14*k;x.drawImage(logo,30,28,w,h);x.shadowBlur=0}layers(cv,x,L_,H,f,0)}
const H=()=>+$('size').value;
const tpl=[];L.forEach((n,i)=>T.forEach((_,j)=>{const e=document.createElement('canvas');e.title=n;e.onclick=()=>{l=i;t=j;render()};tpl.push([i,j,e]);$('list').append(e)}));
let tm;function render(){draw(c,l,t,H());clearTimeout(tm);tm=setTimeout(()=>tpl.forEach(([i,j,e])=>{draw(e,i,j,H(),.2);e.className=(i==l&&j==t?'on':best.includes(i*5+j)?'top':'')}),150)}
function suggest(){const s=document.createElement('canvas');s.width=s.height=20;const x=s.getContext('2d');x.drawImage(p1,0,0,20,20);const d=x.getImageData(0,0,20,20).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}
const col=(r+g+b)/1200>185?4:r>g*1.15?1:b>r*1.1?2:g>r*1.05?0:3,q=p1.width/p1.height;
const ls=d[3]<20?[18,19,4]:p2?[7,6,8]:q>1.3?[1,13,10]:q<.85?[5,17,11]:[0,11,12];best=ls.map(i=>i*5+col);l=ls[0];t=col;best.forEach((n,k)=>$('list').insertBefore(tpl[n][2],$('list').children[k]))}
[1,2].forEach(n=>$('f'+n).onchange=async e=>{const file=e.target.files[0];if(!file)return;const m=await createImageBitmap(file);if(n==1){p1=m;ox=oy=0}else p2=m;if(p1)suggest();render()});
['head','head2','who','src','foot','zoom','bright','badge','size'].forEach(i=>$(i).oninput=render);
let last;c.onpointerdown=e=>{last=e;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>{last=null;render()};
c.onpointermove=e=>{if(!last)return;ox-=(e.clientX-last.clientX)/c.clientWidth;oy-=(e.clientY-last.clientY)/c.clientWidth;ox=Math.max(-.5,Math.min(.5,ox));oy=Math.max(-.35,Math.min(.65,oy));last=e;draw(c,l,t,H())};
const blob=h=>new Promise(r=>{const e=document.createElement('canvas');draw(e,l,t,h);e.toBlob(r,'image/png')});
async function save(h){const a=document.createElement('a');a.href=URL.createObjectURL(await blob(h));a.download=`insight-${h==1080?'1x1':'4x5'}-${Date.now()}.png`;a.click()}
$('dl').onclick=()=>save(H());$('both').onclick=async()=>{await save(1080);await save(1350)};
$('share').onclick=async()=>{const files=[new File([await blob(H())],'insight.png',{type:'image/png'})];if(navigator.canShare?.({files}))navigator.share({files}).catch(()=>{});else save(H())};
let ev;onbeforeinstallprompt=e=>{e.preventDefault();ev=e;$('install').hidden=false};$('install').onclick=()=>{ev.prompt();$('install').hidden=true};
navigator.serviceWorker?.register('sw.js');
logo.onload=render;Promise.all(["800 40px 'Baloo Da 2'","600 30px 'Hind Siliguri'"].map(f=>document.fonts.load(f,'বাংলা'))).finally(render);render();

[1,2].forEach(n=>$('x'+n).onclick=()=>{$('f'+n).value='';if(n==1){p1=null;ox=oy=0;best=[];$('zoom').value=1}else p2=null;render()});

const isV=()=>p1 instanceof HTMLVideoElement,wait=(el,ev)=>new Promise(r=>el.addEventListener(ev,r,{once:true}));let busy=false,ac,dest;
const stopV=()=>{if(isV())p1.pause()};
function trimUI(){const v=isV();$('trim').hidden=!v;$('both').hidden=v;$('dl').textContent=v?'ভিডিও ডাউনলোড':'ডাউনলোড';if(v)$('tl').textContent=`${(+$('from').value).toFixed(1)} থেকে ${(+$('to').value).toFixed(1)} সেকেন্ড`}
function loop(){if(!isV())return;if(!busy&&(p1.currentTime>=+$('to').value||p1.ended||p1.currentTime<+$('from').value-.3)){p1.currentTime=+$('from').value;p1.play()}draw(c,l,t,H());requestAnimationFrame(loop)}
$('f1').onchange=async e=>{const file=e.target.files[0];if(!file||busy)return;stopV();ox=oy=0;
if(file.type.startsWith('video')){const v=document.createElement('video');v.muted=v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(file);await wait(v,'loadeddata');v.width=v.videoWidth;v.height=v.videoHeight;p1=v;
$('from').max=$('to').max=v.duration;$('from').value=0;$('to').value=v.duration;suggest();v.play();loop()}else{p1=await createImageBitmap(file);suggest()}trimUI();render()};
['from','to'].forEach(i=>$(i).oninput=()=>{if(+$('to').value<+$('from').value+1)$(i=='from'?'to':'from').value=i=='from'?+$('from').value+1:+$('to').value-1;p1.currentTime=+$(i).value;trimUI()});
const x1=$('x1').onclick;$('x1').onclick=()=>{if(busy)return;stopV();x1();trimUI()};
async function record(){busy=true;sel=null;draw(c,l,t,H());const v=p1;v.pause();v.currentTime=+$('from').value;await wait(v,'seeked');
if(!v.node){ac=ac||new AudioContext;dest=dest||ac.createMediaStreamDestination();v.node=ac.createMediaElementSource(v);v.node.connect(dest)}await ac.resume();v.muted=false;
const st=c.captureStream(30);dest.stream.getAudioTracks().forEach(a=>st.addTrack(a));const type=MediaRecorder.isTypeSupported('video/mp4')?'video/mp4':'video/webm';
const rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:6e6}),parts=[];rec.ondataavailable=e=>parts.push(e.data);rec.start();await v.play();
await new Promise(r=>{const id=setInterval(()=>{$('dl').textContent='তৈরি হচ্ছে...';if(v.currentTime>=+$('to').value||v.ended){clearInterval(id);r()}},100)});
rec.stop();await new Promise(r=>rec.onstop=r);v.muted=true;busy=false;trimUI();return new File(parts,`insight-${Date.now()}.${type.slice(6)}`,{type})}
const down=f=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()};let ready;
$('dl').onclick=async()=>{if(busy)return;if(!isV())return save(H());ready=await record();down(ready)};
const sh=$('share').onclick;$('share').onclick=async()=>{if(!isV())return sh();if(busy)return;if(!ready){ready=await record();alert('ভিডিও তৈরি হয়েছে। আবার শেয়ার চাপুন।');return}if(navigator.canShare?.({files:[ready]}))navigator.share({files:[ready]}).catch(()=>{});else down(ready)};
['head','who','src','foot','from','to','badge','size','f1','list'].forEach(i=>$(i).addEventListener(i=='list'?'click':'input',()=>ready=null));
const def='logo.png';let logos=[],cur=def;
try{logos=JSON.parse(localStorage.logos||'[]');cur=localStorage.logo||def}catch{}
if(cur!=def&&!logos.includes(cur))logos.push(cur);
function keep(){try{localStorage.logos=JSON.stringify(logos);localStorage.logo=cur}catch{alert('জায়গা নেই, আগের কোনো লোগো মুছে আবার দিন।')}}
function strip(){$('logos').replaceChildren(...[def,...logos].map(u=>{const i=new Image;i.src=u;i.alt='লোগো';i.className=u==cur?'on':'';i.onclick=()=>{cur=u;logo.src=u;keep();strip()};return i}));$('lr').hidden=cur==def}
$('lf').onchange=async e=>{const file=e.target.files[0];if(!file)return;const m=await createImageBitmap(file),n=Math.min(1,400/Math.max(m.width,m.height)),q=document.createElement('canvas');q.width=m.width*n;q.height=m.height*n;q.getContext('2d').drawImage(m,0,0,q.width,q.height);
cur=q.toDataURL();if(!logos.includes(cur))logos.push(cur);logo.src=cur;keep();strip();e.target.value=''};
$('lr').onclick=()=>{if(!confirm('বাছাই করা লোগোটি মুছবেন?'))return;logos=logos.filter(u=>u!=cur);cur=def;logo.src=def;keep();strip()};
logo.src=cur;strip();

let bgp;
function qcard(x,L_,Ti,H,k,f){const grid=L_==19,band=T[Ti][1]=='#e6ece6'?'#7a0c1c':T[Ti][1],ac=['#1d6b12','#800d0d','#14399c','#8a6100','#c4001a'][Ti],by=H*(grid?.69:.71);
const g=x.createLinearGradient(0,0,0,H*.4);g.addColorStop(0,['#e4ff9a','#ffe0d6','#d8e6ff','#f6e6b8','#f1f4f1'][Ti]);g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,W,H);
if(grid){x.strokeStyle='#0000000d';x.lineWidth=2;for(let a=0;a<H;a+=45){x.beginPath();x.moveTo(a,0);x.lineTo(a,H);x.moveTo(0,a);x.lineTo(W,a);x.stroke()}}
x.save();x.beginPath();x.roundRect(0,by,W,H-by,[0,grid?220:0,0,0]);x.clip();x.fillStyle=band;x.fillRect(0,by,W,H-by);
if(bgp){x.globalAlpha=$('bo').value/100;img(x,bgp,[0,by,W,H-by],-$('bx').value/100,$('by').value/100,+$('bz').value,'grayscale(1)')}x.restore();
const top=grid?190:175,tb=()=>[grid?90:80,0,grid?900:920,H*.4],al=grid?'center':'left';
x.globalAlpha=0;const used=text(x,$('head').value,tb(),'#111111',ac,al,72);x.globalAlpha=1;
const bh=Math.min(H*.44,Math.max(H*.2,used+110)),end=top+bh;
if(grid){x.strokeStyle=ac;x.lineWidth=3;x.setLineDash([22,14]);x.strokeRect(55,top,970,bh);x.setLineDash([]);x.fillStyle='#fff';x.fillRect(475,top-40,130,80)}
x.fillStyle=ac;x.textBaseline='middle';x.textAlign='center';x.font='800 170px serif';if(grid)x.fillText('“',540,top+45);
const r=tb();r[1]=top+(grid?45:0);r[3]=bh-(grid?60:0);text(x,$('head').value,r,'#111111',ac,al,72);
const d=new Date().toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}).replace(',','');
x.textAlign='center';x.font="600 29px 'Hind Siliguri'";const tw=x.measureText(d).width+36;x.fillStyle=ac;x.beginPath();x.roundRect(W-40-tw,45,tw,52,10);x.fill();x.fillStyle='#fff';x.fillText(d,W-40-tw/2,72);
x.textAlign='right';x.fillStyle='#222';x.font="400 24px 'Hind Siliguri'";if($('src').value)x.fillText('সূত্র: '+$('src').value,W-40,122);
if($('badge').value){x.fillStyle='#d5142b';x.font="800 30px 'Baloo Da 2'";x.fillText($('badge').value,W-40,158)}
x.textAlign='left';x.shadowColor='#000';x.shadowBlur=8*k;x.fillStyle='#fff';x.font="600 30px 'Hind Siliguri'";x.fillText($('foot').value,40,H-42);
if(logo.width){const q=Math.min(225/logo.width,120/logo.height);x.shadowColor='#0007';x.drawImage(logo,35,30,logo.width*q,logo.height*q)}x.shadowBlur=0;return end}
$('bf').onchange=async e=>{const file=e.target.files[0];if(!file)return;bgp=await createImageBitmap(file);if(l<18){l=18;t=0}ready=null;render();e.target.value=''};
$('x3').onclick=()=>{bgp=null;ready=null;render()};
['bo','by','bx','bz'].forEach(i=>$(i).oninput=()=>{ready=null;render()});

const r0=render;render=function(){$('px').value=-ox;$('py').value=-oy;r0()};
$('px').oninput=()=>{ox=-$('px').value;ready=null;render()};$('py').oninput=()=>{oy=-$('py').value;ready=null;render()};

const pts=new Map;let d0=0,z0=1;
const dist=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==2){d0=dist();z0=+$('zoom').value}};
c.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
if(pts.size==1){ox=clamp(ox-dx/c.clientWidth,-.5,.5);oy=clamp(oy-dy/c.clientWidth,-.35,.65)}else if(d0)$('zoom').value=clamp(z0*dist()/d0,.3,3);ready=null;draw(c,l,t,H())};
c.onpointerup=c.onpointercancel=e=>{pts.delete(e.pointerId);if(!pts.size)render()};
const ids=['head','head2','who','src','foot','zoom','bright','badge','size','bo','by','bx','bz'];
let hist=[],pos=-1,ht;
const snap=()=>({v:ids.map(i=>$(i).value),n:[l,t,ox,oy,JSON.stringify(ly,(k,v)=>k=='m'?undefined:v)],m:[p1,p2,bgp,...ly.map(o=>o.m)]});
const same=(a,b)=>a&&String(a.v)==String(b.v)&&String(a.n)==String(b.n)&&a.m.every((x,i)=>x===b.m[i]);
function btns(){$('un').disabled=pos<1;$('re').disabled=pos>=hist.length-1}
function note(){clearTimeout(ht);const q=snap();if(same(hist[pos],q))return;hist=hist.slice(0,pos+1);hist.push(q);if(hist.length>40)hist.shift();pos=hist.length-1;btns()}
const r1=render;render=function(){r1();clearTimeout(ht);ht=setTimeout(note,400)};
['head','head2','who','src','foot','zoom','bright','badge','size'].forEach(i=>$(i).oninput=()=>{ready=null;render()});
$('list').addEventListener('click',()=>render());
function go(d){if(busy)return;note();const q=hist[pos+d];if(!q)return;pos+=d;stopV();ids.forEach((i,k)=>$(i).value=q.v[k]);[l,t,ox,oy]=q.n;[p1,p2,bgp]=q.m;ly=JSON.parse(q.n[4]).map((o,i)=>({...o,m:q.m[3+i]}));sel=null;ready=null;trimUI();if(isV()){p1.play();loop()}render();btns()}
$('un').onclick=()=>go(-1);$('re').onclick=()=>go(1);
note();

function layers(cv,x,L_,H,f,end){const q=L_>=18,found=[];
for(const o of ly){let m=o.m,w,h,cx,cy;const who=$('who').value;
if(o.k=='name'){if(!who)continue;const[a,...b]=who.split(','),role=b.join(',').trim();x.font="800 38px 'Baloo Da 2'";w=Math.min(600,x.measureText('– '+a).width);x.font="400 27px 'Hind Siliguri'";w=Math.max(w,Math.min(600,x.measureText(role).width))+30;h=role?96:58;cx=q?65+w/2:540;cy=q?Math.max(H*.61,end+45)+20:H-150}
else{if(o.k=='main'){if(!q||!p1)continue;m=p1}const n=o.k=='main'?Math.min((L_==19?680:640)/m.width,Math.min(H*.52,H-end+10)/m.height)*$('zoom').value:Math.min(500/m.width,H*.45/m.height);w=m.width*n;h=m.height*n;cx=o.k=='main'?(L_==19?540:750):540;cy=o.k=='main'?H-h/2:H*.6}
cx+=o.dx;cy+=o.dy;const[a,b,c2,d]=o.cr,box=[-w/2+a*w,-h/2+b*h,w*(1-a-c2),h*(1-b-d)];
x.save();x.translate(cx,cy);x.rotate(o.r);x.scale(o.s*(o.flip&&o.k!='name'?-1:1),o.s);
if(o.k=='name'){const[n1,...r]=who.split(',');x.fillStyle='#000b';x.beginPath();x.roundRect(...box,14);x.fill();x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font="800 38px 'Baloo Da 2'";x.fillText('– '+n1,0,r.length?-18:0,w-20);x.font="400 27px 'Hind Siliguri'";x.fillText(r.join(',').trim(),0,24,w-20)}
else{x.filter=f;x.drawImage(m,a*m.width,b*m.height,m.width*(1-a-c2),m.height*(1-b-d),...box);x.filter='none'}
if(cv==c&&sel==o){x.strokeStyle='#00e5ff';x.lineWidth=5/o.s;x.setLineDash([14/o.s,8/o.s]);x.strokeRect(...box);x.setLineDash([])}
x.restore();found.push({o,cx,cy,box})}
if(cv==c)hits=found}
const paint=()=>{ready=null;draw(c,l,t,H())},label=o=>o.k=='main'?'মূল ছবি':o.k=='name'?'বক্তার নাম':'ছবি '+(o.id-2);
function panel(){$('bar').hidden=!sel;if(!sel||!sel.cr.some(v=>v))$('crop').hidden=true;if(sel)sel.cr.forEach((v,i)=>$('cr'+i).value=v);
$('layers').replaceChildren(...[...ly].reverse().filter(o=>o.k=='img'||(o.k=='name'?$('who').value:p1&&l>=18)).map(o=>{const b=document.createElement('button');b.className='mini'+(o==sel?' on':'');b.textContent=label(o);b.onclick=()=>{sel=o;panel();paint()};return b}))}
const r2=render;render=function(){r2();panel()};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(pts.size==1){const R=c.getBoundingClientRect(),X=(e.clientX-R.left)*1080/R.width,Y=(e.clientY-R.top)*1080/R.width;
const hit=[...hits].reverse().find(({o,cx,cy,box:[a,b,w,h]})=>{const dx=X-cx,dy=Y-cy,co=Math.cos(o.r),si=Math.sin(o.r),u=(dx*co+dy*si)/o.s*(o.flip&&o.k!='name'?-1:1),v=(dy*co-dx*si)/o.s;return u>=a&&u<=a+w&&v>=b&&v<=b+h});sel=hit?hit.o:null;panel();paint()}
if(pts.size==2){const[a,b]=[...pts.values()];d0=dist();a0=Math.atan2(b.y-a.y,b.x-a.x);z0=sel?sel.s:+$('zoom').value;g0=sel?sel.r:0}};
let a0=0,g0=0;
c.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y,u=1080/c.clientWidth;p.x=e.clientX;p.y=e.clientY;
if(pts.size==1){if(sel){sel.dx+=dx*u;sel.dy+=dy*u}else{ox=clamp(ox-dx/c.clientWidth,-.5,.5);oy=clamp(oy-dy/c.clientWidth,-.35,.65)}}
else if(d0){const[a,b]=[...pts.values()];if(sel){sel.s=clamp(z0*dist()/d0,.2,5);sel.r=g0+Math.atan2(b.y-a.y,b.x-a.x)-a0}else $('zoom').value=clamp(z0*dist()/d0,.3,3)}paint()};
const act=fn=>()=>{if(!sel)return;fn(sel);panel();render()},move=d=>act(o=>{const i=ly.indexOf(o),j=clamp(i+d,0,ly.length-1);[ly[i],ly[j]]=[ly[j],ly[i]]});
$('fl').onclick=act(o=>o.flip=!o.flip);$('rl').onclick=act(o=>o.r-=Math.PI/12);$('rr').onclick=act(o=>o.r+=Math.PI/12);
$('up').onclick=move(1);$('dn').onclick=move(-1);$('cb').onclick=()=>$('crop').hidden=!$('crop').hidden;
$('rs').onclick=act(o=>Object.assign(o,fresh()));
$('dp').onclick=act(o=>{const m=o.k=='main'?p1:o.m;if(o.k!='name'){sel={...o,id:uid++,k:'img',m,dx:o.dx+40,dy:o.dy+40,cr:[...o.cr]};ly.push(sel)}});
$('rm').onclick=act(o=>{if(o.k=='img')ly=ly.filter(q=>q!=o);else if(o.k=='name')$('who').value='';else $('x1').click();sel=null});
[0,1,2,3].forEach(i=>$('cr'+i).oninput=()=>{if(!sel||sel.k=='name')return;sel.cr=[...sel.cr];sel.cr[i]=+$('cr'+i).value;paint()});
[0,1,2,3].forEach(i=>$('cr'+i).onchange=()=>render());
$('ob').onchange=async e=>{for(const file of e.target.files){const o={id:uid++,k:'img',m:await createImageBitmap(file),...fresh()};o.dx=(o.id%4)*50-75;ly.splice(Math.max(0,ly.findIndex(q=>q.k=='name')),0,o);sel=o}e.target.value='';render()};
$('f1').addEventListener('change',()=>Object.assign(ly.find(o=>o.k=='main'),fresh()));
const ctl=$('ctl'),[first,tp,adj,txt,lgo,ext]=ctl.children,nav=document.createElement('nav');
const hint=$('head').nextElementSibling;txt.insertBefore(hint,txt.children[1]);txt.insertBefore($('head'),hint);
const tabs=[['🖼️ ছবি',[first,adj,ext]],['📝 লেখা',[txt]],['🎨 টেমপ্লেট',[tp]],['🏷️ লোগো',[lgo]]];
[txt,tp,lgo].forEach(d=>{d.open=true;d.querySelector('summary').hidden=true});
const show=n=>tabs.forEach(([,els],i)=>{els.forEach(e=>e.hidden=i!=n);nav.children[i].classList.toggle('on',i==n)});
tabs.forEach(([name],i)=>{const b=document.createElement('button');b.className='mini';b.textContent=name;b.onclick=()=>show(i);nav.append(b)});ctl.prepend(nav);show(0);render();
