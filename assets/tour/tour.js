document.querySelectorAll('[data-switch]').forEach(group => {
  const buttons = group.querySelectorAll('[data-panel-id]');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(option => {
        const selected = option === button;
        option.setAttribute('aria-pressed', String(selected));
        document.getElementById(option.dataset.panelId).hidden = !selected;
      });
    });
  });
});

const questions = document.querySelector('.tourQuestions');
function countAnswers() {
  const pending = [...questions.querySelectorAll('fieldset')].filter(group =>
    !group.querySelector(':checked') && !group.querySelector('textarea')?.value.trim()).length;
  const counter = document.getElementById('qCount');
  counter.textContent = pending + ' remaining';
  counter.setAttribute('role','status');
}
questions.addEventListener('input',countAnswers);
countAnswers();

document.querySelectorAll('[data-hazard]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('hazSel').value = button.dataset.hazard;
    hazChange();
    document.getElementById('valIn').value = button.dataset.value;
    logResult();
  });
});

/* Inside the page, a pop-up stays within the sandbox frame and dims only that frame. */
function keepInFrame(dialog) {
  const shell = document.querySelector('#sandbox .shell');
  if (document.getElementById('sandboxModal').open || !shell) return;
  const top = shell.getBoundingClientRect();
  if (top.top < 0 || top.bottom > innerHeight) shell.scrollIntoView({block:'center', behavior:'instant'});
  dialog.classList.add('inFrame'); shell.classList.add('dimmed');
  const place = () => {
    const r = shell.getBoundingClientRect();
    dialog.style.maxHeight = r.height-32+'px'; dialog.style.maxWidth = r.width-32+'px';
    dialog.style.left = r.left+scrollX+(r.width-dialog.offsetWidth)/2+'px';
    dialog.style.top = r.top+scrollY+Math.max(16,(r.height-dialog.offsetHeight)/2)+'px';
  };
  place();
  const watch = new ResizeObserver(place); watch.observe(dialog); watch.observe(shell);
  dialog.addEventListener('close', () => {
    watch.disconnect();
    if (!document.querySelector('#sandbox dialog.inFrame[open]')) shell.classList.remove('dimmed');
  }, {once:true});
}
function tourDialog(title) {
  const dialog = document.createElement('dialog');
  const show = dialog.showModal.bind(dialog);
  dialog.showModal = () => {show(); keepInFrame(dialog);};
  dialog.className = 'sampleWindow';
  dialog.setAttribute('aria-label', title);
  const header = document.createElement('div');
  header.className = 'sampleBar';
  const heading = document.createElement('strong');
  heading.textContent = title;
  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close ' + title);
  close.textContent = '×';
  close.onclick = () => dialog.close();
  header.append(heading, close);
  const body = document.createElement('div');
  body.className = 'sampleWindowBody';
  dialog.append(header, body);
  document.getElementById('sandbox').append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  return {dialog, body};
}

let endTime = '10:00';
const timeDisplay = document.getElementById('pickTime');
function formatTime(value) {
  const [hour, minute] = value.split(':');
  return (Number(hour) % 12 || 12) + ':' + minute + (Number(hour) < 12 ? ' AM' : ' PM');
}
timeDisplay.onclick = () => {
  const {dialog, body} = tourDialog('Select time');
  dialog.classList.add('clockWindow');
  body.innerHTML = '<label>End time <input required type="time"></label><div class="clockDial" aria-label="Choose time on clock"></div><div class="clockActions"><button type="button">Cancel</button><button class="btn" type="button">OK</button></div>';
  const field = body.querySelector('input');
  const dial = body.querySelector('.clockDial');
  field.value = endTime;
  let selectingHour = true;
  function draw() {
    const [hour, minute] = (field.value || endTime).split(':').map(Number);
    dial.replaceChildren();
    for(let i=0;i<12;i++){
      const button = document.createElement('button');
      const number = selectingHour ? (i || 12) : i*5;
      button.textContent = selectingHour ? number : String(number).padStart(2,'0');
      button.setAttribute('aria-label', number + (selectingHour ? ' hours' : ' minutes'));
      const active = selectingHour ? i === hour%12 : number === minute;
      button.setAttribute('aria-pressed', String(active));
      button.style.left = (50 + 39*Math.sin(i*Math.PI/6)) + '%';
      button.style.top = (50 - 39*Math.cos(i*Math.PI/6)) + '%';
      button.onclick = () => {
        const h = selectingHour ? i+(hour>=12?12:0) : hour;
        field.value = String(h).padStart(2,'0') + ':' + String(selectingHour ? minute : number).padStart(2,'0');
        selectingHour = !selectingHour;
        draw();
        dial.querySelector('[aria-pressed=true]')?.focus();
      };
      dial.append(button);
    }
  }
  field.oninput = draw;
  body.querySelector('.clockActions button').onclick = () => dialog.close();
  body.querySelector('.clockActions .btn').onclick = () => {
    if (!field.reportValidity()) return;
    endTime = field.value;
    timeDisplay.textContent = formatTime(endTime);
    dialog.close();
  };
  draw();
  dialog.showModal();
};

const sssSamples = [
  {id:'#1-SG-Test', subject:'Mark S', hazard:'1,1,1,2-Tetrachloro-2,2-difluoroethane', result:'0.50000 ppm', details:{
    equipment:['Serial: 12434','Calibrated using: XYZ Company 32','Sample media: Media 52-','Sample media serial number: 1234'],
    cas:'76-11-9', start:'08:00 (08:00 am)', end:'20:00 (08:00 pm)', duration:720, twa:'TWA: N/A',
    flow:['Initial flowrate: 0.050 L/min','Final flowrate: 0.050 L/min','Average flowrate: 0.050 L/min','Volume (Liters): 36.000'],
    results:['Sample result: 0.50000 ppm','TWA result: 0.50000 ppm','Method: TBD','Volume: 36.000 L',
      'Total time: 720 (minutes)','Occupational Exposure Limits: 500.00000']}},
  {id:'#BerylliumSample1', subject:'Sam', hazard:'Beryllium', result:'0.00010 μg/m3', details:{
    equipment:['Serial: 12434','Calibrated using: XYZ Company 32','Sample media: Media 52-','Sample media serial number: 12341223'],
    cas:'7440-41-7', start:'08:00 (08:00 am)', end:'16:00 (04:00 pm)', duration:480, twa:'TWA: N/A',
    flow:['Initial flowrate: 2.000 L/min','Final flowrate: 2.000 L/min','Average flowrate: 2.000 L/min','Volume (Liters): 960.000'],
    results:['Sample result: 0.00010 μg/m3','TWA result: 0.00010 μg/m3','Method: OSHA Method 1023','Volume: 960.000 L',
      'Total time: 480 (minutes)','Occupational Exposure Limits: 0.20000','Action level: 0.10000','Total mass: 22.00000 ug']}}
];
for(const sample of sssSamples) {
  records.push({...sample, project:'SSS Inc.',client:'SSS Inc.',date:'11/19/26',shift:'full shift',
    instrument:'XYZ Company',sampler:'Sam Garrison',start:'08:00 am',end:sample.details.end,duration:sample.details.duration,
    category:sample.details.cas ? 4 : null});
}
for(const sample of records) sample.originalId=sample.id;

