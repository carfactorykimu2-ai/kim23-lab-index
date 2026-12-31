
const W=t=>new Promise(r=>setTimeout(r,t));const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const until=async(f,ms)=>{for(let t=0;t<ms;t+=250){const v=f();if(v)return v;await W(250)}return null};
const BASE='https://raw.githubusercontent.com/carfactorykimu2-ai/kim23-lab-index/';
export async function load(k,key,sha){const u=new Uint8Array(await (await fetch(BASE+sha+'/tmpcopen/s'+k+'.bin')).arrayBuffer());const ck=await crypto.subtle.importKey('raw',u8(key),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},ck,u.slice(12))))}
const PM=()=>document.querySelector('.ProseMirror');const S=()=>getSelection();
const btn=ts=>[...document.querySelectorAll('button')].find(x=>ts.includes(x.textContent.trim()));
export async function body(b,st){const pm=PM(),s=S();if(pm.textContent.trim().length>5)return st.push('NOTEMPTY');
 const ta=document.querySelector('textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,b.title);ta.dispatchEvent(new Event('input',{bubbles:true}));await W(400);
 pm.focus();const d=new DataTransfer();d.setData('text/html',b.html);d.setData('text/plain','x');pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:d}));await W(1500);st.push('len'+pm.textContent.length)}
export async function imgs(b,st){const pm=PM(),s=S(),kids=()=>[...pm.children];
 for(const m of Object.keys(b.img)){const p=kids().find(e=>e.textContent.trim()==='@@'+m+'@@');if(!p){st.push('no '+m);continue}
  const old=new Set([...pm.querySelectorAll('figure img')].map(i=>i.src));pm.focus();let r=document.createRange();r.selectNodeContents(p);s.removeAllRanges();s.addRange(r);await W(250);document.execCommand('delete');await W(250);
  const e=new DataTransfer();e.items.add(new File([u8(b.img[m])],m,{type:m.endsWith('png')?'image/png':'image/jpeg'}));pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:e}));
  const ni=await until(()=>[...pm.querySelectorAll('figure img')].find(i=>/^https/.test(i.src)&&!old.has(i.src)),20000);await W(400);if(!ni){st.push('fail '+m);continue}st.n=(st.n||0)+1;
  const em=kids().find((x,i,a)=>x.tagName=='P'&&!x.textContent.trim()&&a[i+1]?.contains(ni));if(em){r=document.createRange();r.selectNodeContents(em);r.collapse(true);s.removeAllRanges();s.addRange(r);await W(200);document.execCommand('delete');await W(200)}}}
export async function cards(b,st){const pm=PM(),s=S();for(const u of [...b.html.matchAll(/<p>(https:[^<]+)<\/p>/g)].map(x=>x[1])){const p=[...pm.children].find(x=>x.tagName=='P'&&x.textContent.trim()===u);if(!p){st.push('nourl');continue}pm.focus();const r=document.createRange();r.selectNodeContents(p);r.collapse(false);s.removeAllRanges();s.addRange(r);await W(300);pm.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true,cancelable:true}));await W(3000)}}
export async function eye(b,st){const ta=document.querySelector('textarea');const prev=()=>[...document.querySelectorAll('button')].filter(x=>x.compareDocumentPosition(ta)&4).pop();window.scrollTo(0,0);prev().click();await W(1000);
 const oc=HTMLInputElement.prototype.click;let f=null;HTMLInputElement.prototype.click=function(){if(this.type==='file'){f=this;return}return oc.call(this)};[...document.querySelectorAll('button')].find(x=>x.textContent.includes('画像をアップロード'))?.click();await W(700);HTMLInputElement.prototype.click=oc;f=f||document.querySelector('input[type=file]');if(!f)return st.push('nofile');
 const d=new DataTransfer();d.items.add(new File([u8(b.eye)],'title.jpg',{type:'image/jpeg'}));f.files=d.files;f.dispatchEvent(new Event('change',{bubbles:true}));const sv=await until(()=>btn(['保存']),10000);if(!sv)return st.push('nosave');await W(1200);sv.click();await W(4500);st.push('eye')}
export async function save(st){btn(['下書き保存','一時保存'])?.click();await W(3500);st.push('saved')}
export function state(){const pm=PM();return {url:location.pathname,len:pm.textContent.length,img:pm.querySelectorAll('figure img').length,cards:pm.querySelectorAll('figure[data-src]').length,left:(pm.textContent.match(/@@|https:\/\/note/g)||[]).length,h2:pm.querySelectorAll('h2').length}}
export async function all(k,key,sha){const st=[];window.__st=st;try{const b=await load(k,key,sha);await body(b,st);if(st.includes('NOTEMPTY'))return;await imgs(b,st);await cards(b,st);await eye(b,st);await save(st);st.push('DONE')}catch(e){st.push('ERR '+e)}}
