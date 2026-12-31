const W=t=>new Promise(r=>setTimeout(r,t));
const until=async(f,ms)=>{const e=Date.now()+ms;while(Date.now()<e){const v=f();if(v)return v;await W(200)}return null};
const btn=t=>[...document.querySelectorAll('button')].find(b=>t.includes(b.textContent.trim())&&!b.disabled);
export async function mk(title,html,sha,caps={},eye,hasEye){
 const RAW='https://raw.githubusercontent.com/carfactorykimu2-ai/kim23-lab-index/'+sha+'/cappuccino/';
 const pm=await until(()=>document.querySelector('.ProseMirror'),15000);await W(800);const s=getSelection(),kids=()=>[...pm.children];
 const sel=async(a,b)=>{pm.focus();const r=document.createRange();r.setStart(a,0);r.setEnd(b,b.childNodes.length);s.removeAllRanges();s.addRange(r);await W(300)};
 const caret=async(x,end)=>{pm.focus();const r=document.createRange();r.selectNodeContents(x);r.collapse(!end);s.removeAllRanges();s.addRange(r);await W(300)};
 const paste=d=>pm.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:d}));
 pm.focus();document.execCommand('selectAll');await W(300);document.execCommand('delete');await W(500);
 const left=pm.textContent.trim().length;
 const d=new DataTransfer();d.setData('text/plain','x');d.setData('text/html',html);paste(d);await W(1500);
 const log=[];
 for(const m of [...html.matchAll(/@@([\w.]+)@@/g)].map(x=>x[1])){
  const p=kids().find(e=>e.textContent.trim()==='@@'+m+'@@');if(!p){log.push('no '+m);continue}
  const bl=await (await fetch(RAW+m)).blob();const old=new Set([...pm.querySelectorAll('figure img')].map(i=>i.src));
  await sel(p,p);document.execCommand('delete');await W(300);const e=new DataTransfer();e.items.add(new File([bl],m,{type:bl.type.startsWith('image')?bl.type:'image/png'}));paste(e);
  const ni=await until(()=>[...pm.querySelectorAll('figure img')].find(i=>/^https/.test(i.src)&&!old.has(i.src)),15000);await W(600);log.push([m,!!ni]);
  if(caps[m]&&ni){const fc=ni.closest('figure').querySelector('figcaption');const r=document.createRange();r.selectNodeContents(fc);pm.focus();s.removeAllRanges();s.addRange(r);await W(250);document.execCommand('insertText',false,caps[m]);await W(300)}
  const em=kids().find((x,i,a)=>x.tagName=='P'&&!x.textContent.trim()&&ni&&a[i+1]?.contains(ni));if(em){await caret(em,false);document.execCommand('delete');await W(300)}
 }
 for(const u of [...html.matchAll(/<p>(https:[^<]+)<\/p>/g)].map(x=>x[1])){const p=kids().find(x=>x.tagName=='P'&&x.textContent.trim()===u);if(!p){log.push('nourl '+u);continue}await caret(p,true);pm.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true,cancelable:true}));await W(3200)}
 const ta=document.querySelector('textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,title);ta.dispatchEvent(new Event('input',{bubbles:true}));await W(500);
 return {left,log,k:kids().map(x=>x.tagName+':'+(x.getAttribute('data-src')||'')+x.textContent.slice(0,14))};
}
export async function eye(file,sha,has){
 const bl=await (await fetch('https://raw.githubusercontent.com/carfactorykimu2-ai/kim23-lab-index/'+sha+'/cappuccino/'+file)).blob();const ta=document.querySelector('textarea');const prev=()=>[...document.querySelectorAll('button')].filter(b=>b.compareDocumentPosition(ta)&4).pop();
 window.scrollTo(0,0);if(has){prev().click();await W(1300)}prev().click();await W(1000);
 const oc=HTMLInputElement.prototype.click;let f=null;HTMLInputElement.prototype.click=function(){if(this.type==='file'){f=this;return}return oc.call(this)};const up=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('画像をアップロード'));if(up)up.click();await W(700);HTMLInputElement.prototype.click=oc;f=f||document.querySelector('input[type=file]');if(!f)return 'nofile';
 const d=new DataTransfer();d.items.add(new File([bl],'t.jpg',{type:'image/jpeg'}));f.files=d.files;f.dispatchEvent(new Event('change',{bubbles:true}));const sv=await until(()=>btn(['保存']),9000);if(!sv)return 'nosave';await W(1200);sv.click();await W(4500);
 btn(['下書き保存','一時保存'])?.click();await W(3500);return document.querySelector('img')?.src}
