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

function showRecord(record) {
  const {dialog, body} = tourDialog(record.id);
  const title = document.createElement('h2');
  title.textContent = record.id;
  body.append(title);
  function section(label, lines) {
    const area = document.createElement('section');
    if (label) {
      const h = document.createElement('h3');
      h.textContent = label;
      area.append(h);
    }
    lines.forEach(line => {
      const p=document.createElement('p');
      p.textContent=line;
      area.append(p);
    });
    body.append(area);
  }
  section('', ['Sample type: ' + record.type, 'Sampler: ' + record.sampler]);
  section(record.instrument, record.equipment);
  section('Hazards', [record.hazard]);
  section('Current status: ' + record.status, []);
  section('Sample times', []);
  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Start</th><th>End</th><th>Duration</th></tr></thead>';
  const row = table.createTBody().insertRow();
  [record.start, record.end || '—', record.duration ? record.duration+' min' : '—'].forEach(value => row.insertCell().textContent=value);
  if(record.duration){
    const total=table.createTFoot().insertRow();
    const label=total.insertCell();label.colSpan=2;label.textContent='Total Duration';
    total.insertCell().textContent=record.duration+' min';
  }
  body.append(table);
  section('Last check', [record.lastCheck || 'Has not been checked']);
  if (record.twa) section('TWA method',[record.twa]);
  if (record.flow) section('Flow rate',record.flow);
  section('Sample results', record.results);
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
    showTab('questions');
  };
  back.focus();
}

// The marketing page loads the tour after its inline workspace initialization.
const initialShowTab = window.showTab;
const initialSwitchTab = window.switchSubTab;
const initialQuestionForms = window.renderQuestionGroups;
const areaSubjects=new Set(['Garage','Welding Bay A','Boiler Room','Paint Booth 2','Loading Dock']);
const weatherEntries=new Map();
const surveyDrafts=new Map();

