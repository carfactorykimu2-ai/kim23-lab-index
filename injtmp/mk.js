const W=t=>new Promise(r=>setTimeout(r,t));
const until=async(f,ms)=>{const e=Date.now()+ms;while(Date.now()<e){const v=f();if(v)return v;await W(200)}return null};
const btn=t=>[...document.querySelectorAll('button')].find(b=>t.includes(b.textContent.trim())&&!b.disabled);
const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function load(base,k,key){const d=new Uint8Array(await (await fetch(base+k+'.bin')).arrayBuffer());const K=await crypto.subtle.importKey('raw',u8(key),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},K,d.slice(12))))}
export async function start(b){
 const pm=await until(()=>document.querySelector('.ProseMirror'),20000);await W(1000);const s=getSelection();
 if(pm.textContent.trim().length)throw 'not empty';
 const ta=document.querySelector('textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,b.title);ta.dispatchEvent(new Event('input',{bubbles:true}));await W(500);
 pm.focus();const d=new DataTransfer();d.setData('text/plain','x');d.setData('text/html',b.html);pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:d}));await W(2000);
 return pm.children.length}
export async function imgs(b,st){
 const pm=document.querySelector('.ProseMirror'),s=getSelection(),kids=()=>[...pm.children];
 for(const m of [...b.html.matchAll(/@@([\w.]+)@@/g)].map(x=>x[1])){
  const p=kids().find(e=>e.textContent.trim()==='@@'+m+'@@');if(!p){st.push('no '+m);continue}
  const old=new Set([...pm.querySelectorAll('figure img')].map(i=>i.src));pm.focus();const r=document.createRange();r.selectNodeContents(p);s.removeAllRanges();s.addRange(r);await W(250);document.execCommand('delete');await W(250);
  const ty=m.endsWith('png')?'image/png':'image/jpeg';const e=new DataTransfer();e.items.add(new File([u8(b.img[m])],m,{type:ty}));pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:e}));
  const ni=await until(()=>[...pm.querySelectorAll('figure img')].find(i=>/^https/.test(i.src)&&!old.has(i.src)),20000);await W(500);if(!ni)st.push('fail '+m);else st.n=(st.n||0)+1;
  const em=kids().find((x,i,a)=>x.tagName=='P'&&!x.textContent.trim()&&ni&&a[i+1]?.contains(ni));if(em){const q=document.createRange();q.selectNodeContents(em);q.collapse(true);s.removeAllRanges();s.addRange(q);await W(200);document.execCommand('delete');await W(250)}
 }}
export async function cards(b,st){
 const pm=document.querySelector('.ProseMirror'),s=getSelection();
 for(const u of [...b.html.matchAll(/<p>(https:[^<]+)<\/p>/g)].map(x=>x[1])){const p=[...pm.children].find(x=>x.tagName=='P'&&x.textContent.trim()===u);if(!p){st.push('nourl '+u);continue}pm.focus();const r=document.createRange();r.selectNodeContents(p);r.collapse(false);s.removeAllRanges();s.addRange(r);await W(300);pm.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true,cancelable:true}));await W(3000)}}
export async function eye(b){
 const ta=document.querySelector('textarea');const prev=()=>[...document.querySelectorAll('button')].filter(x=>x.compareDocumentPosition(ta)&4).pop();window.scrollTo(0,0);prev().click();await W(1000);
 const oc=HTMLInputElement.prototype.click;let f=null;HTMLInputElement.prototype.click=function(){if(this.type==='file'){f=this;return}return oc.call(this)};[...document.querySelectorAll('button')].find(x=>x.textContent.includes('画像をアップロード'))?.click();await W(700);HTMLInputElement.prototype.click=oc;f=f||document.querySelector('input[type=file]');if(!f)return 'nofile';
 const d=new DataTransfer();d.items.add(new File([u8(b.eye)],'t.jpg',{type:'image/jpeg'}));f.files=d.files;f.dispatchEvent(new Event('change',{bubbles:true}));const sv=await until(()=>btn(['保存']),12000);if(!sv)return 'nosave';await W(1200);sv.click();await W(5000);return 'ok'}
export async function save(){btn(['下書き保存','一時保存'])?.click();await W(4000);return location.href}
