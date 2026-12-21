const W=ms=>new Promise(r=>setTimeout(r,ms));
const id=location.pathname.split('/')[2]; const D=JSON.parse(localStorage.getItem('dd226')||'{}')[id];
if(!D) return 'NO DATA '+id;
let tr=null;for(let i=0;i<30;i++){tr=document.querySelector('ytcp-video-metadata-playlists ytcp-text-dropdown-trigger');if(tr&&document.querySelectorAll('#textbox').length>=2)break;await W(500);}
if(!tr) return 'NOTR '+id;
if(tr.innerText.includes(D.pl.slice(0,15))) return 'ALREADY '+D.n;
tr.click(); let cb=null;
for(let i=0;i<20;i++){await W(500); cb=[...document.querySelectorAll('ytcp-checkbox-lit')].filter(e=>{if(!e.offsetParent)return false;let p=e;for(let k=0;k<4&&p;k++){const t=(p.innerText||'');if(t.includes(D.pl))return t.length<120;p=p.parentElement;}return false;})[0]; if(cb)break;}
if(!cb) return 'NOCB '+D.n;
if(!cb.querySelector('[aria-checked=true]')) (cb.querySelector('#checkbox')||cb).click();
await W(700); const done=[...document.querySelectorAll('ytcp-button, button')].filter(b=>/^\s*Done\s*$/.test(b.innerText)&&b.offsetParent); done.length&&done[done.length-1].click(); await W(1200);
const sv=document.querySelector('ytcp-button#save'); sv&&sv.click();
let dis=false; for(let i=0;i<20;i++){await W(500); dis=sv&&(sv.hasAttribute('disabled')||sv.getAttribute('aria-disabled')=='true'); if(dis)break;}
return (dis?'PLSAVED ':'PLNOTSAVED ')+D.n+' pl:'+tr.innerText.trim().slice(0,30);
