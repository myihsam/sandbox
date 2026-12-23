/* Workspace screens for "Enter the Software", matched to the myIH demo account.
   Loads after tour.js and uses its records, portal and dialog helpers. All data stays in this browser. */
const WS = (() => {
'use strict';
const PATH={
 dashboard:'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
 clients:'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
 projects:'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-2 .89-2 2v11c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z',
 samples:'M8 3v2h2v5L4.3 18.4C3.4 19.7 4.3 21 5.7 21h12.6c1.4 0 2.3-1.3 1.4-2.6L14 10V5h2V3H8z',
 media:'M5 3a2.5 2.5 0 0 0-1 4.8v1A4.2 4.2 0 0 0 7.300 13h9.900l-2.600 2.600L16 17l5-5-5-5-1.400 1.400L17.200 11H7.300A2.300 2.300 0 0 1 6 8.800v-1A2.500 2.500 0 0 0 5 3zm0 13.200-1 .1v-.1a2.500 2.500 0 1 0 2 0c0-1 .4-1.700 1-2.200H4.600c-.4.700-.6 1.400-.6 2.200z',
 instruments:'M22.700 19l-9.100-9.100c.9-2.300.4-5-1.500-6.900-2-2-5-2.400-7.400-1.300L9 6 6 9 1.600 4.700C.4 7.100.9 10.100 2.900 12.100c1.900 1.900 4.600 2.400 6.900 1.500l9.100 9.100c.4.4 1 .4 1.400 0l2.300-2.300c.5-.4.5-1.100.1-1.400z',
 calibration:'M18.200 1H9.800C8.800 1 8 1.800 8 2.800v14.400c0 1 .8 1.800 1.800 1.800h8.400c1 0 1.800-.8 1.800-1.800V2.800c0-1-.8-1.800-1.800-1.800zM14 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 13.500a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 5H4v16c0 1.100.9 2 2 2h10v-2H6V5z',
 questions:'M17 20v-9h-2V4h7l-2 5h2l-5 11zm-2-7v7H4c-1.100 0-2-.9-2-2v-3c0-1.100.9-2 2-2h11zm-8.750 2.750h-1.500v1.500h1.500v-1.500zM13 4v7H4c-1.100 0-2-.9-2-2V6c0-1.100.9-2 2-2h9zM6.250 6.750h-1.500v1.500h1.500v-1.500z',
 search:'M15.500 14h-.8l-.3-.3A6.500 6.500 0 1 0 13.700 14.400l.3.3v.8l5 5 1.500-1.500-5-5zm-6 0a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9z',
 download:'M5 20h14v-2H5zm14-11h-4V3H9v6H5l7 7z', close:'M19 6.400L17.600 5 12 10.600 6.400 5 5 6.400 10.600 12 5 17.600 6.400 19 12 13.400 17.600 19 19 17.600 13.400 12z',
 plus:'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z', trash:'M6 19c0 1.100.9 2 2 2h8c1.100 0 2-.9 2-2V7H6v12zM19 4h-3.500l-1-1h-5l-1 1H5v2h14V4z',
 edit:glyphs.edit, file:'M14 2H6c-1.100 0-2 .9-2 2v16c0 1.100.9 2 2 2h12c1.100 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11zM8 15l1.400 1.400L11 14.800V19h2v-4.200l1.600 1.600L16 15l-4-4-4 4z',
 mail:'M20 4H4c-1.100 0-2 .9-2 2v12c0 1.100.9 2 2 2h16c1.100 0 2-.9 2-2V6c0-1.100-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
 phone:'M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1l-2.300 2.200z',
 expand:'M15 3l2.300 2.300-2.900 2.900 1.400 1.400 2.900-2.900L21 9V3h-6zM3 9l2.300-2.300 2.900 2.900 1.400-1.400-2.900-2.900L9 3H3v6zm6 12l-2.300-2.300 2.900-2.900-1.400-1.400-2.900 2.900L3 15v6h6zm12-6l-2.300 2.300-2.900-2.900-1.400 1.400 2.900 2.900L15 21h6v-6z',
 shrink:'M22 3.400L16.700 8.700 19 11h-6V5l2.300 2.300L20.600 2 22 3.400zM3.400 22l5.300-5.300L11 19v-6H5l2.300 2.300L2 20.600 3.400 22zM11 5v6H5l2.300-2.300L2 3.400 3.400 2l5.300 5.300L11 5zm11 15.600l-5.300-5.300L19 13h-6v6l2.300-2.300 5.300 5.300 1.400-1.400z',
 drag:'M9 4h2v2H9zm4 0h2v2h-2zM9 9h2v2H9zm4 0h2v2h-2zm-4 5h2v2H9zm4 0h2v2h-2z',
 left:'M15.400 7.400L14 6l-6 6 6 6 1.400-1.400L10.800 12z', right:'M10 6L8.600 7.400l4.600 4.600-4.600 4.600L10 18l6-6z', down:'M7.400 8.600L12 13.200l4.600-4.600L18 10l-6 6-6-6z',
 tri:'M7 10l5 5 5-5z', text:'M2 9h4v6H5v-2H3v2H2zm1 1v2h2v-2zm5-1h3.500v2.500L11 12l.5.500V15H8zm1 1v1.500h1.500V10zm0 2.500V14h1.500v-1.500zM14 9h4v1.500h-1V10h-2v4h2v-.5h1V15h-4z',
 list:'M4 10.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm0-6a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm0 12a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z',
 listadd:'M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z',
 check:'M19 3H5a2 2 0 0 0-2 2v14c0 1.100.9 2 2 2h14c1.100 0 2-.9 2-2V5a2 2 0 0 0-2-2zm-9 14l-5-5 1.400-1.400L10 14.200l7.600-7.600L19 8l-9 9z',
 radio:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z', arrow:'M12 4l-1.400 1.400L16.200 11H4v2h12.200l-5.600 5.600L12 20l8-8z'
};
PATH.oel=PATH.samples;
const ico=(name,size=24)=>{const s=document.createElement('span');s.className='wsIco';s.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="currentColor"><path d="'+PATH[name]+'"/></svg>';return s.firstChild;};
function h(tag,props={},...kids){
 const n=document.createElement(tag);
 for(const [k,v] of Object.entries(props||{})){
  if(v===undefined||v===false||v===null)continue;
  if(k==='class')n.className=v;else if(k.startsWith('on'))n[k]=v;else if(k==='text')n.textContent=v;else if(v===true)n.setAttribute(k,'');else n.setAttribute(k,v);
 }
 n.append(...kids.flat().filter(k=>k!==null&&k!==undefined&&k!==false));return n;
}
const btn=(label,onclick,cls='',icon)=>h('button',{type:'button',class:'wsBtn '+cls,onclick},icon&&ico(icon,20),label);
const iconBtn=(label,icon,onclick,cls='')=>h('button',{type:'button',class:'wsIcon '+cls,'aria-label':label,title:label,onclick},ico(icon));
let serial=0;const uid=()=>'ws'+(++serial);
const changed=node=>node.dispatchEvent(new CustomEvent('wschange',{bubbles:true}));

/* ---------- Fields ---------- */
function input({label,value='',required,unit,type='text',multi,disabled,help,step,max=200,placeholder,oninput}){
 const id=uid(),el=h(multi?'textarea':'input',{id,type:multi?null:type,placeholder:placeholder||' ',maxlength:type==='text'||multi?max:null,step:type==='number'?(step||'any'):null,min:type==='number'?0:null,disabled});
 el.value=value??'';
 const node=h('div',{class:'wsField'+(['date','time'].includes(type)?' fixed':'')+(multi?' multi':'')},el,h('label',{for:id,text:label==='\u200b'?label:label+(required?' *':'')}),unit&&h('i',{text:unit}));
 const wrap=help?h('div',{},node,h('small',{class:'wsHelp',text:help})):node;
 el.addEventListener('input',()=>{oninput?.(el.value);changed(wrap);});
 Object.assign(wrap,{read:()=>el.value.trim(),set:v=>{el.value=v??'';},ok:()=>(!required||!!el.value.trim())&&el.validity.valid,el});return wrap;
}
function pick({label,value,options,multi,search,required,disabled,outlined,empty='',onchange,none}){
 let current=multi?[...(value||[])]:value??'',list=options.map(o=>Array.isArray(o)?o:[o,o||'\u00a0']),active=-1;
 const id=uid(),text=v=>list.find(o=>o[0]===v)?.[1]??v;
 const trigger=h(search?'input':'button',{id,type:search?'text':'button',role:'combobox','aria-haspopup':'listbox','aria-expanded':'false',disabled,placeholder:search?' ':null,autocomplete:search?'off':null});
 const caption=h('label',{for:id,id:id+'l',text:label+(required?' *':'')});
 const node=h('div',{class:'wsField wsPick'+(outlined?' outlined':'')+(multi?' many':'')},trigger,caption,ico('tri'));
 const pop=h('div',{class:'wsMenu',popover:'manual',role:'listbox',id:id+'p','aria-labelledby':id+'l','aria-multiselectable':multi?'true':null});
 trigger.setAttribute('aria-controls',id+'p');node.append(pop);
 function show(){
  const filled=multi?current.length:current!=='';node.classList.toggle('filled',!!filled||!!empty);
  if(search){trigger.value=current===''?'':text(current);return;}
  trigger.replaceChildren();
  if(multi&&!outlined)current.forEach(v=>trigger.append(h('span',{class:'wsChip',text:text(v)})));
  else trigger.append(filled?(multi?current.map(text).join(', '):text(current)):h('em',{text:empty}));
  trigger.setAttribute('aria-label',label+(filled?': '+(multi?current.map(text).join(', '):text(current)):''));
 }
 function paint(filter=''){
  const q=filter.toLowerCase(),shown=list.filter(o=>!q||o[1].toLowerCase().includes(q));active=-1;
  pop.replaceChildren(...shown.map(([v,t],i)=>h('div',{role:'option',id:id+'o'+i,'aria-selected':String(multi?current.includes(v):v===current),onpointerdown:e=>e.preventDefault(),onclick:()=>choose(v)},outlined&&multi&&h('span',{class:'wsTick'}),t)));
  if(!shown.length)pop.append(h('p',{text:none||'No options'}));
 }
 function place(){
  const r=node.getBoundingClientRect(),height=Math.min(pop.scrollHeight,320),below=innerHeight-r.bottom,above=below<height&&r.top>below;
  Object.assign(pop.style,{left:r.left+'px',width:r.width+'px',maxHeight:Math.max(80,Math.min(320,(above?r.top:below)-12))+'px'});
  pop.style.top=(above?Math.max(8,r.top-pop.offsetHeight):r.bottom)+'px';
 }
 function open(){
  if(trigger.disabled||pop.matches(':popover-open'))return;
  paint();pop.showPopover();place();
  trigger.setAttribute('aria-expanded','true');node.classList.add('open');
  addEventListener('pointerdown',outside,true);addEventListener('scroll',scrolled,true);
 }
 function close(){
  if(!pop.matches(':popover-open'))return;pop.hidePopover();trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');node.classList.remove('open');
  removeEventListener('pointerdown',outside,true);removeEventListener('scroll',scrolled,true);show();
 }
 const outside=e=>{if(!node.contains(e.target))close();},scrolled=e=>{if(e.target!==pop)place();};
 function choose(v){
  if(multi){current=current.includes(v)?current.filter(x=>x!==v):[...current,v];const at=pop.scrollTop;paint();pop.scrollTop=at;show();}
  else{current=v;close();}
  onchange?.(current);changed(node);
 }
 function move(step){
  const items=[...pop.querySelectorAll('[role=option]')];if(!items.length)return;
  active=(active+step+items.length)%items.length;items.forEach((n,i)=>n.classList.toggle('active',i===active));
  items[active].scrollIntoView({block:'nearest'});trigger.setAttribute('aria-activedescendant',items[active].id);
 }
 trigger.onclick=()=>pop.matches(':popover-open')&&!search?close():open();
 trigger.onkeydown=e=>{
  const isOpen=pop.matches(':popover-open');
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();if(!isOpen)open();move(e.key==='ArrowDown'?1:-1);}
  else if(isOpen&&(e.key==='Enter'||(e.key===' '&&!search))){e.preventDefault();pop.querySelectorAll('[role=option]')[active]?.click();}
  else if(isOpen&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}
  else if(e.key==='Tab')close();
 };
 if(search)trigger.oninput=()=>{const q=trigger.value;open();paint(q);place();if(!q&&current!==''){current='';onchange?.('');changed(node);node.classList.remove('filled');}};
 trigger.addEventListener('blur',()=>setTimeout(()=>{if(!node.contains(document.activeElement))close();},120));
 show();
 return Object.assign(node,{read:()=>current,set:v=>{current=multi?[...(v||[])]:v??'';show();},ok:()=>!required||(multi?current.length>0:current!==''),options:o=>{list=o.map(x=>Array.isArray(x)?x:[x,x]);show();},enable:on=>{trigger.disabled=!on;}});
}
function choices({label,options,value='',onchange,disabled,required,hideLabel,column}){
 const name=uid();let current=value;
 const node=h('fieldset',{class:'wsChoices'+(column?' column':''),disabled},h('legend',{class:hideLabel?'visually-hidden':null,text:label+(required?' *':'')}),options.map(o=>{const [v,t]=Array.isArray(o)?o:[o,o];return h('label',{},h('input',{type:'radio',name,value:v,checked:v===value,onchange:()=>{current=v;onchange?.(v);changed(node);}}),t);}));
 return Object.assign(node,{read:()=>current,ok:()=>!required||!!current});
}
function tick(label,checked,onchange,disabled){
 const box=h('input',{type:'checkbox',checked:!!checked,disabled});box.checked=!!checked;box.onchange=()=>{onchange?.(box.checked);changed(node);};
 const node=h('label',{class:'wsTickRow'},box,label);return Object.assign(node,{read:()=>box.checked});
}
function toggle(label,checked,onchange,disabled){const n=tick(label,checked,onchange,disabled);n.className='wsSwitch';return n;}
/* Keeps a save button gray until every required control has a value. */
function gate(button,scope,controls){
 const check=()=>{button.disabled=!controls().every(c=>!c.ok||c.ok());};
 scope.addEventListener('wschange',check);check();return check;
}
const card=(title,...kids)=>h('section',{class:'wsCard'},title&&h('h3',{text:title}),...kids);
const row=(...kids)=>h('div',{class:'wsPair'},...kids);
const right=(...kids)=>h('div',{class:'wsRight'},...kids);
const steps=(names,at,go)=>h('nav',{class:'wsSteps','aria-label':'Steps'},names.map((n,i)=>h('button',{type:'button','aria-current':i===at?'step':null,onclick:()=>go(i)},h('b',{text:i+1}),n)));
const dropzone=(label,accept,onfile,disabled)=>{const file=h('input',{type:'file',accept,'aria-label':label,disabled});file.onchange=()=>{const f=file.files[0];if(f)onfile(f);file.value='';};
 const zone=h('label',{class:'wsDrop'},file,ico('file',32),label);zone.ondragover=e=>e.preventDefault();zone.ondrop=e=>{e.preventDefault();if(!disabled&&e.dataTransfer.files[0])onfile(e.dataTransfer.files[0]);};return zone;};

/* ---------- Pages, pop-ups and tables ---------- */
const main=()=>document.getElementById('exMain');
let backAction=null;
const topbar=document.querySelector('#explore .exTop');
const backButton=h('button',{type:'button',class:'wsBack',hidden:true,onclick:()=>backAction?.()},ico('left',20),'Back');
function setBack(fn){backAction=fn||null;backButton.hidden=!fn;topbar.classList.toggle('withBack',!!fn);}
function page(title,back,{wide,plain,actions}={}){
 const host=main();host.classList.remove('dashboardView');setBack(back);
 const box=h('div',{class:'wsPage'+(wide?' wide':'')},h('div',{class:'wsHead'},h('h2',{class:plain?'plain':'',text:title,tabindex:'-1'}),actions));
 host.replaceChildren(box);host.scrollTop=0;box.querySelector('h2').focus({preventScroll:true});return box;
}
function popup(title,{size='',back}={}){
 const {dialog,body}=tourDialog(title);dialog.classList.add('wsWindow');if(size)dialog.classList.add(size);
 if(back){const b=iconBtn('Back','left',()=>{dialog.close();back();},'wsPopBack');dialog.querySelector('.sampleBar').prepend(b);}
 dialog.showModal();return {dialog,body};
}
const openTop=()=>[...document.querySelectorAll('#sandbox dialog.wsWindow[open]')].pop();
function table({cols,rows,search,label,empty='Nothing here yet.'}){
 let pageNo=0,size=10,q='';
 const body=h('tbody'),range=h('span'),prev=iconBtn('Go to previous page','left',()=>{pageNo--;draw();}),next=iconBtn('Go to next page','right',()=>{pageNo++;draw();});
 const per=h('select',{'aria-label':'Rows per page',onchange:()=>{size=Number(per.value);pageNo=0;draw();}},[5,10,25].map(n=>h('option',{value:n,text:n})));per.value='10';
 const grid=h('table',{'aria-label':label},h('thead',{},h('tr',{},cols.map(c=>h('th',{scope:'col',text:c})))),body);
 const none=h('p',{class:'wsNone',text:empty}),foot=h('div',{class:'wsPager'},'Rows per page:',per,range,prev,next),wrap=h('div',{class:'wsTable'},grid,none,foot);
 function draw(){
  const all=rows.filter(r=>!q||r.cells.map(c=>c?.textContent??c??'').join(' ').toLowerCase().includes(q));
  pageNo=Math.max(0,Math.min(pageNo,Math.ceil(all.length/size)-1));const from=pageNo*size,shown=all.slice(from,from+size);
  body.replaceChildren(...shown.map(r=>{
   const tr=h('tr',{class:r.open?'opens':null},r.cells.map((c,i)=>h('td',{},i===0&&r.open?h('button',{type:'button',class:'wsCell',onclick:r.open,text:c??''}):c??'')));
   if(r.open)tr.onclick=e=>{if(!e.target.closest('button'))r.open();};return tr;
  }));
  range.textContent=(all.length?from+1:0)+'–'+(from+shown.length)+' of '+all.length;prev.disabled=!pageNo;next.disabled=from+size>=all.length;
  none.hidden=!!all.length;none.textContent=q&&rows.length?'No matches for “'+search.value.trim()+'”.':empty;grid.hidden=foot.hidden=!all.length;
 }
 draw();
 if(search)search.oninput=()=>{q=search.value.trim().toLowerCase();pageNo=0;draw();};
 return wrap;
}
const searchBox=placeholder=>{const field=h('input',{type:'search',placeholder,'aria-label':placeholder});return [h('div',{class:'wsSearch'},ico('search'),field),field];};
function listPage(title,placeholder,cols,rows,action,{extra,above}={}){
 setBack(null);const [box,field]=searchBox(placeholder);
 main().replaceChildren(h('div',{class:'wsList'},h('div',{class:'wsToolbar'},h('h2',{text:title}),extra,h('span',{class:'gap'}),box,action),above,table({cols,rows,search:field,label:title})));
}
const longDate=iso=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});
const nowDate=()=>new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});
const hash=v=>'# '+String(v).replace(/^#\s*/,'');
function confirmBox(message,yes){
 const {dialog,body}=popup('Confirm Deletion',{size:'small'});
 body.append(h('p',{text:message}),right(btn('No',()=>dialog.close(),'text'),btn('Yes',()=>{dialog.close();yes();},'text')));
}
function toast(message){const n=h('p',{class:'wsToast',role:'status',text:message});(openTop()||document.getElementById('sandbox')).append(n);setTimeout(()=>n.remove(),4200);}

/* ---------- Option lists, in the order the software shows them ---------- */
const TYPES=['Full shift','Excursion','Short Term','Grab sample'];
const NA=['','N/A'],resp=['Quarter Mask air purifying respirator','Half mask air purifying respirator','Full Facepiece air purifying respirator','Half mask powered air purifying respirator','Full Facepiece powered air purifying respirator','Loose-Fitting Facepiece powered air purifying respirator','Half mask supplied air respirator (demand mode)','Full Facepiece supplied air respirator (demand mode)','Half mask supplied air respirator (continuous flow mode, pressure-demand, or other positive pressure mode)','Full Facepiece supplied air respirator (continuous flow mode, pressure-demand, or other positive pressure mode)','Loose-fitting facepiece supplied air respirator (continuous flow mode)','Half mask self-contained breathing apparatus (demand mode)','Full Facepiece self-contained breathing apparatus (demand mode)','Full Facepiece self-contained breathing apparatus (continuous flow mode, pressure-demand, or other positive pressure mode)','Filtering Face Piece','Helmet/Hood powered air purifying respirator','Helmet/Hood supplied air respirator (continuous flow mode)','Helmet/Hood self-contained breathing apparatus (demand mode)','Helmet/Hood self-contained breathing apparatus (continuous flow mode, pressure-demand, or other positive pressure mode)'];
const ENV=[
 ['work','Work environment (if applicable)',[...NA,'Other','Shop/fabrication area','Spark enclosure','Open area','Confined space','Indoors']],
 ['vent','Ventilation (if applicable)',['No ventilation','Natural','Local exhaust','Mechanically-confirmed (> 2000 cfm/welder)','Mechanically-unconfirmed']],
 ['weld','Welding process (if applicable)',[...NA,'GTAW (TIG)','GMAW (MIG)','FCAW (flux-core)','SMAW (stick)','Arc gouging','Oxi cutting']],
 ['metal','Metal welded',[...NA,'Carbon steel','Stainless steel (<17% chromium-content)','Stainless steel (>/=17% chromium-content)','Galvanized','Aluminium']],
 ['electrode','Electrode (for welding)',null],
 ['cond','Sample Condition (based on the subjects opinion)',['Minimum (Normal Operations)','Average (Normal Operations)','Maximum (Normal Operations)','Upset or Abnormal','Shutdown','Startup','Turnaround or Infrequent Maintenance']],
 ['unusual','Unusual condition (if applicable)',['N/A','Chemical leak/release','Welding/grinding/cutting','Line/system entry']],
 ['control','Exposure control (if applicable)',[...NA,'Other']]
];
const OFF='None observed';
const PPE=[
 ['clothing','Clothing',[OFF,'N/A','Chemical Apron','Chemical Suit','Disposable Suit','Flame Resistant Clothing (FRC)','Lab Coat','Street Clothing','Work Uniform']],
 ['respirator','Respirator',[OFF,'N/A',...resp]],
 ['gloves','Gloves',[OFF,'N/A','Heavy Duty Chemical Gloves','Leather/Cloth/Cut Resistant Gloves','Nitrile/Latex/Rubber Gloves','Chemical Gloves']],
 ['boots','Boots',[OFF,'Steel Toe Rubber Boots','Composite Boots','Chemical Boots','Steel Toe Boots']],
 ['eyes','Eye wear',[OFF,'N/A','Safety Glasses with Side Shields','Goggles','Face shield and safety glasses','Safety Glasses']],
 ['hearing','Hearing protection category',[OFF,'N/A','Slow-Recovery Formable Earplugs','Earmuffs','Custom Fit Earplugs','All Other Earplugs']],
 ['nrr','Noise reduction rating (dB)',null],
 ['head','Head protection',[OFF,'N/A',...resp.slice(15),'Hard Hat','Hard Hat/Face shield','Welding Hood']]
];
const WIND=['Calm',...[['N','S'],['NNE','SSW'],['NE','SW'],['ENE','WSW'],['E','W'],['ESE','WNW'],['SE','NW'],['SSE','NNW'],['S','N'],['SSW','NNE'],['SW','NE'],['WSW','ENE'],['W','E'],['WNW','ESE'],['NW','SE'],['NNW','SSE']].map(([a,b])=>'From '+a+' to '+b)];
const UNITS=['ppm','ppb','mg/m3','µg/m3','f/cc','s/mm2'],MASS=['ug','mg','fibers'];
const AGENCIES=['ACGIH','ACGIH Calculated','DFG','EPA','MSHA','NIOSH','OARS','OSHA','TNOSHA'];

/* Limit tables as listed in the software. Values read "hazard|limit|unit". ACGIH, DFG and OARS values are licensed, so only their titles are shown. */
const LIMITS={"OSHA":{"Action Level TWA":"1,3-Butadiene|0.5|ppm~Acrylonitrile|1|ppm~Benzene|0.5|ppm~Beryllium|0.1|µg/m3~Cadmium|0.0025|mg/m3~Formaldehyde|0.5|ppm~Hexavalent Chromium|2.5|µg/m3~Lead|0.03|mg/m3~Respirable Crystalline Silica|25|µg/m3","Excursion":"Asbestos|1|f/cc","Grab Sample":"","PEL TWA":"1,1,2-Trichloroethane|10|ppm~1,3-Butadiene|1|ppm~Acetic Acid|10|ppm~Acetone|1000|ppm~Acrylonitrile|2|ppm~Aluminum|5|mg/m3~Ammonia|50|ppm~Antimony|0.5|mg/m3~Arsenic|0.5|mg/m3~Asbestos|0.1|f/cc~Benzene|1|ppm~Beryllium|0.2|µg/m3~Bromide (Br-)|0.7|mg/m3~Cadmium|0.005|mg/m3~Carbon black|3.5|mg/m3~Carbon disulfide|20|ppm~Carbon Monoxide|50|ppm~Chlorobenzene|75|ppm~Chromium III|0.5|mg/m3~Coal dust, Bituminous or Lignite|2.4|mg/m3~Coal tar pitch volatiles|0.2|mg/m3~Cobalt|0.1|mg/m3~Copper|0.1|mg/m3~Copper, Fume|0.1|mg/m3~Cresol, all isomers|5|ppm~Cumene|50|ppm~Cyclohexane|300|ppm~Cyclohexanone|50|ppm~Cyclohexene|300|ppm~Diethylamine|25|ppm~Ethylbenzene|100|ppm~Formaldehyde|0.75|ppm~Heptane|500|ppm~Hexavalent Chromium|5|µg/m3~Hydrogen fluoride|3|ppm~Hydrogen Sulfide|10|ppm~Iron Oxide|10|mg/m3~Lead|0.05|mg/m3~Methyl chloroform|350|ppm~Methyl Ethyl Ketone|200|ppm~Methyl Isobutyl Ketone|100|ppm~Methyl Methacrylate|100|ppm~Molybdenum|5|mg/m3~n-Butyl acrylate|150|ppm~n-Hexane|500|ppm~Naphthalene|10|ppm~Nickel|1|mg/m3~Nitric Acid|2|ppm~Nitric Oxide|25|ppm~p-Dichlorobenzene|75|ppm~Pentane|1000|ppm~Petroleum Distillates (Naphtha, Rubber Solvent)|500|ug~Phenol|5|ppm~Pyridine|5|ppm~Respirable Crystalline Silica|50|µg/m3~Respirable Dust|5|mg/m3~Sodium Hydroxide|2|mg/m3~Stoddard solvent|500|ppm~Styrene|100|ppm~Sulfur Dioxide|5|ppm~Sulfuric Acid|1|mg/m3~Tetrachloroethylene|100|ppm~Tetrahydrofuran|200|ppm~Titanium Dioxide|15|mg/m3~Toluene|200|ppm~Total Dust|15|mg/m3~Xylenes|100|ppm~Zinc Oxide|5|mg/m3","STEL":"1,1,2-Trichloroethane|50|ppm~1,3-Butadiene|5|ppm~Acrylonitrile|10|ppm~Benzene|5|ppm~Beryllium|2|µg/m3~Carbon disulfide|20|ppm~Chlorine|1|ppm~Chloroform|50|ppm~Ethanol|1000|ppm~Formaldehyde|2|ppm~Hydrogen Chloride|5|ppm~Hydrogen Sulfide|20|ppm~Manganese|5|mg/m3~o-Dichlorobenzene|50|ppm~Styrene|200|ppm~Tetrachloroethylene|200|ppm~Tetrahydrofuran|250|ppm~Toluene|300|ppm~Vanadium|0.5|mg/m3~Xylenes|150|ppm"},"MSHA":{"PEL":"Asbestos|0.1|f/cc~Diesel Particulate Matter (as Elemental Carbon)|160|µg/m3~Respirable Crystalline Silica|100|µg/m3~Respirable Dust|5|mg/m3~Total Dust|15|mg/m3"},"NIOSH":{"Ceiling":"Carbon Monoxide|200|ppm","REL TWA":"1,2,3-Trimethylbenzene|25|ppm~1,2,4-Trimethylbenzene|25|ppm~1,3,5-Trimethylbenzene|25|ppm~Acetone|250|ppm~Benzene|0.1|ppm~Carbon black|3.5|mg/m3~Carbon Monoxide|35|ppm~Cumene|50|ppm~Ethanol|1000|ppm~Manganese|1|mg/m3~Methyl diethanolamine (MDEA)|0.1|ppm~Nitric Oxide|25|ppm~Sulfur Dioxide|2|ppm","STEL":"Benzene|1|ppm~Carbon Monoxide|200|ppm~Cobalt|20|mg/m3~Dodecyl mercaptan|500|ppb~Ethylbenzene|125|ppm~Heptane|440|ppm~Manganese|3|mg/m3~Methyl diethanolamine (MDEA)|1|ppm~n-Butyl acrylate|200|ppm~Naphthalene|15|ppm~Nitrogen Dioxide|1|ppm~Pentane|610|ppm~Phenol|15.6|ppm~Toluene|150|ppm"},"TNOSHA":{"PEL":"Acetone|750|ppm~Carbon Monoxide|35|ppm~Cumene|50|ppm~Diethylamine|10|ppm~Ethylbenzene|100|ppm~Heptane|400|ppm~Hydrogen Sulfide|10|ppm~Isopropyl Alcohol|400|ppm~n-Hexane|50|ppm~p-Dichlorobenzene|75|ppm~Sulfur Dioxide|2|ppm~Toluene|100|ppm~Xylenes|100|ppm","STEL":"Acetone|1000|ppm~Carbon Monoxide|200|ppm~Diethylamine|25|ppm~Ethylbenzene|125|ppm~Heptane|500|ppm~Hydrogen Sulfide|15|ppm~Isopropyl Alcohol|500|ppm~p-Dichlorobenzene|110|ppm~Sulfur Dioxide|5|ppm~Toluene|150|ppm~Xylenes|150|ppm"}};
const limitRows=(agency,title)=>(LIMITS[agency]?.[title]||'').split('~').filter(Boolean).map(x=>{const [n,v,u]=x.split('|');return [n,Number(v),u];});
const limitOf=(title,name)=>limitRows('OSHA',title).find(([n])=>n===name);
/* hazard: CAS number, limit, action level, unit, analytical method, molecular weight */
const HAZ={
 '1,3-Butadiene':['106-99-0',1,.5,'ppm','OSHA 56',54.09],Acrylonitrile:['107-13-1',2,1,'ppm','OSHA 37',53.06],Asbestos:['1332-21-4',.1,null,'f/cc','NIOSH 7400'],
 Benzene:['71-43-2',1,.5,'ppm','NIOSH 1501',78.11],Beryllium:['7440-41-7',.2,.1,'µg/m3','OSHA Method 1023'],Cadmium:['7440-43-9',.005,.0025,'mg/m3','NIOSH 7300'],
 'Carbon Monoxide':['630-08-0',50,null,'ppm','Direct reading'],Formaldehyde:['50-00-0',.75,.5,'ppm','NIOSH 2016',30.03],'Hexavalent Chromium':['18540-29-9',5,2.5,'µg/m3','OSHA ID-215'],
 'Isopropyl Alcohol':['67-63-0',400,null,'ppm','NIOSH 1400',60.1],Lead:['7439-92-1',.05,.03,'mg/m3','NIOSH 7300'],Manganese:['7439-96-5',5,null,'mg/m3','NIOSH 7300'],
 'Noise Dose':['',90,85,'dBA','OSHA'],'Respirable Crystalline Silica':['7631-86-9',50,25,'µg/m3','NIOSH 7500'],
 '1,1,1,2-Tetrachloro-2,2-difluoroethane':['76-11-9',500,null,'ppm','TBD',203.8]
};
for(const x of "1,1,1,2-Tetrachloro-2,2-difluoroethane|76-11-9~1,1,1,3,3-pentachloropropane (5CP)|23153-23-3~1,1,2,2-Tetrabromoethane|79-27-6~1,1,2,2-Tetrachloroethane|79-34-5~1,1,2,3-Tetrachloropropene (4CPE)|10436-39-2~1,1,2-Trichloro-1,2,2-trifluoroethane|76-13-1~1,1-Dichloro-1-nitroethane|594-72-9~1,1-Dichloroethane|75-34-3~1,2,3-Trimethylbenzene|526-73-8~1,2,4-Trichlorobenzene|120-82-1~1,2,4-Trimethylbenzene|95-63-6~1,2-Dichloroethylene|156-59-2; 156-60-5; 540-59-0~1,3,5-Trimethylbenzene|108-67-8~1,3-Butadiene|106-99-0~1-Hexene|592-41-6~1-Methylnaphthalene|90-12-0~2,4-Toluene diisocyanate|584-84-9~2,6-Toluene diisocyanate|91-08-7~2-Methylcyclopentadienyl manganese tricarbonyl|12108-13-3~2-N-Dibutylaminoethanol|102-81-8~4-Vinyl cyclohexene|100-40-3~Acenaphthene|83-32-9~acenaphthylene|208-96-8~Acetaldehyde|75-07-0~Acetic Acid|64-19-7~Acetone|67-64-1~Acetonitrile|75-05-8~Acetylsalicylic acid (Aspirin)|50-78-2~Acrylamide|79-06-1~Acrylonitrile|107-13-1~Allyl alcohol|107-18-6~Allyl chloride|107-05-1~Aluminum|7429-90-5~Ammonia|7664-41-7~Anthracene|120-12-7~Antimony|7440-36-0~Antimony trioxide|1309-64-4~Argon|7440-37-1~Arsenic|7440-38-2~Asbestos|1332-21-4~Asphalt (Bitumen) fumes as benzene-soluble aerosol (1999)|8052-42-4~Barium|7440-39-3~Benz(a)anthracene|56-55-3~Benzene|71-43-2~Benzo(a)pyrene|50-32-8~Benzo(b)fluoranthene|205-99-2~Benzo(ghi)perylene|191-24-2~Benzo(k)fluoranthene|207-08-9~Beryllium|7440-41-7~Bisphenol A|80-05-7~Bromide (Br-)|24959-67-9~Butane|75-28-5; 106-97-8~Butylated hydroxytoluene|128-37-0~Butylene|25167-67-3~Butylene Glycol|107-88-0~Cadmium|7440-43-9~Carbon black|1333-86-4~Carbon Dioxide|124-38-9~Carbon disulfide|75-15-0~Carbon Monoxide|630-08-0~Carbon tetrachloride|56-23-5~Chlorine|7782-50-5~Chlorobenzene|108-90-7~Chloroform|67-66-3~Chromium III|7440-47-3~Chromium, Hexavalent chromium compounds, as Cr(VI) Water-soluble compounds|7440-47-3~Chrysene|218-01-9~Citric Acid|77-92-9~Coal dust, Bituminous or Lignite|308062-82-0~Coal tar pitch volatiles|65996-93-2~Cobalt|7440-48-4~Copper|7440-50-8~Copper, Dusts and mists|7440-50-8~Copper, Fume|7440-50-8~Cristobalite, Crystalline Silica|14464-46-1~Cumene|98-82-8~Cyclohexane|110-82-7~Dibenz(a,h)anthracene|53-70-3~Dibutyl Ether|142-96-1~Dichloromethane|75-09-2~Dicyclopentadiene|77-73-6~Diesel fuel|68334-30-5; 68476-30-2; 68476-31-3; 68476-34-6~Diesel Particulate Matter (as Elemental Carbon)|7440-44-0~Diethanolamine|111-42-2~Diethylamine|109-89-7~Diethylene Glycol|111-46-6~Diethylene glycol monobutyl ether|112-34-5~Dimethyl disulfide|624-92-0~Dimethyl sulfate|77-78-1~Dimethyl sulfide|75-18-3~Dimethylamine|124-40-3~Dodecyl mercaptan|112-55-0~Epichlorohydrin|106-89-8~Ethanol|64-17-5~Ethyl acetate|141-78-6~Ethyl chloride|75-00-3~Ethylbenzene|100-41-4~Ethylene dichloride|107-06-2~Ethylene Glycol|107-21-1~Ethylene oxide|75-21-8~Ethylenediamine|107-15-3~Fluoranthene|206-44-0~Fluorene|86-73-7~Formaldehyde|50-00-0~Heptane|108-08-7; 142-82-5; 565-59-3;589-34-4; 590-35-2; 591-76-4~Hexachlorobenzene|118-74-1~Hexachlorobutadiene|87-68-3~Hexachloroethane|67-72-1~Hexavalent Chromium|18540-29-9~Histoplasma Capsulatum~Hydrogen Chloride|7647-01-0~Hydrogen fluoride|7664-39-3~Hydrogen Sulfide|7783-06-4~Indeno(1,2,3-cd)pyrene|193-39-5~Iodine|7553-56-2~Iron Oxide|1309-37-1~Isoprene|78-79-5~Isopropyl Alcohol|67-63-0~Lead|7439-92-1~Maleic anhydride|108-31-6~Manganese|7439-96-5~Mercury|7439-97-6~Methane|74-82-8~Methanol|67-56-1~Methyl chloride|74-87-3~Methyl diethanolamine (MDEA)|105-59-9~Methyl Ethyl Ketone|78-93-3~Methyl Isobutyl Ketone|108-10-1~Methyl Methacrylate|80-62-6~Methyl n-Amyl Ketone|110-43-0~Methylene Bisphenyl Isocyanate|101-68-8~Mineral oil, excluding metal working fluids,  Poorly and mildly refine~Mineral oil, excluding metal working fluids, Pure, highly and severely refine~Molybdenum|7439-98-7~Molybdenum, metallic|7439-98-7~n-Butyl Acetate|123-86-4~n-Butyl acrylate|141-32-2~n-Hexane|110-54-3~Naphthalene|91-20-3~Nickel|7440-02-0~Nitric Acid|7697-37-2~Nitric Oxide|10102-43-9~Nitrogen Dioxide|10102-44-0~Noise Dose~Nonane|111-84-2~o-Dichlorobenzene|95-50-1~Octane|111-65-9~Oxygen|7782-44-7~p-Dichlorobenzene|106-46-7~PAH - Benzo(a)pyrene|50-32-8~Pentane|78-78-4; 109-66-0; 463-82-1~Petroleum Distillates (Naphtha, Rubber Solvent)|8002-05-09~Phenanthrene|85-01-8~Phenol|108-95-2~Phosgene|75-44-5~Phosphoric Acid|7664-38-2~Polyethylene Glycol|25322-68-3~Propylene Glycol|57-55-6~Pyrene|129-00-0~Pyridine|110-86-1~Quartz, Crystalline Silica|14808-60-7~Respirable Crystalline Silica|7631-86-9~Respirable Dust~Respirable Dust: Particles (insoluble or poorly soluble) not otherwise:~Selenium|7782-49-2~Silica, crystalline — a-quartz|1317-95-9; 14808-60-7~Silver and compounds: Metal, dust and fume 0|7440-22-4~Sodium Bisulfite|7631-90-5~Sodium Hydroxide|1310-73-2~Sodium hypochlorite (as Chlorine)|7681-52-9~Stoddard solvent|8052-41-3~Styrene|100-42-5~Sulfur Dioxide|7446-09-5~Sulfuric Acid|7664-93-9~Talc, Containing asbestos fibers|14807-96-6~Talc, Containing no asbestos fibers|14807-96-6~Tetrachloroethylene|127-18-4~Tetrahydrofuran|109-99-9~Titanium Dioxide|13463-67-7~Toluene|108-88-3~Total Dust~Total Dust: Particles (insoluble or poorly soluble) not otherwise:~Total Hydrocarbons~Trichloroethylene|79-01-6~Tridymite, Crystalline Silica|15468-32-3~Triethylamine|121-44-8~Triethylene Glycol|112-27-6~Trimethylbenzene|25551-13-7~Urea|57-13-6~Vanadium|1314-62-1~Vinyl acetate|108-05-4~Vinyl chloride|75-01-4~Xylenes|1330-20-7~Zinc Oxide|1314-13-2~Zirconium|7440-67-7".split('~')){
 const [n,cas='']=x.split('|'),pel=limitOf('PEL TWA',n),al=limitOf('Action Level TWA',n);
 HAZ[n]||=[cas,pel?.[1]??null,al?.[1]??null,pel?.[2]||'ppm',''];
}
for(const [n,x] of Object.entries(DEMO.hazards))if(HAZ[n]&&n!=='Noise Dose'){HAZ[n][4]||=x[5];HAZ[n][5]||=x[6];}
const hazardName=n=>HAZ[n]?.[0]?n+' - # '+HAZ[n][0]:n;
const hazardOptions=()=>Object.keys(HAZ).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(n=>[n,hazardName(n)]);

/* ---------- Saved equipment and OEL entries ---------- */
const STORE='myih-demo-equipment-v3';
const own={media:MOCK.media.map(r=>r[0]),instruments:MOCK.instruments.map(([name,recent],i)=>({name,recent,use:/noise|sound/i.test(name)?'Noise':'Chemical/Dust/Fiber/Fume',serials:DEMO.serials[name]||['INS-'+(101+i)]})),
 calibration:MOCK.calibration.map(([name,recent],i)=>({name,recent,serials:['CAL-'+(101+i)]})),
 oel:[
  {name:"ACGIH",statutory:false,titles:["Excursion Limit", "Grab", "STEL", "TLV Action Level TWA", "TLV TWA"],kinds:["Excursion", "Grab sample", "Short term", "Action level", "Full shift"]},
  {name:"ACGIH Calculated",statutory:false,titles:["---", "---", "---", "---", "Peak"],kinds:["Full shift", "Short term", "Excursion", "Grab sample", "Action level"]},
  {name:"DFG",statutory:false,titles:["MAK AL", "MAK Exc", "MAK TEL/Ceiling/Peak", "MAK TWA", "MAK rab"],kinds:["Action level", "Excursion", "Short term", "Full shift", "Grab sample"]},
  {name:"EPA",statutory:false,titles:["-", "-", "-", "ECEL/NCEL STEL", "ECEL/NCEL TWA"],kinds:["Excursion", "Grab sample", "Action level", "Short term", "Full shift"]},
  {name:"MSHA",statutory:true,titles:["Action Level", "Excursion", "Grab", "PEL", "STEL"],kinds:["Action level", "Excursion", "Grab sample", "Full shift", "Short term"]},
  {name:"NIOSH",statutory:false,titles:["Ceiling", "Excursion", "REL Action Level TWA", "REL TWA", "STEL"],kinds:["Short term", "Excursion", "Action level", "Full shift", "Grab sample"]},
  {name:"OARS",statutory:false,titles:["-", "-", "-", "WEEL STEL/Ceiling", "WEEL TWA"],kinds:["Excursion", "Grab sample", "Action level", "Short term", "Full shift"]},
  {name:"OSHA",statutory:true,titles:["Action Level TWA", "Excursion", "Grab Sample", "PEL TWA", "STEL"],kinds:["Action level", "Excursion", "Grab sample", "Full shift", "Short term"]},
  {name:"TNOSHA",statutory:true,titles:["PEL", "STEL", "action level", "excursion", "grab"],kinds:["Full shift", "Short term", "Action level", "Excursion", "Grab sample"]}],
 noise:[{name:'OSHA HCP',values:[85,85,85,85]}]};
try{Object.assign(own,JSON.parse(sessionStorage.getItem(STORE))||{});}catch{}
const keep=()=>{try{sessionStorage.setItem(STORE,JSON.stringify(own));}catch{}};
const agencyNames=()=>own.oel.map(a=>a.name);

/* ---------- Dashboard ---------- */
const BAND=['> 100% of OEL','50% - 100% of OEL','10% - 50% of OEL','1% - 10% of OEL','< 1% of OEL'];
const typeOf=v=>{const t=String(v).toLowerCase();return TYPES.find(x=>x.toLowerCase()===t)||v;};
function dashboard(){
 setBack(null);const host=main();host.classList.remove('dashboardView');
 const now=new Date().toISOString().slice(0,10),state={start:'2026-01-01',end:now>'2026-12-31'?now:'2026-12-31',clients:[],hazard:'Benzene',from:'2026-01-01',to:now>'2026-12-31'?now:'2026-12-31',only:[],types:[]};
 const date=(label,key,redraw)=>{const id=uid(),el=h('input',{type:'date',id,onchange:()=>{state[key]=el.value;redraw();}});el.value=state[key];return h('div',{class:'wsField outlined fixed'},el,h('label',{for:id,text:label}));};
 const inRange=(r,a,b)=>{const d=portal.isoDate(r.date);return r.category!==null&&r.category!==undefined&&(!a||d>=a)&&(!b||d<=b);};
 const legend=()=>h('div',{class:'wsLegend'},BAND.map((t,i)=>h('span',{},h('i',{style:'background:'+CAT[i][1]}),t)));
 function bars(target,axis){
  const hits=records.filter(r=>inRange(r,state.start,state.end)&&(!state.clients.length||state.clients.includes(r.client)));
  const names=[...new Set(hits.map(r=>r.client))].sort(),data=names.map(n=>BAND.map((_,i)=>hits.filter(r=>r.client===n&&r.category===i).length)),max=Math.max(1,...data.map(d=>d.reduce((a,b)=>a+b,0)));
  target.replaceChildren(...names.map((n,k)=>{
   const total=data[k].reduce((a,b)=>a+b,0);
   return h('div',{class:'hbarRow'},h('div',{class:'hbarLabel',text:n}),h('div',{class:'hbarArea'},h('div',{class:'hbarTrack',style:'width:'+total/max*100+'%'},data[k].map((c,i)=>{
    if(!c)return null;
    const seg=h('button',{type:'button',class:'hseg','aria-label':n+', '+BAND[i]+', '+c+' samples',style:'background:'+CAT[i][1]+';flex:'+c,text:c});
    seg.onmousemove=e=>{const t=tipEl();t.replaceChildren(h('b',{class:'wsTipHead',text:n}),...BAND.map((b,j)=>h('div',{class:'r'},h('span',{},h('i',{style:'background:'+CAT[j][1]}),b),h('b',{text:data[k][j]}))));(openTop()||document.body).append(t);posTip(t,e);};
    seg.onmouseleave=hideTip;seg.onclick=()=>{hideTip();document.querySelector('.wsChartWindow[open]')?.close();samplesWindow(hits.filter(r=>r.client===n&&r.category===i));};return seg;
   }))));
  }));
  if(!names.length)target.append(h('p',{class:'wsNone',text:'No samples in this date range. Widen the dates to see more.'}));
  const gap=Math.max(1,Math.ceil(max/14));axis.replaceChildren(...(names.length?Array.from({length:Math.floor(max/gap)+1},(_,i)=>h('span',{style:'left:'+i*gap/max*100+'%',text:i*gap})):[]));
 }
 const chart=h('div',{class:'hdash',id:'hdash'}),axis=h('div',{class:'wsAxis'});
 const draw=()=>bars(chart,axis);
 function enlarge(){
  const {dialog,body}=popup('Total # of samples collected by % of OEL category',{size:'wsChartWindow'});
  const big=h('div',{class:'hdash'}),scale=h('div',{class:'wsAxis'}),redraw=()=>{bars(big,scale);draw();};
  body.append(h('div',{class:'wsDates'},date('Start date','start',redraw),date('End date','end',redraw),h('span',{class:'gap'}),iconBtn('Exit full screen','shrink',()=>dialog.close())),legend(),big,scale);bars(big,scale);
 }
 const donut=h('div',{class:'wsDonut'}),clientList=h('div'),results=h('section',{class:'wsCard wsResults','aria-live':'polite'});
 function detail(){
  const base=records.filter(r=>state.hazard&&r.hazard===state.hazard&&inRange(r,state.from,state.to));
  const clients=[...new Set(base.map(r=>r.client))].sort();state.only=state.only.filter(c=>clients.includes(c));
  const hits=base.filter(r=>(!state.only.length||state.only.includes(r.client))&&(!state.types.length||state.types.includes(typeOf(r.shift))));
  const flip=(key,v)=>on=>{state[key]=on?[...state[key],v]:state[key].filter(x=>x!==v);detail();};
  clientList.replaceChildren(...[h('h4',{text:'Clients'}),...(clients.length?clients.map(c=>tick(c,state.only.includes(c),flip('only',c))):[h('p',{text:'Select a sample to filter on clients'})]),
   h('h4',{text:'Sample types'}),...TYPES.map(t=>tick(t,state.types.includes(t),flip('types',t))),state.hazard==='Noise Dose'&&h('p',{class:'wsAcgih'},h('b',{text:'Note : '}),'Categorization based on ACGIH Results')].filter(Boolean));
  if(!state.hazard)donut.replaceChildren(h('p',{text:'Select a Hazard to see the results'}));
  else{
   const count=BAND.map((_,i)=>hits.filter(r=>r.category===i).length),R=118,C=2*Math.PI*R,total=hits.length,used=count.filter(Boolean).length;let off=0,arcs='';
   count.forEach((n,i)=>{if(!n)return;const len=n/total*C,seen=used>1?len-10:len;arcs+='<circle tabindex="0" role="button" aria-label="'+esc(BAND[i])+', '+n+' samples" data-band="'+i+'" cx="150" cy="150" r="'+R+'" fill="none" stroke="'+CAT[i][1]+'" stroke-width="46" stroke-dasharray="'+seen+' '+(C-seen)+'" stroke-dashoffset="'+-off+'"/>';off+=len;});
   donut.innerHTML='<svg viewBox="0 0 300 300" aria-label="Results by OEL category"><g transform="rotate(-90 150 150)">'+arcs+'</g><text x="150" y="156" text-anchor="middle">Total results: '+total+'</text></svg>';
   donut.querySelectorAll('circle').forEach(c=>{c.onclick=()=>samplesWindow(hits.filter(r=>r.category===Number(c.dataset.band)));c.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();c.onclick();}};});
  }
  const byProject=[...new Set(hits.map(r=>r.project))].map(id=>[id,hits.filter(r=>r.project===id).length]).sort((a,b)=>b[1]-a[1]);
  results.replaceChildren(h('h3',{text:'Project Overview'}),table({cols:['Results','Project'],label:'Project Overview',empty:'No items found yet.',rows:byProject.map(([id,n])=>({cells:[String(n),portal.name(id)],open:()=>expandProjectSurvey(id)}))}));
 }
 host.replaceChildren(h('div',{class:'wsList wsDash'},
  h('section',{class:'wsCard'},h('div',{class:'wsChartHead'},h('h3',{text:'Total # of samples collected by % of OEL category'}),iconBtn('Open full screen','expand',enlarge)),
   h('div',{class:'wsDates'},date('Start date','start',draw),date('End date','end',draw),h('span',{class:'gap'}),pick({label:'Select Clients',multi:true,outlined:true,options:[...new Set(records.map(r=>r.client))].sort(),onchange:v=>{state.clients=v;draw();}})),legend(),chart,axis),
  h('div',{class:'wsLower'},h('section',{class:'wsCard'},h('h3',{text:'Detail of sample scenario selected by % of OEL category'}),h('div',{class:'wsDetail'},
    h('div',{},pick({label:'Hazard',value:state.hazard,search:true,outlined:true,options:hazardOptions(),onchange:v=>{state.hazard=v;detail();}}),donut),clientList),
    h('div',{class:'wsDates two'},date('Start date','from',detail),date('End date','to',detail))),results)));
 draw();detail();
}
function samplesWindow(list){
 const {dialog,body}=popup('Samples',{size:'wide'}),[box,field]=searchBox('Search for samples');dialog.classList.add('wsSamples');
 const go=r=>()=>{dialog.close();visit(r);};
 body.append(h('div',{class:'wsRowHead'},h('h2',{text:'Samples'}),box),table({cols:['Sample ID','Hazard','Project','Go to sample'],search:field,label:'Samples',rows:list.map(r=>({cells:[r.id.replace(/^#\s*/,''),r.hazard,portal.name(r.project),iconBtn('Go to sample '+r.id,'arrow',go(r))]}))}));
}
function visit(r){const p=portal.project(r.project);if(!p)return;p.day=portal.isoDate(r.date);expandProjectSurvey(r.project);openSample(r);}

/* ---------- Lists, equipment and question groups ---------- */
const VIEW={
 dashboard,
 clients:()=>portal.directory('clients'),projects:()=>portal.directory('projects'),
 samples(){
  const rows=[...records].sort((a,b)=>portal.isoDate(b.date).localeCompare(portal.isoDate(a.date))).map(r=>({cells:[hash(r.id),r.sampler||'Sam Davidson',longDate(portal.isoDate(r.date))],open:()=>visit(r)}));
  listPage('Samples','Search on samples',['Sample ID','Sampler','Sample Date'],rows);
 },
 media(){listPage('Sample media','Search on sample media',['Name'],own.media.map((name,i)=>({cells:[name],open:()=>mediaForm(i)})),btn('New sample media',()=>mediaForm(),'','plus'));},
 instruments(){listPage('Instrument','Search Instrument',['Instrument name','Recent activity'],own.instruments.map((d,i)=>({cells:[d.name,d.recent],open:()=>device('instruments',i)})),btn('New Instrument',()=>deviceForm('instruments'),'','plus'));},
 calibration(){listPage('Calibration devices','Search calibration device',['Calibration name','Recent activity'],own.calibration.map((d,i)=>({cells:[d.name,d.recent],open:()=>device('calibration',i)})),btn('New calibration device',()=>deviceForm('calibration'),'','plus'));},
 questions(){listPage('Question groups','Search question groups',['Title','Questions','Group type'],MOCK.qgroups.map((g,i)=>({cells:[portal.group(i).name,String(portal.group(i).questions.length),g[2]?'Daily':''],open:()=>groupForm(i)})),btn('New group',()=>groupForm(),'','plus'));},
 oel:()=>oelList('chemical')
};
function mediaForm(i){
 const old=own.media[i],back=()=>showTab('media'),box=page(old?'Update '+old:'Add new Sample media',back),name=input({label:'Sample media name',value:old,required:true}),save=btn('Save sample media',()=>{
  const v=name.read();if(own.media.some((m,k)=>k!==i&&m.toLowerCase()===v.toLowerCase()))return toast('That sample media name is already in use.');
  if(old)own.media[i]=v;else own.media.push(v);keep();back();});
 const foot=h('div',{class:'wsFoot'},old?btn('Delete sample media',()=>confirmBox('Are you sure you want to delete the selected entry?',()=>{own.media.splice(i,1);keep();back();}),'danger'):h('span'),save);
 box.append(card(null,name),foot);gate(save,box,()=>[name]);
}
function device(kind,i){
 const d=own[kind][i],box=page(d.name,()=>showTab(kind),{wide:true,plain:true,actions:btn(kind==='instruments'?'Edit Instrument':'Edit calibration device',()=>deviceForm(kind,i),'','edit')});
 box.append(h('h3',{class:'wsSub',text:'Serial numbers'}),h('ul',{class:'wsSerials'},d.serials.map(s=>h('li',{text:"Serial number: '"+s+"'"}))));
}
function deviceForm(kind,i){
 const ins=kind==='instruments',old=own[kind][i],back=()=>old?device(kind,i):showTab(kind);
 const box=page(old?'Update '+old.name:ins?'Add new Instrument':'Add new calibration',back),name=input({label:ins?'Instrument name':'Calibration name',value:old?.name,required:true});
 const use=ins&&pick({label:'Instrument used to sample for',value:old?.use,options:['Chemical/Dust/Fiber/Fume','Noise'],required:true});
 let serials=(old?.serials||[]).map(v=>input({label:'Serial Number',value:v,required:true,max:80}));
 const list=h('div'),draw=()=>list.replaceChildren(...(serials.length?serials.map(s=>h('div',{class:'wsSerialRow'},s,iconBtn('Delete serial number','trash',()=>confirmBox('Are you sure you want to delete the selected entry?',()=>{serials=serials.filter(x=>x!==s);draw();check();})))):[h('p',{class:'wsNone',text:'No data'})]));
 const save=btn(ins?'Save Instrument':'Save calibration',()=>{
  const values=serials.map(s=>s.read());if(new Set(values.map(v=>v.toLowerCase())).size<values.length)return toast('Each serial number can be used once.');
  const next={...old,name:name.read(),serials:values,recent:nowDate(),...(ins?{use:use.read()}:{})};if(old)own[kind][i]=next;else own[kind].push(next);keep();old?device(kind,i):showTab(kind);});
 box.append(card(null,name,use),h('section',{class:'wsCard'},h('div',{class:'wsRowHead'},h('h3',{text:'Serial numbers'}),iconBtn('Add to Serial numbers','plus',()=>{const s=input({label:'Serial Number',required:true,max:80});serials.push(s);draw();check();s.el.focus();})),h('h4',{class:'wsColumn',text:'Serial Number'}),list),right(save));
 draw();const check=gate(save,box,()=>[name,use,...serials].filter(Boolean));
}
const QTYPE={'Free text':['Free text','Free text Question','text'],Select:['Dropdown','Select Question','list'],'Select other':['Dropdown with other','Select with other Question','listadd'],'Multi-select':['Checkboxes','Checkbox Question','check'],Radio:['Radio Choices','Radio Question','radio']};
function groupForm(index){
 const old=index===undefined?null:portal.group(index),back=()=>showTab('questions'),box=page(old?'Update '+old.name:'Create questions',back);
 box.classList.add('wsGroups');
 box.append(h('p',{text:'You can drag & drop questions types to the group you want, from the sidebar on the right.'}),h('p',{text:'For each question group, you can indicate whether it is required for all projects and if it should be repeated at every survey moment.'}));
 let groups=old?[JSON.parse(JSON.stringify(old))]:[],target=0;
 groups.forEach(g=>g.questions.forEach(q=>{if(q.type==='Checkbox'){q.type='Radio';q.options=q.options||'Yes\nNo';}}));
 const host=h('div'),save=btn(old?'Update group':'Save group',()=>{
  groups.forEach((g,k)=>{const i=old?index:MOCK.qgroups.length;const value={name:g.name.trim(),all:!!g.all,frequency:g.frequency,questions:g.questions.map(q=>({...q,text:q.text.trim(),options:(q.options||'').split('\n').map(s=>s.trim()).filter(Boolean).join('\n')}))};
   groupDrafts.set(i,value);MOCK.qgroups[i]=[esc(value.name),String(value.questions.length),!value.all&&value.frequency==='each'?'Daily':''];});
  portal.saveGroups();back();});
 const valid=()=>{save.disabled=!groups.length||!groups.every(g=>g.name.trim()&&(g.all||g.frequency)&&g.questions.every(q=>q.text.trim()&&(q.type==='Free text'||(q.options||'').split('\n').some(s=>s.trim()))));};
 function addQuestion(type,g=groups[target]){
  if(!g)return toast('Add a group first, then add questions to it.');
  g.questions.push({type,text:'',options:type==='Free text'?'':'\n'});draw();const all=host.children[groups.indexOf(g)].querySelectorAll('.wsQuestion');all[all.length-1].querySelector('input').focus();
 }
 function question(g,q){
  const opts=()=>(q.options||'').split('\n'),part=h('section',{class:'wsQuestion'},h('div',{class:'wsRowHead'},h('span',{text:QTYPE[q.type][1]}),iconBtn('Delete question','trash',()=>{g.questions=g.questions.filter(x=>x!==q);draw();})),input({label:'Whats your Question?',value:q.text,max:300,oninput:v=>{q.text=v;valid();}}));
  if(q.type!=='Free text')part.append(h('div',{class:'wsRowHead'},h('h4',{text:'What are the choices?'}),iconBtn('Add choice','plus',()=>{q.options=(q.options||'')+'\n';draw();})),h('h5',{class:'wsColumn',text:'Label'}),...opts().map((o,k)=>h('div',{class:'wsSerialRow'},input({label:'Answer '+(k+1),value:o,oninput:v=>{const list=opts();list[k]=v.replace(/\n/g,' ');q.options=list.join('\n');valid();}}),iconBtn('Delete choice','trash',()=>{q.options=opts().filter((_,j)=>j!==k).join('\n');draw();}))));
  return part;
 }
 function draw(){
  host.replaceChildren(...groups.map((g,k)=>{
   const title=h('h3',{text:g.name||'New group'}),art=h('article',{class:'wsGroup',onfocusin:()=>{target=k;}},h('header',{},title,iconBtn('Delete group','trash',()=>{if(old)return toast('Deleting a saved group is turned off in this demo.');groups=groups.filter(x=>x!==g);target=0;draw();})),
    h('div',{class:'wsGroupSet'},h('h4',{text:'Group configuration'}),input({label:'Group title',value:g.name,max:120,oninput:v=>{g.name=v;title.textContent=v||'New group';valid();}}),tick('Ask these questions across all projects, one time',g.all,v=>{g.all=v;draw();}),
     choices({label:'Ask these questions:',required:true,column:true,disabled:g.all,value:g.frequency,options:[['each','Every survey moment, per project assigned'],['once','One time, per project assigned']],onchange:v=>{g.frequency=v;valid();}})),
    ...g.questions.map(q=>question(g,q)),h('p',{class:'wsDropHere',text:'Drop your question here'}));
   art.ondragover=e=>e.preventDefault();art.ondrop=e=>{e.preventDefault();const t=e.dataTransfer.getData('text/plain');if(QTYPE[t])addQuestion(t,g);};return art;
  }));valid();
 }
 const rail=h('aside',{class:'wsRail','aria-label':'Questions'},h('div',{class:'wsRailTop'},iconBtn('Expand question types','left',e=>{const open=rail.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));})),h('h3',{text:'Questions'}),Object.entries(QTYPE).map(([type,[label,,icon]])=>h('button',{type:'button',draggable:'true',title:label,'aria-label':'Add '+label,onclick:()=>addQuestion(type),ondragstart:e=>e.dataTransfer.setData('text/plain',type)},ico('drag',16),ico(icon),h('span',{text:label}))));
 if(old)box.append(right(save),host);else box.append(right(btn('Add group',()=>{groups.push({name:'',all:false,frequency:'',questions:[]});target=groups.length-1;draw();host.lastChild.querySelector('input').focus();})),host,right(save));
 main().append(rail);draw();
}

/* ---------- OEL Table ---------- */
function oelList(kind){
 const sw=choices({label:'OEL type',hideLabel:true,value:kind,options:[['chemical','Chemical OEL'],['noise','Noise OEL']],onchange:oelList});
 const rows=kind==='chemical'?own.oel.map((a,i)=>({cells:[a.name,a.titles.slice(0,3).join(', ')+(a.titles.length>3?', +'+(a.titles.length-3)+' more':'')],open:()=>oelPage('chemical',i)})):own.noise.map((a,i)=>({cells:[a.name],open:()=>oelPage('noise',i)}));
 listPage('OEL Table','Search OEL',kind==='chemical'?['OEL Agency','Chemical Name']:['OEL Agency'],rows,btn('New OEL Agency',()=>oelForm(kind),'','plus'),{extra:btn('Import Export OEL table',()=>oelExchange(kind)),above:sw});
}
function oelPage(kind,i){
 const a=(kind==='noise'?own.noise:own.oel)[i],box=page(a.name,()=>oelList(kind),{wide:true,plain:true,actions:btn(kind==='noise'?'Edit Noise OEL':'Edit OEL',()=>oelForm(kind,i),'','edit')});
 box.append(h('p',{class:'wsType',text:'Type: '+(kind==='noise'?'Noise':'Chemical')+' OEL'}));
 if(kind==='noise'){box.append(h('table',{class:'wsPlain wsNoise'},h('thead',{},h('tr',{},['ACGIH/NIOSH','OSHA HCP','OSHA PEL','LAS MAX','UNIT'].map(t=>h('th',{text:t})))),h('tbody',{},h('tr',{},[...a.values,'dBa'].map(v=>h('td',{text:v}))))));return;}
 box.append(h('h3',{class:'wsAgency',text:'Agency types'}));
 if(['ACGIH','DFG','OARS'].includes(a.name))box.append(h('p',{class:'wsNote',text:'Limit values for '+a.name+' are licensed, so this preview shows the table titles only.'}));
 a.titles.forEach((t,k)=>{
  const rows=limitRows(a.name,t);let shown=10;
  const tb=h('tbody'),draw=()=>tb.replaceChildren(...rows.slice(0,shown).map(([n,v,u])=>h('tr',{},h('td',{text:n}),h('td',{text:v.toFixed(5)}),h('td',{text:u}))));draw();
  box.append(h('p',{class:'wsPairLine'},h('b',{text:'Title:'}),' '+t),h('p',{class:'wsPairLine'},h('b',{text:'Type:'}),' '+a.kinds[k]),
   h('div',{class:'wsOelTable'},h('table',{class:'wsPlain'},h('thead',{},h('tr',{},['Hazards','OEL Value','Unit'].map(x=>h('th',{text:x})))),tb),btn('Load more',()=>{shown+=10;draw();},'outline')));
 });
}
function oelForm(kind,i){
 const old=i===undefined?null:(kind==='noise'?own.noise:own.oel)[i],back=()=>old?oelPage(kind,i):oelList(kind),box=page(old?'Update '+old.name:'Add new OEL',back);
 let type=kind;const area=h('div');box.append(area);
 function draw(){
  area.replaceChildren();const noise=type==='noise',keys=noise?['ACGIH/Niosh','OSHA HCP','OSHA PEL','LAS Max']:old?old.kinds:['Full Shift','Short Term','Excursion','Grab Sample','Action Level'],known=k=>old?.titles[old.kinds.indexOf(k)]||'';
  const name=input({label:'\u200b',value:old?.name,required:true});name.el.setAttribute('aria-label',noise?'OEL Configuration':'OEL Agency');
  const law=choices({label:'Agency Type',required:true,value:old?(old.statutory?'yes':'no'):'no',options:[['yes','Statutory'],['no','Non-statutory']]});
  const vals=keys.map((k,n)=>{const f=input({label:'\u200b',value:noise?old?.values[n]:known(k),type:noise?'number':'text',unit:noise?'dBa':'',required:noise});f.el.setAttribute('aria-label',k);return f;});
  const save=btn('Save OEL',()=>{
   const list=noise?own.noise:own.oel,n=name.read();if(list.some((a,k)=>a!==old&&a.name.toLowerCase()===n.toLowerCase()))return toast('That agency is already in the table.');
   const next=noise?{name:n,values:vals.map(v=>Number(v.read()))}:{name:n,statutory:law.read()==='yes',kinds:keys.map(k=>k[0]+k.slice(1).toLowerCase()),titles:vals.map(v=>v.read()||'-')};
   if(old)list[i]=next;else list.push(next);keep();old?oelPage(type,i):oelList(type);});
  const hazardType=choices({label:'Hazard Type',required:true,value:type,options:[['chemical','Chemical'],['noise','Noise']],onchange:v=>{type=v;draw();}});if(old)hazardType.querySelectorAll('input').forEach(x=>{x.disabled=!x.checked;});
  area.append(hazardType,noise?'':law,h('p',{class:'wsLabel',text:noise?'OEL Configuration *':'OEL Agency *'}),name,h('p',{class:'wsRule',text:noise?'Noise Mapping':'Chemical Mapping'}),
   h('div',{class:'wsMap head'},h('b',{text:noise?'Title':'Sample Mapping'}),h('b',{text:noise?'Value':'Title'})),...keys.map((k,n)=>h('div',{class:'wsMap'},h('span',{text:k}),vals[n])),right(save));
  gate(save,area,()=>[name,...vals]);
 }draw();
}
function oelExchange(kind){
 const box=page('Import / Export OEL table',()=>oelList(kind),{plain:true});
 const io=(title,label,cols,rows,imp)=>[h('h3',{class:'wsAgency',text:title}),h('div',{class:'wsSplit'},h('div',{},h('h4',{text:'Export of the current '+title}),btn(label,async()=>{try{const {downloadTable}=await import('./report-export.js');await downloadTable(title,cols,rows());}catch{toast('Download unavailable.');}})),h('div',{},h('h4',{text:'Import of the '+title}),dropzone(imp,'.xlsx',()=>toast('OEL imports are available in the myIH portal. This demo keeps its example table.'))))];
 box.append(h('p',{text:'Use the export function on the left to download the OEL table in a single Excel file. On the right, you can upload an Excel file to add new entries. Please ensure the Excel file follows the correct format.'}),h('p',{},h('b',{text:'Note: '}),'The fields OEL Source, Action level Source, Hazard CAS-number, and Hazard are not automatically created by the application. It is therefore essential to ensure these fields are spelled correctly to avoid errors.'),
  ...io('Chemical Hazards','Export OEL table with hazards',['OEL Agency','Title','Hazard','CAS-number','OEL Value','Unit'],()=>own.oel.flatMap(a=>a.titles.flatMap(t=>limitRows(a.name,t).map(([n,v,u])=>[a.name,t,n,HAZ[n]?.[0]||'',v,u]))),'Import OEL table with hazards'),h('hr'),
  ...io('Noise Sets','Export noise sets',['OEL Agency','ACGIH/NIOSH','OSHA HCP','OSHA PEL','LAS Max','Unit'],()=>own.noise.map(a=>[a.name,...a.values,'dBa']),'Import noise sets'));
}

/* ---------- Samples ---------- */
const clock=v=>{if(!v)return '';const [a,b]=v.split(':').map(Number);return v+' ('+String(a%12||12).padStart(2,'0')+':'+String(b).padStart(2,'0')+(a<12?' am':' pm')+')';};
const raw=v=>{const m=/^(\d{1,2}):(\d{2})/.exec(v||'');if(!m)return '';let a=Number(m[1]);if(/pm/i.test(v)&&a<12&&!v.includes('('))a+=12;return String(a).padStart(2,'0')+':'+m[2];};
const minutes=(a,b)=>{const f=v=>{const [x,y]=v.split(':').map(Number);return x*60+y;};let n=f(b)-f(a);if(n<=0)n+=1440;return n;};
const isNoise=r=>/noise/i.test(r.hazard);
const five=v=>Number(v).toFixed(5);
function massOf(name,value,unit,liters){const mw=HAZ[name]?.[5];if(!liters)return '';if(unit==='ppm')return mw?five(value*mw/24.45*liters):'';if(unit==='mg/m3')return five(value*liters);if(unit==='µg/m3')return five(value*liters/1000);return '';}
/* Fills in the parts of a sample record that the example list does not carry. */
function full(r){
 if(r.data)return r.data;
 const noise=isNoise(r),spec=HAZ[r.hazard],d={};
 const line=(list,key)=>(list||[]).find(x=>x.startsWith(key))?.split(': ').slice(1).join(': ')||'';
 const e=r.details?.equipment||[],f=r.details?.flow||[],res=r.details?.results||[];
 d.media=line(e,'Sample media')||(noise?'':'Charcoal tube');d.mediaSerial=line(e,'Sample media serial number');d.calibrated=line(e,'Calibrated using')||own.calibration[noise?3:1].name+' '+own.calibration[noise?3:1].serials[0];d.serial=line(e,'Serial')||own.instruments[noise?0:1].serials[0];
 d.start=raw(r.start)||'07:00';d.duration=r.duration||(r.running?null:480);
 if(d.duration){const [a,b]=d.start.split(':').map(Number),t=(a*60+b+d.duration)%1440;d.end=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');}
 d.flow0=parseFloat(line(f,'Initial flowrate'))||(noise?114:r.hazard==='Carbon Monoxide'?0:.2);d.flow1=parseFloat(line(f,'Final flowrate'))||d.flow0;d.twa='N/A';
 const pct=parseFloat(String(r.result).replace(/[^\d.]/g,''));
 if(res.length){d.result={value:parseFloat(line(res,'Sample result')),twa:parseFloat(line(res,'TWA result')),unit:(line(res,'Sample result').split(' ')[1]||'ppm').replace('μ','µ'),method:line(res,'Method'),oel:line(res,'Occupational Exposure Limits'),al:line(res,'Action level'),mass:parseFloat(line(res,'Total mass'))||'',massUnit:'ug'};}
 else if(/% of OEL/.test(r.result)&&spec&&(noise||spec[1])){
  const share=(/</.test(r.result)?.6:pct)/100;
  if(noise)d.noise=DEMO.noise(85+3*Math.log2(share),2,d.duration||480,420);
  else{const v=share*spec[1],vol=(d.duration||0)*(d.flow0+d.flow1)/2;d.result={value:+v.toFixed(5),twa:+v.toFixed(5),unit:spec[3],method:spec[4],oel:spec[1],al:spec[2]??'',mass:massOf(r.hazard,v,spec[3],vol),massUnit:'ug'};}
 }
 r.data=d;return d;
}
function categorize(r){
 const d=full(r);let pct=null;
 if(d.noise)pct=Number(d.noise.ad);else if(d.result&&Number(d.result.oel)>0)pct=Number(d.result.twa===''?d.result.value:d.result.twa)/Number(d.result.oel)*100;
 r.category=pct===null||Number.isNaN(pct)?null:pct>100?0:pct>=50?1:pct>=10?2:pct>=1?3:4;
}
const FIELDS=['id','subject','sampler','shift','hazard','date','result','category','duration','end','start','instrument','running','data','scenario','lastCheck'];
function persist(r){
 const p=portal.project(r.project);if(!p)return;
 if(!r.added)(p.recordChanges||={})[r.originalId]=Object.fromEntries(FIELDS.map(k=>[k,r[k]??null]));
 portal.saveSurvey();document.getElementById('exContentContainer')?.dispatchEvent(new Event('recordchange'));
}
const frozen=r=>{const p=portal.project(r.project);return !!p&&portal.locked(p,portal.isoDate(r.date));};
function openSample(r){
 if(!r)return;const d=full(r),stop=frozen(r),noise=isNoise(r),{dialog,body}=popup(hash(r.id));dialog.classList.add('recordWindow','wsRecord');body.classList.add('recordBody');
 const again=fn=>()=>{dialog.close();fn(r,()=>openSample(r));};
 const act=(label,fn,cls,icon)=>{const b=btn(label,again(fn),cls,icon);b.disabled=stop;return b;};
 dialog.querySelector('.sampleBar strong').after(Object.assign(iconBtn('Edit sample ID','edit',again(sampleForm)),{disabled:stop}));
 const sec=(title,lines,...kids)=>h('section',{},kids,title&&h('h3',{text:title}),(lines||[]).filter(Boolean).map(t=>h('p',{text:t})));
 const range=(d.end?h('table',{},h('thead',{},h('tr',{},['Start','End','Duration'].map(t=>h('th',{text:t})))),h('tbody',{},h('tr',{},[clock(d.start),clock(d.end),d.duration+' min'].map(t=>h('td',{text:t})))),h('tfoot',{},h('tr',{},h('td',{colspan:2,text:'Total Duration'}),h('td',{text:d.duration+' min'})))):h('p',{text:'Start: '+clock(d.start)}));
 const avg=(d.flow0+d.flow1)/2,unit=noise?' ':' L/min',word=noise?' calibration (dBA)':' flowrate';
 body.append(h('section',{class:'recordIntro'},act('Move sample',moveSample,'float'),h('h2',{text:hash(r.id)}),h('p',{text:'Sample type: '+typeOf(r.shift).toLowerCase()}),h('p',{text:'Sampler: '+(r.sampler||'Sam Davidson')})),
  sec(r.instrument,['Serial: '+d.serial,'Calibrated using: '+d.calibrated,d.media&&'Sample media: '+d.media,d.mediaSerial&&'Sample media serial number: '+d.mediaSerial]),sec('Hazards',[hazardName(r.hazard)]),
  h('section',{},r.running?act('Finish sample',finishForm,'float'):act('Edit finished sample',finishForm,'float warn'),h('h3',{text:'Current status: '+(r.running?'Running':'Finished')}),h('h4',{text:'Sample times'}),range,h('p',{},h('b',{text:'Last check: '}),' '+(r.lastCheck||'Has not been checked'))));
 if(!r.running)body.append(h('section',{class:'recordMethod'},h('b',{text:'TWA method'}),h('p',{text:'TWA: '+d.twa}),h('b',{class:'gapTop',text:'Flow rate'}),...(d.flow0?[h('p',{text:'Initial'+word+': '+d.flow0.toFixed(3)+unit}),h('p',{text:'Final'+word+': '+d.flow1.toFixed(3)+unit}),h('p',{text:'Average'+word+': '+avg.toFixed(3)+unit}),!noise&&h('p',{text:'Volume (Liters): '+(avg*d.duration).toFixed(3)})].filter(Boolean):[h('p',{text:'Direct reading'})])));
 if(!r.running){
  const has=noise?d.noise:d.result,part=h('section',{class:'wsOutcome'},h('h3',{text:'Sample results'}),h('div',{class:'wsRowHead'},h('b',{text:noise?'Noise':has?r.hazard:hazardName(r.hazard)}),has?act('Edit result',resultForm,'text','edit'):act('Add result',resultForm)));
  const lines=!has?[]:noise?[['Occupational Exposure Limit (OEL)',85],['Action level',85],['ACGIH/Niosh (dBA)',has.a],['ACGIH/Niosh (Dose%)',has.ad],['OSHA HCP (dBA)',has.h],['OSHA HCP (Dose%)',has.hd],['OSHA PEL (dBA)',has.p],['OSHA PEL (Dose%)',has.pd],['Las Max (dBa)',has.las]].map(([t,v])=>t+': '+Number(v).toFixed(3)).concat(has.time?'Las Max Time: '+clock(has.time).replace(/^.*\((.*)\)$/,'$1'):[],has.over?'Overloaded':[]):
   ['Sample result: '+(has.less||'')+five(has.value)+' '+has.unit,has.twa!==''&&'TWA result: '+(has.lessTwa||'')+five(has.twa)+' '+has.unit,'Method: '+has.method,d.flow0&&'Volume: '+Number(has.volume||avg*d.duration).toFixed(3)+' L','Total time: '+(has.time||d.duration)+' (minutes)','Occupational Exposure Limits: '+five(has.oel),has.al!==''&&has.al!==undefined&&'Action level: '+five(has.al),has.mass!==''&&has.mass!==undefined&&'Total mass: '+five(has.mass)+' '+has.massUnit,has.over&&'Overloaded'];
  part.append(...lines.filter(Boolean).map(t=>h('p',{text:t})));body.append(part);
 }
 body.append(act('Edit sample',sampleForm,'full teal'));
}
const instruments=()=>own.instruments.flatMap(d=>d.serials.map(s=>[d.name+'|'+s,d.name+', #'+s]));
const calibrators=()=>own.calibration.flatMap(d=>d.serials.map(s=>[d.name+' '+s,d.name+', #'+s]));
const scenarios=(p,subjectType)=>{const at=k=>p.headers.indexOf(k),map=new Map();
 p.plan.forEach(v=>{const g=k=>v[at(k)]??'',t=g('Scenario title');if(!map.has(t))map.set(t,{title:t,job:g('Job title'),shift:g('Shift length'),kind:String(g('Subject type')).toLowerCase(),task:g('Task description'),media:g('Media'),type:typeOf(g('Sample type')),hazards:[]});map.get(t).hazards.push({cas:g('Hazard CAS-number'),name:g('Hazard'),method:g('Analytical method')||'',count:Number(g('Target amount'))||0});});
 return [...map.values()].filter(s=>!subjectType||s.kind===subjectType);};
/* A finished sample counts toward its own scenario, or the first one planned for its hazard. */
function taken(p,scenario,hazard){const all=scenarios(p),first=all.find(s=>s.hazards.some(x=>x.name===hazard));return records.filter(r=>r.project===p.id&&r.hazard===hazard&&(r.scenario?r.scenario===scenario.title:first===scenario)).length;}
const chips=(p,s)=>h('div',{class:'wsHazards'},s.hazards.map(x=>h('span',{class:'wsHazard'},x.name,h('b',{text:taken(p,s,x.name)+' / '+x.count}))));
/* Add sample when r is empty, otherwise edit. ctx carries the project, day and subject. */
function sampleForm(r,done,ctx){
 const old=r,d=old?full(old):null,p=portal.project(old?old.project:ctx.project),title=old?'Update sample':'Add sample',{dialog,body}=popup(title,{back:done});dialog.classList.add('tall');
 const id=input({label:'Sample ID',value:old?old.id.replace(/^#\s*/,''):'',required:true,max:60}),sampler=input({label:'Sampler name',value:old?old.sampler||'Sam Davidson':me().name});
 let mode=scenarios(p).length&&(!old||old.scenario)?'yes':'no',scene=scenarios(p).find(s=>s.title===old?.scenario)||null,type=old?typeOf(old.shift):'',media=old?d.media:'',picked=old?[{name:old.hazard,on:true,method:d.result?.method||HAZ[old.hazard]?.[4]||''}]:[];
 const middle=h('div'),table=h('div'),measure=h('section',{class:'wsCard'},h('h3',{text:'Measurements data'}));
 const mediaField=pick({label:'Sample media',value:media,options:[...new Set([...own.media,media].filter(Boolean))],onchange:v=>{media=v;}});
 const mediaSerial=input({label:'Sample media Serial number/identifier',value:d?.mediaSerial}),tool=pick({label:'Instrument',value:old?(instruments().find(([v])=>v===old.instrument+'|'+d.serial)?.[0]||''):'',options:instruments()}),cal=pick({label:'Instrument calibrated using',value:d&&calibrators().some(([v])=>v===d.calibrated)?d.calibrated:'',options:calibrators()});
 const start=input({label:'Start time',value:d?.start||'',type:'time',required:true,help:'Please Select Valid Time'}),flow=input({label:'Initial Flowrate',value:d?.flow0||'',type:'number',unit:'L/min'}),flowBox=h('div',{},flow);
 const hazardList=()=>{
  table.replaceChildren();flowBox.hidden=!picked.length||picked.every(x=>/noise/i.test(x.name));if(!picked.length)return;
  table.append(h('section',{class:'wsCard'},h('table',{class:'wsPlain wsPlan'},h('thead',{},h('tr',{},['','Hazards of concern','OEL | Source','Action Level | Source','No of Samples','Analytical Method'].map(t=>h('th',{text:t})))),h('tbody',{},picked.map(x=>{
   const z=HAZ[x.name],noise=x.name==='Noise Dose',pel=noise?[,z[1],z[3]]:limitOf('PEL TWA',x.name),al=noise?[,z[2],z[3]]:limitOf('Action Level TWA',x.name),m=input({label:'Analytical Method',value:x.method,oninput:v=>{x.method=v;}}),t=tick('',x.on,v=>{x.on=v;},!!old);t.querySelector('input').setAttribute('aria-label',x.name);
   return h('tr',{},h('td',{},t),h('td',{},x.name,h('small',{text:z?.[0]||''})),h('td',{text:pel?pel[1]+' '+pel[2]+' | OSHA':'|'}),h('td',{text:al?al[1]+' '+al[2]+' | OSHA':'| N/A'}),h('td',{text:x.count===undefined?'—':x.count}),h('td',{},m));})))));
 };
 function draw(){
  middle.replaceChildren();
  if(mode==='yes'&&!old){
   if(scene)middle.append(h('section',{class:'wsScene'},h('div',{class:'wsRowHead'},h('h3',{text:scene.title}),iconBtn('Remove scenario','trash',()=>{scene=null;picked=[];type='';draw();})),h('p',{},h('b',{text:'Shiftlength: '}),scene.shift),h('p',{},h('b',{text:'Job title: '}),scene.job)));
   else{
    const [box,field]=searchBox('Search for sample scenario'),list=h('div'),paint=()=>{const q=field.value.toLowerCase();list.replaceChildren(...scenarios(p,ctx.kind).filter(s=>s.title.toLowerCase().includes(q)).map(s=>h('button',{type:'button',class:'wsSceneRow',onclick:()=>{scene=s;type=s.type;media=s.media;mediaField.options([...new Set([...own.media,media].filter(Boolean))]);mediaField.set(media);picked=s.hazards.map(x=>({name:x.name,on:true,method:x.method,count:taken(p,s,x.name)+' / '+x.count}));draw();}},h('span',{text:s.title}),h('small',{text:s.type.toLowerCase()}),chips(p,s))));if(!list.children.length)list.append(h('p',{class:'wsNone',text:'No matches. Try another word.'}));};
    field.oninput=paint;paint();middle.append(h('section',{class:'wsCard'},h('div',{class:'wsRowHead'},h('h3',{class:'strong',text:'Sample scenario selection'}),box),list));
   }
  }
  const kind=choices({label:'Sample type',required:true,value:type,options:TYPES,disabled:!!old||!!scene,onchange:v=>{type=v;}});kind.classList.add('titled');
  middle.append(h('section',{class:'wsCard'},kind));
  if(mode==='no'&&!old){const add=pick({label:'Search hazard',search:true,options:hazardOptions(),value:picked[0]?.name||'',required:true,onchange:v=>{picked=v?[{name:v,on:true,method:HAZ[v][4]}]:[];hazardList();}});middle.append(h('section',{class:'wsCard'},h('h3',{text:'Hazards of concern'}),add));}
  mediaField.enable(!old&&!scene);hazardList();changed(middle);
 }
 const save=btn(old?'Update sample':'Create new sample',()=>{
  const name='#'+id.read().replace(/^#\s*/,'');if(!/^#[\w .\-]+$/.test(name))return toast('Use letters, numbers, spaces, dots or dashes in the Sample ID.');
  const chosen=picked.filter(x=>x.on);if(records.some(x=>x!==old&&(x.id===name||(chosen.length>1&&x.id.startsWith(name+'-')))))return toast('That Sample ID is already in use.');
  const [toolName,toolSerial]=(tool.read()||'|').split('|');
  const apply=(t,x)=>{const k=t.data||{};Object.assign(k,{media:mediaField.read(),mediaSerial:mediaSerial.read(),start:start.read(),flow0:/noise/i.test(x.name)?k.flow0||114:Number(flow.read())||0});if(toolName){t.instrument=toolName;k.serial=toolSerial;}if(cal.read())k.calibrated=cal.read();if(k.end)k.duration=minutes(k.start,k.end);if(k.flow1===undefined)k.flow1=k.flow0;if(k.result)k.result.method=x.method;t.data=k;t.start=clock(k.start);t.duration=k.duration||null;t.sampler=sampler.read();};
  let result=old;
  if(old){old.id=name;apply(old,picked[0]);persist(old);}
  else chosen.forEach((x,i)=>{const n={project:p.id,client:portal.clientName(p.client),id:chosen.length>1?name+'-'+(i+1):name,subject:ctx.subject,hazard:x.name,shift:type,date:ctx.date,result:'Awaiting results',category:null,duration:null,end:null,instrument:'No instrument selected',running:true,added:true,scenario:scene?.title||null,data:{serial:'—',calibrated:'—',twa:'N/A'}};
   n.originalId=n.id+'@'+Date.now()+i;apply(n,x);records.push(n);(p.added||=[]).push(n);p.recent=nowDate();result=n;});
  if(!old)portal.saveSurvey();document.getElementById('exContentContainer')?.dispatchEvent(new Event('recordchange'));dialog.close();if(old)openSample(result);
 });
 measure.append(start,flowBox);
 body.append(h('section',{class:'wsCard'},h('h3',{text:'Sample details'}),id,sampler,!old&&choices({label:'Use sample scenario',value:mode,options:[['yes','Use the sample scenario'],['no','Do not use the sample scenario']],onchange:v=>{mode=v;scene=null;picked=[];draw();}})),middle,h('section',{class:'wsCard'},h('h3',{text:'Sampling Equipment'}),mediaField,mediaSerial,tool,cal),table,measure,right(save));
 draw();gate(save,body,()=>[id,start,{ok:()=>!!type&&picked.some(x=>x.on)}]);id.el.focus();
}
function finishForm(r,done){
 const d=full(r),noise=isNoise(r),{dialog,body}=popup('Finish sample '+r.id);
 const end=input({label:'End time',type:'time',value:d.end||'',required:true,help:'Please Select Valid Time'}),final=input({label:noise?'Final calibration (dBA)':'Final Flowrate',type:'number',unit:noise?'':'L/min',value:d.flow1?d.flow1.toFixed(3):''});
 const twa=choices({label:'TWA Calculation Method',value:d.twa||'N/A',options:['Assume Same','Assume Zero','N/A']}),night=tick('Overnight sample',d.overnight);
 const save=btn('Finish',()=>{d.end=end.read();d.overnight=night.read();d.duration=minutes(d.start,d.end);d.flow1=Number(final.read())||d.flow0;d.twa=twa.read();r.running=false;r.duration=d.duration;r.end=clock(d.end);persist(r);dialog.close();openSample(r);});
 body.append(card('Finish information',h('div',{class:'wsFinish'},end,final),twa,night),right(save));gate(save,body,()=>[end]);
}
function moveSample(r,done){
 moveDay('Move sample '+r.id,'Move sample',portal.project(r.project),portal.isoDate(r.date),done,iso=>{const p=portal.project(r.project);r.date=portal.shortDate(iso);p.day=iso;persist(r);if(document.getElementById('exContentContainer')?.dataset.project===r.project)switchSubTab('ex','survey_dash');openSample(r);});
}
function moveDay(heading,label,p,from,done,move){
 const {dialog,body}=popup(heading,{size:'small',back:done});let chosen='',view=new Date(from+'T12:00:00');
 const grid=h('div',{class:'wsCalendar'}),title=h('b'),save=btn(label,()=>{if(portal.locked(p,chosen))return toast('That date is locked for this project.');dialog.close();move(chosen);});save.disabled=true;
 const draw=()=>{const y=view.getFullYear(),m=view.getMonth(),lead=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();title.textContent=view.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  grid.replaceChildren(...['S','M','T','W','T','F','S'].map(t=>h('span',{text:t})),...Array.from({length:lead},()=>h('i')),...Array.from({length:days},(_,i)=>{const iso=y+'-'+String(m+1).padStart(2,'0')+'-'+String(i+1).padStart(2,'0'),now=from===iso;return h('button',{type:'button','aria-label':longDate(iso),'aria-pressed':String((chosen||from)===iso),onclick:()=>{chosen=now?'':iso;save.disabled=!chosen;draw();}},String(i+1));}));};
 const shift=n=>()=>{view=new Date(view.getFullYear(),view.getMonth()+n,1,12);draw();};draw();
 body.append(h('div',{class:'wsMonth'},title,h('span',{class:'gap'}),iconBtn('Previous month','left',shift(-1)),iconBtn('Next month','right',shift(1))),grid,right(save));
}
function resultForm(r,done){
 const d=full(r),noise=isNoise(r),spec=HAZ[r.hazard]||['', '','','ppm',''],{dialog,body}=popup(noise?'Sample result '+r.id:'Sample result',{size:'wide'});dialog.addEventListener('close',()=>{if(!dialog.saved)done?.();},{once:true});
 const finish=()=>{categorize(r);persist(r);dialog.saved=true;dialog.close();openSample(r);};
 if(noise){
  const p=portal.project(r.project),hours=Number(p?.subjectInfo?.[r.date+'|'+r.subject]?.shift)||(d.duration||480)/60,drop=hours>8?16.61*Math.log10(8/hours):0,k=d.noise||{},limit=(v,flag)=>v+(p?.flags?.[flag]?drop:0),set=(own.noise.find(a=>a.name===p?.noise)||own.noise[0]).values,ac=limit(set[0],'Scale non-Regulatory OEL (For ACGIH/NIOSH)'),hc=limit(set[1],'Scale Regulatory Action Level (For OSHA HCP)'),pe=limit(set[2],'Scale Regulatory OEL (For OSHA PEL)');
  const over=tick('Overloaded',k.over),n=(label,key,extra={})=>input({label,type:'number',value:k[key]??'',required:true,...extra}),f={a:n('ACGIH/NIOSH (T80, Q3) dBA','a'),ad:n('ACGIH/NIOSH (T80, Q3) % Dose','ad'),h:n('OSHA Hearing Conservation Program (T80, Q5) dBA','h'),hd:n('OSHA Hearing Conservation Program (T80, Q5) % Dose','hd'),p:n('OSHA PEL (T90, Q5) dBA','p'),pd:n('OSHA PEL (T90, Q5) % Dose','pd'),las:n('LAS max dBA','las'),time:input({label:'LAS max time',type:'time',value:k.time,help:'Please Select Valid Time'})};
  const save=btn('Finish',()=>{d.noise={...Object.fromEntries(Object.entries(f).map(([x,c])=>[x,c.read()])),over:over.read()};r.result=d.noise.a+' dBA ('+d.noise.ad+'% dose)';finish();});
  body.append(h('div',{class:'wsRowHead'},h('h2',{class:'plain',text:'Noise'}),over),h('p',{class:'wsLimits'},[['ACGIH / NIOSH',ac],['OSHA HCP',hc],['OSHA PEL',pe],['LAS max',set[3]]].map(([t,v])=>h('b',{text:t+' : '+Number(v).toFixed(3)}))),
   card('Exposure limits',row(input({label:'Occupational Exposure Limit (OEL)',value:pe.toFixed(3),type:'number'}),pick({label:'Unit',value:'dBA',options:['dBA']})),row(input({label:'Action level',value:hc.toFixed(3),type:'number'}),pick({label:'Unit',value:'dBA',options:['dBA'],disabled:true}))),card('Sample results',row(f.a,f.ad),row(f.h,f.hd),row(f.p,f.pd),row(f.las,f.time)),right(save));
  gate(save,body,()=>Object.values(f));return;
 }
 const k=d.result||{},vol=((d.flow0+(d.flow1??d.flow0))/2*(d.duration||0)),less=(label,v,disabled)=>pick({label,value:v||'',options:['','<'],disabled}),over=tick('Overloaded',k.over),unit=k.unit||spec[3],u2=pick({label:'Unit',value:unit,options:UNITS,disabled:true}),u3=pick({label:'Unit',value:unit,options:UNITS,disabled:true}),u4=pick({label:'Unit',value:unit,options:UNITS,onchange:v=>{u3.set(v);}});
 const f={less:less('Is less than for sample result',k.less),value:input({label:'Sample result',type:'number',value:k.value??''}),unit:pick({label:'Unit',value:unit,options:UNITS,onchange:v=>{u2.set(v);u3.set(v);u4.set(v);}}),lessTwa:less('Is less than for TWA',k.lessTwa),twa:input({label:'TWA result',type:'number',value:k.twa??''}),method:input({label:'Analytical method',value:k.method||spec[4],required:true}),volume:input({label:'Volume (liters)',type:'number',value:(Number(k.volume)||vol).toFixed(3),required:true}),time:input({label:'Total time (minutes)',type:'number',value:k.time||d.duration||''}),al:input({label:'Action level',type:'number',value:k.al??spec[2]??''}),oel:input({label:'Occupational Exposure Limit (OEL)',type:'number',value:k.oel??spec[1],required:true}),massLess:less('Is less than',k.massLess),mass:input({label:'Total mass',type:'number',value:k.mass??''}),massUnit:pick({label:'Total mass unit',value:k.massUnit||'ug',options:MASS})};
 const save=btn('Add result',()=>{const v=Object.fromEntries(Object.entries(f).map(([x,c])=>[x,c.read()]));if(v.value==='')return toast('Enter a sample result.');d.result={...v,over:over.read()};const share=Number(v.oel)>0?Number(v.twa===''?v.value:v.twa)/Number(v.oel)*100:null;r.result=v.less+v.value+' '+v.unit+(share===null?'':' ('+(share<1?'<1':Math.round(share))+'% of OEL)');finish();});
 body.append(h('div',{class:'wsRowHead'},h('div',{},h('h2',{class:'plain',text:r.hazard}),h('p',{},h('b',{text:'OEL Source : '}),(()=>{const a=own.oel.find(x=>x.name===(portal.project(r.project)?.chemical||'OSHA'))||own.oel.find(x=>x.name==='OSHA');return a.name+' - '+a.titles[Math.max(0,a.kinds.indexOf({'Short Term':'Short term',Excursion:'Excursion','Grab sample':'Grab sample'}[typeOf(r.shift)]||'Full shift'))];})())),over),h('div',{class:'wsTriple'},f.less,f.value,f.unit,f.lessTwa,f.twa,u2),f.method,f.volume,f.time,row(f.al,u3),row(f.oel,u4),h('div',{class:'wsTriple'},f.massLess,f.mass,f.massUnit),right(save));
 gate(save,body,()=>[f.method,f.volume,f.oel]);
}

/* ---------- People, areas and weather ---------- */
const people=p=>{ // Employee numbers stay with the project so labels remain stable.
 const names=[...new Set([...records.filter(r=>r.project===p.id&&!areaSubjects.has(r.subject)&&!p.areas?.includes(r.subject)).map(r=>r.subject),...Object.keys(p.employees||{})])];p.employees||={};
 const fixed={'Mark S':'444555',Sam:'321123'};names.forEach(n=>{if(p.employees[n]===undefined)p.employees[n]=(p.id==='SSS Inc.'&&fixed[n])||String(100200+[...p.id+n].reduce((a,c)=>(a*31+c.charCodeAt(0))%9000,7));});return p.employees;};
const isArea=(p,name)=>areaSubjects.has(name)||!!p.areas?.includes(name);
function subjectLabel(p,name){if(isArea(p,name))return name;const id=people(p)[name];return (id?'#'+id+' | ':'')+(p.employeeNames?.[name]||name);}
function details(info,kind){
 const env={...(info.env||{})},f={},host=h('div');
 const draw=()=>host.replaceChildren(...ENV.filter(([k])=>!(kind==='area'&&k==='control')&&!(['metal','electrode'].includes(k)&&(!env.weld||env.weld==='N/A'))).map(([k,label,options])=>f[k]=options?pick({label,options,value:env[k]||'',onchange:v=>{env[k]=v;if(k==='weld')draw();}}):input({label,value:env[k],oninput:v=>{env[k]=v;}})));draw();
 const ppe={...(info.ppe||{})},wears=v=>(v||[]).some(x=>x!==OFF&&x!=='N/A'),guard=PPE.map(([k,label,options])=>options?pick({label,options,multi:true,value:ppe[k]||[],onchange:v=>{ppe[k]=v;if(k==='hearing')rating.hidden=!wears(v);}}):input({label,type:'number',value:ppe[k],oninput:v=>{ppe[k]=v;}})),rating=guard[PPE.findIndex(([k])=>k==='nrr')];rating.hidden=!wears(ppe.hearing);
 return {env,ppe,host,guard};
}
/* Add or edit a person or area on a survey day. */
function subjectForm(p,date,kind,name,done){
 p.subjectInfo||={};const key=(n,d=date)=>d+'|'+n,old=name!==undefined,info=old?{...(p.subjectInfo[key(name)]||{})}:{},area=kind==='area';
 const {dialog,body}=popup(area?'Add sample subject':(old?'Update ':'Add ')+'person sample subject',{size:'wide'});dialog.classList.add('tall');
 const used=old&&records.some(r=>r.project===p.id&&portal.isoDate(r.date)===portal.isoDate(date)&&r.subject===name);
 let mode=info.mode||'plan',who=name||'',id=old&&!area?people(p)[name]||'':'',fresh=false;
 function form(){
  const place=area&&input({label:'Location name',value:who,required:true,max:80,disabled:old}),empId=old&&!area&&input({label:'Employee ID',value:id,disabled:true}),empName=old&&!area&&input({label:'Employee name',value:p.employeeNames?.[name]||name,required:true,max:80});
  const job=input({label:'Job title',value:info.job,required:!area}),shift=input({label:'Shift length',value:info.shift,type:'number',unit:'hours',required:!area}),note=area&&input({label:'Description',value:info.note,multi:true,max:600}),chooser=h('div'),more=details(info,kind);
  let open=!info.job;
  function jobs(){
   chooser.replaceChildren();if(mode!=='plan')return;
   if(!open){const swap=btn('Switch job title',()=>{open=true;jobs();});swap.disabled=used;chooser.append(h('section',{class:'wsCard half'},h('p',{},h('b',{text:'Job title: '}),job.read()),h('p',{},h('b',{text:'Shift length: '}),shift.read()),right(swap)));return;}
   const [box,field]=searchBox('Search on job titles'),list=[...new Map(scenarios(p).map(s=>[s.job,s])).values()].sort((a,b)=>String(a.job).localeCompare(b.job));
   chooser.append(h('div',{class:'wsRowHead'},h('h3',{class:'strong',text:'Job title selection'}),box),table({cols:['Job title','Shift length'],search:field,label:'Job titles',rows:list.map(s=>({cells:[s.job,s.shift],open:()=>{job.set(s.job);shift.set(s.shift);open=false;jobs();changed(body);}}))}));
  }
  const save=btn(old?(area?'Update area subject':'Update person subject'):(area?'Create new Area':'Create new Person Subject'),()=>{
   const n=area?place.read():old?name:who;
   if(!old&&(p.subjectInfo[key(n)]||records.some(r=>r.project===p.id&&r.date===date&&r.subject===n)))return toast(n+' is already on this survey day.');
   if(area&&!old)(p.areas||=[]).includes(n)||p.areas.push(n);if(!area){people(p);if(old){(p.employeeNames||={})[name]=empName.read();}else p.employees[n]??=id;}
   p.subjectInfo[key(n)]={kind,mode,job:job.read(),shift:shift.read(),note:note?note.read():'',env:more.env,ppe:more.ppe};portal.saveSurvey();dialog.close();done();});
  const move=old&&!used&&right(btn('Move subject',()=>{dialog.close();moveDay('Move subject #'+subjectLabel(p,name).replace(/^#/,''),'Move subject',p,portal.isoDate(date),()=>subjectForm(p,date,kind,name,done),iso=>{const to=portal.shortDate(iso),kept=p.subjectInfo[key(name)]||{kind};if(p.subjectInfo[key(name,to)])return toast(name+' is already on that survey day.');delete p.subjectInfo[key(name)];p.subjectInfo[key(name,to)]=kept;p.day=iso;portal.saveSurvey();switchSubTab('ex','survey_dash');});}));
  body.replaceChildren(...[!old&&!area&&oneStep('Additional details'),move,h('section',{class:'wsCard'},!old&&!area&&h('h3',{text:'Job details'}),place,empId,empName,choices({label:'Scenario source',hideLabel:true,value:mode,options:[['plan','Use a sampling plan scenario'],['new','Create new sample']],onchange:v=>{mode=v;jobs();}}),chooser,job,shift,note),card(area?null:'Environment info',more.host),!area&&card('PPE info',...more.guard),right(!old&&!area&&btn('Previous',first),save)].filter(Boolean));
  jobs();gate(save,body,()=>[place,empName,job,shift].filter(Boolean));body.scrollTop=0;
 }
 const oneStep=text=>h('div',{class:'wsOneStep'},h('b',{text:'1'}),text);
 if(old||area)return form();
 function first(){
  const area1=h('div'),next=btn('Next',()=>{if(fresh&&Object.keys(people(p)).some(n=>n.toLowerCase()===who.toLowerCase()))return toast('That employee already exists. Choose Existing employee.');who=who.trim();form();});
  const draw=()=>{
   const label=input({label:'Employee name',required:true,disabled:!fresh,max:80,value:p.employeeNames?.[who]||who,oninput:v=>{who=v;}}),num=fresh?input({label:'Employee ID',max:40,value:id,oninput:v=>{id=v.trim();}}):pick({label:'Employee ID',value:who,options:Object.entries(people(p)),onchange:n=>{who=n;id=people(p)[n]||'';label.set(p.employeeNames?.[n]||n);changed(body);}});area1.replaceChildren(num,label);changed(body);
  };
  body.replaceChildren(oneStep('Employee details'),card(null,choices({label:'Employee type',value:fresh?'new':'old',options:[['old','Existing employee'],['new','Create new employee']],onchange:v=>{fresh=v==='new';who='';id='';draw();}}),area1),right(next));draw();gate(next,body,()=>[{ok:()=>!!who.trim()}]);
 }
 first();
}
/* The read-only sheet behind a subject's name. */
function subjectView(p,date,kind,name,download){
 const info=p.subjectInfo?.[date+'|'+name]||{},env=info.env||{},ppe=info.ppe||{},area=kind==='area',{body}=popup('Sample subject');body.classList.add('wsSheet');
 const pair=(label,v)=>h('div',{},h('b',{text:label}),h('p',{text:(Array.isArray(v)?v.join(', '):v)||'-'})),plain=t=>t.replace(' (if applicable)','').replace('Sample Condition','Sampling conditions');
 const shown=ENV.filter(([k])=>!(area&&k==='control')&&!(['metal','electrode'].includes(k)&&(!env.weld||env.weld==='N/A')));
 body.append(h('section',{},h('div',{class:'float'},btn('Download PDF',download,'','download')),...(area?[pair(name,''),pair('Description',info.note)]:[pair('Employee name',p.employeeNames?.[name]||name),pair('Employee ID',people(p)[name]),pair('Job title',info.job),pair('Shift length',info.shift&&info.shift+' hours')])),
  h('section',{},!area&&!ppe.respirator?.length&&h('p',{class:'wsMissing',text:'⚠　Not all data is filled in.'}),h('h3',{text:'Environment info'}),...shown.map(([k,label])=>pair(plain(label),env[k]))));
 if(!area)body.append(h('section',{},h('h3',{text:'PPE info'}),...PPE.filter(([k])=>k!=='nrr'||ppe.nrr).map(([k,label])=>pair(label,ppe[k]))));
}
function weatherForm(save){
 const {dialog,body}=popup('Add Weather condition',{size:'small'});let when='';
 const times=h('div',{class:'wsTimes',role:'group','aria-label':'Time of day'},['Start of the day','During the day','End of the day'].map(t=>h('button',{type:'button',class:'wsBtn outline','aria-pressed':'false',onclick:e=>{when=when===t?'':t;[...times.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget&&!!when)));},text:t})));
 const f=[input({label:'Temperature Fahrenheit',type:'number',unit:'°F'}),input({label:'Relative Humidity',type:'number',unit:'%RH'}),input({label:'Wind Speed',type:'number',unit:'MPH'}),pick({label:'Wind Direction',options:WIND}),input({label:'Pressure',type:'number',unit:'inHg'})];f[0].el.removeAttribute('min');const snow=tick('Precipitation: Snow'),rain=tick('Precipitation: Rain');
 body.append(times,...f,h('p',{class:'wsLabel light',text:'Precipitation'}),h('div',{class:'wsInline'},snow,rain),right(btn('Add new weather condition',()=>{
  if(!f.every(x=>!x.el||x.el.validity.valid))return toast('Check the numbers in this form.');
  const units=[' °F',' %RH',' MPH','',' inHg'],parts=[when,...f.map((x,i)=>x.read()?x.read()+units[i]:''),snow.read()&&'Snow',rain.read()&&'Rain'].filter(Boolean);if(!parts.length)return toast('Enter at least one condition.');save(parts.join(', '));dialog.close();})));
}

/* ---------- Project tabs ---------- */
function dayNav(p,change){
 const move=n=>{const d=new Date(p.day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);change(d.toISOString().slice(0,10));},when=new Date(p.day+'T12:00:00'),fmt=o=>when.toLocaleDateString('en-GB',{...o,day:'numeric',year:'numeric'}).replace(',','');
 const field=h('input',{type:'date','aria-label':'Choose survey date',onchange:()=>field.value&&change(field.value)});field.value=p.day;
 return h('div',{class:'surveyDate wsDay'},h('h2',{text:'Survey Dashboard, '+fmt({weekday:'short',month:'short'})}),h('div',{class:'dayPick'},h('span',{text:fmt({weekday:'long',month:'long'})}),h('label',{class:'calendarPick'},ico('down',20),h('i',{class:'cal'}),field),iconBtn('Yesterday','left',()=>move(-1)),iconBtn('Tomorrow','right',()=>move(1))));
}
function overview(host,p){
 const samples=records.filter(r=>r.project===p.id),a=portal.address(p),c=portal.contact(p),plan=scenarios(p),planned=plan.flatMap(s=>s.hazards).reduce((n,x)=>n+x.count,0),days=[...new Set(samples.map(s=>portal.isoDate(s.date)))].sort(),refresh=()=>overview(host,p),lockable=portal.locked(p);
 const address=[a.line1,a.line2,[a.zip,a.city].filter(Boolean).join(' '),[a.state,a.country].filter(Boolean).join(' ')].filter(Boolean),staff=people(p),count=n=>samples.filter(s=>s.subject===n).length;
 const chart=h('div');if(days.length)chart.innerHTML=planChart(samples,days.map(portal.shortDate),planned);
 host.replaceChildren(h('h2',{class:'plain',text:p.name}),h('div',{class:'wsOverview'},
  h('section',{class:'wsCard'},h('h3',{text:'#'+String(p.job).replace(/^#\s*/,'')}),h('b',{text:p.name}),h('p',{class:'soft'},address.map(x=>[x,h('br')]).flat())),
  h('section',{class:'wsCard'},h('h3',{text:'Contact information'}),h('p',{class:'soft',text:c.person||'No contact added'}),c.email&&h('p',{class:'wsContact'},ico('mail',16),c.email),c.phone&&h('p',{class:'wsContact'},ico('phone',16),c.phone)),
  h('section',{class:'wsCard'},h('div',{class:'wsRowHead'},h('h3',{text:'Sampling Plan'}),btn('Manage Sampling Plan',()=>planList(p,refresh),'teal')),h('div',{class:'wsRowHead wsStats'},h('p',{},h('b',{text:'First survey date'}),h('br'),days[0]?new Date(days[0]+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'2-digit',year:'numeric'}):'—'),h('p',{},h('b',{text:'Samples taken'}),h('br'),samples.length+' / '+planned)),chart),
  h('section',{class:'wsCard'},h('div',{class:'wsRowHead'},h('h3',{text:'Employee Plan'}),btn('Manage Employee Plan',()=>employeePlan(p,refresh),'teal')),h('table',{class:'wsPlain'},h('thead',{},h('tr',{},['Employee name','Employee Number','Number of Sample'].map(t=>h('th',{text:t})))),h('tbody',{},Object.entries(staff).map(([n,i])=>h('tr',{},h('td',{text:p.employeeNames?.[n]||n}),h('td',{text:i}),h('td',{text:count(n)}))))))),
  h('h3',{class:'wsAgency small',text:'Survey days'}),table({label:'Survey days',cols:['Created at','Sampler(s)','Samples created','Lab results','Recent activity'],rows:days.slice().reverse().map(d=>{const s=samples.filter(x=>portal.isoDate(x.date)===d);return {cells:[d,[...new Set(s.map(x=>x.sampler||'Sam Davidson'))].join(', '),String(s.length),String(s.filter(x=>x.category!==null&&x.category!==undefined).length),longDate(d)+' 04:30 PM'],open:()=>{portal.setDay(p,d);switchSubTab('ex','survey_dash');main().scrollTop=0;}};})}));
 if(lockable)portal.lockNotice(host,p);
}
function planList(p,refresh){
 const {dialog,body}=popup('Sampling Plan');dialog.classList.add('tall');const lock=portal.locked(p),again=()=>planList(p,refresh),leave=fn=>()=>{dialog.saved=true;dialog.close();fn();};dialog.addEventListener('close',()=>{if(!dialog.saved)refresh();});
 const [box,field]=searchBox('Search by scenario name'),list=h('div');
 const make=btn('New scenario',leave(()=>scenarioForm(p,null,again)),'','plus');make.disabled=lock;
 const draw=()=>{const q=field.value.toLowerCase(),rows=scenarios(p).filter(s=>s.title.toLowerCase().includes(q)).map(s=>h('button',{type:'button',class:'wsPlanRow',onclick:leave(()=>scenarioForm(p,s,again))},h('span',{},h('b',{text:s.title}),h('small',{text:s.task})),h('span',{text:s.type.toLowerCase()}),chips(p,s)));
  list.replaceChildren(h('div',{class:'wsPlanRow head'},h('b',{text:'Name / task description'}),h('b',{text:'Sample Type'}),h('b',{text:'Hazards'})),...rows,rows.length?h('div',{class:'wsPager'},h('span',{text:'1–'+rows.length+' of '+rows.length})):h('p',{class:'wsNone',text:'No matches. Try another word.'}));};field.oninput=draw;draw();
 body.append(h('div',{class:'wsToolbar'},h('h2',{text:'Scenarios'}),btn('Import/Export',leave(()=>planExchange(p,again))),h('span',{class:'gap'}),box,make),h('div',{class:'wsTable'},list));
}
function planExchange(p,back){
 const {dialog,body}=popup('Sampling Plan',{back}),status=h('p',{role:'status',class:'wsNote'}),io=portal.planIO(p,status);dialog.classList.add('tall');
 body.append(h('h2',{class:'plain',text:'Import / Export of the sampling plan'}),h('p',{text:"The export function on the left downloads all scenarios linked to the project in a single file. The import function on the right adds new scenarios from an Excel file. Please ensure the Excel file follows the correct format:"}),h('p',{},h('b',{text:'Note: '}),'The fields OEL Source, Action level Source, Hazard CAS-number, and Hazard are not automatically created by the application. It is therefore essential to ensure these fields are spelled correctly to avoid errors.'),h('h3',{text:'Template'}),h('p',{text:'You can download a template Excel file with the column names used by the importer.'}),btn('Download the Excel template',()=>io.download(true),'outline'),
  h('div',{class:'wsSplit'},h('div',{},h('h4',{text:'Export of the current sampling plan'}),btn('Export',()=>io.download(false))),h('div',{},h('h4',{text:'Import of the sampling plan'}),dropzone('Import sampling plan','.xlsx',f=>io.upload(f),portal.locked(p)))),status);
}
function scenarioForm(p,old,back){
 const {dialog,body}=popup(old?'Update scenario':'Create scenario',{size:'wide',back});dialog.classList.add('tall');
 const v=old?JSON.parse(JSON.stringify(old)):{title:'',job:'',shift:'',kind:'',task:'',media:'',type:'',hazards:[]};let step=0;const lock=portal.locked(p);
 const whole=()=>v.title.trim()&&v.kind&&String(v.job).trim()&&Number(v.shift)>0&&v.type&&v.media&&v.hazards.length&&v.hazards.every(x=>x.name&&Number(x.count)>0);
 function draw(){
  const area=h('div'),save=btn(old?'Update scenario':'Create new scenario',()=>{
   if(scenarios(p).some(s=>s.title.toLowerCase()===v.title.trim().toLowerCase()&&s.title!==old?.title))return toast('That scenario title is already in the plan.');
   const make=x=>{const set={'Scenario title':v.title.trim(),'Job title':String(v.job).trim(),'Shift length':String(v.shift),'Subject type':v.kind,'Task description':v.task,Media:v.media,'Sample type':v.type.toLowerCase(),'Hazard CAS-number':HAZ[x.name]?.[0]||x.cas||'0000-0000-0000',Hazard:x.name,'Target amount':String(x.count),'Analytical method':x.method};return p.headers.map(k=>set[k]??'');};
   const at=p.headers.indexOf('Scenario title'),pos=old?p.plan.findIndex(r=>r[at]===old.title):p.plan.length;p.plan=p.plan.filter(r=>!old||r[at]!==old.title);p.plan.splice(pos,0,...v.hazards.map(make));
   if(old&&old.title!==v.title.trim())records.forEach(r=>{if(r.project===p.id&&r.scenario===old.title){r.scenario=v.title.trim();persist(r);}});portal.saveSurvey();dialog.close();back();});
  const t=(label,key,extra={})=>input({label,value:v[key],oninput:x=>{v[key]=x;},...extra});
  if(step===0)area.append(card(null,t('Scenario title','title',{required:true})),card(null,choices({label:'What type of subject you want to add?',value:v.kind,options:[['area','Area subject'],['person','Person subject']],onchange:x=>{v.kind=x;}}),t('Job Title','job',{required:true}),t('Shift length','shift',{required:true,type:'number',unit:'hours'}),t('Task Description','task')));
  else{
   const list=h('div'),add=()=>{v.hazards.push({name:'',method:'',count:1});haz();};
   const haz=()=>{list.replaceChildren(...v.hazards.map((x,i)=>{const method=input({label:'Analytical method',value:x.method,oninput:y=>{x.method=y;}});return h('section',{class:'wsCard inner'},h('div',{class:'wsRowHead'},h('h3',{text:'Hazard scenario '+(i+1)}),iconBtn('Remove hazard','trash',()=>{v.hazards.splice(i,1);haz();})),pick({label:'Search hazard',search:true,required:true,value:x.name,options:HAZ[x.name]||!x.name?hazardOptions():[[x.name,x.name],...hazardOptions()],onchange:y=>{x.name=y;x.cas='';x.method=HAZ[y]?.[4]||'';method.set(x.method);}}),row(method,input({label:'# of Samples',type:'number',step:1,required:true,value:x.count,oninput:y=>{x.count=y;}})));}));changed(area);};haz();
   const kind=choices({label:'Sample type',required:true,value:v.type,options:TYPES,onchange:x=>{v.type=x;}});kind.classList.add('titled');
   area.append(h('section',{class:'wsCard'},kind,h('div',{class:'wsRowHead'},h('h3',{text:'Hazards of concern'}),iconBtn('Add hazard','plus',add)),list,h('div',{class:'wsCenter'},btn('Add another',add))),card('Equipment',pick({label:'Sample media',required:true,value:v.media,options:[...new Set([...own.media,v.media].filter(Boolean))],onchange:x=>{v.media=x;}})));
  }
  const prev=btn('Previous',()=>{step=0;draw();},'teal'),next=btn('Next',()=>{step=1;draw();});prev.disabled=!step;next.disabled=!!step;
  body.replaceChildren(steps(['Subject data','Sample data'],step,i=>{step=i;draw();}),area,right(prev,next),h('div',{class:'wsFoot'},old?Object.assign(btn('Delete scenario',()=>confirmBox('Are you sure you want to delete the selected entry?',()=>{const at=p.headers.indexOf('Scenario title');p.plan=p.plan.filter(r=>r[at]!==old.title);portal.saveSurvey();dialog.close();back();}),'danger'),{disabled:lock}):h('span'),save));
  gate(save,area,()=>[{ok:()=>!lock&&!!whole()}]);
 }draw();
}
function employeePlan(p,refresh){
 const {dialog,body}=popup('Edit Employee Details',{back:refresh}),staff=people(p),shownName=n=>p.employeeNames?.[n]||n;
 function first(who=''){
  const name=input({label:'Employee Name',disabled:true,value:who&&shownName(who)}),num=pick({label:'Employee Number',value:who,options:[['','— Select an employee —'],...Object.entries(staff)],onchange:n=>{who=n;name.set(n?shownName(n):'');changed(body);}}),next=btn('Next',()=>second(who));
  body.replaceChildren(num,name,right(next));gate(next,body,()=>[{ok:()=>!!who}]);
 }
 function second(who){
  const fact=(label,v)=>h('div',{class:'wsFact'},h('small',{text:label}),h('b',{text:v})),fresh=input({label:'New Employee Name',required:true,max:80});
  const save=btn('Confirm',()=>{(p.employeeNames||={})[who]=fresh.read();portal.saveSurvey();dialog.close();refresh();});
  body.replaceChildren(fact('Employee Number',staff[who]),fact('Employee Name',shownName(who)),fact('No. of Samples',String(records.filter(r=>r.project===p.id&&r.subject===who).length)),h('hr'),fresh,right(btn('Back',()=>first(who),'outline'),save));gate(save,body,()=>[fresh]);
 }
 first();
}
function autoload(){
 const {body}=popup('Autoload Lab Results',{size:'wide'}),part=(kind,cols)=>[h('h3',{class:'wsAgency',text:kind+' Lab Results'}),h('div',{class:'wsSplit'},h('div',{},h('h4',{text:'Template of the '+kind+' Lab Results'}),btn('Download '+kind+' Lab results template',async()=>{try{const {downloadTable}=await import('./report-export.js');await downloadTable(kind+' lab results template',cols,[]);}catch{toast('Download unavailable.');}})),h('div',{},h('h4',{text:'Import of the '+kind+' Lab Results'}),dropzone('Import '+kind+' lab results','.xlsx',()=>toast('Lab imports are available in the myIH portal. This demo uses example results.'))))];
 body.append(h('h2',{class:'plain',text:'Import / Export of Lab Results'}),h('p',{text:'Download the Excel template for the lab results on the left. On the right, upload a filled-in Excel file to import lab results linked to this project. Chemical and noise lab results are imported separately. Please ensure the file follows the correct format before uploading.'}),...part('Chemical',['Sample ID','Hazard','CAS-number','Sample result','TWA result','Unit','Analytical method','Volume (liters)','Total time (minutes)','Total mass','Total mass unit']),h('hr'),...part('Noise',['Sample ID','ACGIH/NIOSH dBA','ACGIH/NIOSH % Dose','OSHA HCP dBA','OSHA HCP % Dose','OSHA PEL dBA','OSHA PEL % Dose','LAS max dBA','LAS max time']));
}
function locks(host,p){
 host.querySelector('.wsLocks')?.remove();const [box,field]=searchBox('Search');
 host.append(h('div',{class:'wsLocks'},h('div',{class:'wsToolbar'},h('h2',{text:'Project Locks'}),h('span',{class:'gap'}),box,btn('New project lock',()=>portal.lockDialog(host,p,()=>locks(host,p)),'','plus')),table({label:'Project locks',search:field,cols:['Start date','End date'],rows:p.locks.map(([a,b])=>({cells:[longDate(a),longDate(b)]}))})));
}

/* ---------- Daily log tags ---------- */
/* @ people and areas, # samples, $ checked samples or instruments. Arrow keys, Enter or a click choose one. */
function tagger(field,source){
 const id=uid(),menu=h('div',{class:'wsMenu wsTags',popover:'manual',role:'listbox',id,'aria-label':'Tags'});field.after(menu);field.autocomplete='off';
 Object.entries({role:'combobox','aria-autocomplete':'list','aria-expanded':'false','aria-controls':id}).forEach(([k,v])=>field.setAttribute(k,v));
 let shown=[],at=0,from=-1;
 const names=()=>Object.entries(source()).flatMap(([m,list])=>list.map(([n])=>m+n)).sort((a,b)=>b.length-a.length);
 const close=()=>{if(menu.matches(':popover-open'))menu.hidePopover();field.setAttribute('aria-expanded','false');field.removeAttribute('aria-activedescendant');shown=[];};
 const mark=()=>{[...menu.querySelectorAll('[role=option]')].forEach((n,i)=>{n.classList.toggle('active',i===at);n.setAttribute('aria-selected',String(i===at));if(i===at){n.scrollIntoView({block:'nearest'});field.setAttribute('aria-activedescendant',n.id);}});};
 function choose(i){
  const [name]=shown[i],end=field.selectionStart,head=field.value.slice(0,from+1)+name+' ';field.value=head+field.value.slice(end).replace(/^\s/,'');field.focus();field.setSelectionRange(head.length,head.length);close();
 }
 function update(){
  const typed=field.value.slice(0,field.selectionStart),m=typed.match(/(^|\s)([@#$])([^@#$]{0,40})$/);if(!m)return close();
  const list=source()[m[2]],word=m[3].toLowerCase();from=typed.length-m[3].length-1;
  if(list.some(([n])=>m[3].startsWith(n+' ')))return close();
  shown=list.filter(([n,d])=>(n+' '+d).toLowerCase().includes(word)).slice(0,30);
  if(!shown.length&&(word||list.length))return close();at=0;
  menu.replaceChildren(h('small',{text:{'@':'Tag a Person or an Area','#':'Tag a Sample or ALL Samples','$':'Checked a Sample, an Instrument or ALL Samples'}[m[2]]}),...(shown.length?shown.map(([n,d],i)=>h('div',{role:'option',id:id+'o'+i,onpointerdown:e=>e.preventDefault(),onclick:()=>choose(i)},h('b',{text:m[2]+' '+n}),h('span',{text:d}))):[h('p',{text:m[2]==='@'?'Add a person or area to this day first.':'Add a sample to this day first.'})]));
  if(!menu.matches(':popover-open'))menu.showPopover();field.setAttribute('aria-expanded','true');
  const r=field.getBoundingClientRect();Object.assign(menu.style,{left:r.left+'px',width:Math.max(280,r.width)+'px',maxHeight:Math.min(280,r.top-16)+'px'});menu.style.top=Math.max(8,r.top-menu.offsetHeight-6)+'px';mark();
 }
 field.addEventListener('input',update);field.addEventListener('click',update);field.addEventListener('blur',close);
 field.addEventListener('keydown',e=>{
  if(!shown.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();at=(at+(e.key==='ArrowDown'?1:-1)+shown.length)%shown.length;mark();}
  else if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();choose(at);}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}
 });
 const split=text=>{const out=[],list=names();let rest='',i=0;while(i<text.length){const hit='@#$'.includes(text[i])&&list.find(n=>text.startsWith(n,i)&&!/[\w-]/.test(text[i+n.length]||' '));if(hit){if(rest)out.push(rest);rest='';out.push([hit[0],hit.slice(1)]);i+=hit.length;}else rest+=text[i++];}if(rest)out.push(rest);return out;};
 return {find:text=>split(text).filter(Array.isArray),paint:(text,open)=>split(text).map(x=>Array.isArray(x)?h('button',{type:'button',class:'wsTag t'+'@#$'.indexOf(x[0]),onclick:()=>open(...x)},x[0]+x[1]):document.createTextNode(x))};
}
function checkSample(r,time){r.lastCheck=new Date(portal.isoDate(r.date)+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+', '+clock(time).replace(/^.*\((.*)\)$/,'$1');persist(r);}
function sky(entry){
 const metric=profile.units.startsWith('C');const parts=entry.split(', '),when=/day$/.test(parts[0])?parts.shift():'Weather',take=t=>{const i=parts.findIndex(x=>t.test(x));return i<0?'':parts.splice(i,1)[0];},temp=take(/°F$/),damp=take(/%RH$/),wind=take(/MPH$/),way=take(/^From /),press=take(/inHg$/),warm=metric&&temp?Math.round((parseFloat(temp)-32)/1.8)+' °C':temp,push=metric&&press?Math.round(parseFloat(press)*33.8639)+' hPa':press;
 return h('div',{class:'wsSky'},h('b',{text:when}),h('div',{},h('strong',{text:warm||'—'}),h('p',{},[damp&&'Humidity: '+damp,(wind||way)&&'Wind: '+[wind,way].filter(Boolean).join(', '),push&&'Pressure: '+push,parts.length&&'Precipitation: '+parts.join(', ')].filter(Boolean).map((x,i)=>[i?h('br'):null,x]).flat())));
}

/* ---------- Account menu ---------- */
const ACCOUNT='myih-demo-account-v1',profile={name:'Sam Davidson',email:'sam.davidson@example.com',phone:'5555550100',role:'Industrial hygienist',team:'DEMO',units:'Fahrenheit, inHg',digest:true,locks:true};
try{Object.assign(profile,JSON.parse(sessionStorage.getItem(ACCOUNT))||{});}catch{}
const me=()=>profile;
function paintAccount(){
 const who=document.querySelector('#explore .who');if(!who)return;
 who.querySelector('b').textContent=profile.name;who.querySelector('span').textContent=profile.team;
}
const saveAccount=()=>{try{sessionStorage.setItem(ACCOUNT,JSON.stringify(profile));}catch{}paintAccount();};
function manageAccount(){
 const {dialog,body}=popup('Manage account',{size:'wide'}),name=input({label:'Name',value:profile.name,required:true,max:60}),email=input({label:'Email address',value:profile.email,type:'email',required:true}),phone=input({label:'Phone number',value:profile.phone}),role=input({label:'Job title',value:profile.role});
 const units=pick({label:'Weather units',value:profile.units,options:['Fahrenheit, inHg','Celsius, hPa']}),digest=toggle('Email me when lab results are added',profile.digest),lock=toggle('Email me when a project is locked',profile.locks);
 const save=btn('Save changes',()=>{Object.assign(profile,{name:name.read(),email:email.read(),phone:phone.read(),role:role.read(),units:units.read(),digest:digest.read(),locks:lock.read()});saveAccount();dialog.close();toast('Profile saved for this visit.');});
 body.append(card('Profile',row(name,role),row(email,phone)),card('Settings',units,digest,lock),card('Security',h('p',{class:'soft',text:'Password and two-step sign-in are managed on the myIH sign-in page. This preview has no password.'})),right(save));gate(save,body,()=>[name,email]);
}
function switchAccount(){
 const {dialog,body}=popup('Account selection',{size:'small'});body.append(h('p',{class:'soft',text:'Select an account to sign in to'}),...[['DEMO','Sample data for this preview'],['TRAINING','Same sample data, for practice']].map(([n,d])=>h('button',{type:'button',class:'wsAccount','aria-pressed':String(profile.team===n),onclick:()=>{profile.team=n;saveAccount();dialog.close();showTab('dashboard');}},h('b',{text:n}),h('small',{text:d}))));
}
function accountMenu(){
 const who=document.querySelector('#explore .who');if(!who)return;
 const id=uid(),menu=h('div',{class:'wsMenu wsAccountMenu',popover:'auto',id,role:'menu','aria-label':'Account'}),item=(label,fn)=>h('button',{type:'button',role:'menuitem',onclick:()=>{menu.hidePopover();fn();}},label);
 menu.append(item('Manage account',manageAccount),item('Switch account',switchAccount),h('hr'),item('Log out',()=>{if(document.getElementById('sandboxModal').open)return document.getElementById('closePreview').click();exitExplore();go(0);}));
 const trigger=h('button',{type:'button',class:'wsWho',popovertarget:id,'aria-haspopup':'menu','aria-label':'Account menu'});who.append(trigger,ico('down',20),menu);
 menu.addEventListener('toggle',e=>{if(e.newState!=='open')return;const r=who.getBoundingClientRect();Object.assign(menu.style,{left:r.left+12+'px',top:r.bottom-6+'px',width:r.width-24+'px'});menu.querySelector('button').focus();});
 menu.addEventListener('keydown',e=>{const list=[...menu.querySelectorAll('button')],i=list.indexOf(document.activeElement);if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();list[(i+(e.key==='ArrowDown'?1:-1)+list.length)%list.length].focus();}});
 paintAccount();
}

/* ---------- Connect the screens ---------- */
const oldTab=window.showTab;
window.showTab=tab=>{
 if(!VIEW[tab])return oldTab(tab);
 document.querySelectorAll('#exNav li').forEach(li=>{const on=li.dataset.tab===tab;li.classList.toggle('on',on);li.querySelector('button').setAttribute('aria-pressed',String(on));});
 const picker=document.querySelector('.workspacePicker');if(picker)picker.value=tab;main().scrollTop=0;hideTip();VIEW[tab]();
};
window.openFinished=id=>openSample(records.find(r=>r.id===id));
const drawOld=window.drawHDash;window.drawHDash=()=>document.getElementById('dashStart')?drawOld():undefined;
for(const p of portal.all())for(const r of p.added||[])if(!records.includes(r))records.push(r);
document.addEventListener('DOMContentLoaded',()=>{
 accountMenu();
 topbar.querySelector('.platformMenu')?.after(backButton);
 document.querySelectorAll('#exNav li').forEach(li=>{li.querySelector('svg')?.replaceWith(ico(li.dataset.tab));});
 if(location.hash==='#survey-dashboard')openSurveyLink();
});
return {h,ico,btn,iconBtn,input,pick,choices,tick,toggle,card,row,right,steps,gate,page,popup,table,listPage,confirmBox,toast,setBack,longDate,hash,typeOf,TYPES,subjectForm,subjectView,subjectLabel,sampleForm,openSample,weatherForm,dayNav,overview,autoload,locks,agencyNames,noiseNames:()=>own.noise.map(a=>a.name),hazardOptions,HAZ,isArea,people,tagger,checkSample,sky,me};
})();
