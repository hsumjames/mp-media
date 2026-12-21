const W=ms=>new Promise(r=>setTimeout(r,ms));
const id=location.pathname.split('/')[2]; const D=JSON.parse(localStorage.getItem('dd226')||'{}')[id];
if(!D) return 'NO DATA '+id;
let tb=[];for(let i=0;i<30;i++){tb=[...document.querySelectorAll('#textbox')];if(tb.length>=2)break;await W(500);}
if(tb.length<2) return 'NOTB '+id;
function setTB(el,t){el.focus();document.execCommand('selectAll',false,null);document.execCommand('insertText',false,t);el.dispatchEvent(new Event('input',{bubbles:true}));}
setTB(tb[0],D.t); await W(400); setTB(tb[1],D.d); await W(600);
const tr=document.querySelector('ytcp-video-metadata-playlists ytcp-text-dropdown-trigger');
if(tr && !tr.innerText.includes(D.pl.split(':')[0].split(' &')[0])){tr.click(); await W(1500);
 const cb=[...document.querySelectorAll('ytcp-checkbox-lit')].filter(e=>((e.closest('li,label,div')||e).innerText||'').includes(D.pl))[0];
 if(cb && !cb.querySelector('[aria-checked=true]')) (cb.querySelector('#checkbox')||cb).click();
 await W(500); const done=[...document.querySelectorAll('ytcp-button, button')].filter(b=>/^\s*Done\s*$/.test(b.innerText)&&b.offsetParent); done.length&&done[done.length-1].click(); await W(800);}
let tagok='-';
if(D.g){let ti=document.querySelector('input[aria-label="Tags"]');
 if(!ti){const sm=[...document.querySelectorAll('ytcp-button,button')].find(b=>/Show more/i.test(b.innerText)&&b.offsetParent); sm&&sm.click(); await W(1200); ti=document.querySelector('input[aria-label="Tags"]');}
 if(ti){ti.focus();document.execCommand('insertText',false,D.g+',');ti.dispatchEvent(new Event('input',{bubbles:true}));await W(800);ti.blur();tagok=((document.querySelector('ytcp-video-metadata-editor')||document).innerText.match(/(\d+)\/500/)||[])[1]||'?';}else tagok='NOTAGS';}
const sv=document.querySelector('ytcp-button#save'); sv&&sv.click();
let dis=false; for(let i=0;i<20;i++){await W(500); dis=sv&&(sv.hasAttribute('disabled')||sv.getAttribute('aria-disabled')=='true'); if(dis)break;}
const pl=(document.querySelector('ytcp-video-metadata-playlists ytcp-text-dropdown-trigger')||{}).innerText||'';
return (dis?'SAVED ':'NOTSAVED ')+D.n+' '+id+' t'+tb[0].innerText.length+' d'+tb[1].innerText.length+' pl:'+pl.trim().slice(0,25)+' tags:'+tagok;
