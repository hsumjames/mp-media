const q=JSON.parse(localStorage.getItem('tq')); const id=location.pathname.split('/')[2];
const i=q.findIndex(x=>x[0]===id); if(i<0) return 'NOTINQ '+id;
const fn=q[i][1];
const db=await new Promise((res,rej)=>{const r=indexedDB.open('thdb',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=rej;});
const blob=await new Promise((res,rej)=>{const r=db.transaction('f').objectStore('f').get(fn);r.onsuccess=()=>res(r.result);r.onerror=rej;});
const log=(m)=>localStorage.setItem('tlog',(localStorage.getItem('tlog')||'')+m+'\n');
if(!blob){log('NOBLOB '+fn);return 'NOBLOB '+fn;}
let inp=null; for(let t=0;t<20&&!inp;t++){inp=document.querySelector('ytcp-thumbnail-uploader input[type=file]'); if(!inp) await new Promise(r=>setTimeout(r,500));}
if(!inp){log('NOINPUT '+id);return 'NOINPUT';}
const dt=new DataTransfer(); dt.items.add(new File([blob],fn,{type:'image/jpeg'})); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
await new Promise(r=>setTimeout(r,5000));
const sv=document.querySelector('#save'); 
if(!sv||sv.getAttribute('aria-disabled')==='true'){log('NOSAVE '+id+' '+fn);}
else{sv.click(); await new Promise(r=>setTimeout(r,5000)); log('OK '+id+' '+fn+' '+(document.querySelector('#save')?.getAttribute('aria-disabled')));}
const nx=q[i+1]; if(nx){location.href='https://studio.youtube.com/video/'+nx[0]+'/edit';}
return 'done '+fn+' next '+(nx?nx[0]:'END');