window.switchSubTab=function(prefix,view){
  initialSwitchTab(prefix,view);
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
  heading.textContent = project;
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
        await downloadReport(kind,project,rows,{from:from.value,to:to.value,job:projectInfo[1],client:projectInfo[2]});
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
 const project=MOCK.projects.find(row=>row[0]===projName);
 if(!document.getElementById('sandboxModal').open){openSandbox();enterExplore();showTab('projects');}
 const main=document.getElementById('exMain');
 main.innerHTML=`<button type="button" class="questionLink" onclick="showTab('projects')">← Projects</button>`+svHTML('ex');
 const title=main.querySelector('.svTitle');
 title.textContent=project[0];
 const contact=document.createElement('span');contact.textContent=project[2];title.append(contact);
 const tools=document.createElement('div');tools.className='projectExports';
 main.querySelector('.svHead').prepend(tools);
 for(const [label,subjectOnly] of [['Download subjects',true],['Download Excel',false]]){
  const button=document.createElement('button');button.type='button';button.className='btn';button.textContent=label;tools.append(button);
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
 const data=MOCK.projects.find(row=>row[0]===project);
 if(tab==='loc_info'){
  container.innerHTML=`<h2>Location info</h2><p>${data[2]} · ${MOCK.clients.find(c=>c[0]===data[2])[1]}</p>`;return;
 }
 if(tab==='project_dash'){
  const days=[...new Set(samples.map(r=>r.date))].sort();
  container.innerHTML=`<h2>${project}</h2><div class="projectOverview"><article><h3>${data[1]}</h3><b>${data[2]}</b><p>${MOCK.clients.find(c=>c[0]===data[2])[1]}</p></article><article><h3>Contact information</h3>Sam Davidson</article><article><h3>Sampling Plan</h3><div class='planStats'><span>First survey date<br>${days[0]}</span><span>Samples taken<br>${samples.length} / 5</span></div>${planChart(samples,days,5)}</article><article><h3>Employee Plan</h3>${tbl(['Employee name','Number of Sample'],[...new Set(samples.map(r=>r.subject))].map(name=>[name,samples.filter(r=>r.subject===name).length]))}</article></div><h3>Survey days</h3>`+
   tbl(['Survey date','Sampler','Finished samples'],days.map(date=>[date,'Sam Davidson',samples.filter(r=>r.date===date).length]))+
   '<h3>Finished samples</h3>'+finishedTable(samples);return;
 }
 const day=document.createElement('select');
 [...new Set(samples.map(r=>r.date))].sort().reverse().forEach(date=>day.add(new Option(date,date)));
 container.innerHTML='<div class="surveyDate"><h2>Survey Dashboard</h2><label>Survey date </label></div><div class="svGrid"><section><h3>Samples &amp; Subjects</h3><div class="panelBd"></div></section><section><div class="panel"><div class="panelHd">Daily log</div><details><summary>Daily log information</summary><p>Use @ for a person, # for a sample and $ for an instrument.</p></details><div class="dlFeed"></div></div><div class="panel"><div class="panelHd">Weather conditions</div><p>No weather conditions added</p></div></section></div>';
 container.querySelector('label').append(day);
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
  form.onsubmit=e=>{e.preventDefault();const values=inputs.map(input=>input.value.trim());if(values.every(Boolean)){save(values);dialog.close();render();}};
  dialog.showModal();inputs[0].focus();
 }
 for(const type of ['area','person']){
  const btn=document.createElement('button');btn.type='button';btn.className='btn';btn.textContent='Add '+type;actions.append(btn);
  btn.onclick=()=>entryForm(btn.textContent,[[type==='area'?'Area name':'Employee name']],([name])=>{if(!drafts().has(name))drafts().set(name,[]);});
 }
 const composer=document.createElement('form');composer.className='dlComposer';
 composer.innerHTML='<input required aria-label="Daily log entry" placeholder="Type a message..."><button class="btn" aria-label="Send message">➤</button>';
 container.querySelector('.dlFeed').after(composer);
 const noteKey=()=>project+'|'+day.value;
 composer.onsubmit=event=>{
  event.preventDefault();const field=composer.querySelector('input'),value=field.value.trim();if(!value)return;
  const notes=projectNotes.get(noteKey())||[];
  notes.push([new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}),'SD','Sam Davidson',value]);
  projectNotes.set(noteKey(),notes);field.value='';render();
 };
 const render=()=>{
  const list=samples.filter(r=>r.date===day.value);
  container.querySelector('.surveyDate h2').textContent='Survey Dashboard, '+new Date('20'+day.value.slice(6),Number(day.value.slice(0,2))-1,Number(day.value.slice(3,5))).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  const subjects=[...new Set([...list.map(r=>r.subject),...drafts().keys()])];
  container.querySelector('.panelBd').innerHTML=subjects.map((subject,index)=>`<article class="ssCard"><div class="ssHd"><strong>${esc(subject)} →</strong></div><div class="ssBody"><button class="btn subjectAdd" data-subject-index="${index}">Add sample</button>${(drafts().get(subject)||[]).map(([id,hazard,shift])=>`<div class="sampleCard"><b>${esc(id)}</b><div>Sample type: ${esc(shift)}<br>Hazards: ${esc(hazard)}<br>Awaiting collection</div></div>`).join('')}${list.filter(r=>r.subject===subject).map(r=>`<div class="sampleCard"><div class="sampleTop"><b>${r.id}</b><span>${r.instrument}</span><button type="button" class="openS" onclick="openFinished('${r.id}')">Open Sample</button></div><div class="sampleLines">Sample type: ${r.shift}<br>Hazards: ${r.hazard}<br>Start time: 7:00 AM<br>Sample has finished.<br>Sample has finished and has results.</div></div>`).join('')}</div></article>`).join('');
  container.querySelectorAll('.subjectAdd').forEach(btn=>{
   const subject=subjects[Number(btn.dataset.subjectIndex)];
   btn.onclick=()=>entryForm('Add sample',[['Sample ID'],['Hazard'],['Sample type',shiftTypes]],values=>{
    if(!drafts().has(subject))drafts().set(subject,[]);drafts().get(subject).push(values);
   });
  });
  container.querySelector('.dlFeed').innerHTML=list.slice().sort((a,b)=>a.duration-b.duration).map(r=>svMsg(r.end,'SD','Sam Davidson',r.id+' finished · '+r.subject+' · '+r.hazard)).join('')+(projectNotes.get(noteKey())||[]).map(entry=>svMsg(...entry)).join('');
 };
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
  form.onsubmit=e=>{e.preventDefault();const fields=[...new FormData(form)].filter(([,v])=>v);const entry=fields.map(([k,v])=>['°F','%RH','MPH','inHg'].includes(k)?v+' '+k:v).join(', ');weatherEntries.set(noteKey(),[...(weatherEntries.get(noteKey())||[]),entry]);paintWeather();dialog.close();};
 };
 day.onchange=()=>{render();paintWeather();};render();paintWeather();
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
 if(tab==='dashboard'){
  const heading=main.querySelector('.dashboardHeading');
  if(heading)heading.className='visually-hidden';
  const old=main.querySelector('#dashClientQ'), clients=document.createElement('select');
  clients.id=old.id;clients.add(new Option('Select Clients',''));
  MOCK.clients.forEach(([name])=>clients.add(new Option(name)));
  clients.onchange=drawHDash;old.replaceWith(clients);
 }
 if(tab==='questions'){
 const prompts=[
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

  main.querySelectorAll('tbody tr').forEach((row,index)=>{
    const button=row.querySelector('button');
    button.textContent=groupDrafts.get(index)?.name || MOCK.qgroups[index][0];
    button.onclick=()=>editQuestionGroup(main,index,prompts[index]);
  });
 }
};
document.querySelectorAll('#svGuided .panelHd').forEach(header=>{
 if(header.textContent==='Live Track Log')header.textContent='Daily log';
});
