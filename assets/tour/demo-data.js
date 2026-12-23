'use strict';
/* Fictional records for the product preview. Every client, person, result and note here is invented.
   The same seed is used each time, so the records never change between visits. */
const DEMO=(()=>{
let seed=20261223;
const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
const int=(a,b)=>a+Math.floor(rnd()*(b-a+1)),one=list=>list[Math.floor(rnd()*list.length)];
const normal=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
const two=n=>String(n).padStart(2,'0'),hm=m=>two(Math.floor(m/60)%24)+':'+two(m%60);
const short=iso=>iso.slice(5,7)+'/'+iso.slice(8)+'/'+iso.slice(2,4);
const sig=v=>v===0?0:Number(v.toPrecision(3));
const clock12=t=>{const [h,m]=t.split(':').map(Number);return two(h%12||12)+':'+two(m)+(h<12?' am':' pm');};
const longDay=iso=>new Date(iso+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

/* hazard: CAS number, full-shift limit, action level, short-term limit, unit, method, molecular weight, pump flow L/min, media */
const H={
 Benzene:['71-43-2',1,.5,5,'ppm','NIOSH 1501',78.11,.1,'Charcoal tube'],Toluene:['108-88-3',200,null,300,'ppm','NIOSH 1501',92.14,.1,'Charcoal tube'],
 Xylenes:['1330-20-7',100,null,150,'ppm','NIOSH 1501',106.17,.1,'Charcoal tube'],Ethylbenzene:['100-41-4',100,null,null,'ppm','NIOSH 1501',106.17,.1,'Charcoal tube'],
 'n-Hexane':['110-54-3',500,null,null,'ppm','NIOSH 1500',86.18,.1,'Charcoal tube'],Styrene:['100-42-5',100,null,200,'ppm','NIOSH 1501',104.15,.1,'Charcoal tube'],
 '1,3-Butadiene':['106-99-0',1,.5,5,'ppm','OSHA 56',54.09,.05,'Coated sorbent cartridge'],Acrylonitrile:['107-13-1',2,1,10,'ppm','OSHA 37',53.06,.1,'Charcoal tube'],
 Acetone:['67-64-1',1000,null,null,'ppm','NIOSH 1300',58.08,.05,'Charcoal tube'],Formaldehyde:['50-00-0',.75,.5,2,'ppm','NIOSH 2016',30.03,.2,'Coated sorbent cartridge'],
 'Hydrogen Sulfide':['7783-06-4',10,null,20,'ppm','NIOSH 6013',34.08,.2,'Coated sorbent cartridge'],'Sulfur Dioxide':['7446-09-5',5,null,null,'ppm','NIOSH 6004',64.06,1,'MCE filter cassette'],
 'Carbon Monoxide':['630-08-0',50,null,null,'ppm','Direct reading',28.01,0,'Direct-reading sensor'],'Respirable Crystalline Silica':['7631-86-9',50,25,null,'µg/m3','NIOSH 7500',0,2.5,'PW PVC'],
 'Respirable Dust':['',5,null,null,'mg/m3','NIOSH 0600',0,2.5,'PW PVC'],'Total Dust':['',15,null,null,'mg/m3','NIOSH 0500',0,2,'PW PVC'],
 Lead:['7439-92-1',.05,.03,null,'mg/m3','NIOSH 7300',0,2,'MCE filter cassette'],Cadmium:['7440-43-9',.005,.0025,null,'mg/m3','NIOSH 7300',0,2,'MCE filter cassette'],
 Copper:['7440-50-8',.1,null,null,'mg/m3','NIOSH 7300',0,2,'MCE filter cassette'],'Iron Oxide':['1309-37-1',10,null,null,'mg/m3','NIOSH 7300',0,2,'MCE filter cassette'],
 'Zinc Oxide':['1314-13-2',5,null,null,'mg/m3','NIOSH 7502',0,2,'PW PVC'],'Hexavalent Chromium':['18540-29-9',5,2.5,null,'µg/m3','OSHA ID-215',0,2,'PW PVC'],
 Beryllium:['7440-41-7',.2,.1,2,'µg/m3','OSHA Method 1023',0,2,'MCE filter cassette'],Asbestos:['1332-21-4',.1,null,1,'f/cc','NIOSH 7400',0,2,'MCE filter cassette'],
 'Noise Dose':['',85,85,null,'dBA','OSHA',0,0,'']
};
/* A scenario: title, job title, shift hours, person or area, task, sample type, then [hazard, typical % of the limit, spread, planned samples].
   For noise the two middle numbers are the usual sound level in dBA and how much it moves around. */
const S=(title,job,shift,kind,task,type,...hazards)=>({title,job,shift,kind,task,type,hazards});
const FS='full shift',ST='short term',EX='excursion';
const P=[
{client:'AAA Inc.',name:'Hazards Survey',job:'# SG-0621-2024',code:'SG',count:36,days:[['2026-01-12','2026-03-20',5],['2026-04-28','2026-07-10',7],['2026-10-05','2026-12-18',5]],hours:[6,7],
 people:[['John Doe','Solvent Wipe Operator','20418'],['Alice Dignam','TIG Welder','20433'],['Tomas Rivera','Paint Booth Operator','20456'],['Keisha Grant','Grinder','20471'],['Owen Pratt','Press Operator','20502'],['Lena Fischer','Parts Washer','20519']],
 areas:['Garage','Paint Booth 2'],groups:[0,1,8,10],
 plan:[S('Solvent wipe-down at finishing bench','Solvent Wipe Operator',8,'person','Hand wiping machined parts with toluene blend before primer',FS,['Toluene',9,2.6,6],['Benzene',34,2.4,4]),S('Stainless TIG at cell 3','TIG Welder',10,'person','GTAW on 316L housings, 40% arc time',FS,['Hexavalent Chromium',62,2.1,6],['Iron Oxide',5,2.2,3]),S('Booth 2 topcoat spray','Paint Booth Operator',8,'person','HVLP spray of two-part topcoat, booth filters at 0.4 in. w.g.',FS,['Xylenes',24,2.3,6]),S('Primer gun flush','Paint Booth Operator',8,'person','Gun and line flush at end of colour change',ST,['Xylenes',55,1.9,4]),S('Casting deburr and grind','Grinder',8,'person','7 in. right-angle grinder on sand castings',FS,['Respirable Crystalline Silica',58,2.3,6]),S('Stamping line noise','Press Operator',8,'person','400-ton press, 22 strokes per minute',FS,['Noise Dose',86,6,8]),S('Garage ambient noise','Garage',8,'area','Compressor room door open during shift',FS,['Noise Dose',80,5,3])]},
{client:'BBB Co.',name:'2026 Benzene Air Sampling',job:'# 1234',code:'BBB',count:28,days:[['2026-02-02','2026-02-27',4],['2026-06-08','2026-08-21',6],['2026-11-02','2026-12-11',4]],hours:[5,6],
 people:[['Walter Paton','Rack Loader','31107'],['Dee Okafor','Tank Gauger','31122'],['Marcus Hale','Terminal Operator','31140'],['Ruth Salazar','Lab Technician','31158'],['Glenn Moyer','Maintenance Mechanic','31163']],
 areas:['Rack 4 Island','Tank 118 Stairway'],groups:[3,8,10,11],
 plan:[S('Bottom loading at truck rack','Rack Loader',12,'person','Loads 14 to 18 tank trucks per shift with vapor recovery connected',FS,['Benzene',13,2.8,8],['Toluene',2,2.4,3]),S('Hand gauging and thieving','Tank Gauger',12,'person','Opens gauge hatch, lowers thief, pulls three level samples',ST,['Benzene',38,2.6,6]),S('Vapor recovery unit rounds','Terminal Operator',12,'person','Knock-out drain checks and carbon bed readings',FS,['Benzene',6,2.5,5],['n-Hexane',1.1,2.2,3]),S('Product testing bench','Lab Technician',8,'person','RVP and distillation tests with sash at 14 in.',FS,['Benzene',4,2.2,4],['Ethylbenzene',.8,2,2]),S('Pump seal change-out','Maintenance Mechanic',10,'person','Drain, flush and pull mechanical seal on P-204',ST,['Benzene',52,2.1,4])]},
{client:'CCC Inc.',name:'2026 Hospital Sampling',job:'# PO # 12345',code:'CCC',count:23,days:[['2026-03-09','2026-05-15',5],['2026-09-14','2026-10-30',5]],hours:[6,7],
 people:[['Priya Raman','Histotechnologist','40211'],['Neil Abbott','Sterile Processing Tech','40226'],['Carla Mendes','Pathology Assistant','40238'],['Joel Whitman','Boiler Operator','40244'],['Tasha Boone','Dental Lab Tech','40259']],
 areas:['Boiler Room','Grossing Room'],groups:[6,8,10],
 plan:[S('Tissue grossing at station 2','Pathology Assistant',8,'person','Dissects formalin-fixed specimens at downdraft bench',FS,['Formaldehyde',26,2.1,6]),S('Formalin change-out','Histotechnologist',8,'person','Decants 5 gal carboys and refills processor',ST,['Formaldehyde',47,1.9,5]),S('Coverslipping and stain line','Histotechnologist',8,'person','Xylene coverslip station with slotted hood',FS,['Xylenes',7,2.3,5]),S('Instrument wash and ultrasonics','Sterile Processing Tech',8,'person','Loads cart washer, air-gun drying',FS,['Noise Dose',78,5,4]),S('Boiler house rounds','Boiler Operator',12,'person','Water chemistry, burner checks and blowdown',FS,['Carbon Monoxide',8,2,4],['Noise Dose',83,5,4]),S('Denture and crown finishing','Dental Lab Tech',8,'person','Grinding ceramic and acrylic at benchtop hood',FS,['Respirable Crystalline Silica',9,2.2,4])]},
{client:'DDD University',name:'Chemistry and Biology Building IH Sampling',job:'# IH 123-4356766',code:'CBB',count:17,days:[['2026-01-20','2026-04-24',6],['2026-09-01','2026-11-20',5]],hours:[8,9],
 people:[['Hana Sato','Teaching Assistant','50614'],['Ben Aldridge','Anatomy Lab Manager','50627'],['Maya Lindqvist','Research Associate','50631'],['Curtis Bell','Stockroom Attendant','50648']],
 areas:['Anatomy Lab 114','Organic Teaching Lab'],groups:[6,10],
 plan:[S('Gross anatomy dissection','Teaching Assistant',8,'person','Two tables open, 24 students, general exhaust only',FS,['Formaldehyde',36,1.9,6]),S('Cadaver receipt and embalming','Anatomy Lab Manager',8,'person','Embalming pump set-up and fluid transfer',ST,['Formaldehyde',62,1.8,4]),S('Column chromatography','Research Associate',8,'person','Hexane and acetone gradients in hood 6',FS,['n-Hexane',.9,2.4,3],['Acetone',.6,2.5,3]),S('Solvent dispensing','Stockroom Attendant',8,'person','Dispenses 4 L bottles from drums, bonding clip used',FS,['Toluene',2.1,2.6,4])]},
{client:'DDD University',name:'Arts and Facilities Survey',job:'# IH 123-435673',code:'AFS',count:15,days:[['2026-02-16','2026-06-26',6],['2026-10-12','2026-12-04',4]],hours:[7,8],
 people:[['Rosa Iyer','Ceramics Instructor','50702'],['Dale Novak','Woodshop Technician','50715'],['Amir Haddad','Abatement Worker','50728'],['Sheila Quinn','Set Carpenter','50733']],
 areas:['Woodshop','Ceramics Studio'],groups:[5,7,10],
 plan:[S('Clay and glaze mixing','Ceramics Instructor',8,'person','Dumps 50 lb bags of flint and ball clay into mixer',FS,['Respirable Crystalline Silica',44,2.4,5]),S('Set construction','Set Carpenter',8,'person','Table saw, router and planer with drop ducts',FS,['Total Dust',11,2.3,4],['Noise Dose',84,6,5]),S('Pipe insulation glovebag','Abatement Worker',8,'person','Removes 3 LF of mag block in glovebag, wet methods',FS,['Asbestos',22,2.4,5]),S('Glovebag excursion','Abatement Worker',8,'person','Bag removal and seal, worst 30 minutes',EX,['Asbestos',18,2.2,4])]},
{client:'EEE Co.',name:'EEE North',job:'# Requisition #: 456789',code:'EEN',count:26,days:[['2026-01-05','2026-02-13',5],['2026-05-04','2026-06-19',6],['2026-08-10','2026-09-25',5]],hours:[5,6],
 people:[['Rick Thibodeaux','Unit 4 Operator','61003'],['Angela Burke','Sulfur Plant Operator','61018'],['Darnell Fox','Pipefitter','61024'],['Mei Chen','Sample Runner','61037'],['Hector Luna','Coker Operator','61049']],
 areas:['Compressor Deck','Sulfur Pit'],groups:[4,3,5,8,11],
 plan:[S('Reformer outside rounds','Unit 4 Operator',12,'person','Pump alley, analyzer shelter and sewer box checks',FS,['Benzene',19,2.7,6]),S('Closed-loop sample catch','Sample Runner',12,'person','Six bomb samples, purge to flare for 60 seconds',ST,['Benzene',29,2.5,5]),S('Sulfur pit and tail gas rounds','Sulfur Plant Operator',12,'person','Rundown line and pit eductor checks',FS,['Hydrogen Sulfide',14,2.6,5],['Sulfur Dioxide',18,2.5,4]),S('Drum unheading','Coker Operator',12,'person','Top and bottom unheading, water drilling',FS,['Noise Dose',83,6,6],['Respirable Dust',21,2.1,3]),S('Exchanger bundle pull','Pipefitter',12,'person','Blinds, bolt-up and hydroblast standby',FS,['Noise Dose',85,7,4],['Benzene',46,2.4,4])]},
{client:'EEE Co.',name:'EEE South',job:'# 12345',code:'EES',count:21,days:[['2026-03-16','2026-04-17',4],['2026-07-06','2026-07-31',4],['2026-11-09','2026-12-16',5]],hours:[5,6],
 people:[['Bobby Arceneaux','Alky Operator','62011'],['Tina Marsh','Dock Operator','62026'],['Luis Ortega','Insulator','62035'],['Craig Dunn','Boilermaker','62047']],
 areas:['Dock 2 Shelter','Cooling Tower East'],groups:[4,1,3,8],
 plan:[S('Barge loading','Dock Operator',12,'person','Connects 8 in. arm, gauges eight compartments',FS,['Benzene',31,2.6,6],['Toluene',3,2.4,3]),S('BTX spot sample','Dock Operator',12,'person','Open-hatch sample on each compartment',ST,['Benzene',84,2,4]),S('Tube bundle re-tube','Boilermaker',12,'person','SMAW and rolling inside channel head',FS,['Hexavalent Chromium',95,2.2,5],['Noise Dose',90,5,4]),S('Butadiene sphere rounds','Alky Operator',12,'person','Relief valve and mixer seal checks',FS,['1,3-Butadiene',16,2.8,5])]},
{client:'FFF Company',name:'Foundry Exposure Assessment',job:'# FF-2210',code:'FFF',count:41,days:[['2026-01-19','2026-02-20',6],['2026-03-30','2026-05-29',8],['2026-08-03','2026-08-28',5]],hours:[5,6],
 people:[['Stan Kowalski','Shakeout Operator','70105'],['Yolanda Price','Core Maker','70119'],['Ivan Petrov','Furnace Tender','70127'],['Gus Hanley','Chipper / Grinder','70134'],['Tyrell Banks','Sand Mixer','70142'],['Nora Beck','Ladle Reliner','70158']],
 areas:['Shakeout Deck','Core Room'],groups:[2,5,8,9,10],
 plan:[S('Shakeout and knockout','Shakeout Operator',10,'person','Vibratory shakeout of green sand molds',FS,['Respirable Crystalline Silica',150,1.8,8],['Noise Dose',97,5,5]),S('Chipping and snagging','Chipper / Grinder',10,'person','Pneumatic chisel and swing-frame grinder',FS,['Respirable Crystalline Silica',118,2,7],['Noise Dose',95,5,4]),S('Ladle and furnace reline','Ladle Reliner',10,'person','Jackhammers spent refractory, vacuums ladle',FS,['Respirable Crystalline Silica',230,1.9,5]),S('Brass melt and pour','Furnace Tender',10,'person','Charges returns, skims dross, pours 40 molds',FS,['Lead',88,2.1,7],['Copper',61,2,4],['Zinc Oxide',12,2.2,3]),S('Sand muller operation','Sand Mixer',10,'person','Bag dump and muller clean-out',FS,['Respirable Crystalline Silica',72,2,5]),S('No-bake core making','Core Maker',10,'person','Furan binder cores, exhaust at mixer only',FS,['Formaldehyde',41,2,5])]},
{client:'GGG Inc.',name:'Q2 2026 GGG Unit Turnaround',job:'# Requisition #: 78958',code:'GGG',count:25,days:[['2026-04-13','2026-06-05',13]],hours:[5,18],
 people:[['Corey Simms','Reactor Entry Tech','80021'],['Fatima Noor','Board Relief Operator','80034'],['Pete Landry','Pipe Welder','80046'],['Shawn Doyle','Hydroblast Tech','80052'],['Vera Holt','Hole Watch','80067']],
 areas:['Reactor R-101 Manway','Lay-down Yard'],groups:[4,1,8,11],
 plan:[S('Catalyst dump and vacuum','Reactor Entry Tech',12,'person','Inert entry, vacuums spent nickel-moly catalyst',FS,['Respirable Dust',46,2.2,5]),S('Butadiene header blinding','Reactor Entry Tech',12,'person','First line break after N2 purge',ST,['1,3-Butadiene',72,2.3,5]),S('Stainless field welds','Pipe Welder',12,'person','GTAW root, SMAW fill on 347 SS spools in habitat',FS,['Hexavalent Chromium',140,2.1,6]),S('Exchanger hydroblast','Hydroblast Tech',12,'person','20K psi lance, bundle on slab',FS,['Noise Dose',98,5,5]),S('Manway attendant','Hole Watch',12,'person','Stays 6 ft from manway, logs entrants',FS,['Benzene',11,2.4,5],['1,3-Butadiene',9,2.3,4])]},
{client:'GGG Inc.',name:'2026 IH Sampling',job:'# Project #: 24-15987',code:'IHS',count:19,days:[['2026-01-26','2026-03-13',5],['2026-07-20','2026-12-09',7]],hours:[6,7],
 people:[['Janelle Ford','Polymer Operator','80112'],['Eric Voss','Tank Farm Operator','80125'],['Sunil Mehta','QC Chemist','80133'],['Wanda Cole','Bagging Operator','80147']],
 areas:['Extruder Hall','QC Lab'],groups:[3,6,5,10],
 plan:[S('Reactor charge and strip','Polymer Operator',12,'person','Charges styrene and acrylonitrile, strips recycle',FS,['Styrene',8,2.3,5],['Acrylonitrile',33,2.4,5]),S('Railcar disconnect','Tank Farm Operator',12,'person','Breaks liquid and vapor hoses on two cars',ST,['Acrylonitrile',24,2.3,4]),S('Residual monomer testing','QC Chemist',8,'person','Dissolves pellets and runs GC headspace',FS,['Styrene',1.4,2.2,3]),S('Resin bag-off','Bagging Operator',12,'person','25 kg bags at FFS line, vacuum clean-up',FS,['Total Dust',7,2.1,4],['Noise Dose',87,5,5])]},
{client:'HHH Co.',name:'Vessel Repair Air Monitoring',job:'# HH-0418',code:'HHH',count:33,days:[['2026-04-06','2026-06-30',8],['2026-07-13','2026-09-18',7],['2026-10-19','2026-12-17',5]],hours:[6,7],
 people:[['Carl Boudreau','Shipfitter','90008'],['Ines Duarte','Tank Welder','90017'],['Mo Farrell','Abrasive Blaster','90023'],['Andre Voisin','Blast Tender','90031'],['Kim Trahan','Fire Watch','90044'],['Jesse Orr','Spray Painter','90052']],
 areas:['Ballast Tank 3P','Loading Dock'],groups:[1,2,8,9,10],
 plan:[S('Double-bottom tank welding','Tank Welder',10,'person','FCAW in ballast tank with one 8 in. exhaust trunk',FS,['Hexavalent Chromium',78,2.3,6],['Iron Oxide',38,2,4],['Carbon Monoxide',36,1.9,4]),S('Hull blasting','Abrasive Blaster',10,'person','Coal-slag grit, 110 psi, supplied-air hood',FS,['Lead',165,2.2,5],['Noise Dose',101,4,4]),S('Pot tending','Blast Tender',10,'person','Fills pot, 20 ft outside containment',FS,['Respirable Dust',34,2.2,4],['Noise Dose',93,5,3]),S('Plate fit-up and gouging','Shipfitter',10,'person','Air-arc gouging and tack welding on side shell',FS,['Noise Dose',96,5,4],['Copper',40,2.1,3]),S('Bilge primer spray','Spray Painter',10,'person','Airless spray in void space with forced air',FS,['Xylenes',52,2,4]),S('Hot-work fire watch','Fire Watch',10,'person','Stationed at tank opening above weld',FS,['Carbon Monoxide',15,2,4])]},
{client:'LLL Inc.',name:'XY98 Company',job:'9988888',code:'XY',count:12,extra:true,days:[['2026-05-11','2026-06-12',3],['2026-11-03','2026-12-01',4]],hours:[6,7],
 people:[['Dana Kirk','Loading Operator','10311'],['Femi Ade','Packaging Operator','10326']],areas:['Packaging Line'],groups:[3,5,10],
 plan:[S('Tote filling','Loading Operator',12,'person','Fills 275 gal totes with splash tube lowered',FS,['1,3-Butadiene',12,2.6,5]),S('Case packer noise','Packaging Operator',12,'person','Stands between case packer and palletizer',FS,['Noise Dose',88,5,6]),S('Drum rinse','Loading Operator',12,'person','Triple rinse at hooded station',ST,['Toluene',9,2.2,3])]},
{client:'LLL Inc.',name:'XYA Company',job:'New_job_number',code:'XYA',count:10,extra:true,days:[['2026-03-02','2026-04-10',4],['2026-08-17','2026-09-11',3]],hours:[6,7],
 people:[['Lou Bianchi','Battery Breaker Operator','10408'],['Grace Tan','Pasting Operator','10417'],['Reggie Moss','Baghouse Attendant','10429']],areas:['Baghouse Platform'],groups:[9,8,10],
 plan:[S('Battery breaking','Battery Breaker Operator',12,'person','Hammer mill feed and jam clearing',FS,['Lead',120,2,5]),S('Grid pasting','Pasting Operator',12,'person','Oxide paste hopper, side-draft hood',FS,['Lead',58,2,4],['Cadmium',16,2.1,3]),S('Baghouse filter change','Baghouse Attendant',12,'person','Pulls 64 bags, HEPA vacuum',FS,['Lead',210,1.8,3])]},
{client:'LLL Inc.',name:'LLL Inc.',job:'15435',code:'LLL',count:11,extra:true,days:[['2026-01-15','2026-02-24',3],['2026-06-22','2026-10-09',5]],hours:[6,7],
 people:[['Paul Greer','CNC Machinist','10502'],['Simone Lake','Heat Treat Operator','10515']],areas:['Heat Treat Bay'],groups:[0,5,10],
 plan:[S('Copper-beryllium turning','CNC Machinist',8,'person','Wet turning C17200, enclosure doors shut',FS,['Beryllium',37,2.2,5]),S('Endothermic furnace tending','Heat Treat Operator',12,'person','Pilot checks and basket changes',FS,['Carbon Monoxide',29,2,5]),S('Deburr bench','CNC Machinist',8,'person','Pencil grinder at slot hood',FS,['Noise Dose',82,5,4])]},
{client:'SSS Inc.',name:'SSS Inc.',job:'SSS-2026',code:'SSS',count:24,extra:true,days:[['2026-02-09','2026-05-22',5],['2026-09-21','2026-11-13',6],['2026-12-07','2026-12-21',2]],hours:[7,8],
 people:[['Mark S','Loader','444555'],['Sam','Beryllium Sample','321123'],['Marissa','Baghouse Attendant','333210']],areas:['Bay 3'],groups:[3,5,8,10],
 plan:[S('Loading rounds','Loader',12,'person','Railcar and truck loading, vapor return checked hourly',FS,['1,3-Butadiene',21,2.7,8]),S('Loading dock noise','Loader',12,'person','Forklift traffic and air knives',FS,['Noise Dose',87,6,7]),S('Beryllium machining','Beryllium Sample',8,'person','Dry deburr of BeCu connector blocks',FS,['Beryllium',49,2.2,6]),S('Baghouse rounds','Baghouse Attendant',12,'person','Hopper dump and differential pressure log',FS,['Cadmium',55,2,5],['Lead',42,2,4])]}
];

/* ---------- Question groups ---------- */
const T='Free text',L='Select',O='Select other',C='Multi-select',R='Radio';
const q=(type,text,options,answers)=>({type,text,options:type===T?undefined:options.join('\n'),answers:answers||options});
const groups=[
{name:'Ventilation and Hood Capture',frequency:'each',questions:[
 q(L,'What was the positioning of the worker in relation to the vent?',['Upstream of the hood, air moving away from face','Between the source and the hood','Beside the hood, cross-draft on breathing zone','Downstream, exhaust passing the breathing zone']),
 q(T,'What capture velocity did you measure at the point of release, and how far was the source from the hood face?',[],['95 fpm at the weld, hood face 9 in. away','60 fpm at the far edge of the bench, 22 in. from the slot','140 fpm at the source, 6 in. from the flanged opening']),
 q(R,'Did the smoke tube show air being pulled into the hood at the work position?',['Yes, fully captured','Partly, some smoke escaped','No capture']),
 q(C,'What was disrupting airflow during the task?',['Pedestal fan','Open bay door','Overhead make-up air','Worker body blocking the hood','Damaged or kinked duct','Nothing observed']),
 q(O,'What was the hood static pressure compared with the last balance report?',['Within 10%','10 to 25% low','More than 25% low','No baseline on file'],['Within 10%','10 to 25% low','Gauge line plugged, could not read']),
 q(T,'How many times did the worker lean into the plume, and what made them do it?',[],['Six times in 20 minutes, to see the root pass','Constantly. The fixture is 8 in. too low for a 6 ft 2 worker','Twice, to clear a stuck part'])]},
{name:'Welding and Hot Work',frequency:'each',questions:[
 q(L,'Where was the worker’s head relative to the fume plume?',['Out of the plume','At the edge of the plume','Directly in the plume','Changed with weld position']),
 q(T,'What was the actual arc time during the sample, and what filled the rest of the shift?',[],['About 3 h 10 min of arc time. The rest was fit-up and grinding','42% arc-on by stopwatch over two hours','90 minutes. Waited on QA hold points most of the morning']),
 q(O,'Which filler metal and shielding gas were in use?',['ER308L with argon','ER316L with argon','E71T-1 with CO2','E7018','E347-16'],['ER316L with argon','E71T-1 with CO2','ERNiCrMo-3 with 75/25 Ar-He']),
 q(R,'Was the cassette inside the welding hood?',['Yes, inside the hood','No, on the collar outside the hood']),
 q(C,'What was on the base metal before welding?',['Bare metal','Weld-through primer','Galvanizing','Cutting oil','Old paint, not tested','Mill scale']),
 q(L,'How was the exhaust trunk placed?',['Within one duct diameter of the arc','One to two diameters away','More than two diameters away','No local exhaust used'])]},
{name:'Abrasive Blasting and Silica',frequency:'each',questions:[
 q(O,'What abrasive was used, and was the silica content confirmed on the SDS?',['Coal slag, under 0.1%','Garnet, under 0.5%','Steel grit','Silica sand','SDS not on site'],['Coal slag, under 0.1%','Garnet, under 0.5%','Crushed glass, SDS under review']),
 q(L,'How was visible dust behaving at the containment opening?',['No visible dust','Light haze at the seams','Steady plume leaving containment','Heavy, could not see the far wall']),
 q(T,'Which task put the most dust in the breathing zone, and for how many minutes?',[],['Blowing off the casting with compressed air, about 12 minutes total','Dry sweeping under the shakeout, 25 minutes','Breaking bags into the muller, 4 minutes per batch, 9 batches']),
 q(R,'Was water flow at the tool confirmed with a bucket test?',['Yes, met manufacturer flow','Yes, below manufacturer flow','Not checked','Dry process']),
 q(C,'How was settled dust cleaned up?',['HEPA vacuum','Wet sweeping','Dry sweeping','Compressed air','Shovel only']),
 q(T,'What was the cyclone orientation when you checked it, and was the grit pot intact at post-calibration?',[],['Upright on the lapel at every check, grit pot intact','Found tipped at 10:40, sample flagged and time noted','Grit pot loose at post-cal, reseated and leak test passed'])]},
{name:'Product Transfer and Tank Gauging',frequency:'each',questions:[
 q(L,'Where did the worker stand while the hatch was open?',['Upwind, arm’s length from the hatch','Crosswind','Downwind of the hatch','Directly over the opening']),
 q(T,'How many hatches were opened, and how long was each one open?',[],['8 hatches, roughly 3 minutes each','14 loads, hatch open about 40 seconds per load','2 tanks, 11 minutes on the second because the thief hung up']),
 q(R,'Was vapor recovery or the vapor balance line connected the whole time?',['Yes, whole transfer','Connected late','Disconnected early','Not available']),
 q(O,'Which product was moving and what was the last lab benzene content?',['Gasoline, 0.6%','Reformate, 4 to 6%','Light naphtha, 1 to 2%','Butadiene, no benzene'],['Gasoline, 0.6%','Reformate, 4 to 6%','Pyrolysis gasoline, 28%']),
 q(C,'Which contact or splash events did you see?',['Splash on gloves','Splash on sleeve','Drip from hose end at disconnect','Rag used to wipe hatch','None']),
 q(T,'What did the wind do during the transfer?',[],['Steady 8 mph from the NW, worker stayed upwind','Swung from SE to SW at 13:20 and put the vapor back on the dock','Calm until 10:00, vapor pooled around the hatch'])]},
{name:'Turnaround and Line Breaking',frequency:'once',questions:[
 q(T,'Which flanges will be opened first, and what residual product is expected behind each blind?',[],['Header blinds B-12 and B-14, trace butadiene after 12 h N2 purge','E-203 channel head, benzene-wet sludge in the low point']),
 q(L,'What LEL and benzene readings cleared the line for opening?',['0% LEL, benzene under 0.5 ppm','0% LEL, benzene 0.5 to 1 ppm','LEL above 0%, opened under supplied air','Not cleared, job stopped']),
 q(C,'Which jobs overlap in the same air space?',['Welding','Hydroblasting','Catalyst vacuuming','Insulation removal','Painting','Scaffold build']),
 q(R,'Is supplied air staged for the first break?',['Yes, with escape bottle','Yes, no escape bottle','No']),
 q(O,'What is the catalyst and its main health concern?',['Nickel-molybdenum, nickel dust','Vanadium pentoxide','Platinum reforming, benzene coke','Chromia-alumina, hexavalent chromium'],['Nickel-molybdenum, nickel dust','Platinum reforming, benzene coke'])]},
{name:'Noise Dosimetry Observations',frequency:'each',questions:[
 q(T,'What was the loudest task, how close was the worker, and how long did it last?',[],['Air-arc gouging at 3 ft, 35 minutes in four bursts','Case packer jam alarm at 2 ft, about 6 minutes','Swing-frame grinder at arm’s length, 2.5 hours']),
 q(L,'How were the earplugs seated when you checked?',['Fully seated both ears','One ear loose','Both loose','Not worn at the time']),
 q(R,'Did the microphone stay at the top of the shoulder, clear of the collar?',['Yes','Moved, repositioned and time noted','Covered by clothing for part of the shift']),
 q(C,'Which sounds may have affected the reading without being real exposure?',['Worker tapped the mic','Radio next to the mic','Compressed air across the mic','Shouting','None noted']),
 q(O,'What would lower the level at the source?',['Silencer on air exhaust','Enclosure panel refitted','Damping on the chute','Move operator station back 6 ft'],['Silencer on air exhaust','Damping on the chute','Replace worn drive belt, squeal at 2 kHz']),
 q(T,'Were there impact peaks, and what caused them?',[],['Yes. Drop-off of trim scrap into the empty hopper','No impacts, steady-state only','Yes, plate dropped on the slab at 09:42'])]},
{name:'Laboratory Hood and Formalin Use',frequency:'each',questions:[
 q(L,'What sash height was the hood used at?',['At or below the marked height','2 to 6 in. above the mark','Fully open','Work done outside the hood']),
 q(T,'What face velocity did you get across the nine-point grid?',[],['Average 102 fpm, low corner 81','Average 74 fpm, lower left reads 48 behind the equipment','Average 118 fpm, even across the face']),
 q(C,'What was blocking the baffles or airfoil?',['Waste jugs','Ultrasonic bath','Stacked cassettes','Foil or bench paper','Nothing blocking']),
 q(R,'Did the worker report eye or throat irritation?',['No','Yes, during the task','Yes, still present after the task']),
 q(O,'How was spent formalin or solvent handled?',['Poured to capped waste in the hood','Poured on the open bench','Hand pump transfer','Neutralized at the sink'],['Poured to capped waste in the hood','Poured on the open bench','Vendor closed-loop recycler']),
 q(T,'Which step made the strongest odor, and where were you standing?',[],['Opening the bucket lids, 4 ft away in the doorway','Decanting the carboy, right beside the tech','No odor noticed'])]},
{name:'Asbestos Abatement and Clearance',frequency:'each',questions:[
 q(T,'What negative pressure did the manometer show at the start, middle and end?',[],['-0.024, -0.022 and -0.025 in. w.c.','-0.021, dipped to -0.014 during bag-out, back to -0.023']),
 q(L,'How wet was the material when it was disturbed?',['Saturated','Damp on the surface only','Dry in places','Dry']),
 q(R,'Any visible debris at the final visual inspection?',['None','Yes, recleaned before air clearance']),
 q(C,'Where were the clearance cassettes placed?',['Center of the work area','Near the decon exit','By the negative air unit','Under the pipe run','Outside containment']),
 q(O,'How was aggressive air done before clearance?',['Leaf blower then 20 in. fan','Fans only','Not required, glovebag job'],['Leaf blower then 20 in. fan','Not required, glovebag job'])]},
{name:'Respirator and PPE Use',frequency:'each',questions:[
 q(L,'What broke the respirator seal, if anything?',['Good seal all shift','Facial hair','Glasses temple bars','Lifted to talk','Strap over hard hat']),
 q(T,'When were cartridges last changed, and what is the change-out schedule based on?',[],['Start of shift today. Schedule is 8 h from the manufacturer’s calculator','“When I smell it.” No written schedule at the unit','Monday. Site uses one week, no basis on file']),
 q(C,'Where did you see skin contact or take-home risk?',['Bare wrists above gloves','Product on boots','Coveralls worn to the lunchroom','Phone handled with gloves on','None seen']),
 q(R,'Did glove material match the product’s breakthrough data?',['Yes','No','SDS gives no glove type']),
 q(O,'What task was done without the required PPE?',['None','Sampling','Clean-up','Break-in work'],['None','Clean-up','Quick jam clearing at the packer']),
 q(T,'What did the worker say about comfort or heat?',[],['Hood lens fogs after 20 minutes, lifts it to see','Says the half mask is fine but pulls it down to use the radio','Too hot in FRs above the furnace, drinks from an open cup nearby'])]},
{name:'Lead and Metals Hygiene',frequency:'each',questions:[
 q(R,'Did the worker wash hands and face before eating, drinking or smoking?',['Yes','Hands only','No']),
 q(C,'Where was visible metal dust found outside the work area?',['Break table','Locker bench','Vending machine keypad','Forklift seat','None']),
 q(T,'What was the most recent blood lead result range the site shared for this job?',[],['8 to 14 µg/dL, last drawn in spring','One worker at 27 µg/dL, moved off breaking','Site did not share the results']),
 q(L,'How were work clothes handled?',['Site laundry, sealed bin','Site laundry, open bin','Taken home','Disposable suits']),
 q(O,'What was the housekeeping method at shift end?',['HEPA vacuum and wet mop','Wet mop only','Dry sweep','Compressed air'],['HEPA vacuum and wet mop','Dry sweep','Ride-on scrubber, tank not emptied'])]},
{name:'End of Shift Review',frequency:'each',questions:[
 q(R,'Did today look like a normal production day for this job?',['Yes, normal','Lighter than normal','Heavier than normal']),
 q(T,'What was the production count, and how does it compare with a typical shift?',[],['412 parts against a usual 480, line down 50 minutes','17 trucks, typical is 15','38 molds poured, normal for a Tuesday']),
 q(C,'What could bias these results?',['Pump fault or flow drift','Sampler removed for part of the shift','Rain or high wind','Task not performed as planned','Interference from a nearby job','Nothing significant']),
 q(L,'If you came back, when should this job be sampled again?',['Within 30 days','Next quarter','Next year','After controls are changed']),
 q(O,'Who was told about today’s observations before you left?',['Shift supervisor','Site EHS manager','Union safety rep','Nobody available'],['Shift supervisor','Site EHS manager','Night foreman, by phone'])]},
{name:'Site Walkthrough',frequency:'once',questions:[
 q(T,'Which jobs did the supervisor say are the worst, and do the workers agree?',[],['Supervisor says loading. Operators say pump seal changes are far worse','Both point to the ladle reline','Supervisor named welding, crew named the parts washer']),
 q(C,'Which controls exist on paper but were not in use?',['Local exhaust','Vapor balance','Blast hood air supply','Wet cutting','Rotation schedule','All in use']),
 q(L,'How do workers move between jobs?',['Fixed station','Two or three set tasks','Rotate every 2 hours','Sent wherever needed']),
 q(O,'What drives the sampling date?',['OSHA periodic requirement','Employee complaint','New process or product','Baseline','Insurance request'],['OSHA periodic requirement','Employee complaint','Follow-up to 2025 overexposure']),
 q(R,'Did you see an eyewash within 10 seconds of the product?',['Yes, tested this week','Yes, no recent test tag','Blocked','None'])]}
];

/* ---------- Noise ----------
   One sound level per minute, then the standard dose sums over an 8 hour reference shift.
   ACGIH/NIOSH: 85 dBA criterion, 3 dB exchange, 80 dBA threshold. OSHA HCP: 90, 5, 80. OSHA PEL: 90, 5, 90. */
function noise(level,spread,minutes,start){
 const tasks=Array.from({length:8},()=>level+normal()*spread*.6),lunch=Math.floor(minutes*(.42+rnd()*.12));
 const dose=[0,0,0];let top=0,at=0;
 for(let m=0;m<minutes;m++){
  const db=m>=lunch&&m<lunch+30?66+normal()*3:tasks[Math.floor(m/minutes*8)]+normal()*spread*.55;
  if(db>=80){dose[0]+=2**((db-85)/3);dose[1]+=2**((db-90)/5);}
  if(db>=90)dose[2]+=2**((db-90)/5);
  if(db>top){top=db;at=m;}
 }
 const pct=dose.map(d=>Math.max(d/480*100,.1)),twa=[85+3*Math.log2(pct[0]/100),90+5*Math.log2(pct[1]/100),90+5*Math.log2(pct[2]/100)],f=v=>v.toFixed(1);
 return {a:f(twa[0]),ad:f(pct[0]),h:f(twa[1]),hd:f(pct[1]),p:f(twa[2]),pd:f(pct[2]),las:f(top+4+rnd()*7),time:hm(start+at)};
}

/* ---------- What a sampler writes down ---------- */
const SEE={
 'Noise Dose':['@W is between the machine and the wall, mic moved to the hearing-zone side.','Air blow-off on every cycle near @W, roughly 1 second each.','@W pulled one earplug to use the radio, reseated it after 2 minutes.'],
 solvent:['@W is leaning over the opening to see the level. Breathing zone about 18 in. above the liquid.','Lid left off the rag can beside @W for most of the task.','@W changed gloves twice. The first pair was wet through at the fingertips.','Wind shifted, vapor now drifting back across @W.'],
 metal:['@W has head in the plume on the overhead pass. Trunk is about 3 ft away.','@W moved the exhaust trunk out of the way to reach the back side.','@W grinding between passes with no exhaust, about 10 minutes.'],
 dust:['@W dry sweeping around the machine, visible dust in the light beam.','@W using compressed air to clean off, asked the supervisor for a HEPA vac.','Water line kinked at the tool, @W worked dry for about 15 minutes.'],
 lab:['@W working with the sash about 6 in. over the mark.','Exhaust slots behind @W are half covered by waste jugs.','@W said eyes were stinging while pouring. Stepped out for 5 minutes.'],
 gas:['Personal monitor on @W read higher at the drain than at the panel.','@W stayed upwind the whole time and used the extended handle.','Alarm chirped once as @W opened the bleeder, cleared in under a minute.']
};
const kindOf=n=>n==='Noise Dose'?n:/Formaldehyde/.test(n)?'lab':/Silica|Dust|Asbestos/.test(n)?'dust':/Lead|Chromium|Iron|Zinc|Copper|Cadmium|Beryllium/.test(n)?'metal':/Monoxide|Sulfide|Dioxide/.test(n)?'gas':'solvent';
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7);
/* Notes for one survey day, built from that day's samples. */
function notes(list){
 const out=[],add=(time,r,text)=>out.push([time,r.sampler[0],r.sampler,text]);
 list.slice(0,4).forEach((r,i)=>{
  const n=hash(r.id),[h,m]=r.data.start.split(':').map(Number),begin=h*60+m,worker=r.area?'@'+r.subject:'@'+r.subject,see=SEE[kindOf(r.hazard)];
  add(hm(begin),r,'Started '+r.id+' on '+worker+'. '+(r.hazard==='Noise Dose'?'Pre-cal 114.0 dBA.':r.data.flow0?'Pre-cal '+r.data.flow0.toFixed(3)+' L/min.':'Sensor bump tested.'));
  if(i<3)add(hm(begin+Math.min(40+n%70,Math.max(5,Math.floor(r.duration/2)))),r,see[n%see.length].replace('@W',worker));
  if(r.checked)add(r.checked,r,'Checked $'+r.id.slice(1)+', '+(r.hazard==='Noise Dose'?'dosimeter still running.':'flow holding steady.'));
 });
 return out.sort((a,b)=>a[0].localeCompare(b[0]));
}
const WINDS=['From N to S','From NW to SE','From W to E','From SW to NE','From S to N','From E to W'];
function weather(day){
 const n=hash(day),month=Number(day.slice(5,7)),base=[38,42,51,60,69,78,83,82,75,64,52,42][month-1],t=base-6+n%13;
 return ['Start of the day, '+(t-7)+' °F, '+(58+n%30)+' %RH, '+(2+n%9)+' MPH, '+WINDS[n%6]+', '+(29.7+(n%7)/10).toFixed(1)+' inHg',
  'End of the day, '+(t+6)+' °F, '+(38+n%28)+' %RH, '+(4+n%11)+' MPH, '+WINDS[(n+1)%6]+', '+(29.6+(n%6)/10).toFixed(1)+' inHg'+(n%5===0?', Rain':'')];
}

/* ---------- Records ---------- */
const TYPE={[FS]:'Full Shift',[ST]:'Short Term',[EX]:'Excursion'};
const SAMPLERS=['Sam Davidson','Sam Davidson','Sam Davidson','Jordan Smith','Nia Brooks'];
const pumps=[['Personal Pump 1','INS-104'],['Pocket Pump','INS-103'],['Pump 5','INS-102'],['Air Pump 5000','INS-110']],meters=[['Noise Dosimeter 4','INS-101'],['Noise Badge 2','INS-104']];
const instruments=[['Noise Dosimeter 4','Noise',['INS-101','INS-121']],['Pump 5','',['INS-102','INS-122','INS-132']],['Pocket Pump','',['INS-103','INS-123']],['Noise Badge 2','Noise',['INS-104','INS-124']],['Sound level meter','Noise',['INS-105']],['Personal Pump 1','',['INS-106','INS-126']],['Four-gas monitor','',['INS-107']],['Photoionization detector','',['INS-108']],['Heat stress monitor','',['INS-109']],['Air Pump 5000','',['INS-110','INS-130']]];
const serialFor=name=>one(instruments.find(i=>i[0]===name)[2]);
const all=[];
function surveyDays(p){
 const picked=new Set();
 for(const [from,to,n] of p.days){
  const a=Date.parse(from+'T12:00Z'),span=Math.round((Date.parse(to+'T12:00Z')-a)/864e5);let guard=0,k=0;
  while(k<n&&guard++<400){const d=new Date(a+int(0,span)*864e5),iso=d.toISOString().slice(0,10),wd=d.getUTCDay();if((wd===0||wd===6)&&rnd()<.85||picked.has(iso))continue;picked.add(iso);k++;}
 }
 return [...picked].sort();
}
function sample(p,iso,scene,hazard,subject,id){
 const spec=H[hazard[0]],isNoise=hazard[0]==='Noise Dose',minutes=scene.type===ST?15:scene.type===EX?30:Math.round(scene.shift*60*(.9+rnd()*.09)),start=int(p.hours[0]*60,p.hours[1]*60+50);
 const flow=spec[7]*(scene.type===ST&&spec[7]<1?2:1),flow0=isNoise?114:flow?Number((flow*(.97+rnd()*.06)).toFixed(3)):0,flow1=isNoise?Number((114+(rnd()-.5)*.4).toFixed(1)):flow?Number((flow0*(.965+rnd()*.06)).toFixed(3)):0;
 const tool=isNoise?one(['Noise Dosimeter 4','Noise Badge 2']):spec[7]===0?'Four-gas monitor':one(['Pump 5','Pocket Pump','Personal Pump 1','Air Pump 5000']);
 const checked=scene.type===FS&&rnd()<.8?hm(start+int(120,Math.max(130,minutes-60))):'',end=(start+minutes)%1440;
 const d={media:spec[8],mediaSerial:isNoise||!flow?'':(spec[8].match(/[A-Z]/g).slice(0,2).join('')||'M')+'-'+int(10400,98900),serial:serialFor(tool),calibrated:isNoise?'Acoustic Calibrator 120 CAL-104':flow?one(['Flow Calibrator CAL-102','Dry Flow Calibrator CAL-105']):'Gas calibration station CAL-109',start:hm(start),end:hm(end),duration:minutes,flow0,flow1,twa:scene.type===FS?(isNoise?'N/A':one(['Assume Same','Assume Zero'])):'N/A'};
 const r={project:p.name,client:p.client,id,subject,area:p.areas.includes(subject),sampler:p.client==='SSS Inc.'?'Sam Garrison':one(SAMPLERS),hazard:hazard[0],shift:TYPE[scene.type],date:short(iso),duration:minutes,start:clock12(d.start),end:clock12(d.end),instrument:tool,scenario:scene.title,checked,data:d,
  lastCheck:checked?longDay(iso)+', '+clock12(checked):''};
 if(isNoise){d.noise=noise(hazard[1],hazard[2],minutes,start);r.result=d.noise.a+' dBA ('+d.noise.ad+'% dose)';r.percent=Number(d.noise.ad);}
 else{
  const oel=scene.type===FS?spec[1]:spec[3],pct=Math.exp(Math.log(hazard[1])+normal()*Math.log(hazard[2])),low=pct<.6,measured=sig(oel*(low?.006:pct/100));
  const twa=scene.type===FS&&d.twa==='Assume Zero'?sig(measured*Math.min(1.5,minutes/480)):measured,vol=(flow0+flow1)/2*minutes;
  const mass=!vol?'':spec[4]==='ppm'?measured*spec[6]/24.45*vol:spec[4]==='mg/m3'?measured*vol:spec[4]==='µg/m3'?measured*vol/1000:'';
  d.result={value:measured,less:low?'<':'',twa,lessTwa:low?'<':'',unit:spec[4],method:spec[5],oel,al:scene.type===FS?spec[2]??'':'',mass:mass===''?'':sig(mass),massUnit:'ug',massLess:low?'<':'',volume:vol?Number(vol.toFixed(3)):'',time:minutes};
  r.percent=low?.6:twa/oel*100;r.result=(low?'<':'')+measured+' '+spec[4]+' ('+(low?'<1':r.percent<10?r.percent.toFixed(1):Math.round(r.percent))+'% of OEL)';
 }
 r.category=r.percent>100?0:r.percent>=50?1:r.percent>=10?2:r.percent>=1?3:4;delete r.percent;
 return r;
}
const env=(p,s)=>{const weld=/weld|TIG|SMAW|FCAW|GTAW|re-tube/i.test(s.title+s.task),lab=/Lab|bench|testing|Tissue|stain|Formalin|anatomy/i.test(s.title),tank=/tank welding|Reactor|Catalyst|Bilge|re-tube/i.test(s.title+s.task);
 return {work:tank?'Confined space':/EEE|BBB|GGG/.test(p.client)&&!lab&&!/Extruder|bag/.test(s.title)?'Open area':lab?'Indoors':'Shop/fabrication area',vent:/hood|booth|exhaust|downdraft|drop ducts|vapor recovery/i.test(s.task)?'Local exhaust':tank?'Mechanically-unconfirmed':'Natural',weld:weld?(/TIG|GTAW/.test(s.title+s.task)?'GTAW (TIG)':/FCAW/.test(s.task)?'FCAW (flux-core)':'SMAW (stick)'):'N/A',
  ...(weld?{metal:/316|347|re-tube/.test(s.task+s.title)?'Stainless steel (>/=17% chromium-content)':'Carbon steel',electrode:/316/.test(s.task)?'ER316L, 3/32 in.':/347/.test(s.task)?'E347-16, 1/8 in.':'E71T-1, 0.045 in.'}:{}),
  cond:p.name.includes('Turnaround')?'Turnaround or Infrequent Maintenance':one(['Average (Normal Operations)','Average (Normal Operations)','Maximum (Normal Operations)','Minimum (Normal Operations)']),unusual:weld?'Welding/grinding/cutting':/break|blind|seal change/i.test(s.title+s.task)?'Line/system entry':'N/A',control:'N/A'};};
const ppe=(p,s)=>{const t=s.title+s.task,hot=/refin|EEE|BBB|GGG/.test(p.client),lab=/bench|Tissue|stain|Formalin|anatomy|Column|testing/i.test(s.title),loud=s.hazards.some(x=>x[0]==='Noise Dose'),heavy=s.hazards.some(x=>x[0]!=='Noise Dose'&&x[1]>70);
 return {clothing:[lab?'Lab Coat':hot?'Flame Resistant Clothing (FRC)':/glovebag|blast|baghouse|breaking/i.test(t)?'Disposable Suit':'Work Uniform'],respirator:[/blast(?!er)|supplied-air/i.test(t)&&/hood/i.test(t)?'Helmet/Hood supplied air respirator (continuous flow mode)':heavy?'Half mask air purifying respirator':/silica|dust|bag|glovebag/i.test(t)?'Filtering Face Piece':'None observed'],gloves:[lab||/solvent|wipe|gaug|sample|load/i.test(t)?'Nitrile/Latex/Rubber Gloves':'Leather/Cloth/Cut Resistant Gloves'],boots:[/coat|bench/i.test(t)&&lab?'None observed':'Steel Toe Boots'],eyes:[/grind|chip|blast/i.test(t)?'Face shield and safety glasses':'Safety Glasses with Side Shields'],hearing:[loud?one(['Slow-Recovery Formable Earplugs','Earmuffs']):'None observed'],...(loud?{nrr:one(['25','29','33'])}:{}),head:[/weld|TIG/i.test(t)?'Welding Hood':lab?'N/A':'Hard Hat']};};

const answered=(g,i,skip)=>Object.fromEntries(g.questions.map((x,k)=>{const v=x.type===C?[...new Set([one(x.answers),one(x.answers)])].filter((a,_,l)=>l.length===1||!/^(None|Nothing|All in use|Bare metal)/.test(a)):one(x.answers);return [JSON.stringify([x.type,x.text]),k>=g.questions.length-skip?(x.type===C?[]:''):v];}));
const setup={};
for(const p of P){
 const days=surveyDays(p),dates=[];
 while(dates.length<p.count)dates.push(dates.length<days.length?days[dates.length]:one(days));
 dates.sort();const perDay={},info={},answers={},deck=p.plan.flatMap(s=>s.hazards.flatMap(x=>Array(x[3]).fill([s,x])));
 let left=[];
 for(const iso of dates){
  if(!left.length)left=deck.slice();
  const [scene,hazard]=left.splice(int(0,left.length-1),1)[0],able=p.people.filter(x=>x[1]===scene.job),subject=scene.kind==='area'?scene.job:able.length?one(able)[0]:one(p.people)[0];
  perDay[iso]=(perDay[iso]||0)+1;
  const early=p.code==='SG'&&iso>'2026-04-20'?all.filter(r=>r.id.startsWith('#SG-062124')).length:9,old=early<2,id=old?'#SG-062124-00'+(early+1):'#'+p.code+'-'+iso.slice(5,7)+iso.slice(8)+iso.slice(2,4)+'-'+two(perDay[iso]);
  all.push(old&&!early?sample(p,iso,p.plan.at(-1),p.plan.at(-1).hazards[0],'Garage',id):sample(p,iso,scene,hazard,subject,id));
  const r=all.at(-1),s=p.plan.find(x=>x.title===r.scenario),key=r.date+'|'+r.subject;
  info[key]||={kind:r.area?'area':'person',mode:'plan',job:s.job,shift:String(s.shift),note:r.area?s.task:'',env:env(p,s),ppe:r.area?{}:rnd()<.08?{}:ppe(p,s)};
 }
 const last=[...new Set(dates)];
 const shown=last.filter(d=>perDay[d]===Math.max(...last.slice(-6).map(x=>perDay[x]))).at(-1);
 last.forEach(iso=>p.groups.forEach(i=>{const g=groups[i];if(g.frequency==='each')answers[i+'|'+iso]={day:iso,at:longDay(iso),values:answered(g,i,iso===shown?1+i%2:0)};}));
 p.groups.forEach(i=>{if(groups[i].frequency!=='each')answers[i+'|once']={day:last[0],at:longDay(last[0]),values:answered(groups[i],i,1)};});
 setup[p.name]={plan:p.plan.flatMap(s=>s.hazards.map(x=>[s.title,s.job,String(s.shift),s.kind,s.task,H[x[0]][8]||'N/A',s.type,H[x[0]][0],x[0],String(x[3]),H[x[0]][5]])),
  employees:Object.fromEntries(p.people.map(x=>[x[0],x[2]])),areas:p.areas,subjectInfo:info,answers,groups:p.groups,day:shown,
  locks:last.length>9&&p.code!=='SG'?[[last[0],last[Math.floor(last.length/4)]]]:[]};
}
const people={'AAA Inc.':['Renee Walsh','412 Mill Rd','Dayton','OH','45402'],'BBB Co.':['Hank Dorsey','88 Terminal Way','Any City','TX','77001'],'CCC Inc.':['Dr. Elaine Porter','1500 Health Pkwy','Columbus','OH','43215'],'DDD University':['Omar Reyes','9 College Ave','Any City','PA','16801'],'EEE Co.':['Lorraine Hebert','7200 River Rd','No Where Ville','LA','70001'],'FFF Company':['Walt Jansen','31 Foundry Ln','Muskegon','MI','49440'],'GGG Inc.':['Anita Deol','2400 Plant Rd','Indianapolis','IN','46201'],'HHH Co.':['Skip Barrett','5 Drydock St','Mobile','AL','36602']};
const lastDay=name=>all.filter(r=>r.client===name).map(r=>'20'+r.date.slice(6)+'-'+r.date.slice(0,2)+'-'+r.date.slice(3,5)).sort().at(-1),pretty=iso=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'});

MOCK.clients.splice(0,MOCK.clients.length,...Object.entries(people).map(([name,[,,city,state]])=>[name,city+', '+state+', United States',pretty(lastDay(name))]));
MOCK.projects.splice(0,MOCK.projects.length,...P.filter(p=>!p.extra).map(p=>[p.name,p.job,p.client,pretty(setup[p.name].day),'Edit']));
MOCK.qgroups.splice(0,MOCK.qgroups.length,...groups.map(g=>[g.name,String(g.questions.length),g.frequency==='each'?'Daily':'']));
MOCK.instruments.splice(0,MOCK.instruments.length,...instruments.map(([n],i)=>[n,['Dec 21, 2026','Dec 18, 2026','Dec 16, 2026','Dec 17, 2026','Oct 02, 2026','Dec 11, 2026','Dec 09, 2026','Nov 24, 2026','Aug 19, 2026','Dec 16, 2026'][i]]));
MOCK.media.splice(0,MOCK.media.length,...['PW PVC','MCE filter cassette','Charcoal tube','Coated sorbent cartridge','Silica gel tube','PTFE filter cassette','Passive Badge 566','Passive vapor badge','Quartz fiber filter','Sampling bag','Direct-reading sensor','Media 52-'].map((n,i)=>[n,'Lot #'+(4471+i*83),'In stock']));
records.splice(0,records.length,...all);
return {hazards:H,groups:groups.map(g=>({name:g.name,frequency:g.frequency,all:false,questions:g.questions.map(({type,text,options})=>({type,text,...(options===undefined?{}:{options})}))})),
 setup,people,notes,weather,serials:Object.fromEntries(instruments.map(i=>[i[0],i[2]])),areas:P.flatMap(p=>p.areas),noise};
})();
