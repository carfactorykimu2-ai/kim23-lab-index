const W=t=>new Promise(r=>setTimeout(r,t));const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function run(k,key,sha){
 const u=new Uint8Array(await (await fetch('https://raw.githubusercontent.com/carfactorykimu2-ai/kim23-lab-index/'+sha+'/tmpenc/'+k+'.bin')).arrayBuffer());
 const ck=await crypto.subtle.importKey('raw',u8(key),'AES-GCM',false,['decrypt']);const B=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},ck,u.slice(12))));
 const pm=document.querySelector('.ProseMirror'),s=getSelection(),K=()=>[...pm.children],log=[];
 const sel=async r=>{pm.focus();s.removeAllRanges();s.addRange(r);await W(300)};
 for(const [n,b,cap] of B.img){const p=K().find(x=>x.textContent.trim()==='★画像：'+n);if(!p){log.push('no '+n);continue}
  const old=new Set([...pm.querySelectorAll('figure img')].map(i=>i.src));let r=document.createRange();r.setStart(p,0);r.setEnd(p,p.childNodes.length);await sel(r);document.execCommand('delete');await W(300);
  const t=n.endsWith('jpg')?'image/jpeg':'image/png',d=new DataTransfer();d.items.add(new File([u8(b)],n,{type:t}));pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:d}));
  let ni=null;for(let i=0;i<60&&!ni;i++){await W(250);ni=[...pm.querySelectorAll('figure img')].find(i=>/^https/.test(i.src)&&!old.has(i.src))}await W(600);log.push([n,!!ni]);if(!ni)break;
  if(cap){r=document.createRange();r.selectNodeContents(ni.closest('figure').querySelector('figcaption'));await sel(r);document.execCommand('insertText',false,cap);await W(300)}
  const e=K().find((x,i,a)=>x.tagName=='P'&&!x.textContent.trim()&&a[i+1]?.contains(ni));if(e){r=document.createRange();r.selectNodeContents(e);r.collapse(true);await sel(r);document.execCommand('delete');await W(300)}}
 [...document.querySelectorAll('button')].find(b=>['下書き保存','一時保存'].includes(b.textContent.trim())).click();await W(4500);
 const id=location.href.match(/notes\/(\w+)/)[1],o=(await (await fetch('https://note.com/api/v3/notes/'+id+'?draft=true&draft_reedit=false&t='+Date.now(),{credentials:'include',cache:'no-store'})).json()).data;
 return [id,o.status,o.name.replace(/.*への道 /,''),log,(o.body.match(/<img/g)||[]).length,(o.body.match(/★画像/g)||[]).length,o.body.includes('ここから下は有料です'),K().map((x,i,a)=>x.querySelector('img')?(a[i-1].textContent.slice(-14)+'→['+x.innerText.trim().slice(0,10)+']→'+a[i+1].textContent.slice(0,10)):0).filter(Boolean)]}
