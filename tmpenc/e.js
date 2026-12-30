const W=t=>new Promise(r=>setTimeout(r,t));const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function run(k,key,sha){
 const u=new Uint8Array(await (await fetch('https://raw.githubusercontent.com/carfactorykimu2-ai/kim23-lab-index/'+sha+'/tmpenc/e'+k+'.bin')).arrayBuffer());
 const ck=await crypto.subtle.importKey('raw',u8(key),'AES-GCM',false,['decrypt']);const B=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},ck,u.slice(12))));
 const pm=document.querySelector('.ProseMirror'),s=getSelection(),K=()=>[...pm.children],log=[];
 const sel=async r=>{pm.focus();s.removeAllRanges();s.addRange(r);await W(300)};
 const paste=d=>pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:d}));
 const before=K().map(x=>x.textContent);
 for(const [a,b] of B.s){const w=document.createTreeWalker(pm,4);let n,ok=0;while(n=w.nextNode()){const i=n.data.indexOf(a);if(i>=0){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+a.length);await sel(r);document.execCommand('insertText',false,b);await W(400);ok=1;break}}log.push('s'+ok)}
 for(const [a,h] of B.p){const p=K().find(x=>x.tagName=='P'&&x.textContent.trim().startsWith(a));if(!p){log.push('no '+a);continue}
  const r=document.createRange();if(h){r.setStart(p,0);r.setEnd(p,p.childNodes.length);await sel(r);const d=new DataTransfer();d.setData('text/plain','x');d.setData('text/html',h);paste(d)}else{r.setStart(p,0);r.setEnd(p,p.childNodes.length);await sel(r);document.execCommand('delete');await W(300);document.execCommand('delete')}await W(700);log.push('p1')}
 for(const n in B.img){const p=K().find(x=>x.textContent.trim()==='★画像：'+n);if(!p){log.push('noimg '+n);continue}
  const old=new Set([...pm.querySelectorAll('figure img')].map(i=>i.src));let r=document.createRange();r.setStart(p,0);r.setEnd(p,p.childNodes.length);await sel(r);document.execCommand('delete');await W(300);
  const t=n.endsWith('jpg')?'image/jpeg':'image/png',d=new DataTransfer();d.items.add(new File([u8(B.img[n])],n,{type:t}));paste(d);
  let ni=null;for(let i=0;i<60&&!ni;i++){await W(250);ni=[...pm.querySelectorAll('figure img')].find(i=>/^https/.test(i.src)&&!old.has(i.src))}await W(600);log.push([n,!!ni]);if(!ni)break;
  const e=K().find((x,i,a)=>x.tagName=='P'&&!x.textContent.trim()&&a[i+1]?.contains(ni));if(e){r=document.createRange();r.selectNodeContents(e);r.collapse(true);await sel(r);document.execCommand('delete');await W(300)}}
 const aft=K().map(x=>x.textContent);
 return {log,gone:before.filter(x=>!aft.includes(x)),now:K().map((x,i,a)=>before.includes(x.textContent)&&!(x.querySelector('img'))?0:i+x.tagName+':'+(x.querySelector('img')?'[img]':'')+x.textContent).filter(Boolean),n:[before.length,aft.length],left:aft.filter(x=>x.startsWith('★'))}}
export async function save(){[...document.querySelectorAll('button')].find(b=>['下書き保存','一時保存'].includes(b.textContent.trim())).click();await W(4500);const id=location.href.match(/notes\/(\w+)/)[1],o=(await (await fetch('https://note.com/api/v3/notes/'+id+'?draft=true&draft_reedit=false&t='+Date.now(),{credentials:'include',cache:'no-store'})).json()).data;return [id,o.status,o.name.slice(-20),(o.body.match(/<img/g)||[]).length,(o.body.match(/★[^<]*/g)||[]),o.body.includes('ここから下は有料です')]}