const glyphs = {
  edit:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zm17.71-10.04a1 1 0 0 0 0-1.41L18.2 3.29a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z',
  download:'M5 20h14v-2H5zm14-11h-4V3H9v6H5l7 7z', calendar:'M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14z',
  send:'M2 21l21-9L2 3v7l15 2-15 2z', clip:'M16.5 6v11a4.5 4.5 0 0 1-9 0V5a3 3 0 0 1 6 0v11a1.5 1.5 0 0 1-3 0V6h-1.5v10a3 3 0 0 0 6 0V5a4.5 4.5 0 0 0-9 0v12a6 6 0 0 0 12 0V6z'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="'+glyphs[name]+'"/></svg>';}
function uiButton(label,action,style='btn',symbol=''){
  const b=document.createElement('button');b.type='button';b.className=style;b.setAttribute('aria-label',label);
  if(symbol)b.innerHTML=icon(symbol);
  if(!style.includes('iconOnly'))b.append(label);
  b.onclick=action;return b;
}
function editFields(title,fields,save){
  const {dialog,body}=tourDialog(title),form=document.createElement('form');form.className='weatherForm';
  const inputs=fields.map(({label,value,options,pattern})=>{
    const wrap=document.createElement('label'),input=document.createElement(options?'select':'input');
    if(options)options.forEach(v=>input.add(new Option(v,v)));
    input.value=value||'';input.required=true;input.maxLength=160;if(pattern)input.pattern=pattern;
    wrap.append(label,input);form.append(wrap);return input;
  });
  const submit=document.createElement('button');submit.className='btn';submit.textContent='Save';form.append(submit);
  const status=document.createElement('p');status.setAttribute('role','status');form.append(status);
  form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const error=save(inputs.map(i=>i.value.trim()));if(error)status.textContent=error;else dialog.close();};
  body.append(form);dialog.showModal();inputs[0].focus();
}
function openFinished(id){
  const r=records.find(sample=>sample.id===id);if(!r)return;
  showRecord({id:r.id,type:r.shift,sampler:r.sampler||'Sam Davidson',instrument:r.instrument,equipment:[r.project,r.subject],
    hazard:r.hazard,status:'Finished',start:r.start||'7:00 AM',end:r.end,duration:r.duration,
    results:[r.result],...r.details},r);
}
function showRecord(record,source) {
  const displayId=source ? record.id.replace(/^#\s*/, '# ') : record.id,{dialog,body}=tourDialog(displayId);
  dialog.classList.add('recordWindow');body.classList.add('recordBody');
  const project=source && portal.project(source.project);
  const frozen=()=>project && portal.locked(project,portal.isoDate(source.date));
  function action(label,handler,style,symbol){
    const b=uiButton(label,handler,style,symbol);b.disabled=!!frozen();return b;
  }
  function edit(label,fields,apply){
    editFields(label,fields,values=>{
      if(frozen())return 'This survey date is locked.';
      if(values.some(v=>/[<>]/.test(v)))return 'Use plain text for this field.';
      const error=apply(values);if(error)return error;
      (project.recordChanges||={})[source.originalId]={id:source.id,sampler:source.sampler,shift:source.shift,subject:source.subject,result:source.result,details:source.details};
      portal.saveSurvey();dialog.close();
      document.getElementById('exContentContainer')?.dispatchEvent(new Event('recordchange'));
      openFinished(source.id);
    });
  }
  function section(label,lines=[],className=''){
    const s=document.createElement('section');s.className=className;
    if(label){const h=document.createElement('h3');h.textContent=label;s.append(h);}
    for(const line of lines){const p=document.createElement('p');p.textContent=line;s.append(p);}
    body.append(s);return s;
  }
  const intro=section(null,[],'recordIntro'),title=document.createElement('h2');title.textContent=displayId;intro.append(title);
  for(const text of ['Sample type: '+record.type,'Sampler: '+record.sampler]){const p=document.createElement('p');p.textContent=text;intro.append(p);}
  if(project){
    const head=dialog.querySelector('.sampleBar strong');
    head.after(action('Rename sample',()=>edit('Rename sample',[{label:'Sample ID',value:source.id,pattern:'#?[A-Za-z0-9_\\-]+'}],([value])=>{
      const id='#'+value.replace(/^#/,'');if(records.some(r=>r!==source&&r.id===id))return 'That sample ID is already in use.';source.id=id;
    }),'iconOnly recordPencil','edit'));
    const subjects=()=>[...new Set([source.subject,...records.filter(r=>r.project===source.project&&r.date===source.date).map(r=>r.subject),...(surveyDrafts.get(source.project+'|'+source.date)?.keys()||[])])];
    intro.prepend(action('Move sample',()=>edit('Move sample',[{label:'Subject',value:source.subject,options:subjects()}],([v])=>{source.subject=v;}),'btn recordRight'));
  }
  section(record.instrument,record.equipment);
  section('Hazards',[record.hazard+(record.cas?' - # '+record.cas:'')]);
  const status=section('Current status: '+record.status,[],'recordStatus');
  function editSample(label){edit(label,[{label:'Sample type',value:record.type},{label:'Sampler',value:record.sampler}],([type,sampler])=>{source.shift=type;source.sampler=sampler;});}
  if(project)status.prepend(action('Edit finished sample',()=>editSample('Edit finished sample'),'btn recordRight recordWarn'));
  const small=document.createElement('h4');small.textContent='Sample times';status.append(small);
  const table=document.createElement('table');table.innerHTML='<thead><tr><th>Start</th><th>End</th><th>Duration</th></tr></thead>';
  const row=table.createTBody().insertRow();
  [record.start,record.end||'—',record.duration?record.duration+' min':'—'].forEach(v=>row.insertCell().textContent=v);
  if(record.duration){const tr=table.createTFoot().insertRow();const cell=tr.insertCell();cell.colSpan=2;cell.textContent='Total Duration';tr.insertCell().textContent=record.duration+' min';}
  status.append(table);const check=document.createElement('p');check.innerHTML='<b>Last check:</b>  ';check.append(record.lastCheck||'Has not been checked');status.append(check);
  if(record.twa||record.flow){
    const method=section(null,[],'recordMethod');
    for(const [name,lines] of [['TWA method',record.twa?[record.twa]:[]],['Flow rate',record.flow||[]]]){
      if(!lines.length)continue;const h=document.createElement('b');h.textContent=name;method.append(h);
      for(const line of lines){const p=document.createElement('p');p.textContent=line;method.append(p);}
    }
  }
  const results=section('Sample results',[],'recordResults');
  const sub=document.createElement('strong');sub.textContent=record.hazard;results.append(sub);
  if(project&&record.results.length)results.append(action('Edit',()=>edit('Edit sample result',[{label:'Sample result',value:source.result}],([v])=>{
    source.result=v;source.details={...source.details,results:[(record.results[0].startsWith('Sample result:')?'Sample result: ':'')+v,...record.results.slice(1)]};
  }),'recordEdit','edit'));
  for(const line of record.results){const p=document.createElement('p');p.textContent=line;results.append(p);}
  if(project)body.append(action('Edit sample',()=>editSample('Edit sample'),'btn recordFull'));
  dialog.showModal();
}

document.getElementById('finishDemo').onsubmit = event => {
  event.preventDefault();
  const [h,m] = endTime.split(':').map(Number);
  const overnight = document.getElementById('overnight').checked;
  const duration = h*60+m-480+(overnight?1440:0);
  const status = document.getElementById('finishStatus');
  if (duration <= 0 || duration > 1440) {
    status.textContent = 'Choose an end time within 24 hours after the 8:00 AM start. Select Overnight for a finish on the next day.';
    timeDisplay.focus();
    return;
  }
  const final = Number(document.getElementById('finalFlow').value);
  const average = (0.05+final)/2;
  status.textContent = 'Sample finished · '+duration+' min · '+(duration*average).toFixed(3)+' L';
  showRecord({id:'#BR-062124-001', type:'personal task sample', sampler:'Sam Garrison', instrument:'Pocket Pump',
    equipment:['Serial: P-014','Calibrated using: Flow Calibrator FC-02','Sample media: charcoal tube · lot CT-2406'],
    hazard:'Toluene and o-xylene', status:'Finished', start:'8:00 AM', end:formatTime(endTime)+(overnight?' (+1 day)':''), duration,
    lastCheck:'Post-sample flow check at '+formatTime(endTime), twa:event.target.elements.twa.value,
    flow:['Initial: 0.050 L/min','Final: '+final.toFixed(3)+' L/min','Average: '+average.toFixed(3)+' L/min','Volume: '+(average*duration).toFixed(3)+' L'],
    results:duration===120 && final===0.05 ? ['Toluene · 8.0 ppm','o-Xylene · 3.0 ppm','Method: NIOSH 1501'] : ['No laboratory results for this edited example.']});
};

document.addEventListener('click', event => {
  const button = event.target.closest('[data-open-record]');
  if (!button) return;
  const card = button.closest('.sampleCard');
  const lines = card.querySelector('.sampleLines').innerText.split('\n').map(s=>s.trim());
  const field = prefix => (lines.find(line=>line.startsWith(prefix)) || '').split(': ').slice(1).join(': ').replace(/,$/,'');
  const id = card.querySelector('.sampleTop b').textContent;
  const completed = id === '#SG-050224-01';
  const instrument = card.querySelector('.skc').textContent;
  const manganese = field('Hazards').startsWith('Manganese');
  showRecord({id, type:field('Sample type'), sampler:'Sam Davidson', instrument,
    equipment:manganese ? ['Sample media: filter cassette','Calibration: pump flow verified'] : [field('Sample type')],
    hazard:field('Hazards') || field('Hazard'), status:completed?'Finished':lines.at(-1).replace(/\.$/,''),
    start:(field('Start time')||field('Collected')||field('Logged')).split(' (')[0],
    end:completed?'2:55 PM':null,duration:completed?480:null,lastCheck:field('Last check'),
    flow:manganese?['Initial: 2.000 L/min'].concat(completed?['Final: 2.000 L/min','Average: 2.000 L/min','Volume: 960.000 L']:[]):null,
    results:completed?['Manganese · 0.014 mg/m³ (example result)']:['No laboratory result entered.']});
});

// Question groups saved in this browser, keyed by their position in the list.
const groupDrafts = new Map(DEMO.groups.map((g,i)=>[i,g]));

const initialSwitchTab = window.switchSubTab;
const initialQuestionForms = window.renderQuestionGroups;
const areaSubjects=new Set(DEMO.areas);
const weatherEntries=new Map();
const surveyDrafts=new Map();

window.switchSubTab=function(prefix,view){
  const container=document.getElementById(prefix+'ContentContainer');
  initialSwitchTab(prefix,view);
  if(container.dataset.project)portal.decorate(container,view);
  document.querySelectorAll('#'+prefix+'ContentContainer .panelHd').forEach(header=>{
    if(header.textContent==='Live Track Log')header.textContent='Daily log';
  });
};
window.renderQuestionGroups=function(host,groups,project){
  initialQuestionForms(host,groups,project);
  const buttons=host.querySelectorAll('.questionActions button');
  buttons.forEach((button,index)=>{
    button.onclick=async()=>{
      const rows=[];
      host.querySelectorAll('details').forEach((details,groupIndex)=>{
        if(index===0&&!details.querySelector('.exportChoice input:checked'))return;
        const data=new FormData(details.querySelector('form'));
        for(const prompt of groups[groupIndex][1]) rows.push([groups[groupIndex][0],prompt,data.getAll(prompt).join(', ')]);
      });
      try{const {downloadTable}=await import('./report-export.js');await downloadTable('Survey questions',['Group','Question','Answer'],rows);}
      catch{const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Download unavailable.';button.after(status);}
    };
  });
};
function renderProjectDownloads(container){
  const kinds=[
    ['Download Chain of Custody','custody',row=>true],
    ['Download Employee Notifications for Chemical samples','chemical',row=>!row[2].startsWith('Noise')],
    ['Download Employee Notifications for Noise samples','noise',row=>row[2].startsWith('Noise')]
  ];
  const project = container.dataset.project || 'Hazards Survey';
  const projectSamples = records.filter(r=>r.project===project).map(r=>[...sampleRow(r),r.duration]);
  const projectInfo = MOCK.projects.find(r=>r[0]===project);
  const notifications=document.createElement("section");notifications.className="notificationForms";
  const heading = document.createElement('h2');
  heading.textContent = portal.name(project);
  container.replaceChildren(heading);
  const editable = portal.project(project);
  if(editable){heading.className='plain';const top=WS.h('div',{class:'wsHead'});heading.replaceWith(top);top.append(heading,WS.btn('Edit Project',()=>portal.wizard(project),'','edit'));}

  for(const [title,kind,include] of kinds){
    const form=document.createElement('form');
    form.className='configDownload';
    form.innerHTML=`<h3>${title}</h3><div><label>From<input required type="date" name="from"></label><label>To<input required type="date" name="to"></label>${kind==="noise"?'<label>Report Type<select><option>Statutory</option><option>Non-statutory</option></select></label>':''}<button disabled class="btn" type="submit">Download</button></div><p role="status"></p>`;
    const {from,to}=form.elements;
    const dates=()=>{to.min=from.value;form.querySelector('button').disabled=!(from.value && to.value && from.value<=to.value);};
    to.addEventListener('input',dates);
    from.addEventListener('input',dates);dates();
    form.onsubmit=async event=>{
      event.preventDefault();
      const rows=projectSamples.filter(row=>{
        const [month,day,year]=row[4].split('/');
        const date='20'+year+'-'+month+'-'+day;
        return include(row) && (kind==='custody'||!areaSubjects.has(row[1])) && date>=from.value && date<=to.value;
      });
      const status=form.querySelector('[role=status]');
      if(!rows.length){status.textContent='No example records in this date range.';return;}
      try {
        const {downloadReport}=await import('./report-export.js');
        await downloadReport(kind,portal.name(project),rows,{recipient:portal.recipient(project),from:from.value,to:to.value,job:portal.project(project)?.job || projectInfo?.[1],client:portal.clientName(portal.project(project)?.client) || projectInfo?.[2]});
        status.textContent='Download ready.';
      } catch {
        status.textContent='Download unavailable. Please try again.';
      }
    };
    if(kind==='custody')container.append(form);
    else notifications.append(form);
  }
  container.append(notifications);
  const upload=document.createElement('section');upload.className='configDownload';
  upload.innerHTML='<h3>Upload Autoload Lab Results</h3><button class="btn" type="button">Autoload lab results</button><p hidden>Lab imports are available in the myIH portal. This demo uses example results.</p>';
  upload.querySelector('button').onclick=()=>{if(editable)WS.autoload();else upload.querySelector('p').hidden=false;};container.append(upload);
}
function expandProjectSurvey(projName){
 const project=portal.project(projName);
 if(!project)return;
 if(document.getElementById('explore').style.display!=='flex'){openSandbox();enterExplore();showTab('projects');}
 const main=document.getElementById('exMain');
 WS.setBack(null);main.classList.remove('dashboardView');
 main.innerHTML=`<button type="button" class="questionLink" onclick="showTab('projects')">← Projects</button>`+svHTML('ex');
 const title=main.querySelector('.svTitle');
 title.textContent=project.name;
 const contact=document.createElement('span');contact.textContent=portal.contact(project).person;title.append(contact);
 const country=document.createElement('span');country.textContent=portal.address(project).country;title.append(country);
 const tools=document.createElement('div');tools.className='projectExports';
 main.querySelector('.svHead').prepend(tools);
 const back=main.firstElementChild;back.textContent='‹　Back';tools.append(back);
 for(const [label,subjectOnly] of [['Download subjects',true],['Download Excel',false]]){
  const button=document.createElement('button');button.type='button';button.className='btn';button.innerHTML=icon('download');button.append(label);tools.append(button);
  button.onclick=async()=>{
   const samples=records.filter(r=>r.project===projName);
   try{
    const {downloadTable}=await import('./report-export.js');
    if(subjectOnly)await downloadTable('Subjects',['Subject','Number of samples'],[...new Set(samples.map(r=>r.subject))].map(name=>[name,samples.filter(r=>r.subject===name).length]));
    else await downloadTable('Project samples',['Sample ID','Subject','Hazard','Sample type','Survey date','Result'],samples.map(sampleRow));
   }catch{const status=document.createElement('span');status.setAttribute('role','status');status.textContent='Download unavailable.';tools.append(status);}
  };
 }
 main.querySelector('[data-view=questions]').textContent='Questions';
 document.getElementById('exContentContainer').dataset.project=projName;
 switchSubTab('ex','survey_dash');main.scrollTop=0;main.querySelector('button').focus();
}
function planChart(samples,days,planned){
 const milestones=days.map(date=>samples.filter(r=>r.date===date).length);
 const ceiling=Math.max(samples.length,planned,1);
 const y=count=>(125-count/ceiling*100).toFixed(1);
 let total=0,path='M40 125';
 milestones.forEach((n,i)=>{total+=n;path+=' H'+(40+(i+1)*345/days.length).toFixed(1)+' V'+y(total);});
 return `<svg class="planChart" viewBox="0 0 425 154" role="img" aria-label="${samples.length} samples taken of ${planned} planned"><path d="${path} H385 V125 H40Z" fill="#e2edec"/><path d="${path}" fill="none" stroke="#73a2a2" stroke-width="3"/><path d="M40 20V125H385" fill="none" stroke="#777"/><path d="M40 ${y(planned)}H385" stroke="#666" stroke-dasharray="4 4"/><g fill="#4d4b57" font-size="11"><text x="17" y="129">0</text><text x="15" y="${Number(y(planned))+4}">${planned}</text><text x="40" y="148">${days[0]}</text><text x="385" y="148" text-anchor="end">${days.at(-1)}</text></g></svg>`;
}
function projectWorkspace(container,tab){
 const project=container.dataset.project, samples={filter:test=>records.filter(r=>r.project===project&&test(r)),map:fn=>records.filter(r=>r.project===project).map(fn)};
 const data=portal.project(project);
 if(tab==='loc_info')return portal.drawing(container,data);
 if(tab==='project_dash')return WS.overview(container,data);
 const day=document.createElement('select');day.setAttribute('aria-label','Survey date');
 const dates=[...new Set([portal.shortDate(data.day),...samples.map(r=>r.date)])];
 dates.sort((a,b)=>portal.isoDate(b).localeCompare(portal.isoDate(a))).forEach(date=>day.add(new Option(date,date)));
 day.value=portal.shortDate(data.day);
 container.innerHTML='<div class="surveyDate"><h2>Survey Dashboard</h2><div class="dayPick"></div></div><div class="svGrid"><section><h3>Samples &amp; Subjects</h3><div class="panelBd"></div></section><section><div class="panel"><div class="panelHd">Daily log</div><details><summary>Daily log information <i aria-hidden="true">i</i></summary><ul class="wsLogHelp"><li><b>@</b> Tag a Person or an Area.</li><li><b>#</b> Tag a Sample or ALL Samples</li><li><b>✓</b> Checked a Sample or ALL Samples</li></ul></details><div class="dlFeed"></div></div><div class="panel"><div class="panelHd">Weather conditions</div><p>No weather conditions added</p></div></section></div>';
 container.querySelector('.dayPick').append(day);
 const actions=document.createElement('div');actions.className='subjectActions';
 const logHeader=container.querySelector('.panelHd');
 const downloadLog=document.createElement('button');downloadLog.type='button';downloadLog.className='btn';downloadLog.textContent='Download PDF';
 logHeader.append(downloadLog);logHeader.classList.add('dailyLogHeader');
 downloadLog.onclick=async()=>{
  const entries=[...container.querySelectorAll('.dlFeed .dlMsg')].map(el=>el.textContent.trim());
  try{const {downloadDailyLog}=await import('./report-export.js');downloadDailyLog(project,day.value,entries);}
  catch{const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Download unavailable.';logHeader.after(status);}
 };
 const heading=container.querySelector('.svGrid h3');
 heading.replaceWith(actions);actions.append(heading);
 function drafts(){
  if(!surveyDrafts.has(noteKey()))surveyDrafts.set(noteKey(),new Map());
  return surveyDrafts.get(noteKey());
 }
 const refreshDay=()=>{render();applyLock();};
 for(const type of ['area','person']){
  const btn=document.createElement('button');btn.type='button';btn.className='btn';btn.textContent='Add '+type;actions.append(btn);
  btn.onclick=()=>WS.subjectForm(data,day.value,type,undefined,refreshDay);
 }
 const noteKey=()=>project+'|'+day.value;
 function seededNotes(list){
  if(projectNotes.has(noteKey()))return projectNotes.get(noteKey());
  if(!list.length)return [];
  if(project!=='SSS Inc.'||day.value!=='11/19/26')return DEMO.notes(list.filter(r=>r.data&&!r.added));
  const rows=[
   ['08:04','S','Sam Garrison','Started #1-SG-Test on @Mark S and #BerylliumSample1 on @Sam. Both pumps pre-calibrated.'],
   ['11:30','S','Sam Garrison','Checked $BerylliumSample1, 2.000 L/min and holding.'],
   ['13:12','S','Sam Garrison','@Mark S Which station did you move to after lunch?'],
   ['13:18','M','Mark S','Packing station 2. I moved over at 13:15.'],
   ['16:20','S','Sam Garrison','#1-SG-Test is labeled. The field sheet is in the sample bag.']
  ];
  return rows;
 }
 const composer=document.createElement('form');composer.className='dlComposer';
 composer.innerHTML='<input aria-label="Daily log entry" placeholder="Type a message…"><input type="file" hidden aria-label="Select attachment">';
 const field=composer.firstElementChild,file=composer.lastElementChild;
 const dayList=()=>samples.filter(r=>r.date===day.value);
 const tags=WS.tagger(field,()=>{
  const list=dayList(),subjects=[...new Set([...list.map(r=>r.subject),...Object.keys(data.subjectInfo||{}).filter(k=>k.startsWith(day.value+'|')).map(k=>k.slice(day.value.length+1))])];
  const runs=list.map(r=>[r.id.slice(1),r.subject+' · '+r.hazard]),tools=[...new Set(list.map(r=>r.instrument))].map(n=>[n,'Instrument · '+list.filter(r=>r.instrument===n).length+' sample'+(list.filter(r=>r.instrument===n).length===1?'':'s')]);
  return {'@':subjects.map(n=>[n,WS.isArea(data,n)?'Area':'Person'+(WS.people(data)[n]?' · #'+WS.people(data)[n]:'')]),'#':[...(runs.length?[['ALL Samples','Everything collected today']]:[]),...runs],'$':[...(runs.length?[['ALL Samples','Mark every sample checked']]:[]),...runs,...tools]};
 });
 const attach=uiButton('Attach file',()=>file.click(),'iconOnly','clip'),send=uiButton('Send message',null,'iconOnly','send');send.type='submit';
 composer.append(attach,send);
 const attachment=document.createElement('span');attachment.className='attachmentName';attachment.hidden=true;
 container.querySelector('.dlFeed').after(attachment,composer);
 file.onchange=()=>{attachment.textContent=file.files[0]?.name||'';attachment.hidden=!attachment.textContent;};
 composer.onsubmit=async event=>{
  event.preventDefault();if(portal.locked(data))return;const value=field.value.trim(),selected=file.files[0],key=noteKey(),iso=data.day;
  if(!value&&!selected)return;
  if(selected && selected.size>350000){attachment.textContent='Choose an attachment under 350 KB for this preview.';return;}
  let asset=null;
  if(selected){
   send.disabled=true;
   try{const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(selected);});asset={name:selected.name,url};}
   catch{attachment.textContent='Could not read the attachment.';return;}
   finally{send.disabled=portal.locked(data);}
  }
  if(key!==noteKey()||portal.locked(data,iso))return;
  const notes=seededNotes(samples.filter(r=>r.date===day.value)).slice(),sender=WS.me().name;
  const time=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});notes.push([time,sender[0],sender,value,asset]);
  for(const [mark,name] of tags.find(value))if(mark==='$')for(const r of dayList())if(name==='ALL Samples'||r.id.slice(1)===name||r.instrument===name)WS.checkSample(r,time);
  projectNotes.set(key,notes);portal.saveSurvey();field.value='';file.value='';file.onchange();render();const feed=container.querySelector('.dlFeed');feed.scrollTop=feed.scrollHeight;
 };
 function paintNotes(list,when){
  const feed=container.querySelector('.dlFeed');feed.replaceChildren();const notes=seededNotes(list);
  if(!notes.length){const p=document.createElement('p');p.className='wsNone';p.textContent='Nothing here, write something to start the log…';feed.append(p);}
  notes.forEach(([time,initial,name,text,asset],index)=>{
   const row=document.createElement('article');row.className='dlMsg logEntry';
   const meta=document.createElement('header');meta.innerHTML='<i></i><span></span><time></time>';
   meta.children[0].textContent=initial.slice(0,1);meta.children[1].textContent=name;
   meta.children[2].textContent=when.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+', '+time;
   const bubble=document.createElement('div');bubble.className='logBubble';const words=document.createElement('span');words.append(...tags.paint(text,(mark,tag)=>{const r=list.find(x=>x.id.slice(1)===tag);if(mark==='@')WS.subjectView(data,day.value,WS.isArea(data,tag)?'area':'person',tag,()=>{});else if(r)openFinished(r.id);}));bubble.append(words);
   if(asset?.url?.startsWith('data:')){const link=document.createElement('a');link.download=asset.name;link.href=asset.url;link.textContent=asset.name;bubble.append(link);}
   if(name===WS.me().name){
    const edit=uiButton('Edit comment',()=>editFields('Edit comment',[{label:'Comment',value:text}],([value])=>{
     if(portal.locked(data))return 'This date is locked.';const current=seededNotes(list).slice();current[index]=[time,initial,name,value,asset];projectNotes.set(noteKey(),current);portal.saveSurvey();render();
    }),'iconOnly','edit');edit.disabled=portal.locked(data);bubble.append(edit);
   }
   row.append(meta,bubble);feed.append(row);
  });
 }
 function render(){
  const list=samples.filter(r=>r.date===day.value),when=new Date(portal.isoDate(day.value)+'T12:00:00');
  const format=(weekday,month)=>when.toLocaleDateString('en-GB',{weekday,day:'numeric',month,year:'numeric'}).replace(',','');
  container.querySelector('.surveyDate h2').textContent='Survey Dashboard, '+format('short','short');
  for(const option of day.options)option.textContent=new Date(portal.isoDate(option.value)+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).replace(',','');
  const planned=Object.keys(data.subjectInfo||{}).filter(k=>k.startsWith(day.value+'|')).map(k=>k.slice(day.value.length+1));
  const subjects=[...new Set([...list.map(r=>r.subject),...drafts().keys(),...planned])];
  const cards=container.querySelector('.panelBd');cards.replaceChildren();
  subjects.forEach((subject,index)=>{
   const card=document.createElement('article');card.className='ssCard';
   const head=document.createElement('div');head.className='ssHd';
   const info=data.subjectInfo?.[day.value+'|'+subject],label=data.subjectLabels?.[subject]||WS.subjectLabel(data,subject);
   if(project==='SSS Inc.'&&subject==='Sam'&&!info||info?.kind==='person'&&!info.ppe?.respirator?.length){head.classList.add('incomplete');const warning=document.createElement('b');warning.textContent='⚠　 Not all data is filled in.';head.append(warning);}
   head.append(uiButton('Download subject',async()=>{try{const {downloadTable}=await import('./report-export.js');await downloadTable(label,['Sample ID','Subject','Hazard','Sample type','Survey date','Result'],list.filter(r=>r.subject===subject).map(sampleRow));}catch{head.append(' Download unavailable.');}},'iconOnly','download'));
   const kind=WS.isArea(data,subject)?'area':'person',title=uiButton(label+' →',()=>WS.subjectView(data,day.value,kind,subject,()=>card.querySelector('[aria-label="Download subject"]').click()),'subjectName'),edit=uiButton('Edit subject',()=>WS.subjectForm(data,day.value,kind,subject,refreshDay),'iconOnly','edit');edit.disabled=portal.locked(data);head.append(title,edit);
   const area=document.createElement('div');area.className='ssBody';
   const add=uiButton('Add sample',()=>WS.sampleForm(null,undefined,{project,subject,kind,date:day.value}),'btn subjectAdd');add.disabled=portal.locked(data);area.append(add);
   for(const [id,hazard,shift] of drafts().get(subject)||[]){const tile=document.createElement('div');tile.className='sampleCard';tile.innerHTML='<b>'+esc(id)+'</b><div class="sampleLines">Sample type: '+esc(shift)+'<br>Hazards: '+esc(hazard)+'<br>Awaiting collection</div>';area.append(tile);}
   for(const r of list.filter(r=>r.subject===subject)){
    const tile=document.createElement('div');tile.className='sampleCard';
    if(r.category===null||r.category===undefined)tile.classList.add('pending');tile.innerHTML='<div class="sampleTop"><b>'+esc(r.id)+'</b><span>'+esc(r.instrument)+'</span></div><div class="sampleLines"></div>';
    tile.firstChild.append(uiButton('Open sample',()=>openFinished(r.id),'openS'));
    const done=!r.running,scored=r.category!==null&&r.category!==undefined;const lines=['Sample type: '+r.shift.toLowerCase(),'Hazards: '+r.hazard+',','Start time: '+((r.start||'').match(/\((.+)\)/)?.[1]||r.start||'07:00 am')+'.','Last check: '+(r.lastCheck||'Has not been checked'),done?'Sample has finished.':'Sample is running.'];if(done&&scored)lines.push('Sample has finished and has results.');
    tile.lastChild.textContent=lines.join('\n');area.append(tile);
   }
   card.append(head,area);cards.append(card);
  });
  paintNotes(list,when);
 }
 container.addEventListener('recordchange',function refresh(){if(cardsHost.isConnected)render();else container.removeEventListener('recordchange',refresh);});
 const cardsHost=container.querySelector('.panelBd');
 const weather=container.querySelector('.svGrid section:last-child .panel:last-child');
 const weatherButton=document.createElement('button');weatherButton.className='openS';weatherButton.textContent='Add condition';weather.append(weatherButton);
 const weatherNow=()=>weatherEntries.get(noteKey())||(dayList().length?DEMO.weather(portal.isoDate(day.value)):[]);
 const paintWeather=()=>{const now=weatherNow();weather.querySelector('p').hidden=!!now.length;weather.querySelectorAll('.wsSky').forEach(n=>n.remove());weather.querySelector('p').after(...now.map(WS.sky));};
 weatherButton.onclick=()=>WS.weatherForm(entry=>{if(portal.locked(data))return;weatherEntries.set(noteKey(),[...weatherNow(),entry]);portal.saveSurvey();paintWeather();});
 const dateInput=document.createElement('input');dateInput.type='date';dateInput.value=data.day;dateInput.setAttribute('aria-label','Choose survey date');const picker=document.createElement('label');picker.className='calendarPick';picker.innerHTML=icon('calendar');picker.append(dateInput);day.after(picker);
 for(const delta of [-1,1]){
  const b=uiButton(delta<0?'Previous day':'Next day',()=>{const d=new Date(data.day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+delta);changeDate(d.toISOString().slice(0,10));},'dayArrow');b.textContent=delta<0?'‹':'›';picker.parentElement.append(b);
 }
 function changeDate(iso){
  if(!iso)return;
  portal.setDay(data,iso);const short=portal.shortDate(iso);
  if(![...day.options].some(o=>o.value===short))day.add(new Option(short,short));
  day.value=short;dateInput.value=iso;render();paintWeather();applyLock();
 }
 function applyLock(){
  const frozen=portal.locked(data);
  [...actions.querySelectorAll('button'),...container.querySelectorAll('.subjectAdd'),...composer.elements,weatherButton].forEach(el=>el.disabled=frozen);
  portal.lockNotice(container,data);portal.badge(container,data);
 }
 day.onchange=()=>changeDate(portal.isoDate(day.value));dateInput.onchange=()=>changeDate(dateInput.value);
 render();paintWeather();applyLock();
}
document.querySelectorAll('#svGuided .panelHd').forEach(header=>{
 if(header.textContent==='Live Track Log')header.textContent='Daily log';
});

