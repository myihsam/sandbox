import writeExcelFile from 'write-excel-file/browser';
import { jsPDF } from 'jspdf';

function excelRow(values, header = false) {
  return values.map(value => value == null ? null : {
    value, type: typeof value === 'number' ? Number : String,
    ...(header ? { fontWeight: 'bold', backgroundColor: '#E4EEEE', wrap: true } : {})
  });
}

export async function downloadTable(title, headings, rows) {
  const cells = [excelRow(headings, true), ...rows.map(row => excelRow(row))];
  await writeExcelFile(cells, {sheet:title, columns:headings.map(() => ({width:26})), stickyRowsCount:1}).toFile(title+'.xlsx');
}

function pdfTable(pdf, heading, labels, values, y) {
  const width = 176 / labels.length;
  pdf.setFont('helvetica','bold');
  pdf.setFontSize(11);
  pdf.text(heading, 105, y, {align:'center'});
  y += 4;
  for (const [index, row] of [labels, ...values].entries()) {
    pdf.setFont('helvetica',index === 0 ? 'bold' : 'normal');
    pdf.setFontSize(8);
    const text = row.map(value => pdf.splitTextToSize(String(value || '—'), width-4));
    const height = Math.max(...text.map(lines => lines.length))*4+5;
    if (y+height > 267) {pdf.addPage(); y=18;}
    text.forEach((lines, col) => {
      const x = 17+col*width;
      pdf.setDrawColor(170);
      pdf.setFillColor(index === 0 ? 234 : 255);
      pdf.rect(x,y,width,height,'FD');
      pdf.text(lines,x+2,y+5);
    });
    y += height;
  }
  return y+12;
}

export async function downloadReport(kind, project, rows, range) {
  if (kind === 'custody') {
    const headings = ['Sample ID','Type','Hazard','Date','Analytical Method','Duration in minutes','Volume in litres','Shift Length (in Min)','TWA Method'];
    const recipient=range.recipient||{};
    const info = [['Project Job #/P.O.:',range.job],['Project Name:',project],['Client Contact Name:',recipient.person],['Email Address:',recipient.email],['Telephone #:',recipient.phone],['Company Name:',recipient.company||range.client],['Company Address:',recipient.location]];
    const samples = rows.map(([id,,hazard,shift,date,,duration]) => excelRow([id,shift,hazard,date,null,duration,null,null,null]));
    const data = [...info.map(row => excelRow(row)),excelRow(headings,true),...samples,[],excelRow(['Sampler Name','Sampler Sign'],true),excelRow(['Sam Davidson'])];
    const sheets = [{sheet:'Chain of Custody',data,stickyRowsCount:8,columns:[23,17,27,16,25,23,21,25,20].map(width=>({width}))},
      {sheet:'Metadata',data:[excelRow(['Project Name','From Date','To Date'],true),excelRow([project,range.from,range.to])]}];
    await writeExcelFile(sheets).toFile('Chain of Custody.xlsx');
    return;
  }
  const pdf = new jsPDF();
  const title = kind === 'noise' ? 'Noise employee notification' : 'Chemical employee notification';
  const subjects = [...new Set(rows.map(row => row[1]))];
  subjects.forEach((subject,index) => {
    if (index) pdf.addPage();
    const samples = rows.filter(row=>row[1]===subject);
    pdf.setFontSize(13);
    pdf.text(['Employee Name:   '+subject,'Project Title:          '+project,'Total samples:       '+samples.length],17,25);
    pdf.setFontSize(10);
    pdf.text('This demonstration summarizes the monitoring results recorded for this subject.',17,58);
    const noise = kind === 'noise';
    const headings = noise ? ['Sample Date','Sample Type','Sample Number','Noise result in demo'] : ['Sample Date','Sample Type','Sample Number','Hazard','Result in demo'];
    const values = samples.map(([id,,hazard,shift,date,result]) => noise ? [date,shift,id,result] : [date,shift,id,hazard,result]);
    let y = pdfTable(pdf,'MONITORING RESULTS',headings,values,76);
    if(y>210){pdf.addPage();y=20;}
    y = pdfTable(pdf,'PPE WORN',['Sampling dates','Recorded PPE'],[[[...new Set(samples.map(r=>r[4]))].join(', '),'No PPE entries in this demonstration record']],y+6);
    pdf.setFontSize(10);
    pdf.text('Employee Name                         Employee Signature                                Date',17,y+16);
  });
  pdf.save(title+'.pdf');
}

export function downloadDailyLog(project, day, entries) {
  const pdf=new jsPDF();
  pdf.setFontSize(16);
  pdf.text('Daily log',17,24);
  pdf.setFontSize(11);
  pdf.text([project,day],17,36);
  pdfTable(pdf,'Daily log information',['Log entry'],entries.map(text=>[text]),64);
  pdf.save('Daily log.pdf');
}
