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

function tourDialog(title) {
  const dialog = document.createElement('dialog');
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
  {id:'#1-SG-Test', subject:'Mark S', hazard:'1,1,1,2-Tetrachloro-2,2-difluoroethane', result:'Result on file', details:{
    equipment:[], results:[], start:'08:00 (08:00 am)', end:'', duration:null}},
  {id:'#BerylliumSample1', subject:'Sam', hazard:'Beryllium', result:'0.00010 μg/m3', details:{
    equipment:['Serial: 12434','Calibrated using: XYZ Company 32','Sample media: Aircheck 52-','Sample media serial number: 12341223'],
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
  showRecord({id:'#BR-062124-001', type:'personal task sample', sampler:'Sam Garrison', instrument:'SKC Pocket Pump TOUCH',
    equipment:['Serial: P-014','Calibrated using: SKC chek-mate FC-02','Sample media: charcoal tube · lot CT-2406'],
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

// The workspace editor configures reusable questions. Project responses are kept separately.
const groupDrafts = new Map();
function editQuestionGroup(host, index, prompts) {
  const [groupName,,daily] = MOCK.qgroups[index];
  const saved = groupDrafts.get(index) || {
    name:groupName, all:false, frequency:daily ? 'each' : 'once',
    questions:prompts.map(text=>({type:'Free text',text,options:''}))
  };
  const types = ['Free text','Select','Multi-select','Checkbox','Radio'];
  host.innerHTML = '<button class="questionLink" type="button">‹ Back</button><section class="groupEditor"><h2></h2><p>Drag a question type from the right into the group, or select a type to add it.</p><form><button class="btn groupSave">Update group</button><article><h3></h3><div class="groupSettings"><h4>Group configuration</h4><label>Group title<input name="title" required maxlength="120"></label><label><input name="all" type="checkbox"> Ask these questions across all projects, one time</label><fieldset><legend>Ask these questions *</legend><label><input type="radio" name="frequency" value="each"> Every survey moment, per project assigned</label><label><input type="radio" name="frequency" value="once"> One time, per project assigned</label></fieldset></div><div class="editQuestions"></div></article></form><aside aria-label="Question types"></aside></section>';
  const back = host.querySelector('button');
  back.onclick = ()=>showTab('questions');
  const form = host.querySelector('form'), list = form.querySelector('.editQuestions');
  host.querySelector('h2').textContent = 'Update '+saved.name;
  host.querySelector('h3').textContent = saved.name;
  form.elements.title.value = saved.name;
  form.elements.all.checked = saved.all;
  form.elements.frequency.value = saved.frequency;
  const frequency = form.querySelector('fieldset');
  frequency.disabled = saved.all;
  form.elements.all.onchange = ()=>{frequency.disabled=form.elements.all.checked;};
  function add(question, focus) {
    const card = document.createElement('section');
    card.dataset.type = question.type;
    card.innerHTML = '<header><strong></strong><button type="button" aria-label="Remove question">×</button></header><label>What’s your question?<input required maxlength="300" name="prompt"></label>';
    card.querySelector('strong').textContent = question.type+' Question';
    card.querySelector('button').onclick = ()=>card.remove();
    const prompt = card.querySelector('input');
    prompt.value = question.text;
    if (['Select','Multi-select','Radio'].includes(question.type)) {
      const label=document.createElement('label'),options=document.createElement('textarea');
      label.textContent='Answer options (one per line)';options.name='options';options.value=question.options;
      label.append(options);card.append(label);
    }
    list.append(card);
    if(focus) prompt.focus();
  }
  saved.questions.forEach(q=>add(q,false));
  for(const type of types) {
    const btn=document.createElement('button');
    btn.type='button';btn.textContent=type;btn.draggable=true;
    btn.onclick=()=>add({type,text:'',options:''},true);
    btn.ondragstart=e=>e.dataTransfer.setData('text/plain',type);
    host.querySelector('aside').append(btn);
  }
  form.ondragover=e=>e.preventDefault();
  form.ondrop=e=>{e.preventDefault();const type=e.dataTransfer.getData('text/plain');if(types.includes(type))add({type,text:'',options:''},true);};
  form.onsubmit=e=>{
    e.preventDefault();
    const name=form.elements.title.value.trim();if(!name){form.elements.title.focus();return;}
    const questions=[...list.children].map(card=>({type:card.dataset.type,text:card.querySelector('input').value.trim(),options:card.querySelector('textarea')?.value||''}));
    groupDrafts.set(index,{name,all:form.elements.all.checked,frequency:form.elements.frequency.value,questions});
    MOCK.qgroups[index]=[esc(name),String(questions.length),!form.elements.all.checked && form.elements.frequency.value==='each'?'Daily':''];
    portal.saveGroups();
    showTab('questions');
  };
  back.focus();
}

// The marketing page loads the tour after its inline workspace initialization.
const defaultPrompts=[
 ['Are there 5 workers in the confined space?','What is the catalyst?'],
 ['What changed during the survey?'],
 ['What did the crew ask?','How was the question resolved?'],
 ['Where did blasting occur?','Which media were used?','Who was observed?','Which controls were in use?'],
 ['Which tasks were sampled?','When did the shift start?','Were there interruptions?'],
 ['Who was on site?','What work took place?','What follow-up is needed?'],
 ['Which samples are planned for the turnaround?'],
 ['Which welding tasks and controls were observed?'],
 ['Which area was sampled?','What was the sample ID?','When did sampling finish?','What field observations were recorded?']
 ];
const initialShowTab = window.showTab;
const initialSwitchTab = window.switchSubTab;
const initialQuestionForms = window.renderQuestionGroups;
const areaSubjects=new Set(['Garage','Welding Bay A','Boiler Room','Paint Booth 2','Loading Dock']);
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

  for(const [title,kind,include] of kinds){
    const form=document.createElement('form');
    form.className='configDownload';
    form.innerHTML=`<h3>${title}</h3><div><label>From<input required type="date" name="from"></label><label>To<input required type="date" name="to"></label>${kind==="noise"?'<label>Report Type<select><option>Statutory</option></select></label>':''}<button disabled class="btn" type="submit">Download</button></div><p role="status"></p>`;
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
  upload.querySelector('button').onclick=()=>{upload.querySelector('p').hidden=false;};container.append(upload);
}
function expandProjectSurvey(projName){
 const project=portal.project(projName);
 if(!project)return;
 if(!document.getElementById('sandboxModal').open){openSandbox();enterExplore();showTab('projects');}
 const main=document.getElementById('exMain');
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
 const project=container.dataset.project, samples=records.filter(r=>r.project===project);
 const data=portal.project(project);
 if(tab==='loc_info')return portal.drawing(container,data);
 if(tab==='project_dash')return portal.overview(container,data,samples);
 const day=document.createElement('select');day.setAttribute('aria-label','Survey date');
 const dates=[...new Set([portal.shortDate(data.day),...samples.map(r=>r.date)])];
 dates.sort((a,b)=>portal.isoDate(b).localeCompare(portal.isoDate(a))).forEach(date=>day.add(new Option(date,date)));
 day.value=portal.shortDate(data.day);
 container.innerHTML='<div class="surveyDate"><h2>Survey Dashboard</h2><div class="dayPick"></div></div><div class="svGrid"><section><h3>Samples &amp; Subjects</h3><div class="panelBd"></div></section><section><div class="panel"><div class="panelHd">Daily log</div><details><summary>Daily log information <i aria-hidden="true">i</i></summary><p>Use @ for a person, # for a sample and $ for an instrument.</p></details><div class="dlFeed"></div></div><div class="panel"><div class="panelHd">Weather conditions</div><p>No weather conditions added</p></div></section></div>';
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
 function entryForm(label,fields,save){
  const {dialog,body}=tourDialog(label), form=document.createElement('form');
  form.className='weatherForm';
  const inputs=fields.map(([text,choices])=>{
   const wrap=document.createElement('label'), field=document.createElement(choices?'select':'input');
   if(choices)choices.forEach(choice=>field.add(new Option(choice)));
   else field.maxLength=100;
   field.required=true;wrap.append(text,field);form.append(wrap);return field;
  });
  const submit=document.createElement('button');submit.className='btn';submit.textContent=label;
  form.append(submit);body.append(form);
  form.onsubmit=e=>{e.preventDefault();if(portal.locked(data))return;const values=inputs.map(input=>input.value.trim());if(values.every(Boolean)){save(values);portal.saveSurvey();dialog.close();render();applyLock();}};
  dialog.showModal();inputs[0].focus();
 }
 for(const type of ['area','person']){
  const btn=document.createElement('button');btn.type='button';btn.className='btn';btn.textContent='Add '+type;actions.append(btn);
  btn.onclick=()=>entryForm(btn.textContent,[[type==='area'?'Area name':'Employee name']],([name])=>{if(!drafts().has(name))drafts().set(name,[]);});
 }
 const noteKey=()=>project+'|'+day.value;
 function seededNotes(list){
  if(projectNotes.has(noteKey()))return projectNotes.get(noteKey());
  if(!list.length)return [];
  const subject=list[0].subject,sample=list[0].id;
  const rows=project==='SSS Inc.'?[
   ['13:12','S','Sam Garrison','@Mark S Which station did you move to after lunch?'],
   ['13:18','M','Mark S','Packing station 2. I moved over at 13:15.'],
   ['16:20','S','Sam Garrison',sample+' is labeled. The field sheet is in the sample bag.']
  ]:[
   ['08:05','S','Sam Davidson','Field sheet started for '+subject+'.'],
   ['08:12','S','Sam Davidson','Recorded '+sample+' on the field sheet.']
  ];
  return rows;
 }
 const composer=document.createElement('form');composer.className='dlComposer';
 composer.innerHTML='<input aria-label="Daily log entry" placeholder="Type a message…"><input type="file" hidden aria-label="Select attachment">';
 const field=composer.firstElementChild,file=composer.lastElementChild;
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
  const notes=seededNotes(samples.filter(r=>r.date===day.value)).slice(),sender=project==='SSS Inc.'?'Sam Garrison':'Sam Davidson';
  notes.push([new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),'S',sender,value,asset]);
  projectNotes.set(key,notes);portal.saveSurvey();field.value='';file.value='';file.onchange();render();const feed=container.querySelector('.dlFeed');feed.scrollTop=feed.scrollHeight;
 };
 function paintNotes(list,when){
  const feed=container.querySelector('.dlFeed');feed.replaceChildren();const notes=seededNotes(list);
  notes.forEach(([time,initial,name,text,asset],index)=>{
   const row=document.createElement('article');row.className='dlMsg logEntry';
   const meta=document.createElement('header');meta.innerHTML='<i></i><span></span><time></time>';
   meta.children[0].textContent=initial.slice(0,1);meta.children[1].textContent=name;
   meta.children[2].textContent=when.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+', '+time;
   const bubble=document.createElement('div');bubble.className='logBubble';const words=document.createElement('span');words.textContent=text;bubble.append(words);
   if(asset?.url?.startsWith('data:')){const link=document.createElement('a');link.download=asset.name;link.href=asset.url;link.textContent=asset.name;bubble.append(link);}
   if(name===(project==='SSS Inc.'?'Sam Garrison':'Sam Davidson')){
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
  const subjects=[...new Set([...list.map(r=>r.subject),...drafts().keys()])];
  const cards=container.querySelector('.panelBd');cards.replaceChildren();
  subjects.forEach((subject,index)=>{
   const card=document.createElement('article');card.className='ssCard';
   const head=document.createElement('div');head.className='ssHd';
   const sss=project==='SSS Inc.',label=data.subjectLabels?.[subject] || ((sss&&subject==='Mark S')?'#444555 | Mark S':(sss&&subject==='Sam')?'#321123 | Sam':subject);
   if(sss&&subject==='Sam'){head.classList.add('incomplete');const warning=document.createElement('b');warning.textContent='⚠　 Not all data is filled in.';head.append(warning);}
   head.append(uiButton('Download subject',async()=>{try{const {downloadTable}=await import('./report-export.js');await downloadTable(label,['Sample ID','Subject','Hazard','Sample type','Survey date','Result'],list.filter(r=>r.subject===subject).map(sampleRow));}catch{head.append(' Download unavailable.');}},'iconOnly','download'));
   const title=uiButton(label+' →',()=>{const {dialog,body}=tourDialog(label);const heading=document.createElement('h2');heading.textContent=label;body.append(heading);
    for(const r of list.filter(r=>r.subject===subject))body.append(uiButton(r.id,()=>{dialog.close();openFinished(r.id);},'openS'));dialog.showModal();},'subjectName');
   const edit=uiButton('Edit subject',()=>editFields('Edit subject',[{label:'Display name',value:label}],([value])=>{
    if(portal.locked(data))return 'This date is locked.';(data.subjectLabels||={})[subject]=value;portal.saveSurvey();render();
   }),'iconOnly','edit');edit.disabled=portal.locked(data);head.append(title,edit);
   const area=document.createElement('div');area.className='ssBody';
   const add=uiButton('Add sample',()=>entryForm('Add sample',[['Sample ID'],['Hazard'],['Sample type',shiftTypes]],values=>{
    if(!drafts().has(subject))drafts().set(subject,[]);drafts().get(subject).push(values);
   }),'btn subjectAdd');add.disabled=portal.locked(data);area.append(add);
   for(const [id,hazard,shift] of drafts().get(subject)||[]){const tile=document.createElement('div');tile.className='sampleCard';tile.innerHTML='<b>'+esc(id)+'</b><div class="sampleLines">Sample type: '+esc(shift)+'<br>Hazards: '+esc(hazard)+'<br>Awaiting collection</div>';area.append(tile);}
   for(const r of list.filter(r=>r.subject===subject)){
    const tile=document.createElement('div');tile.className='sampleCard';
    tile.innerHTML='<div class="sampleTop"><b>'+esc(r.id)+'</b><span>'+esc(r.instrument)+'</span></div><div class="sampleLines"></div>';
    tile.firstChild.append(uiButton('Open sample',()=>openFinished(r.id),'openS'));
    const lines=['Sample type: '+r.shift,'Hazards: '+r.hazard+',','Start time: '+(r.start||'7:00 AM'),'Last check: '+(r.details?.lastCheck||'Has not been checked'),'Sample has finished.','Sample has finished and has results.'];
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
 const paintWeather=()=>{weather.querySelector('p').textContent=(weatherEntries.get(noteKey())||[]).join(' · ')||'No weather conditions added';};
 weatherButton.onclick=()=>{
  const {dialog,body}=tourDialog('Add Weather condition');
  const form=document.createElement('form');
  form.className='weatherForm';
  form.innerHTML='<fieldset><legend>Time of day</legend>'+['Start of the day','During the day','End of the day'].map((label,i)=>`<label><input type="radio" required name="period" value="${label}"> ${label}</label>`).join('')+'</fieldset>'+
   [['Temperature Fahrenheit','°F'],['Relative Humidity','%RH'],['Wind Speed','MPH']].map(([label,unit])=>`<label>${label}<input name="${unit}" type="number" step="any" aria-label="${label}"> ${unit}</label>`).join('')+
   '<label>Wind Direction<select name="direction"><option></option>'+['N','NE','E','SE','S','SW','W','NW'].map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Pressure<input name="inHg" type="number" step="any"> inHg</label><fieldset><legend>Precipitation</legend><label><input type="checkbox" name="snow" value="Snow"> Snow</label><label><input type="checkbox" name="rain" value="Rain"> Rain</label></fieldset><button class="btn">Add new weather condition</button>';
  body.append(form);dialog.showModal();
  form.onsubmit=e=>{e.preventDefault();if(portal.locked(data))return;const fields=[...new FormData(form)].filter(([,v])=>v);const entry=fields.map(([k,v])=>['°F','%RH','MPH','inHg'].includes(k)?v+' '+k:v).join(', ');weatherEntries.set(noteKey(),[...(weatherEntries.get(noteKey())||[]),entry]);portal.saveSurvey();paintWeather();dialog.close();};
 };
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
function openInventory(tab,index){
 const main=document.getElementById('exMain'),[name,detail,status]=MOCK[tab][index];
 const label={media:'Sample Media',instruments:'Instruments',calibration:'Calibration devices'}[tab];
 main.innerHTML='<button class="questionLink" type="button">‹ Back</button><section class="inventoryPage"><h2></h2><div class="inventoryBody"></div></section>';
 const back=main.querySelector('button');back.onclick=()=>{showTab(tab);main.querySelectorAll('tbody button')[index]?.focus();};back.focus();
 const heading=main.querySelector('h2'), card=main.querySelector('.inventoryBody');
 heading.textContent=name;
 if(tab==='media'){
  heading.textContent='Update '+name;
  card.innerHTML='<form><label>Sample media name *<input required maxlength="100"></label><button class="btn">Save sample media</button></form>';
  const field=card.querySelector('input');field.value=name;
  card.querySelector('form').onsubmit=e=>{e.preventDefault();const value=field.value.trim();if(!value)return;MOCK[tab][index][0]=esc(value);back.click();};return;
 }
 const key='myih-inventory-'+tab+'-'+index;
 let serials=inventorySerials.get(key)||[(tab==='instruments'?'INS':'CAL')+'-'+String(index+101)];
 try{serials=JSON.parse(sessionStorage.getItem(key))||serials;}catch{}

 card.insertAdjacentHTML('beforeend','<h3>Serial numbers</h3><ul></ul><button type="button" class="btn">Add serial number</button><form hidden><label>Serial number <input required maxlength="80"></label> <button class="btn">Save</button></form><p role="status"></p>');
 const list=card.querySelector('ul'),form=card.querySelector('form'),input=form.querySelector('input'),add=card.querySelector('button');
 const draw=()=>list.replaceChildren(...serials.map(value=>{const li=document.createElement('li');li.textContent=`Serial number: '${value}'`;return li;}));
 draw();add.onclick=()=>{form.hidden=false;input.focus();};
 form.onsubmit=e=>{
  e.preventDefault();const value=input.value.trim(),message=card.querySelector('[role=status]');
  if(!value||serials.some(v=>v.toLowerCase()===value.toLowerCase())){message.textContent=value?'This serial number already exists.':'Enter a serial number.';input.focus();return;}
  serials.push(value);inventorySerials.set(key,serials);try{sessionStorage.setItem(key,JSON.stringify(serials));}catch{}
  draw();form.reset();form.hidden=true;add.focus();message.textContent='Serial number added.';
 };
}

window.showTab=function(tab){
 initialShowTab(tab);
 const main=document.getElementById('exMain');
 if(tab==='projects'||tab==='clients')portal.directory(main,tab);
 if(tab==='dashboard'){
  const heading=main.querySelector('.dashboardHeading');
  if(heading)heading.className='visually-hidden';
  const old=main.querySelector('#dashClientQ'), clients=document.createElement('select');
  clients.id=old.id;clients.add(new Option('Select Clients',''));
  MOCK.clients.forEach(([name])=>clients.add(new Option(name)));
  clients.onchange=drawHDash;old.replaceWith(clients);
 }
 if(tab==='questions'){


  main.querySelectorAll('tbody tr').forEach((row,index)=>{
    const button=row.querySelector('button');
    button.textContent=groupDrafts.get(index)?.name || MOCK.qgroups[index][0];
    button.onclick=()=>editQuestionGroup(main,index,defaultPrompts[index] || []);
  });
 }
};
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
  "Aircheck 52-",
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
  "Aircheck 52-",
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
  "Aircheck 52-",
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
  "Aircheck 52-",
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
  "52- TES #0514",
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
  "Aircheck 52-",
  "full shift",
  "7440-41-7",
  "Beryllium",
  "1",
  null
 ]
];
 const storageKey='myih-demo-projects-v1';
 const projectList=new Map(), clients=new Map();
 const main=()=>document.getElementById('exMain');
 const xyzIndex=MOCK.qgroups.length;
 const xyz={name:'XYZ Questions',frequency:'once',all:false,questions:[
  {text:'What was the production rate for the day?',type:'Free text'},
  {text:'What was the employee’s body positioning?',type:'Select',options:'Standing\nSeated\nKneeling\nReaching overhead'},
  {text:'Which tasks were performed while sampling?',type:'Multi-select',options:'Answer X\nAnswer Y\nAnswer Z'},
  {text:'Was there any product drip from the liquid line?',type:'Radio',options:'Yes\nNo'}
 ]};
 MOCK.qgroups.push([xyz.name,'4','']);groupDrafts.set(xyzIndex,xyz);
 const shortDate=iso=>iso.slice(5,7)+'/'+iso.slice(8,10)+'/'+iso.slice(2,4);
 const isoDate=short=>'20'+short.slice(6)+'-'+short.slice(0,2)+'-'+short.slice(3,5);
 const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);};
 const copy=o=>JSON.parse(JSON.stringify(o));
 const clientName=id=>clients.get(id)?.name||'';
 const group=i=>groupDrafts.get(i)||{name:MOCK.qgroups[i][0],frequency:MOCK.qgroups[i][2]?'each':'once',questions:defaultPrompts[i].map(text=>({type:'Free text',text}))};
 const clientContact={person:'Alice Dignam',phone:'2155550142',email:'alice.dignam@example.com'};
 const philadelphia={line1:'442 Fairmount Ave',line2:'443 Fairmount Ave',city:'Philadelphia',state:'PA',zip:'19123',country:'United States'};
 for(const [name,location,recent] of MOCK.clients){
  clients.set(name,{id:name,name,recent,contact:{person:'Sam Davidson',phone:'',email:''},address:{line1:location}});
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
  p.groups=[0,1,5];projectList.set(name,p);
 }
 for(const [name,job,client] of [['XY98 Company','9988888','LLL Inc.'],['XYA Company','New_job_number','LLL Inc.'],['LLL Inc.','15435','LLL Inc.'],['SSS Inc.','SSS-2026','SSS Inc.']]){
  const p=makeProject(name,name,job,client,'Dec 01, 2026');
  p.address.line2='';projectList.set(name,p);
 }
 Object.assign(projectList.get('XY98 Company'),{description:'yu',plan:copy(xyPlan),day:'2026-12-01'});
 Object.assign(projectList.get('SSS Inc.'),{plan:copy(sssPlan),baseDrawing:true,day:'2026-11-19'});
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
 function page(title,back){
  const host=main();host.replaceChildren();
  if(back)host.append(button('‹ Back',back,'questionLink'));
  const box=el('div',undefined,'portalPage');box.append(el('h2',title));host.append(box);host.scrollTop=0;return box;
 }
 function directory(host,tab){
  const isProject=tab==='projects', rows=[...(isProject?projectList:clients).values()];
  host.replaceChildren();const head=el('div',undefined,'platformToolbar'), search=el('input');search.type='search';search.placeholder=isProject?'Search projects':'Search clients';search.setAttribute('aria-label',search.placeholder);
  head.append(el('h2',isProject?'Projects':'Client'),search,button(isProject?'New project':'New client',()=>isProject?wizard():editClient()));host.append(head);
  const table=el('table'), tr=table.createTHead().insertRow();for(const name of (isProject?['Project name','Job number','Client name','Recent activity','Actions']:['Name','Address','Recent activity']))tr.append(el('th',name));
  const body=table.createTBody(),pager=el('p',undefined,'platformPager');
  function render(){body.replaceChildren();
   for(const item of rows){
    const values=isProject?[item.name,item.job,clientName(item.client),item.recent]:[item.name,addressText(item.address),item.recent];
    if(!values.join(' ').toLowerCase().includes(search.value.toLowerCase()))continue;
    const row=body.insertRow(),open=()=>isProject?expandProjectSurvey(item.id):clientPage(item.id);
    row.insertCell().append(button(item.name,open,'questionLink'));
    values.slice(1).forEach(v=>row.insertCell().textContent=v||'');
    if(isProject)row.insertCell().append(button('Edit',()=>wizard(item.id),'questionLink'));
    row.onclick=e=>{if(!e.target.closest('button'))open();};
   }
   pager.textContent=body.rows.length+' of '+rows.length;
  }
  search.oninput=render;render();host.append(table,pager);
 }
 function clientPage(id){
  const c=clients.get(id),box=page(c.name,()=>showTab('clients'));box.append(bar(button('Edit client',()=>editClient(id))));
  const info=card();info.append(bar(el('h3','Client: '+c.name),button('Send account invite',()=>{
    const {dialog,body}=tourDialog('Send account invite');
    body.append(el('p',c.contact.email?'Preview invitation for '+c.contact.email:'Add a contact email to preview an invitation.'));
    body.append(el('p','Demo invitations stay in this browser.'));
    if(c.contact.email)body.append(button('Simulate invite',()=>{c.invited=true;save();dialog.close();clientPage(id);}));
    dialog.showModal();
  })));
  const cols=el('div',undefined,'portalColumns');for(const [title,value] of [[c.name,addressText(c.address)],['Contact information',[c.contact.person,c.contact.phone,c.contact.email].filter(Boolean).join('\n')]]){
   const section=el('div');section.append(el('strong',title),el('p',value,'portalLines'));cols.append(section);
  }info.append(cols);if(c.invited)info.append(el('p','Demo invitation recorded.'));box.append(info);
  const list=card();list.append(bar(el('h3','Projects'),button('Start new project',()=>wizard(null,id))));
  for(const p of projectList.values())if(p.client===id)list.append(button(p.name+'\nJob number: '+p.job,()=>expandProjectSurvey(p.id),'portalRow'));
  box.append(list);
 }
 const personFields=[['person','Contact person'],['phone','Phone'],['email','Email']];
 const addressFields=[['line1','Address line 1'],['line2','Address line 2'],['city','City'],['state','State'],['zip','Postal code'],['country','Country']];
 const recipientFields=[['person','Client contact name'],['email','Email address'],['phone','Telephone'],['company','Company name'],['location','Company address']];
 function fields(root,data,defs,disabled=false){
  for(const [key,label] of defs)field(root,label,data[key],{key,disabled,type:key==='email'?'email':'text',multi:key==='location',oninput:v=>data[key]=v});
 }
 function editClient(id){
  const old=clients.get(id),c=old?copy(old):{id:crypto.randomUUID(),name:'',address:{},contact:{}};
  const box=page(old?'Edit '+c.name:'New client',()=>old?clientPage(id):showTab('clients'));
  const form=el('form',undefined,'portalCard');field(form,'Client name',c.name,{required:true,oninput:v=>c.name=v});
  fields(form,c.contact,personFields);fields(form,c.address,addressFields);
  const submit=el('button','Save client','btn');form.append(submit);box.append(form);
  form.onsubmit=e=>{e.preventDefault();if(!c.name.trim())return;c.name=c.name.trim();clients.set(c.id,c);save();clientPage(c.id);};
 }
 const agencies=['OSHA','NIOSH','ACGIH'];
 const noiseFlags=['Scale Regulatory OEL (For OSHA PEL)','Scale Regulatory Action Level (For OSHA HCP)','Scale non-Regulatory OEL (For ACGIH/NIOSH)'];
 const chemicalFlags=['Apply Brief and Scala method to OEL','Apply Brief and Scala method to Action Level'];
 function wizard(id,clientId){
  const original=projectList.get(id),p=original?copy(original):makeProject(crypto.randomUUID(),'','',clientId||clients.keys().next().value);
  if(!original)p.groups=[];
  const exit=()=>clientId?clientPage(clientId):showTab('projects');
  const names=['Project information','Contact information','Question information','Hazards'];
  let step=0;
  function draw(){
   const box=page(original?'Update '+original.name:'New project',exit);
   const nav=el('nav',undefined,'portalSteps');nav.setAttribute('aria-label','Project setup');
   names.forEach((label,i)=>{const b=button((i+1)+'  '+label,()=>go(i),'portalStep');if(step===i)b.setAttribute('aria-current','step');nav.append(b);});box.append(nav);
   const form=el('form');form.onsubmit=e=>{e.preventDefault();commit();};box.append(form);
   const status=el('p');status.setAttribute('role','status');
   function go(i){if(i>step&&!form.reportValidity())return;step=i;draw();}
   function commit(){
    if(!form.reportValidity())return;
    p.name=p.name.trim();p.job=p.job.trim();
    if(!p.name||!p.job){step=0;draw();return;}
    if([...projectList.values()].some(other=>other.id!==p.id&&other.name.toLowerCase()===p.name.toLowerCase())){
     status.textContent='Choose a unique project name.';return;
    }
    p.recent=new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});
    projectList.set(p.id,p);save();expandProjectSurvey(p.id);switchSubTab('ex','project_dash');
   }
   if(step===0){
    const section=card();field(section,'Project name *',p.name,{key:'name',required:true,oninput:v=>p.name=v});
    field(section,'Client *',p.client,{key:'client',required:true,choices:[...clients].map(([key,c])=>[key,c.name]),oninput:v=>p.client=v});
    field(section,'Job number *',p.job,{key:'job',required:true,oninput:v=>p.job=v});
    field(section,'Project description (if applicable)',p.description,{key:'description',multi:true,oninput:v=>p.description=v});form.append(section);
   }else if(step===1){
    const c=clients.get(p.client);
    for(const [flag,key,label,defs,inherited] of [
     ['sameContact','contact','Is the contact information the same as the client?',personFields,c.contact],
     ['sameAddress','address','Is the address information the same as the client?',addressFields,c.address],
     ['sameRecipient','recipient','Is the chain of custody recipient the same as the client?',recipientFields,{...c.contact,company:c.name,location:addressText(c.address)}]
    ]){
     const section=card();section.append(checkbox(label,p[flag],checked=>{p[flag]=checked;draw();}));
     if(key==='recipient')section.append(el('small','Enter the telephone number without the international code.'));
     fields(section,p[flag]?inherited:p[key],defs,p[flag]);form.append(section);
    }
   }else if(step===2){
    for(const frequency of ['once','each']){
     const section=card(frequency==='once'?'Select a global question group':'Select a daily question group');
     const candidates=MOCK.qgroups.map((_,i)=>i).filter(i=>(group(i).all?'once':group(i).frequency)===frequency);
     const ordered=[...p.groups.filter(i=>candidates.includes(i)),...candidates.filter(i=>!p.groups.includes(i))];
     for(const [index,i] of ordered.entries()){
      const g=group(i),row=el('div',undefined,'portalGroup');
      row.append(checkbox(g.name,g.all||p.groups.includes(i),checked=>{p.groups=checked?[...p.groups,i]:p.groups.filter(x=>x!==i);draw();}));
      if(g.all)row.querySelector('input').disabled=true;
      const move=(from,to)=>{
       const order=p.groups.filter(x=>x!==from),pos=order.indexOf(to);if(pos<0)return;
       order.splice(pos+(p.groups.indexOf(from)<p.groups.indexOf(to)?1:0),0,from);p.groups=order;draw();
      };
      if(p.groups.includes(i)){
       row.draggable=true;row.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i));
       row.ondragover=e=>e.preventDefault();row.ondrop=e=>{e.preventDefault();const from=Number(e.dataTransfer.getData('text/plain'));if(from!==i&&ordered.includes(from)&&p.groups.includes(from))move(from,i);};
       for(const [label,delta] of [['↑',-1],['↓',1]]){
        const dest=ordered[index+delta],b=button(label,()=>move(i,dest),'portalSmall');b.disabled=!p.groups.includes(dest);
        b.setAttribute('aria-label',(delta<0?'Move up ':'Move down ')+g.name);row.append(b);
       }
      }
      section.append(row);
     }form.append(section);
    }
   }else{
    for(const [title,key,choices,flags] of [['Default Noise OEL','noise',['OSHA HCP','OSHA PEL','ACGIH','NIOSH'],noiseFlags],['Default Chemical OEL','chemical',agencies,chemicalFlags]]){
     const section=card(title);field(section,'OEL agency',p[key],{choices,oninput:v=>p[key]=v});
     for(const text of flags){const cb=checkbox(text,p.flags[text],v=>p.flags[text]=v);cb.classList.add('portalToggle');section.append(cb);}form.append(section);
    }
    const ex=card('Hazards of concern');
    for(const [i,item] of p.exceptions.entries())ex.append(bar(el('span',item.hazard+' · '+item.agency),button('Remove',()=>{p.exceptions.splice(i,1);draw();},'questionLink')));
    ex.append(button('Add exceptions',()=>{
     const {dialog,body}=tourDialog('Add exception'),f=el('form');
     const hazard=field(f,'Hazard','',{choices:['',...catalog.map(pair=>pair[1])],required:true}),agency=field(f,'OEL agency',p.chemical,{choices:agencies});
     f.append(el('button','Add exception','btn'));body.append(f);dialog.showModal();
     f.onsubmit=e=>{e.preventDefault();if(!f.reportValidity())return;const entry={hazard:hazard.value,agency:agency.value};p.exceptions=p.exceptions.filter(x=>x.hazard!==entry.hazard);p.exceptions.push(entry);dialog.close();draw();};
    }));form.append(ex);
   }
   const prev=button('Previous',()=>go(step-1)),next=button('Next',()=>go(step+1));prev.disabled=step===0;next.disabled=step===3;form.append(bar(prev,next));
   const footer=bar();if(original){
    footer.append(button('Delete project',()=>{
     const {dialog,body}=tourDialog('Delete project');body.append(el('p','Delete '+original.name+' and its records from this demo?'),bar(button('Cancel',()=>dialog.close()),button('Delete project',()=>{
      projectList.delete(id);removeDeletedSamples();save();dialog.close();exit();
     },'portalDanger')));dialog.showModal();
    },'portalDanger'));
   }
   if(original?.locks.length){
    const del=footer.querySelector('.portalDanger');del.disabled=true;del.title='This project contains locked dates.';
   }
   footer.append(button('Save project',commit));form.append(footer,status);
  }draw();
 }
 function removeDeletedSamples(){for(let i=records.length-1;i>=0;i--)if(!projectList.has(records[i].project))records.splice(i,1);}
 removeDeletedSamples();
 for(const r of records){const saved=projectList.get(r.project)?.recordChanges?.[r.originalId];if(saved)Object.assign(r,saved);}
 function lockNotice(host,p){
  host.querySelector('.portalLockNotice')?.remove();
  if(locked(p)){const n=el('p','Project locked for '+p.day+'. Records for this date are read-only.','portalLockNotice');n.setAttribute('role','status');host.prepend(n);}
 }
 function lockDialog(container,p){
  const {dialog,body}=tourDialog('Project lock');body.classList.add('portalDialog');
  body.append(el('h2','Project lock'),el('p','Lock a project for an inclusive date range. During a locked period, subjects, samples, analysis results, sampling plan scenarios, log notes, weather conditions and question answers are read-only.'),el('p','Project administrators can add multiple lock periods.'));
  const list=el('ul');body.append(list);
  const f=el('form');f.className='portalCard';const from=field(f,'Start date','',{type:'date',required:true}),to=field(f,'End date','',{type:'date',required:true});
  const msg=el('p');msg.setAttribute('role','status');
  from.oninput=()=>{to.min=from.value;};f.append(el('button','Add project lock','btn'),msg);body.append(f);
  function paint(){
   list.replaceChildren();for(const [start,end] of p.locks)list.append(el('li',start+' – '+end));
  }
  f.onsubmit=e=>{e.preventDefault();if(!f.reportValidity())return;
   if(p.locks.some(([a,b])=>a<=to.value&&from.value<=b)){msg.textContent='This period overlaps an existing lock.';return;}
   p.locks.push([from.value,to.value]);p.locks.sort();save();paint();lockNotice(container,p);f.reset();to.min='';msg.textContent='Project lock added.';
  };paint();dialog.showModal();
 }
 function overview(host,p,samples){
  host.replaceChildren(el('h2',p.name));const grid=el('div',undefined,'projectOverview');
  const info=card(p.job);info.append(el('strong',p.name),el('p',addressText(address(p)),'portalLines'),button('Edit project',()=>wizard(p.id),'questionLink'));
  const info2=card('Contact information');info2.append(el('p',Object.values(contact(p)).filter(Boolean).join('\n'),'portalLines'));grid.append(info,info2);
  const plan=card('Sampling Plan'),days=[...new Set(samples.map(s=>s.date))].sort((a,b)=>isoDate(a).localeCompare(isoDate(b)));
  const planned=p.plan.reduce((total,row)=>total+(Number(row[9])||0),0);
  plan.append(button('Manage sampling plan',()=>planDialog(host,p)),el('p','First survey date: '+(days[0]||'—')),el('p','Samples taken: '+samples.length+' / '+planned));
  if(days.length)plan.insertAdjacentHTML('beforeend',planChart(samples,days,planned));
  const employees=card('Employee Plan');const counts=new Map();
  for(const r of p.plan)if(String(r[3]).toLowerCase()==='person')counts.set(r[1],(counts.get(r[1])||0)+(Number(r[9])||0));
  for(const [name,n] of counts)employees.append(bar(el('span',name),el('span',String(n))));
  if(!counts.size)employees.append(el('p','No employees planned.'));
  grid.append(plan,employees);host.append(grid,el('h3','Survey days'));
  host.insertAdjacentHTML('beforeend',tbl(['Survey date','Sampler','Finished samples'],days.map(date=>[date,'Sam Davidson',samples.filter(s=>s.date===date).length])));
  if(!days.length)host.append(el('p','No survey days recorded.'));
  host.append(el('h3','Finished samples'));host.insertAdjacentHTML('beforeend',finishedTable(samples));
 }
 function drawing(host,p){
  host.replaceChildren();const title=el('h2','Drawing of the work area'),frame=el('div',undefined,'portalDrawing');
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 1120 514');svg.setAttribute('aria-label','Work area drawing');svg.setAttribute('role','img');frame.append(svg);
  let editing=false,strokes=copy(p.strokes),base=p.baseDrawing,active=null,history=[];
  const tools=bar(),heading=bar(title,tools);host.append(heading,frame);
  function paint(){
   svg.replaceChildren();
   if(base){const img=document.createElementNS(ns,'image');img.setAttribute('href','assets/tour/work-area.webp');img.setAttribute('width','1120');img.setAttribute('height','514');svg.append(img);}
   for(const points of strokes){
    const path=document.createElementNS(ns,'polyline');path.setAttribute('points',points.join(' '));path.setAttribute('fill','none');path.setAttribute('stroke','#171717');path.setAttribute('stroke-width','3');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);
   }
  }
  function menu(){
   tools.replaceChildren();frame.classList.toggle('editing',editing);
   if(!editing){tools.append(button('Edit drawing',()=>{editing=true;menu();}));return;}
   tools.append(button('Undo',()=>{const prev=history.pop();if(prev){base=prev.base;strokes=prev.strokes;paint();}menu();}),button('Clear drawing',()=>{remember();base=false;strokes=[];paint();menu();}),button('Cancel',()=>drawing(host,p)),button('Save drawing',()=>{p.strokes=strokes;p.baseDrawing=base;save();drawing(host,p);}));
   tools.firstChild.disabled=!history.length;
  }
  const remember=()=>history.push({base,strokes:copy(strokes)});
  function point(e){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const v=pt.matrixTransform(svg.getScreenCTM().inverse());return Math.round(v.x)+','+Math.round(v.y);}
  svg.onpointerdown=e=>{if(!editing||active!==null)return;active=e.pointerId;svg.setPointerCapture(active);remember();const pos=point(e);strokes.push([pos,pos]);paint();menu();};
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
  host.append(bar(title,bar(button('Download selected daily questions',()=>download(false)),button('Download all questions',()=>download(true)))),status);
  const dayNav=bar(),picker=field(dayNav,'Survey date',p.day,{type:'date'});
  function change(value){if(value){setDay(p,value);questionsView(host,p);badge(host,p);}}
  function offset(n){const date=new Date(p.day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+n);change(date.toISOString().slice(0,10));}
  dayNav.prepend(button('‹',()=>offset(-1),'portalSmall'));dayNav.append(button('›',()=>offset(1),'portalSmall'));picker.onchange=()=>change(picker.value);
  host.append(dayNav);const viewDay=p.day;
  for(const daily of [true,false]){
   host.append(el('h3',daily?'Daily Questions':'One time Questions'));
   const matches=activeGroups.filter(([,g])=>isDaily(g)===daily);
   if(!matches.length)host.append(el('p','No question groups assigned.'));
   for(const [i,g] of matches){
    const details=el('details',undefined,'portalCard'),summary=el('summary',g.name),f=el('form');
    details.open=matches.length===1;details.append(summary,f);host.append(details);
    const key=answerKey(i,g,viewDay),saved=p.answers[key],controls=[];
    const blocked=()=>locked(p,viewDay)||!!(p.answers[key]?.day&&locked(p,p.answers[key].day));
    for(const q of g.questions){
     const id=answerId(q),value=saved?.values[id],section=el('fieldset');section.append(el('legend',q.text));f.append(section);
     const options=(q.options||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
     let read;
     if(q.type==='Free text'||q.type==='Select'){
      const input=el(q.type==='Free text'?'textarea':'select');input.setAttribute('aria-label',q.text);
      if(q.type==='Select'){input.add(new Option('Select an answer',''));options.forEach(o=>input.add(new Option(o)));}
      input.value=value||'';section.append(input);read=()=>input.value.trim();
     }else{
      const inputs=[];for(const option of (options.length?options:['Yes','No'])){
       const label=el('label',undefined,'portalCheck'),input=el('input');input.type=q.type==='Multi-select'?'checkbox':'radio';input.name=id;input.value=option;
       input.checked=Array.isArray(value)?value.includes(option):value===option;label.append(input,document.createTextNode(option));section.append(label);inputs.push(input);
      }
      read=()=>{const vals=inputs.filter(n=>n.checked).map(n=>n.value);return q.type==='Multi-select'?vals:vals[0]||'';};
     }
     section.disabled=blocked();controls.push([id,read]);
    }
    const submit=el('button','Submit','btn'),feedback=el('p');feedback.setAttribute('role','status');submit.disabled=blocked();f.append(submit,feedback);
    f.onsubmit=e=>{e.preventDefault();if(blocked()){feedback.textContent='This survey date is locked.';return;}
     p.answers[key]={day:viewDay,values:Object.fromEntries(controls.map(([id,read])=>[id,read()]))};save();badge(host,p);feedback.textContent='Answers saved.';
    };
   }
  }lockNotice(host,p);
 }
 const catalog=[...new Map([...sssPlan,...xyPlan].map(row=>[row[7],[row[7],row[8]]])).values(),
  ['71-43-2','Benzene'],['7439-96-5','Manganese'],['67-63-0','Isopropyl Alcohol'],['630-08-0','Carbon Monoxide'],['50-00-0','Formaldehyde']];
 const optionalHeaders=['OEL Source','Action level Source'];
 function planDialog(host,p){
  const {dialog,body}=tourDialog('Sampling Plan');body.classList.add('portalDialog');
  dialog.classList.add('planWindow');const status=el('p');status.setAttribute('role','status');
  function list(){
   body.replaceChildren(bar(el('h2','Sampling Plan'),button('Import / Export',exchange)));
   if(p.plan.length){
    const t=el('table'),head=t.createTHead().insertRow();
    for(const name of ['Scenario title','Job title','Hazard','Target amount'])head.append(el('th',name));
    const tbody=t.createTBody();for(const row of p.plan){const tr=tbody.insertRow();for(const idx of [0,1,8,9])tr.insertCell().textContent=row[idx]??'';}
    const scroller=el('div',undefined,'portalTable');scroller.append(t);body.append(scroller);
   }else body.append(el('p','No scenarios in this plan.'));
  }
  async function download(template){
   try{
    const {writePlan}=await import('./sampling-plan.js');const res=await fetch('assets/tour/empty-plan.xlsx');if(!res.ok)throw Error('Template unavailable.');
    const headers=template?planHeaders:p.headers;
    const lists={'Subject type':['person','area'],'Sample type':['full shift','short term','task'],'Media':[...new Set([...xyPlan,...sssPlan].map(r=>r[5]))],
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
    p.plan=rows;p.headers=headers;save();overview(host,p,records.filter(r=>r.project===p.id));
    status.textContent=added+' scenario'+(added===1?'':'s')+' imported. '+(parsed.rows.length-added)+' already in the plan.';
   }catch(err){status.textContent=err.message||'Could not read this Excel file.';}finally{importing=false;}
  }
  function exchange(){
   body.replaceChildren(button('‹ Sampling Plan',list,'questionLink'),el('h2','Import / Export of the sampling plan'),el('p','Export all scenarios linked to this project or upload an Excel workbook to add scenarios.'),
    el('p','Use the exact hazard names, CAS numbers and sources available in the demo.'),el('h3','Template'),button('Download the Excel template',()=>download(true)));
   const cols=el('div',undefined,'portalColumns'),left=card('Export of the current sampling plan'),right=card('Import of the sampling plan');
   left.append(button('Export',()=>download(false)));
   const label=el('label','Import sampling plan','portalDrop'),input=el('input');input.type='file';input.accept='.xlsx';input.disabled=locked(p);
   input.onchange=async()=>{await upload(input.files?.[0]);input.value='';};label.append(input);right.append(label);
   label.ondragover=e=>e.preventDefault();label.ondrop=e=>{e.preventDefault();upload(e.dataTransfer.files[0]);};
   cols.append(left,right);body.append(cols,status);lockNotice(body,p);
  }list();dialog.showModal();
 }
 function decorate(host,view){
  const p=projectList.get(host.dataset.project);if(!p)return;
  if(view==='questions')questionsView(host,p);
  if(view==='proj_info'){
   const section=card('Project lock');section.append(button('Project lock',()=>lockDialog(host,p)));host.append(section);lockNotice(host,p);
  }badge(host,p);
 }
 function recipient(id){
  const p=projectList.get(id);if(!p)return {};
  const c=clients.get(p.client);return p.sameRecipient?{...c.contact,company:c.name,location:addressText(c.address)}:p.recipient;
 }
 return {recipient,saveSurvey:save,name:key=>projectList.get(key)?.name||key,project:key=>projectList.get(key),directory,contact,address,clientName,locked,lockNotice,setDay,shortDate,isoDate,drawing,overview,decorate,badge,saveGroups:save};
})();

function openSurveyLink(){
 if(location.hash==='#survey-dashboard' && portal.project('SSS Inc.'))expandProjectSurvey('SSS Inc.');
}
window.addEventListener('hashchange',openSurveyLink);
openSurveyLink();