// Project records use stable keys so renaming a project preserves its survey history.
const portal = (() => {
const planHeaders = ["Scenario title", "Job title", "Shift length", "Subject type", "Task description", "Media", "Sample type", "Hazard CAS-number", "Hazard", "Target amount", "Analytical method"];
const xyPlan = [
 [
  "Loading bay day shift",
  "Loading operator",
  "12",
  "person",
  "Transfer checks and loading rounds",
  "Media 52-",
  "full shift",
  "106-99-0",
  "1,3-Butadiene",
  "2",
  "Osha 56"
 ],
 [
  "Packaging line noise",
  "Packaging operator",
  "8",
  "person",
  "Run and clear the packaging line",
  "Noise dosimeter",
  "full shift",
  "0000-0000-0000",
  "Noise Dose",
  "3",
  "OSHA"
 ],
 [
  "Maintenance shop noise",
  "Maintenance technician",
  "10",
  "person",
  "Inspect and service shop equipment",
  "Noise dosimeter",
  "full shift",
  "0000-0000-0000",
  "Noise Dose",
  "1",
  "OSHA"
 ],
 [
  "Transfer station afternoon shift",
  "Transfer operator",
  "8",
  "person",
  "Monitor the transfer station",
  "Media 52-",
  "full shift",
  "106-99-0",
  "1,3-Butadiene",
  "2",
  "Osha 56"
 ],
 [
  "Dispatch area noise",
  "Dispatch coordinator",
  "8",
  "person",
  "Coordinate staging and dispatch",
  "Noise dosimeter",
  "full shift",
  "0000-0000-0000",
  "Noise Dose",
  "1",
  "OSHA"
 ]
];
const sssPlan = [
 [
  "SSS. Inc. Operator",
  "Loader",
  "12",
  "person",
  "12 hr",
  "Media 52-",
  "full shift",
  "106-99-0",
  "1,3-Butadiene",
  "1",
  "Osha 56"
 ],
 [
  "LoadingOperator",
  "Loading",
  "12",
  "person",
  "Routine Duties",
  "Media 52-",
  "full shift",
  "106-99-0",
  "1,3-Butadiene",
  "1",
  "Osha 56"
 ],
 [
  "NoiseTest",
  "Noise",
  "12",
  "person",
  "Routine Duties",
  "52- #0514",
  "full shift",
  "0000-0000-0000",
  "Noise Dose",
  "1",
  "OSHA"
 ],
 [
  "Sam test",
  "123",
  "12",
  "person",
  "1234",
  "noise dose",
  "full shift",
  "76-11-9",
  "1,1,1,2-Tetrachloro-2,2-difluoroethane",
  "1",
  "TBD"
 ],
 [
  "Beryllium",
  "Beryllium Sample",
  "8",
  "person",
  "Routine Duties",
  "Media 52-",
  "full shift",
  "7440-41-7",
  "Beryllium",
  "1",
  null
 ]
];
 const storageKey='myih-demo-projects-v2';
 const projectList=new Map(), clients=new Map();
 const main=()=>document.getElementById('exMain');
 const xyzIndex=MOCK.qgroups.length;
 const xyz={name:'XYZ Questions',frequency:'once',all:false,questions:[
  {text:'What was the production rate for the day?',type:'Free text'},
  {text:'What was the employee’s body positioning?',type:'Select',options:'Standing\nSeated\nKneeling\nReaching overhead'},
  {text:'What tasks did the employee perform while sampling?',type:'Multi-select',options:'Answer X\nAnswer Y\nAnswer Z'},
  {text:'Did any product drip from the liquid line?',type:'Radio',options:'Yes\nNo'}
 ]};
 MOCK.qgroups.push([xyz.name,'4','']);groupDrafts.set(xyzIndex,xyz);
 const shortDate=iso=>iso.slice(5,7)+'/'+iso.slice(8,10)+'/'+iso.slice(2,4);
 const isoDate=short=>'20'+short.slice(6)+'-'+short.slice(0,2)+'-'+short.slice(3,5);
 const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);};
 const copy=o=>JSON.parse(JSON.stringify(o));
 const clientName=id=>clients.get(id)?.name||'';
 const group=i=>groupDrafts.get(i);
 const clientContact={person:'Alice Dignam',phone:'2155550142',email:'alice.dignam@example.com'};
 const philadelphia={line1:'442 Fairmount Ave',line2:'443 Fairmount Ave',city:'Philadelphia',state:'PA',zip:'19123',country:'United States'};
 for(const [name,,recent] of MOCK.clients){
  const [person,line1,city,state,zip]=DEMO.people[name];
  clients.set(name,{id:name,name,recent,contact:{person,phone:'5555550'+(110+clients.size),email:person.replace(/^Dr\. /,'').toLowerCase().replace(' ','.')+'@example.com'},address:{line1,line2:'',city,state,zip,country:'United States'}});
 }
 for(const name of ['LLL Inc.','SSS Inc.'])clients.set(name,{id:name,name,contact:{...clientContact},address:{...philadelphia},recent:'Dec 01, 2026'});
 function makeProject(id,name,job,client,recent=''){
  const c=clients.get(client),dates=records.filter(r=>r.project===id).map(r=>isoDate(r.date)).sort();
  return {id,name,job,client,recent,description:'',contact:{...c.contact},address:{...c.address},recipient:{},
   sameContact:false,sameAddress:false,sameRecipient:false,groups:[xyzIndex],noise:'OSHA HCP',chemical:'OSHA',
   flags:{},exceptions:[],locks:[],answers:{},strokes:[],baseDrawing:false,plan:[],headers:planHeaders,
   day:dates.at(-1)||today()};
 }
 for(const [name,job,client,recent] of MOCK.projects){
  const p=makeProject(name,name,job,client,recent);
  Object.assign(p,DEMO.setup[name]);projectList.set(name,p);
 }
 for(const [name,job,client] of [['XY98 Company','9988888','LLL Inc.'],['XYA Company','New_job_number','LLL Inc.'],['LLL Inc.','15435','LLL Inc.'],['SSS Inc.','SSS-2026','SSS Inc.']]){
  const p=makeProject(name,name,job,client,'Dec 01, 2026');
  p.address.line2='';Object.assign(p,DEMO.setup[name]);p.groups=[...p.groups,xyzIndex];projectList.set(name,p);
 }
 Object.assign(projectList.get('XY98 Company'),{plan:[...copy(xyPlan),...projectList.get('XY98 Company').plan]});
 Object.assign(projectList.get('SSS Inc.'),{plan:[...copy(sssPlan),...projectList.get('SSS Inc.').plan],baseDrawing:true,day:'2026-11-19'});
 function save(){
  try{sessionStorage.setItem(storageKey,JSON.stringify({clients:[...clients],projects:[...projectList],groups:[...groupDrafts],notes:[...projectNotes],weather:[...weatherEntries],subjects:[...surveyDrafts].map(([k,v])=>[k,[...v]])}));}
  catch{/* Storage can be unavailable in private browsing. The open workspace stays usable. */}
 }
 try{
  const prior=JSON.parse(sessionStorage.getItem(storageKey));
  if(prior){
   for(const [map,entries] of [[clients,prior.clients],[projectList,prior.projects],[groupDrafts,prior.groups]]){
    map.clear();for(const [key,value] of entries)map.set(key,value);
   }
   for(const [k,v] of prior.notes||[])projectNotes.set(k,v);
   for(const [k,v] of prior.weather||[])weatherEntries.set(k,v);
   for(const [k,v] of prior.subjects||[])surveyDrafts.set(k,new Map(v));
   for(const [i,g] of groupDrafts)MOCK.qgroups[i]=[esc(g.name),String(g.questions.length),g.frequency==='each'&&!g.all?'Daily':''];
  }
 }catch{/* Begin a fresh demo when browser storage is unavailable. */}
 const contact=p=>p.sameContact?clients.get(p.client).contact:p.contact;
 const address=p=>p.sameAddress?clients.get(p.client).address:p.address;
 const addressText=a=>[a.line1,a.line2,[a.city,a.state,a.zip].filter(Boolean).join(' '),a.country].filter(Boolean).join('\n');
 const locked=(p,day=p.day)=>p.locks.some(([from,to])=>from<=day&&day<=to);
 const setDay=(p,value)=>{p.day=value;save();};
 function el(tag,text,cls){
  const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;
 }
 function button(text,click,cls='btn'){
  const b=el('button',text,cls);b.type='button';b.onclick=click;return b;
 }
 function bar(...items){const node=el('div',undefined,'portalBar');node.append(...items);return node;}
 function card(title){const a=el('section',undefined,'portalCard');if(title)a.append(el('h3',title));return a;}
 function field(parent,label,value='',options={}){
  const wrap=el('label',label,'portalField');
  const input=el(options.choices?'select':options.multi?'textarea':'input');
  if(options.choices)for(const [id,name] of options.choices.map(v=>Array.isArray(v)?v:[v,v]))input.add(new Option(name,id));
  if(input.tagName==='INPUT')input.type=options.type||'text';
  input.value=value??'';input.required=!!options.required;input.name=options.key||label;input.disabled=!!options.disabled;
  if(options.oninput){input.oninput=()=>options.oninput(input.value);input.onchange=input.oninput;}
  wrap.append(input);parent.append(wrap);return input;
 }
 function checkbox(text,checked,change){
  const label=el('label',undefined,'portalCheck'),input=el('input');input.type='checkbox';input.checked=!!checked;
  input.onchange=()=>change(input.checked);label.append(input,document.createTextNode(text));return label;
 }
 const page=(title,back,options)=>WS.page(title,back,options);
 function directory(tab){
  const isProject=tab==='projects',recent=v=>v||'';
  const rows=[...(isProject?projectList:clients).values()].map(item=>isProject?
   {cells:[item.name,'# '+String(item.job).replace(/^#\s*/,''),clientName(item.client),recent(item.recent),WS.iconBtn('Edit '+item.name,'edit',()=>wizard(item.id))],open:()=>expandProjectSurvey(item.id)}:
   {cells:[item.name,item.address.city?[item.address.city,item.address.country].filter(Boolean).join(', '):item.address.line1||'',recent(item.recent)],open:()=>clientPage(item.id)});
  WS.listPage(isProject?'Projects':'Client',isProject?'Search projects':'Search on client',isProject?['Project name','Job number','Client name','Recent activity','Actions']:['Name','Address','Recent Activity'],rows,WS.btn(isProject?'New Project':'New client',()=>isProject?wizard():editClient(),'','plus'));
 }
 function clientPage(id){
  const c=clients.get(id),h=WS.h,box=page(c.name,()=>showTab('clients'),{wide:true,plain:true,actions:WS.btn('Edit client',()=>editClient(id),'','edit')});
  const invite=()=>{
   const {dialog,body}=WS.popup('Send account invite',{size:'small'});
   body.append(h('p',{text:c.contact.email?'Preview invitation for '+c.contact.email:'Add a contact email to preview an invitation.'}),h('p',{text:'Demo invitations stay in this browser. No email is sent.'}));
   if(c.contact.email)body.append(WS.right(WS.btn('Simulate invite',()=>{c.invited=true;save();dialog.close();clientPage(id);})));
  };
  const a=c.address,k=c.contact,lines=[a.line1,a.line2,[a.zip,a.city].filter(Boolean).join(' '),a.country].filter(Boolean);
  const info=h('section',{class:'wsCard client'},h('div',{class:'wsRowHead'},h('span',{text:'Client: '+c.name}),WS.btn('Send account invite',invite)),h('div',{class:'wsSplit left'},h('div',{},h('b',{text:c.name}),lines.map(t=>h('p',{text:t}))),h('div',{},h('b',{text:'Contact information'}),h('p',{text:k.person||'No contact added'}),k.phone&&h('p',{class:'wsContact'},WS.ico('phone',16),k.phone),k.email&&h('p',{class:'wsContact'},WS.ico('mail',16),k.email))));
  if(c.invited)info.append(h('p',{class:'wsNote',text:'Demo invitation recorded.'}));
  const mine=[...projectList.values()].filter(p=>p.client===id);
  box.append(h('div',{class:'wsNarrow'},info,h('section',{class:'wsCard client'},h('div',{class:'wsRowHead line'},h('h3',{class:'strong',text:'Projects'}),WS.btn('Start new project',()=>wizard(null,id))),mine.length?mine.map(p=>h('button',{type:'button',class:'wsProjectRow',onclick:()=>expandProjectSurvey(p.id)},h('span',{},p.name,h('small',{text:'Job number: '+String(p.job).replace(/^#\s*/,'')})),WS.ico('arrow'))):h('p',{class:'wsNone',text:'No items found yet.'}))));
 }
 const personFields=[['person','Contact person'],['phone','Phone'],['email','Email']];
 const addressFields=[['line1','Address line 1'],['line2','Address line 2'],['city','City'],['state','State'],['zip','Postal code'],['country','Country']];
 const recipientFields=[['person','Client contact name'],['email','Email address'],['phone','Telephone'],['company','Company name'],['location','Company address']];
 /* Groups of two field names share a row, as they do in the software. */
 function fields(root,data,defs,{disabled=false,required=[],labels={}}={}){
  const made=Object.fromEntries(defs.map(([key,label])=>[key,WS.input({label:labels[key]||label,value:data[key],disabled,required:required.includes(key),type:key==='email'?'email':'text',multi:key==='location',max:key==='location'?400:160,oninput:v=>{data[key]=v;}})]));
  const pairs={city:'state',zip:'country',...(made.company?{email:'phone'}:{})},used=new Set();
  for(const [key] of defs){if(used.has(key))continue;const mate=made[pairs[key]];if(mate){used.add(pairs[key]);root.append(WS.row(made[key],mate));}else root.append(made[key]);}
  return Object.values(made);
 }
 function editClient(id){
  const old=clients.get(id),c=old?copy(old):{id:crypto.randomUUID(),name:'',address:{},contact:{}};c.recipient||={};
  const box=page(old?'Update '+c.name:'Add new Client',()=>old?clientPage(id):showTab('clients'));
  const name=WS.input({label:'Company name',value:c.name,required:true,oninput:v=>{c.name=v;}}),where=WS.card(),who=WS.card('Client Contact Details'),coc=WS.card('Chain of Custody Recipient Details',WS.h('small',{class:'wsHelp',text:'Note: Telephone (without international code)'}));
  const needed=[name,...fields(where,c.address,addressFields,{required:['line1','city','state','zip','country'],labels:{state:'State/Province'}}),...fields(who,c.contact,[['person','Contact person'],['email','Email address'],['phone','Phone number']],{required:['person','email']}),...fields(coc,c.recipient,recipientFields)];
  const submit=WS.btn('Save client',()=>{
   c.name=c.name.trim();if([...clients.values()].some(x=>x.id!==c.id&&x.name.toLowerCase()===c.name.toLowerCase()))return WS.toast('A client with that name already exists.');
   c.recent=new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});
   if(old&&old.name!==c.name)records.forEach(r=>{if(projectList.get(r.project)?.client===c.id)r.client=c.name;});
   clients.set(c.id,c);save();clientPage(c.id);});
  const remove=old&&WS.btn('Delete client',()=>{
   if([...projectList.values()].some(p=>p.client===id))return WS.toast('Delete or move this client’s projects first.');
   WS.confirmBox('Are you sure you want to delete the selected entry?',()=>{clients.delete(id);save();showTab('clients');});},'danger');
  box.append(WS.card(null,name),where,who,coc,WS.h('div',{class:'wsFoot'},remove||WS.h('span'),submit));WS.gate(submit,box,()=>needed);
 }
 const agencies=['OSHA','NIOSH','ACGIH','ACGIH Calculated','DFG','EPA','MSHA','OARS','TNOSHA'];
 const noiseFlags=['Scale Regulatory OEL (For OSHA PEL)','Scale Regulatory Action Level (For OSHA HCP)','Scale non-Regulatory OEL (For ACGIH/NIOSH)'];
 const chemicalFlags=['Apply Brief and Scala method to OEL','Apply Brief and Scala method to Action Level'];
 function wizard(id,clientId){
  const original=projectList.get(id),p=original?copy(original):{...makeProject(crypto.randomUUID(),'','',clientId||clients.keys().next().value),client:clientId||'',contact:{},address:{},noise:'',chemical:'',groups:[]};
  const exit=()=>clientId?clientPage(clientId):showTab('projects'),h=WS.h;
  const names=['Project information','Contact information','Question information','Hazards'];
  let step=0;
  function draw(){
   const box=page(original?'Update '+original.name:'Add new Project',exit),area=h('div'),go=i=>{step=i;draw();};
   box.append(WS.steps(names,step,go),area);
   const text=(label,key,extra={})=>WS.input({label,value:p[key],oninput:v=>{p[key]=v;},...extra});
   if(step===0){
    area.append(WS.card(null,text('Project name','name',{required:true}),WS.pick({label:'Client',search:true,required:true,value:p.client,options:[...clients].map(([key,c])=>[key,c.name]),onchange:v=>{p.client=v;}}),text('Job number','job',{required:true}),text('Project description (if applicable)','description',{multi:true,max:1000})));
   }else if(step===1){
    const c=clients.get(p.client);
    for(const [flag,key,label,defs,inherited] of [
     ['sameContact','contact','Is the contact information the same as the client?',personFields,c?.contact],
     ['sameAddress','address','Is the address information the same as the client?',addressFields,c?.address],
     ['sameRecipient','recipient','Is the chain of custody recipient the same as the client?',recipientFields,c&&clientRecipient(c)]
    ]){
     const section=WS.card(null,WS.tick(label,p[flag],checked=>{p[flag]=checked;draw();},!c));
     if(key==='recipient')section.append(h('small',{class:'wsHelp',text:'Note: Telephone (without international code)'}));
     const same=p[flag]&&c;fields(section,same?{...inherited}:p[key],defs,{disabled:!!same});area.append(section);
    }
   }else if(step===2){
    for(const frequency of ['once','each']){
     const candidates=MOCK.qgroups.map((_,i)=>i).filter(i=>(group(i).all?'once':group(i).frequency)===frequency);
     const ordered=[...p.groups.filter(i=>candidates.includes(i)),...candidates.filter(i=>!p.groups.includes(i))];
     const move=(from,to)=>{
      const order=p.groups.filter(x=>x!==from),pos=order.indexOf(to);if(pos<0)return;
      order.splice(pos+(p.groups.indexOf(from)<p.groups.indexOf(to)?1:0),0,from);p.groups=order;draw();
     };
     area.append(WS.card(null,h('p',{class:'wsType',text:frequency==='once'?'Select a global question group':'Select a daily question group'}),h('table',{class:'wsPlain wsOrder'},h('thead',{},h('tr',{},['Ordering','Question groups','Group type'].map(t=>h('th',{text:t})))),h('tbody',{},ordered.map((i,index)=>{
      const g=group(i),on=g.all||p.groups.includes(i),box=WS.tick('',on,checked=>{p.groups=checked?[...p.groups,i]:p.groups.filter(x=>x!==i);draw();},g.all);box.querySelector('input').setAttribute('aria-label','Use '+g.name);
      const grip=WS.iconBtn('Reorder '+g.name+'. Use the arrow keys.','drag',null);grip.disabled=!p.groups.includes(i);
      grip.onkeydown=e=>{const d={ArrowUp:-1,ArrowDown:1}[e.key];if(!d)return;e.preventDefault();const to=ordered[index+d];if(p.groups.includes(to)){move(i,to);[...document.querySelectorAll('.wsOrder button')].find(b=>b.title===grip.title)?.focus();}};
      const line=h('tr',{},h('td',{},h('span',{class:'wsGrip'},grip,box)),h('td',{text:g.name}),h('td',{text:g.all?'All projects':frequency==='each'?'Daily':''}));
      if(p.groups.includes(i)){line.draggable=true;line.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i));line.ondragover=e=>e.preventDefault();line.ondrop=e=>{e.preventDefault();const from=Number(e.dataTransfer.getData('text/plain'));if(from!==i&&ordered.includes(from)&&p.groups.includes(from))move(from,i);};}
      return line;
     })))));
    }
   }else{
    for(const [title,key,empty,list,flags] of [['Default Noise OEL','noise','Select Noise OEL agency',WS.noiseNames(),noiseFlags],['Default Chemical OEL','chemical','Select OEL agency',WS.agencyNames(),chemicalFlags]]){
     const options=[['',empty],...new Set([...list,p[key]].filter(Boolean))];
     area.append(h('h3',{class:'wsAgency',text:title}),h('div',{class:'wsAgencyPick'},WS.pick({label:'OEL agency',value:p[key],empty,options,onchange:v=>{p[key]=v;draw();}})),...flags.map(t=>WS.toggle(t,p.flags[t],v=>{p.flags[t]=v;},!p[key])));
    }
    area.append(h('h3',{class:'wsAgency',text:'Hazards of concern'}));
    p.exceptions.forEach((item,i)=>{
     const inner=h('div',{},WS.row(WS.pick({label:'Search hazard',search:true,value:item.hazard,options:item.hazard&&!WS.HAZ[item.hazard]?[[item.hazard,item.hazard],...WS.hazardOptions()]:WS.hazardOptions(),onchange:v=>{item.hazard=v;}}),WS.pick({label:'OEL source',value:item.agency,options:[...new Set([...WS.agencyNames(),item.agency].filter(Boolean))],onchange:v=>{item.agency=v;}})),...[['scaleOel',chemicalFlags[0]],['scaleAl',chemicalFlags[1]]].map(([k,t])=>WS.toggle(t,item[k],v=>{item[k]=v;})));
     area.append(h('section',{class:'wsCard'},h('div',{class:'wsRowHead'},h('b',{text:'Hazard '+(i+1)}),h('span',{class:'gap'}),WS.iconBtn('Remove hazard '+(i+1),'trash',()=>{p.exceptions.splice(i,1);draw();}),WS.iconBtn('Collapse hazard '+(i+1),'down',e=>{inner.hidden=!inner.hidden;e.currentTarget.setAttribute('aria-expanded',String(!inner.hidden));})),inner));
    });
    area.append(h('div',{class:'wsCenter'},WS.btn('Add exceptions',()=>{p.exceptions.push({hazard:'',agency:''});draw();})));
   }
   const prev=WS.btn('Previous',()=>go(step-1),'teal'),next=WS.btn('Next',()=>go(step+1));prev.disabled=step===0;next.disabled=step===3;
   const commit=WS.btn(original?'Save project':'Save new project',()=>{
    p.name=p.name.trim();p.job=p.job.trim();p.exceptions=p.exceptions.filter(x=>x.hazard);
    if([...projectList.values()].some(other=>other.id!==p.id&&other.name.toLowerCase()===p.name.toLowerCase()))return WS.toast('Choose a unique project name.');
    if(!original){const c=clients.get(p.client);if(!p.contact.person&&!p.sameContact)p.sameContact=true;if(!p.address.line1&&!p.sameAddress)p.sameAddress=true;p.noise||='OSHA HCP';p.chemical||='OSHA';c.recent=new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});}
    records.forEach(r=>{if(r.project===p.id)r.client=clientName(p.client);});
    p.recent=new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});
    projectList.set(p.id,p);save();expandProjectSurvey(p.id);switchSubTab('ex','project_dash');
   });
   const remove=original&&WS.btn('Delete project',()=>WS.confirmBox('Are you sure you want to delete the selected entry?',()=>{projectList.delete(id);removeDeletedSamples();save();exit();}),'danger');
   if(remove&&original.locks.length){remove.disabled=true;remove.title='This project contains locked dates.';}
   box.append(WS.right(prev,next),h('div',{class:'wsFoot'},remove||h('span'),commit));
   WS.gate(commit,box,()=>[{ok:()=>!!p.name.trim()&&!!p.job.trim()&&clients.has(p.client)}]);
  }draw();
 }
 const clientRecipient=c=>{const own=c.recipient||{};return Object.values(own).some(Boolean)?own:{...c.contact,company:c.name,location:addressText(c.address)};};
 function removeDeletedSamples(){for(let i=records.length-1;i>=0;i--)if(!projectList.has(records[i].project))records.splice(i,1);}
 removeDeletedSamples();
 for(const r of records){const saved=projectList.get(r.project)?.recordChanges?.[r.originalId];if(saved)Object.assign(r,saved);}
 function lockNotice(host,p){
  host.querySelector('.portalLockNotice')?.remove();
  if(locked(p)){const n=el('p','Project locked for '+p.day+'. Records for this date are read-only.','portalLockNotice');n.setAttribute('role','status');host.prepend(n);}
 }
 function lockDialog(container,p,done){
  const {dialog,body}=WS.popup('Project lock',{size:'wide'}),h=WS.h;
  const from=WS.input({label:'Start date',type:'date',required:true}),to=WS.input({label:'End date',type:'date',required:true});
  const add=WS.btn('Add project lock',()=>{
   const a=from.read(),b=to.read();if(!a||!b)return WS.toast('Choose a start date and an end date.');if(b<a)return WS.toast('The end date must be on or after the start date.');
   if(p.locks.some(([x,y])=>x<=b&&a<=y))return WS.toast('This period overlaps an existing lock.');
   p.locks.push([a,b]);p.locks.sort();save();dialog.close();lockNotice(container,p);done?.();
  });
  body.append(h('div',{class:'wsLockText'},h('p',{text:'This feature allows you to define a period during which the project is closed (locked). During a locked period, data within the project can no longer be added, edited or deleted.'}),h('p',{},h('b',{text:'Important:'})),h('p',{text:'Only admin users can add multiple locked periods. A project can have multiple separate locked periods.'}),h('p',{text:'Once a period is locked, the following items can no longer be added, modified or removed:'}),h('ul',{},['Subjects','Samples','Analysis results','Sample plan scenarios','Log notes','Weather conditions','Question answers'].map(t=>h('li',{text:t})))),WS.row(from,to),WS.right(add));
 }
 function drawing(host,p){
  host.replaceChildren();const title=el('h2','Drawing of the work area'),frame=el('div',undefined,'portalDrawing');
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 1120 514');svg.setAttribute('aria-label','Work area drawing');svg.setAttribute('role','img');frame.append(svg);
  let editing=false,strokes=copy(p.strokes),base=p.baseDrawing,active=null;
  const edit=WS.btn('Edit Drawing',()=>{editing=true;menu();},'','edit'),clear=WS.btn('Clear Drawing',()=>{base=false;strokes=[];paint();},'','close'),keep=WS.btn('Save drawing',()=>{p.strokes=strokes;p.baseDrawing=base;save();drawing(host,p);});
  const top=WS.right(clear),foot=WS.right(keep);frame.prepend(top);host.append(bar(title,edit),frame,foot);
  function paint(){
   svg.replaceChildren();
   if(base){const img=document.createElementNS(ns,'image');img.setAttribute('href','assets/tour/work-area.webp');img.setAttribute('width','1120');img.setAttribute('height','514');svg.append(img);}
   for(const points of strokes){
    const path=document.createElementNS(ns,'polyline');path.setAttribute('points',points.join(' '));path.setAttribute('fill','none');path.setAttribute('stroke','#171717');path.setAttribute('stroke-width','3');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);
   }
  }
  function menu(){
   frame.classList.toggle('editing',editing);top.hidden=foot.hidden=!editing;frame.title=editing?'':'Click the edit button to edit the drawing';
  }
  function point(e){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const v=pt.matrixTransform(svg.getScreenCTM().inverse());return Math.round(v.x)+','+Math.round(v.y);}
  svg.onpointerdown=e=>{if(!editing||active!==null)return;active=e.pointerId;svg.setPointerCapture(active);const pos=point(e);strokes.push([pos,pos]);paint();};
  svg.onpointermove=e=>{if(active===e.pointerId){strokes.at(-1).push(point(e));paint();}};
  svg.onlostpointercapture=svg.onpointerup=svg.onpointercancel=()=>{active=null;};
  menu();paint();
 }
 function assigned(p){
  const ids=[...new Set([...p.groups,...MOCK.qgroups.flatMap((_,i)=>group(i).all?[i]:[])])];
  return ids.filter(i=>MOCK.qgroups[i]).map(i=>[i,group(i)]);
 }
 const isDaily=g=>!g.all&&g.frequency==='each';
 const answerKey=(i,g,day)=>i+'|'+(isDaily(g)?day:'once');
 const answerId=q=>JSON.stringify([q.type,q.text]);
 const filled=v=>Array.isArray(v)?v.length>0:!!String(v??'').trim();
 function badge(host,p){
  const tab=host.parentElement.querySelector('.svTabs [data-view=questions]');if(!tab)return;
  let n=0;for(const [i,g] of assigned(p)){
   const values=p.answers[answerKey(i,g,p.day)]?.values||{};
   for(const q of g.questions)if(!filled(values[answerId(q)]))n++;
  }
  tab.replaceChildren(document.createTextNode('Questions'));if(n)tab.append(el('sup',String(n)));
 }
 function questionsView(host,p){
  host.replaceChildren();const title=el('h2','Prompted Questions'),status=el('p');status.setAttribute('role','status');
  const activeGroups=assigned(p);
  async function download(all){
   const rows=[];for(const [i,g] of activeGroups){
    if(!all&&!isDaily(g))continue;
    const days=all&&isDaily(g)?[...new Set([p.day,...Object.keys(p.answers).filter(key=>key.startsWith(i+'|')&&!key.endsWith('|once')).map(key=>key.split('|')[1])])]:[p.day];
    for(const day of days){
     const saved=p.answers[answerKey(i,g,day)];
     for(const q of g.questions){const v=saved?.values[answerId(q)];rows.push([p.name,isDaily(g)?day:'One time',g.name,q.text,Array.isArray(v)?v.join(', '):v||'']);}
    }
   }
   try{const {downloadTable}=await import('./report-export.js');await downloadTable('Prompted Questions',['Project','Survey date','Group','Question','Answer'],rows);status.textContent='Download ready.';}catch{status.textContent='Download unavailable.';}
  }
  title.className='plain';host.append(WS.h('div',{class:'wsHead'},title,WS.h('div',{class:'wsInline'},WS.btn('Download selected daily questions',()=>download(false)),WS.btn('Download all questions',()=>download(true)))),status);
  host.append(WS.dayNav(p,value=>{setDay(p,value);questionsView(host,p);badge(host,p);}));const viewDay=p.day;
  for(const daily of [true,false]){
   host.append(el('h3',daily?'Daily Questions':'One time Questions'));
   const matches=activeGroups.filter(([,g])=>isDaily(g)===daily);
    for(const [i,g] of matches){
    const details=el('details',undefined,'wsQuestions'),summary=el('summary',g.name),f=el('form');
    details.open=matches.length===1;summary.append(WS.ico('down'));details.append(summary,f);host.append(details);
    const key=answerKey(i,g,viewDay),saved=p.answers[key],controls=[];
    const blocked=()=>locked(p,viewDay)||!!(p.answers[key]?.day&&locked(p,p.answers[key].day));
    for(const q of g.questions){
     const id=answerId(q),value=saved?.values[id],stamp=el('small',saved?.at||'','wsStamp'),section=el('fieldset');f.append(section);
     const options=(q.options||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
     let read;
     if(q.type==='Free text'){const input=WS.input({label:q.text,value,multi:true,max:2000});section.append(input);read=input.read;}
     else if(q.type==='Select'){const input=WS.pick({label:q.text,value:value||'',options});section.append(input);read=input.read;}
     else if(q.type==='Select other'){
      const known=!value||options.includes(value),other=WS.input({label:'Other',value:known?'':value}),input=WS.pick({label:q.text,value:known?value||'':'Other',options:[...options.filter(o=>o!=='Other'),'Other'],onchange:v=>{other.hidden=v!=='Other';}});
      other.hidden=known;section.append(input,other);read=()=>input.read()==='Other'?other.read():input.read();
     }else{
      section.append(el('legend',q.text));const inputs=[];for(const option of (options.length?options:['Yes','No'])){
       const label=el('label',undefined,'wsTickRow'),input=el('input');input.type=q.type==='Multi-select'?'checkbox':'radio';input.name=id;input.value=option;
       input.checked=Array.isArray(value)?value.includes(option):value===option;label.append(input,document.createTextNode(option));section.append(label);inputs.push(input);
      }
      read=()=>{const vals=inputs.filter(n=>n.checked).map(n=>n.value);return q.type==='Multi-select'?vals:vals[0]||'';};
     }
     section.append(stamp);
     section.disabled=blocked();controls.push([id,read]);
    }
    const submit=el('button','Submit','wsBtn'),feedback=el('p');feedback.setAttribute('role','status');submit.disabled=blocked();f.append(submit,feedback);
    f.onsubmit=e=>{e.preventDefault();if(blocked()){feedback.textContent='This survey date is locked.';return;}
     p.answers[key]={day:viewDay,at:new Date().toLocaleString('en-US',{month:'short',day:'2-digit',year:'numeric',hour:'numeric',minute:'2-digit'}),values:Object.fromEntries(controls.map(([id,read])=>[id,read()]))};save();badge(host,p);f.querySelectorAll('.wsStamp').forEach(n=>{n.textContent=p.answers[key].at;});feedback.textContent='Answers saved.';
    };
   }
  }lockNotice(host,p);
 }
 const catalog=[...new Map([...sssPlan,...xyPlan].map(row=>[row[7],[row[7],row[8]]])).values(),
  ['71-43-2','Benzene'],['7439-96-5','Manganese'],['67-63-0','Isopropyl Alcohol'],['630-08-0','Carbon Monoxide'],['50-00-0','Formaldehyde']];
 const optionalHeaders=['OEL Source','Action level Source'];
 function planIO(p,status){
  async function download(template){
   try{
    const {writePlan}=await import('./sampling-plan.js');const res=await fetch('assets/tour/empty-plan.xlsx');if(!res.ok)throw Error('Template unavailable.');
    const headers=template?planHeaders:p.headers;
    const lists={'Subject type':['person','area'],'Sample type':['full shift','excursion','short term','grab sample'],'Media':[...new Set([...xyPlan,...sssPlan].map(r=>r[5]))],
     'Hazard CAS-number':catalog.map(pair=>pair[0]),'Hazard':catalog.map(pair=>pair[1])};
    const bytes=writePlan(new Uint8Array(await res.arrayBuffer()),headers,template?[]:p.plan,template?lists:{});
    const a=el('a'),url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
    a.href=url;a.download=template?'Sampling plan template.xlsx':'Sample plan - '+p.name+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
    status.textContent='Download ready.';
   }catch(err){status.textContent=err.message||'Download unavailable.';}
  }
  let importing=false;
  async function upload(file){
   if(importing||!file)return;if(locked(p)){status.textContent='This survey date is locked.';return;}
   importing=true;
   try{
    const {readPlan}=await import('./sampling-plan.js');if(file.size>8*1024*1024)throw Error('Choose a workbook smaller than 8 MB.');
    const parsed=readPlan(new Uint8Array(await file.arrayBuffer()),planHeaders,optionalHeaders,catalog,[...agencies,'OSHA PEL','OSHA HCP']);
    if(locked(p))throw Error('This survey date is locked.');
    if(!parsed.rows.length){status.textContent='The workbook has the expected headers and no scenarios.';return;}
    const headers=[...new Set([...p.headers,...parsed.headers])];
    const align=(row,from)=>headers.map(h=>row[from.indexOf(h)]??'');
    const rows=p.plan.map(r=>align(r,p.headers));
    const keys=new Set(rows.map(r=>JSON.stringify(r.map(String))));let added=0;
    for(const incoming of parsed.rows){const row=align(incoming,parsed.headers),key=JSON.stringify(row.map(String));if(!keys.has(key)){keys.add(key);rows.push(row);added++;}}
    p.plan=rows;p.headers=headers;save();
    status.textContent=added+' scenario'+(added===1?'':'s')+' imported. '+(parsed.rows.length-added)+' already in the plan.';
   }catch(err){status.textContent=err.message||'Could not read this Excel file.';}finally{importing=false;}
  }
  return {download,upload};
 }
 function decorate(host,view){
  const p=projectList.get(host.dataset.project);if(!p)return;
  if(view==='questions')questionsView(host,p);
  if(view==='proj_info'){
   WS.locks(host,p);lockNotice(host,p);
  }badge(host,p);
 }
 function recipient(id){
  const p=projectList.get(id);if(!p)return {};
  const c=clients.get(p.client);return p.sameRecipient?clientRecipient(c):p.recipient;
 }
 return {recipient,saveSurvey:save,name:key=>projectList.get(key)?.name||key,project:key=>projectList.get(key),directory,contact,address,clientName,locked,lockNotice,setDay,shortDate,isoDate,drawing,wizard,group,planIO,lockDialog,all:()=>[...projectList.values()],decorate,badge,saveGroups:save};
})();

function openSurveyLink(){
 if(location.hash==='#survey-dashboard' && portal.project('SSS Inc.'))expandProjectSurvey('SSS Inc.');
}
window.addEventListener('hashchange',openSurveyLink);
// workspace.js opens a #survey-dashboard link once its screens are ready.
