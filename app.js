const $=i=>document.getElementById(i),c=$('c'),W=1080;
const L=['গ্রেডিয়েন্ট','ছবি ওপরে','লেখা ওপরে','ব্রেকিং','উদ্ধৃতি','পাশাপাশি','ইনসেট','দুই ছবি','দুই বক্তব্য','শোক','ফ্রেম','ভাসমান কার্ড','তির্যক','টিভি বার','পোলারয়েড','বৃত্ত','পূর্ণ ছবি','বামে ছবি'];
const T=[['#012a09','#0d6b1c','#d5fc0a'],['#140000','#800d0d','#ffe23a'],['#020a24','#14399c','#5fe1ff'],['#000000','#262016','#f2c14e'],['#ffffff','#e6ece6','#d5142b']];
let p1,p2,l=0,t=0,ox=0,oy=0,best=[];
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
for(const v of lines){let X=al=='left'?a:a+(w-v.reduce((n,k)=>n+k[2],0))/2;for(const[q,on,n]of v){x.fillStyle=on?hi:col;x.fillText(q,X,y);X+=n}y+=s*1.35}}
function draw(cv,L_,Ti,H,k=1){cv.width=W*k;cv.height=H*k;const x=cv.getContext('2d');x.scale(k,k);
const[A,B,hi]=T[Ti],ink=Ti==4?'#111111':'#ffffff',z=+$('zoom').value,f=`brightness(${$('bright').value}%)`+(L_==9?' grayscale(1)':'');
const head=$('head').value,who=$('who').value;const bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,B);bg.addColorStop(1,A);x.fillStyle=bg;x.fillRect(0,0,W,H);
const main=r=>img(x,p1,r,ox,oy,z,f);let box=[70,H*.66,940,H*.23];
if(L_==0||L_==3||L_==9){main([0,0,W,H*.78]);grad(x,H*.45,H*.8,A);x.fillStyle=A;x.fillRect(0,H*.8-1,W,H*.2+1)}
if(L_==1){main([0,0,W,H*.6]);x.fillStyle=hi;x.fillRect(0,H*.6,W,8)}
if(L_==2){main([0,H*.42,W,H*.58]);box=[70,150,940,H*.42-170]}
if(L_==4){main([0,0,W,H*.62]);grad(x,H*.35,H*.63,A);x.fillStyle=A;x.fillRect(0,H*.62,W,H);x.fillStyle=hi;x.font='800 200px serif';x.textAlign='left';x.fillText('“',60,H*.64)}
if(L_==5){main([480,0,600,H]);const g=x.createLinearGradient(430,0,700,0);g.addColorStop(0,A);g.addColorStop(1,A+'00');x.fillStyle=g;x.fillRect(430,0,270,H);box=[50,180,480,H-400]}
if(L_==6){main([0,0,W,H*.66]);grad(x,H*.45,H*.67,A);x.fillStyle=A;x.fillRect(0,H*.66,W,H);x.save();x.beginPath();x.arc(870,H*.47,170,0,7);x.clip();img(x,p2||p1,[700,H*.47-170,340,340]);x.restore();x.strokeStyle=hi;x.lineWidth=10;x.beginPath();x.arc(870,H*.47,170,0,7);x.stroke()}
if(L_==7){main([0,0,537,H*.62]);img(x,p2,[543,0,537,H*.62],0,0,1,f);x.fillStyle=hi;x.fillRect(0,H*.62,W,8)}
const P=(q,col)=>{x.fillStyle=col;x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()};let tc=ink,hc=hi;
const under=()=>grad(x,H-230,H,'#000000');
if(L_==10){x.fillStyle=hi;x.fillRect(40,160,1000,H*.48);main([48,168,984,H*.48-16])}
if(L_==11){main([0,0,W,H]);under();x.fillStyle='#fff';x.beginPath();x.roundRect(45,H*.59,990,H*.28,36);x.fill();x.fillStyle=hi;x.fillRect(440,H*.59-5,200,12);box=[85,H*.61,910,H*.24];tc='#111111';hc='#c4001a'}
if(L_==12){main([0,0,W,H*.68]);P([[0,H*.64],[W,H*.53],[W,H],[0,H]],A);P([[0,H*.64],[W,H*.53],[W,H*.545],[0,H*.655]],hi)}
if(L_==13){main([0,0,W,H]);under();x.fillStyle=A+'ee';x.fillRect(0,H*.66,W,H*.24);x.fillStyle=hi;x.fillRect(0,H*.66,22,H*.24);x.fillRect(0,H*.9,W,6);x.fillStyle=A;x.fillRect(0,H*.9+6,W,H*.1)}
if(L_==14){x.save();x.translate(540,H*.37);x.rotate(-.04);x.shadowColor='#0008';x.shadowBlur=30*k;x.fillStyle='#fff';x.fillRect(-400,-H*.25,800,H*.53);x.shadowBlur=0;main([-370,-H*.25+30,740,H*.53-110]);x.restore();box=[70,H*.68,940,H*.2]}
if(L_==15){const r=H*.23,cy=H*.36;x.save();x.beginPath();x.arc(540,cy,r,0,7);x.clip();main([540-r,cy-r,2*r,2*r]);x.restore();x.strokeStyle=hi;x.lineWidth=14;x.beginPath();x.arc(540,cy,r+18,0,7);x.stroke();box=[70,H*.66,940,H*.21]}
if(L_==16){main([0,0,W,H]);grad(x,H*.45,H,'#000000');tc='#ffffff';if(Ti==4)hc='#ffd21f'}
if(L_==17){main([0,0,600,H]);const g=x.createLinearGradient(400,0,620,0);g.addColorStop(0,A+'00');g.addColorStop(1,A);x.fillStyle=g;x.fillRect(400,0,221,H);box=[550,180,480,H-400]}
if(L_==8){[[p1,head,30],[p2,$('head2').value,555]].forEach(([m,s,a],i)=>{x.fillStyle=i?'#5c0703':'#024a68';x.fillRect(a,150,495,H-270);text(x,s,[a+30,180,435,H-700],'#ffffff','#ffd21f','center',60);x.save();x.beginPath();x.arc(a+247,H-320,165,0,7);x.clip();img(x,m,[a+82,H-485,330,330],i?0:ox,i?0:oy,i?1:z,f);x.restore()})}
else text(x,head,box,tc,hc,L_==5?'left':'center');
x.textAlign='center';x.textBaseline='middle';
if($('badge').value||L_==3||L_==9){const b=L_==9?'শোক সংবাদ':$('badge').value||'ব্রেকিং নিউজ';x.font="800 36px 'Baloo Da 2'";const w=x.measureText(b).width+50,y=L_==2?H*.42:L_==8?H-95:box[1]-40,cx=L_==8?W/2:box[0]+box[2]/2;x.fillStyle=L_==9?'#222':'#d5142b';x.fillRect(cx-w/2,y-30,w,60);x.fillStyle='#fff';x.fillText(b,cx,y)}
x.font="600 32px 'Hind Siliguri'";x.fillStyle=[2,11,13,16].includes(L_)?(L_==13&&Ti==4?'#111':'#fff'):ink;if(L_==2)grad(x,H-200,H,'#000000'),x.fillStyle='#fff';
if(who&&L_!=8)x.fillText('– '+who,L_==8?W/2:box[0]+box[2]/2,H-135);
const d=new Date().toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}).replace(',','');
x.textAlign='left';x.fillText($('foot').value,45,H-45);x.textAlign='right';x.fillText(d,W-45,H-45);
if($('src').value){x.font="400 24px 'Hind Siliguri'";x.textAlign='center';x.fillText('সূত্র: '+$('src').value,W/2,H-90)}
if(logo.width){const w=225,h=w*logo.height/logo.width;x.shadowColor='#0009';x.shadowBlur=14*k;x.drawImage(logo,30,28,w,h);x.shadowBlur=0}}
const H=()=>+$('size').value;
const tpl=[];L.forEach((n,i)=>T.forEach((_,j)=>{const e=document.createElement('canvas');e.title=n;e.onclick=()=>{l=i;t=j;render()};tpl.push([i,j,e]);$('list').append(e)}));
let tm;function render(){draw(c,l,t,H());clearTimeout(tm);tm=setTimeout(()=>tpl.forEach(([i,j,e])=>{draw(e,i,j,H(),.2);e.className=(i==l&&j==t?'on':best.includes(i*5+j)?'top':'')}),150)}
function suggest(){const s=document.createElement('canvas');s.width=s.height=20;const x=s.getContext('2d');x.drawImage(p1,0,0,20,20);const d=x.getImageData(0,0,20,20).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}
const col=(r+g+b)/1200>185?4:r>g*1.15?1:b>r*1.1?2:g>r*1.05?0:3,q=p1.width/p1.height;
const ls=p2?[7,6,8]:q>1.3?[1,13,10]:q<.85?[5,17,11]:[0,11,12];best=ls.map(i=>i*5+col);l=ls[0];t=col;best.forEach((n,k)=>$('list').insertBefore(tpl[n][2],$('list').children[k]))}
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
