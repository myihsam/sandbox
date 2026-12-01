// Build the browser module using esbuild with fflate installed.
import {zipSync,unzipSync,strFromU8,strToU8} from 'fflate';
const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const xml=bytes=>{
 const doc=new DOMParser().parseFromString(strFromU8(bytes),'application/xml');
 if(doc.querySelector('parsererror'))throw Error('The workbook contains unreadable XML.');
 return doc;
};
const elements=(root,tag)=>Array.from(root.getElementsByTagNameNS('*',tag));
const cellText=root=>elements(root,'t').map(t=>t.textContent).join('');
const colIndex=ref=>Array.from(ref.match(/^[A-Z]+/)?.[0]||'').reduce((n,c)=>n*26+c.charCodeAt(0)-64,0)-1;
function cellValue(c,strings){
 if(elements(c,'f').length)throw Error('Use values in the sampling plan instead of formulas.');
 const type=c.getAttribute('t'),v=elements(c,'v')[0]?.textContent??'';
 if(type==='inlineStr')return cellText(c);
 if(type==='s')return strings[Number(v)]??'';
 if(type==='e')throw Error('Fix spreadsheet error cells before importing.');
 return (!type||type==='n')&&v!==''&&Number.isFinite(Number(v))?Number(v):v;
}
export function readPlan(bytes,required,optional,catalog,sources){
 let expanded=0;
 const parts=unzipSync(bytes,{filter:file=>{
  if(!/^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|worksheets\/[A-Za-z0-9_-]+\.xml)$/.test(file.name))return false;
  expanded+=file.originalSize;if(expanded>24*1024*1024)throw Error('The workbook is too large for this demo.');
  return true;
 }});
 if(!parts['xl/workbook.xml']||!parts['xl/_rels/workbook.xml.rels'])throw Error('Choose an Excel .xlsx workbook.');
 const sheets=elements(xml(parts['xl/workbook.xml']),'sheet'),sheet=sheets.find(s=>s.getAttribute('name')==='Tablib Dataset')||sheets[0];
 if(!sheet)throw Error('No worksheet found.');
 const id=sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
 const target=elements(xml(parts['xl/_rels/workbook.xml.rels']),'Relationship').find(r=>r.getAttribute('Id')===id)?.getAttribute('Target')||'';
 const path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,'');
 if(!parts[path])throw Error('The sampling plan worksheet is missing.');
 const strings=parts['xl/sharedStrings.xml']?elements(xml(parts['xl/sharedStrings.xml']),'si').map(cellText):[];
 const data=elements(xml(parts[path]),'row');
 if(!data.length)throw Error('The worksheet is empty. Download the Excel template.');
 function values(row){
  const cells=[];for(const c of elements(row,'c')){const index=colIndex(c.getAttribute('r')||'');if(index<0||index>16383)throw Error('Invalid column address.');cells[index]=cellValue(c,strings);}
  return cells;
 }
 const headers=values(data[0]).map(v=>String(v??'').trim());
 for(const h of required)if(!headers.includes(h))throw Error('Missing column: '+h+'.');
 const kept=[...required,...optional.filter(h=>headers.includes(h))];
 if(kept.some(h=>headers.indexOf(h)!==headers.lastIndexOf(h)))throw Error('A sampling plan column is repeated.');
 const indices=kept.map(h=>headers.indexOf(h)),rows=[];
 for(const row of data.slice(1)){
  const raw=values(row),v=indices.map(i=>typeof raw[i]==='string'?raw[i].trim():raw[i]??'');if(v.every(x=>x===''))continue;
  const fail=msg=>{throw Error('Row '+row.getAttribute('r')+': '+msg);};
  if(!v[0])fail('enter a scenario title.');
  const cas=String(v[7]),name=String(v[8]);
  if((cas||name)&&!catalog.some(([c,n])=>(!cas||c===cas)&&(!name||n===name)))fail('check the hazard and CAS number against the template.');
  for(let i=required.length;i<v.length;i++)if(v[i]&&!sources.includes(v[i]))fail('unknown '+kept[i]+'.');
  if(v[9]!==''&&(!Number.isInteger(Number(v[9]))||Number(v[9])<0))fail('target amount must be a whole number of zero or more.');
  rows.push(v);
 }
 return {headers:kept,rows};
}
export function writePlan(template,headers,rows,lists){
 const parts=unzipSync(template),doc=xml(parts['xl/worksheets/sheet1.xml']),sheet=doc.documentElement;
 const data=elements(doc,'sheetData')[0];data.replaceChildren();
 const make=(tag,attrs={})=>{const node=doc.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))node.setAttribute(key,String(val));return node;};
 const col=i=>String.fromCharCode(65+i);
 const widths=[34,26,15,16,44,24,18,23,44,15,22,22,22];const cols=make('cols');
 headers.forEach((_,i)=>cols.append(make('col',{min:i+1,max:i+1,width:widths[i]||23,customWidth:1})));sheet.insertBefore(cols,data);
 for(const [n,values] of [headers,...rows].entries()){
  const row=make('row',{r:n+1});data.append(row);
  values.forEach((value,i)=>{
   if(value==null||value==='')return;
   const cell=make('c',{r:col(i)+(n+1)});row.append(cell);if(!n)cell.setAttribute('s','1');
   if(typeof value==='number'){const v=make('v');v.textContent=String(value);cell.append(v);}
   else{cell.setAttribute('t','inlineStr');const is=make('is'),t=make('t');t.textContent=String(value);is.append(t);cell.append(is);}
  });
 }
 elements(doc,'dimension')[0]?.setAttribute('ref','A1:'+col(headers.length-1)+(rows.length+1));
 if(Object.keys(lists).length){
  // Put list values in a hidden worksheet. Commas in chemical names stay intact.
  const refs=doc.implementation.createDocument(ns,'worksheet'),sheetData=refs.createElementNS(ns,'sheetData');refs.documentElement.append(sheetData);
  const columns=Object.entries(lists),validations=make('dataValidations',{count:columns.length});
  const book=xml(parts['xl/workbook.xml']),names=elements(book,'definedNames')[0];
  columns.forEach(([header,options],i)=>{
   const rangeName='PlanList'+i,range=book.createElementNS(ns,'definedName');range.setAttribute('name',rangeName);range.textContent="'Reference'!$"+col(i)+'$1:$'+col(i)+'$'+options.length;names.append(range);
   const letter=col(headers.indexOf(header)),v=make('dataValidation',{type:'list',allowBlank:1,showErrorMessage:1,sqref:letter+'2:'+letter+'1048576'}),formula=make('formula1');formula.textContent=rangeName;v.append(formula);validations.append(v);
  });
  for(let j=0;j<Math.max(...columns.map(([,opts])=>opts.length));j++){
   const row=make('row',{r:j+1});columns.forEach(([,opts],i)=>{if(!opts[j])return;const c=make('c',{r:col(i)+(j+1),t:'inlineStr'}),s=make('is'),t=make('t');t.textContent=opts[j];s.append(t);c.append(s);row.append(c);});sheetData.append(refs.importNode(row,true));
  }
  sheet.insertBefore(validations,elements(doc,'pageMargins')[0]||null);
  const s=book.createElementNS(ns,'sheet');s.setAttribute('name','Reference');s.setAttribute('sheetId','2');s.setAttribute('state','hidden');s.setAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','r:id','rIdPlanReference');elements(book,'sheets')[0].append(s);
  const rel=xml(parts['xl/_rels/workbook.xml.rels']),r=rel.createElementNS(rel.documentElement.namespaceURI,'Relationship');r.setAttribute('Id','rIdPlanReference');r.setAttribute('Type','http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet');r.setAttribute('Target','worksheets/sheet2.xml');rel.documentElement.append(r);
  const types=xml(parts['[Content_Types].xml']),o=types.createElementNS(types.documentElement.namespaceURI,'Override');o.setAttribute('PartName','/xl/worksheets/sheet2.xml');o.setAttribute('ContentType','application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml');types.documentElement.append(o);
  for(const [name,d] of [['xl/worksheets/sheet2.xml',refs],['xl/workbook.xml',book],['xl/_rels/workbook.xml.rels',rel],['[Content_Types].xml',types]])parts[name]=strToU8(new XMLSerializer().serializeToString(d));
 }
 parts['xl/worksheets/sheet1.xml']=strToU8(new XMLSerializer().serializeToString(doc));return zipSync(parts);
}
