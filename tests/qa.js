// QA: pure logic of Nutribalance, extracted from the published page
const SRC=(()=>{const s=require('fs').readFileSync(require('path').join(__dirname,'../app/nutribalance.html'),'utf8');return s.slice(s.lastIndexOf('<script>')+8,s.lastIndexOf('</script>'));})();
// Most of the suite runs the engine with a strict, explicit rule set (fixture below), so its thresholds stay stable.
// The app's own neutral defaults are checked separately at the end.
const TEST_CFG = {
  wv:2, cv:3,
  weights:{natural:50, gl:27.5, protein:11.25, fiber:6.75, fat:4.5},
  meal:{glGood:12, glBad:40, proteinPer100:5, fiberPer100:1.4, fatGood:35, fatBad:70, friedPenalty:0.3, neutralKcal:80, limitW:0.6, avoidW:0.15,
        upfCap:0.5, glCapFloor:0.6, avoidCap:55, avoidFrom:0.10, avoidSlope:0.5, seedOil:0.25, seedOilFried:0.4, animalFat:0, unknownFat:0.1,
        gluten:0.15, refinedFlour:0.25, refinedSugar:0.25, otherAvoid:0.15, oliveCooked:0.1},
  day:{alcoholPerUnit:7, alcoholMax:25, bedtime:"00:30", lateHours:3, latePenalty:8, windowHours:12, windowPenalty:5,
       maxMeals:3, extraMealPenalty:0, starchDinnerPenalty:5, dinnerFrom:"18:00", caffeineMax:2, discBudget:1, discPenalty:4, discMax:20},
  targets:{protein:150, fiber:35, plantsWeek:30, fishWeek:3, autoFast:1}
};
const TEST_GUIDE = {name:"Guía estricta de prueba", desc:"", cacao:85, seedOilAvoid:true, hidden:true, cfg:{},
  ok:"carnes, vísceras, pescado, huevo, verduras, frutas, arroz, papa, batata, trigo sarraceno, frutos secos, quesos duros o cremosos, yogur o kéfir natural, pan de masa madre, chocolate ≥85%, miel, dátiles, palta, aceitunas, oliva en crudo, manteca, ghee, grasa, coco",
  limit:"pan común o integral, masas y tapas de trigo, rebozados, queso crema o untable, crema, chocolate <85%, maní, alcohol, salsas caseras con azúcar",
  avoid:"fiambres y embutidos comerciales, medialunas, facturas, galletitas, golosinas, gaseosas, aderezos industriales, ultraprocesados, aceite de girasol/maíz/canola/soja/mezcla, margarina, azúcar de mesa",
  text:"comida real, sin gluten ni aceites de semillas", pautas:"feculentos solo con actividad física"};
const src = SRC.replace('const WEARABLES = false;','const WEARABLES = true;').replace('const LEGACY_V2 = {', 'const APP_DEFAULT_CFG = DEFAULT_CFG;\nconst LEGACY_V2 = {').replace('const DEFAULT_CFG = {', 'const DEFAULT_CFG = JSON.parse(JSON.stringify(TEST_CFG)); const _APP_CFG_UNUSED = {');
const cut=(a,b)=>src.slice(src.indexOf(a), b?src.indexOf(b):undefined).replace('let guide = clone(GUIDES.real);','GUIDES.ft = clone(TEST_GUIDE); GUIDES.ft.key = "ft"; let guide = clone(GUIDES.ft);');
const code = cut('/* ---------- Config','/* ---------- State') ;
const wh = cut('function parseCSV','function pearson') + cut('function pearson','function renderWhoop');
let pass=0, fail=0; const ok=(c,msg)=>{ if(c) pass++; else { fail++; console.log('FAIL', msg); } };
eval(code + wh + `
var meals=[]; var whoop={nights:{}}; guide = clone(GUIDES.ft);
const C=DEFAULT_CFG;
// 1 meal scoring
const good={kcal:600,protein_g:60,fiber_g:12,fat_g:20,glycemic_load:8,whole_pct:100,fat_type:'animal'};
ok(scoreMeal(good,C).score===100,'perfect meal = 100 got '+scoreMeal(good,C).score);
ok(scoreMeal({...good,kcal:50},C).status==='neutral','<80 kcal neutral');
ok(scoreMeal({...good,fiber_g:null},C).status==='incomplete','missing -> incomplete, never 0');
ok(scoreMeal({...good,whole_pct:null,nova:null},C).status==='incomplete','no natural info -> incomplete');
ok(scoreMeal({...good,whole_pct:null,nova:1},C).status==='scored','NOVA fallback');
const upf=scoreMeal({...good,upf:true},C).parts[0].s; ok(upf===0.5,'UPF cap 0.5 got '+upf);
const glu=scoreMeal({...good,gluten:true,flour:true},C).parts[0].s; ok(Math.abs(glu-0.6)<1e-9,'gluten+flour -0.4 got '+glu);
const sd=scoreMeal({...good,gluten:true,flour:true,sourdough:true},C).parts[0].s; ok(sd===1,'sourdough exempt');
ok(Math.abs(scoreMeal({...good,fat_type:'semillas',fried:true},C).parts[0].s-0.6)<1e-9,'seed oil fried -0.4');
ok(Math.abs(scoreMeal({...good,fat_type:'oliva_cocida'},C).parts[0].s-0.9)<1e-9,'olive cooked -0.1');
ok(scoreMeal({...good,fat_type:'oliva'},C).parts[0].s===1,'olive raw neutral');
ok(scoreMeal({...good,alcohol_units:3},C).score===100,'alcohol never hits meal score');
// 2 day scoring
const D='2026-10-29';
const m=(t,type,a)=>({date:D,time:t,type,attrs:a});
let d=scoreDay([m('09:00','desayuno',good),m('13:30','almuerzo',good)],C);
ok(d.score===100 && d.mods.length===0,'clean day 100');
d=scoreDay([m('13:30','almuerzo',good),m('21:00','cena',{...good,alcohol_units:2})],C);
ok(d.score===86,'alcohol 2u -14 got '+d.score);
d=scoreDay([m('13:30','almuerzo',good),m('23:00','cena',good)],C);
ok(d.mods.some(x=>x.label.startsWith('Última ingesta')),'late dinner flagged (bed 00:30, 3h)');
d=scoreDay([m('08:00','desayuno',good),m('21:00','cena',good)],C);
ok(d.mods.some(x=>x.label.startsWith('Ventana')),'13h window > 12h');
d=scoreDay([m('09:00','desayuno',good),m('13:00','almuerzo',good),m('17:00','merienda',good),m('20:00','cena',good)],C);
ok(d.mods.some(x=>/4 ingestas/.test(x.label)),'4 intakes flagged');
d=scoreDay([m('20:30','cena',{...good,starch:true})],C);
ok(d.mods.some(x=>x.label.startsWith('Feculentos')),'starch at dinner flagged');
dayMeta[D]={trained:true}; d=scoreDay([m('20:30','cena',{...good,starch:true})],C);
ok(!d.mods.some(x=>x.label.startsWith('Feculentos')),'activity disables starch rule'); dayMeta={};
d=scoreDay([m('13:00','almuerzo',{...good,starch:true})],C);
ok(!d.mods.some(x=>x.label.startsWith('Feculentos')),'starch at lunch ok');
d=scoreDay([{date:D,type:'desayuno',skipped:true,attrs:{title:'Salteada'}}],C);
ok(d.score===null && d.n===0,'skip-only day has no score');
d=scoreDay([],C); ok(d.score===null,'empty day null, not 0');
d=scoreDay([m('00:30','cena',good)],C); ok(d.last===24*60+30,'after-midnight intake counted as late');
// 3 slots
ok(clockSlot('08:00')==='desayuno' && clockSlot('12:00')==='almuerzo' && clockSlot('17:00')==='merienda' && clockSlot('21:00')==='cena' && clockSlot('01:00')==='cena','clock slots');
meals=[{date:'2026-10-20',type:'desayuno'},{date:'2026-10-20',type:'almuerzo',skipped:true}];
ok(guessSlot('2026-10-20')==='merienda','past day -> first open slot (skip counts as resolved)');
ok(slotTime('almuerzo','2026-10-20')==='13:30','default slot time on past day');
meals=[{date:'2026-10-20',type:'desayuno'},{date:'2026-10-20',type:'almuerzo',skipped:true},{date:'2026-10-20',type:'merienda'}];
ok(!isComplete('2026-10-20'),'incomplete with cena open');
meals.push({date:'2026-10-20',type:'cena',skipped:true}); ok(isComplete('2026-10-20'),'complete with skips');
// 4 config
ok(mergeCfg({weights:{nova:20,gl:30}}).weights.natural===50 && mergeCfg({weights:{nova:20}}).weights.nova===undefined,'mergeCfg drops legacy keys and pre-v2 weights');
ok(mergeCfg({wv:2,weights:{natural:40,gl:40,protein:10,fiber:5,fat:5}}).weights.gl===40,'mergeCfg keeps v2 weights');
ok(cfgVersion(C)===cfgVersion(clone(C)),'version stable');
// 5 whoop
const csv='Cycle start time,Recovery score %,Resting heart rate (bpm),Heart rate variability (ms),Sleep onset,Asleep duration (min),Nap\\n2026-08-22 00:45:12,61,67,28,2026-08-22 00:45:12,411,false\\n2026-08-22 23:30:00,70,62,33,2026-08-22 23:30:00,450,false\\n2026-08-23 15:00:00,,,,2026-08-23 15:00:00,30,true\\n';
ok(importWhoopText(csv)===2,'whoop rows (nap skipped)');
ok(whoop.nights['2026-08-21'].rec===61 && whoop.nights['2026-08-22'].hrv===33,'night mapped to previous food day');
`);
console.log(pass+" passed, "+fail+" failed");
// portions
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Portions','/* ---------- Insights') + `
var meals=[];
const it=(name,kcal,p,whole,fatItem)=>({name,whole,fatItem,size:"M",grams:100,n:{kcal,protein_g:p,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:0,glycemic_load:0}});
const a={items:[it('bife',500,60,true,false),it('pure',200,4,true,false),it('manteca',100,0,false,true),it('pan',150,5,false,false)]};
applyPortions(a); ok(a.kcal===950 && a.whole_pct===82,'portion totals '+a.kcal+' '+a.whole_pct);
a.items[0].size='L'; applyPortions(a); ok(a.kcal===1200 && a.protein_g===99,'L scales x1.5 '+a.kcal+' '+a.protein_g);
a.items[3].size='S'; applyPortions(a); ok(Math.abs(a.kcal-1140)<0.01,'S scales x0.6');
ok(!portionable({items:[{name:'x',n:{kcal:null}}]}),'no per-item data -> not portionable');
meals=[{updatedAt:1,attrs:{items:[{name:'Bife',size:'L'}]}}];
const b={items:[it('bife',500,60,true,false)]}; rememberSizes(b); ok(b.items[0].size==='L' && b.kcal===750,'remembers last size');
`);
console.log(pass+" passed, "+fail+" failed (with portions)");
// refining questions
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Refining','/* ---------- Insights') + `
var meals=[];
const qs=normQuestions([{q:"¿Cómo estaban hechas?",options:[{label:"Fritas en girasol",default:true,patch:{}},{label:"Al horno",patch:{fried:false,fat_type:"ninguna",kcal_delta:-150,fat_delta:-15,bogus:1}}]},{q:"x",options:[{label:"solo una"}]}]);
ok(qs.length===1 && qs[0].options[1].patch.bogus===undefined && qs[0].options[1].patch.fat_type==="ninguna",'questions sanitized');
const d={attrs:{title:"Milanesas",kcal:800,fat_g:40,fried:true,fat_type:"semillas",protein_g:50,fiber_g:3,glycemic_load:15,whole_pct:60,questions:qs,items:[]}};
initRefine(d); ok(d.attrs.fried===true && d.attrs.kcal===800,'default answer keeps estimate');
d.answers[0]=1; recompute(d); ok(d.attrs.fried===false && d.attrs.fat_type==="ninguna" && d.attrs.kcal===650 && d.attrs.fat_g===25,'answer applies patch '+d.attrs.kcal);
ok(scoreMeal(d.attrs,DEFAULT_CFG).score > scoreMeal(d.base,DEFAULT_CFG).score,'baked scores higher than fried');
d.answers[0]=0; recompute(d); ok(d.attrs.kcal===800 && d.attrs.fat_type==="semillas",'switching back restores base');
`);
console.log(pass+" passed, "+fail+" failed (with questions)");
// activity from whoop workouts
eval(cut('/* ---------- Config','/* ---------- State') + cut('function parseCSV','function pearson') + `
var meals=[]; var whoop={nights:{}};
const wcsv='Cycle start time,Workout start time,Workout end time,Duration (min),Activity name,Activity Strain\\n2026-11-01 00:30:00,2026-11-01 18:05:00,2026-11-01 19:20:00,75,Tennis,12.4\\n2026-11-01 00:30:00,2026-11-01 08:00:00,2026-11-01 08:10:00,10,Walking,2.1\\n';
ok(importWhoopText(wcsv)===2 && whoop.workouts['2026-11-01'].length===2,'workouts imported by date');
ok(importWhoopText(wcsv)===2 && whoop.workouts['2026-11-01'].length===2,'reimport does not duplicate');
let act=activityFor('2026-11-01'); ok(act.active && act.source==='whoop' && act.workouts.length===1,'whoop qualifies tennis, ignores 10-min walk');
dayMeta['2026-11-01']={trained:false}; act=activityFor('2026-11-01'); ok(!act.active && act.source==='manual','manual override wins');
dayMeta['2026-11-01']={trained:null}; ok(activityFor('2026-11-01').source==='whoop','null override returns to whoop');
const D='2026-11-01'; const g={kcal:600,protein_g:60,fiber_g:12,fat_g:20,glycemic_load:8,whole_pct:100,starch:true};
ok(!scoreDay([{date:D,time:'21:00',type:'cena',attrs:g}],DEFAULT_CFG).mods.some(x=>x.label.startsWith('Feculentos')),'whoop workout disables starch-dinner rule');
ok(activityFor('2026-10-01').source==='none','no data -> none');
`);
console.log(pass+" passed, "+fail+" failed (with activity)");
// density scoring for small snacks
eval(cut('/* ---------- Config','/* ---------- State') + `
const fruit={kcal:130,protein_g:1,fiber_g:5.5,fat_g:0.5,glycemic_load:7,whole_pct:100,fat_type:'ninguna'};
const sf=scoreMeal(fruit,DEFAULT_CFG).score; ok(sf>=90,'whole fruit scores high (v2): '+sf);
const snack={kcal:330,protein_g:20,fiber_g:5.5,fat_g:14,glycemic_load:7,whole_pct:100,fat_type:'ninguna'};
ok(scoreMeal(snack,DEFAULT_CFG).score>sf,'fruit + yogurt/egg scores higher than fruit alone');
`);
console.log(pass+" passed, "+fail+" failed (with density)");
// body: exposures & stats
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Body','/* ---------- Refining') + `
var meals=[]; var cfg=DEFAULT_CFG;
const mk=(id,text,attrs,feel,sx,time)=>({id,date:'2026-11-0'+(1+id%3),time:time||'13:30',text,attrs:{title:text,...attrs},reaction:feel?{feel,sx:sx||[]}:null});
ok(mealExposures(mk(1,'Pizza con muzzarella',{gluten:true,flour:true})).has('lacteos'),'keyword lacteos');
ok(mealExposures(mk(1,'Tostada de masa madre',{gluten:true,flour:true,sourdough:true})).has('masa_madre') && !mealExposures(mk(1,'x',{gluten:true,sourdough:true})).has('gluten'),'sourdough separated from gluten');
ok(mealExposures(mk(1,'Riñones y chinchulines',{})).has('achuras'),'achuras keyword');
ok(mealExposures(mk(1,'Cena',{},null,null,'23:30')).has('tarde'),'late meal exposure');
ok(Math.abs(fisherGreater(5,0,0,5)-0.003968)<1e-4,'fisher exact 5/0 vs 0/5');
ok(fisherGreater(1,4,4,1)>0.9,'fisher reverse direction ~1');
meals=[];
for(let i=0;i<6;i++) meals.push(mk(i,'Pizza con queso',{gluten:true,flour:true},'heavy',['hinchazon']));
for(let i=0;i<6;i++) meals.push(mk(10+i,'Pollo con ensalada',{},'light'));
const es=exposureStats(); const g=es.rows.find(r=>r.k==='gluten');
ok(es.rated===12 && g.a===6 && g.nU===6 && g.level==='fuerte','gluten flagged strong '+g.level+' p='+g.p.toFixed(4));
ok(foodStats().find(f=>f.n==='pizza con queso').bad===6,'per-food stats');
ok(dayDigest({hinchazon:2,gases:1,pesadez:0,acidez:3})===6 && dayDigest(null)===null,'day digest');
`);
console.log(pass+" passed, "+fail+" failed (with body)");
// alcohol detection
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Body','/* ---------- Refining') + cut('function parseCSV','function pearson') + `
var meals=[]; var cfg=DEFAULT_CFG; var whoop={nights:{}};
const m1={id:'x',date:'2026-11-01',time:'21:00',text:'Asado con 3 copas de vino',attrs:{title:'Asado'}};
ok(mealExposures(m1).has('alcohol'),'vino detected without alcohol_units');
ok(mealExposures({text:'Sushi, whisky',attrs:{}}).has('alcohol') && mealExposures({text:'Una birra',attrs:{}}).has('alcohol') && mealExposures({text:'Fernet con coca',attrs:{}}).has('alcohol'),'whisky/birra/fernet');
ok(!mealExposures({text:'Vinagre y vinagreta, pollo',attrs:{}}).has('alcohol'),'vinagre is not wine');
const jcsv='Hora de inicio del ciclo,Hora de finalización del ciclo,Zona horaria del ciclo,Texto de la pregunta,"Respondió ""Sí""",Notas\\n2026-11-02 00:17:27,,UTC-03:00,¿Tomas bebidas alcohólicas?,true,\\n2026-11-02 00:17:27,,UTC-03:00,¿Desayunaste?,false,\\n2026-10-30 23:40:00,,UTC-03:00,¿Tomas bebidas alcohólicas?,false,\\n';
ok(importWhoopText(jcsv)===2 && whoop.journal['2026-11-01'].alcohol===true && whoop.journal['2026-10-30'].alcohol===false,'journal alcohol imported to food day');
`);
console.log(pass+" passed, "+fail+" failed (with alcohol)");
// habits
eval(cut('/* ---------- Config','/* ---------- State') + `
const D='2026-11-04'; const g={kcal:600,protein_g:60,fiber_g:12,fat_g:20,glycemic_load:8,whole_pct:100,caffeine:1};
dayMeta={}; dayMeta[D]={habits:{mate:2,cafe:1}};
let r=scoreDay([{date:D,time:'13:00',type:'almuerzo',attrs:g}],DEFAULT_CFG);
ok(r.totals.caffeine===3 && r.mods.some(x=>/Cafeína 3/.test(x.label)),'habits override caffeine (2 termos + 1 café)');
dayMeta[D]={habits:{agua:2}}; r=scoreDay([{date:D,time:'13:00',type:'almuerzo',attrs:g}],DEFAULT_CFG);
ok(r.totals.caffeine===1,'no mate/cafe in habits keeps meal caffeine');
dayMeta={};
`);
console.log(pass+" passed, "+fail+" failed (with habits)");
// fast entry
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Body','/* ---------- Refining') + `
var meals=[]; var cfg=DEFAULT_CFG; var supps="Creatina, Omega-3, Magnesio"; var saveDay=()=>{}; profileLoaded=true;   // legacy profile: every module on
const x=normExtras({reaction:{feel:"heavy",sx:["gases","nope"]},habits:{mate:2,cafe:"1",agua:0,sup:["creatina","Unobtainium"]}});
ok(x.reaction.feel==="heavy" && x.reaction.sx.join()==="gases" && x.habits.mate===2 && x.habits.cafe===1 && x.habits.sup.join()==="Creatina",'extras normalized to vocab');
ok(normExtras({reaction:{feel:null,sx:[]},habits:{mate:0,cafe:0,agua:0,sup:[]}}).reaction===null && normExtras({}).habits===null,'empty extras -> nothing');
dayMeta={'2026-11-05':{habits:{mate:1,sup:["Omega-3"]}}};
const m={id:'z',date:'2026-11-05',attrs:{}}; applyExtras(m,x);
ok(m.reaction.feel==="heavy" && dayMeta['2026-11-05'].habits.mate===3 && dayMeta['2026-11-05'].habits.sup.length===2,'extras applied: reaction + habits added');
meals=[{date:'2026-11-05',time:'13:30',type:'almuerzo',attrs:{}}];
ok(slotState('2026-11-05').desayuno==="fast",'first meal after 12 -> auto fast');
meals=[{date:'2026-11-05',time:'10:30',type:'almuerzo',attrs:{}}];
ok(slotState('2026-11-05').desayuno==="open",'meal before 12 -> not fast');
meals=[{date:'2026-11-05',time:'13:30',type:'almuerzo',attrs:{}},{date:'2026-11-05',type:'merienda',skipped:true},{date:'2026-11-05',time:'21:00',type:'cena',attrs:{}}];
ok(isComplete('2026-11-05'),'fast counts toward complete day');
ok(dayDigest({panza:2})===8 && dayDigest({panza:2,gases:1})===1,'panza general vs detail');
dayMeta={};
`);
console.log(pass+" passed, "+fail+" failed (with fast entry)");

// scoring v2 calibration
eval(cut('/* ---------- Config','/* ---------- State') + `
const C=DEFAULT_CFG; const it=(name,kcal,extra)=>({name,n:{kcal},...(extra||{})});
const sand={kcal:265,protein_g:20,fiber_g:6,fat_g:8,glycemic_load:12,upf:true,items:[{name:'pan integral'},{name:'jamón cocido'},{name:'queso port salut light'}]};
const asado={kcal:1039,protein_g:95,fiber_g:5,fat_g:65,glycemic_load:14,items:[it('Tira de asado',420),it('Vacío',330),it('Zanahoria',25),it('Tomate',18),it('Huevo',72),it('Papas',120),it('Aceite de oliva',90,{fatItem:true})]};
ok(scoreMeal(sand,C).score < scoreMeal(asado,C).score - 20,'sandwich (fiambre+pan) well below asado: '+scoreMeal(sand,C).score+' vs '+scoreMeal(asado,C).score);
ok(scoreMeal({kcal:355,protein_g:6,fiber_g:2,fat_g:17,glycemic_load:30,items:[it('Medialuna de grasa',355)]},C).score<=25,'medialunas low (not a fat item)');
ok(scoreMeal({kcal:283,protein_g:12,fiber_g:3,fat_g:7,glycemic_load:21,items:[it('Pan de masa madre',208),it('Queso crema light',75)]},C).score>=80,'sourdough + cream cheese ~8/10');
const q=scoreMeal({kcal:600,protein_g:60,fiber_g:10,fat_g:20,glycemic_load:5,items:[it('Pollo',300),it('Aceite de girasol para cocinar',300,{fatItem:true})]},C);
ok(q.capped && q.score<=Math.round(100*q.quality)+1,'quality caps score when ingredients are poor');
ok(itemWeight({name:'Chocolate 85% cacao'},{},C.meal)===1 && itemWeight({name:'Chocolate 74% cacao'},{},C.meal)===0.8,'chocolate by cacao %');
ok(itemWeight({name:'Café'},{},C.meal)===1,'neutral item ok');
const L=[{date:'2026-11-02',time:'14:45',type:'merienda',attrs:{kcal:200,protein_g:3,fiber_g:3,fat_g:13,glycemic_load:8,items:[]}},{date:'2026-11-02',time:'15:11',type:'almuerzo',attrs:{kcal:900,protein_g:60,fiber_g:9,fat_g:40,glycemic_load:10,items:[]}}];
ok(scoreDay(L,C).totals.intakes===1,'dessert within 60 min is the same intake');
`);
console.log(pass+" passed, "+fail+" failed (with v2)");
eval(cut('/* ---------- Config','/* ---------- State') + `
const C=DEFAULT_CFG; const it=(name,kcal)=>({name,n:{kcal}});
const ris=scoreMeal({kcal:883,protein_g:45,fiber_g:5,fat_g:42,glycemic_load:42,items:[it('Salmón',312),it('Arroz arborio',255),it('Hongos',22),it('Queso parmesano',60)]},C);
ok(ris.score<=60 && ris.cappedBy==='glucosa','high-GL meal capped by glucose: '+ris.score);
ok(scoreMeal({kcal:120,protein_g:2,fiber_g:3,fat_g:0,glycemic_load:13,items:[it('Banana',120)]},C).score>=85,'small fruit not glucose-capped');
`);
console.log(pass+" passed, "+fail+" failed (glucose gate)");
// fat corrections recalc
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Portions','/* ---------- Insights') + cut('/* fat corrections','/* ---------- Refining') + `
var meals=[]; var FIELDS=[]; var renderPortions=()=>{};
const C=DEFAULT_CFG;
const mk=()=>({kcal:700,protein_g:60,carbs_g:0,fiber_g:2,sugar_g:0,fat_g:40,glycemic_load:5,fat_type:'semillas',fried:true,items:[
  {name:'Pechuga de pollo',size:'M',n:{kcal:400,protein_g:60,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:10,glycemic_load:0}},
  {name:'Papas fritas',size:'M',n:{kcal:200,protein_g:0,carbs_g:30,fiber_g:2,sugar_g:0,fat_g:10,glycemic_load:5}},
  {name:'Aceite de girasol para freír',fatItem:true,size:'M',n:{kcal:100,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:11,glycemic_load:0}}]});
const before=scoreMeal(mk(),C).score;
const d={attrs:mk()}; d.attrs.fat_type='ninguna'; d.attrs.fatEdited=true; d.attrs.fried=false; d.attrs.friedEdited=true; editFat(d);
const after=scoreMeal(d.attrs,C).score;
ok(after>before+15 && d.attrs.kcal===600 && d.attrs.items[2].off,'"al horno" correction recalculates: '+before+' -> '+after+', kcal '+d.attrs.kcal);
const d2={attrs:mk()}; d2.attrs.fat_type='animal'; d2.attrs.fatEdited=true; editFat(d2);
ok(scoreMeal(d2.attrs,C).score>before && d2.attrs.kcal===700,'switch to manteca keeps kcal, improves quality');
const legacy=mk(); legacy.fat_type='oliva';
ok(scoreMeal(legacy,C).score>before,'legacy edit (meal fat changed, items not) is honored');
`);
console.log(pass+" passed, "+fail+" failed (fat edits)");
eval(cut('/* ---------- Config','/* ---------- State') + `
const C=DEFAULT_CFG; const it=(name,kcal,x)=>({name,n:{kcal},...(x||{})});
const base={kcal:601,protein_g:45,fiber_g:3,fat_g:25,glycemic_load:8,fat_type:'semillas',items:[it('Milanesa de pollo empanada',330),it('Mozzarella',120),it('Lechuga',12),it('Aceite de fritura (girasol)',108,{fatItem:true})]};
const fried=scoreMeal({...base,fried:true},C).score, baked=scoreMeal({...base,fried:false,kcal:511,fat_g:15},C).score;
ok(baked>fried+5,'"al horno" answer (fried:false, fat_type unchanged) drops frying oil: '+fried+' -> '+baked);
`);
console.log(pass+" passed, "+fail+" failed (al horno)");
// component corrections: remove / restore / swap fat / replace / add
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','function normalize') + cut('/* fat corrections','/* ---------- Component corrections') + cut('/* ---------- Component corrections','/* ---------- Refining') + cut('/* ---------- Refining questions','/* ---------- Portions') + cut('/* ---------- Portions','/* ---------- Insights') + cut('const KW = {','const EXPO') + cut('function mealTags','function mealExposures') + `
var meals=[]; var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var updateReviewScore=()=>{};
const C=DEFAULT_CFG;
const N=(kcal,o)=>({kcal,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:0,glycemic_load:0,...(o||{})});
const mk=(withF)=>{ const a={title:'Bife con pan',kcal:900,protein_g:60,carbs_g:45,fiber_g:3,sugar_g:2,fat_g:30,glycemic_load:22,fat_type:'semillas',fried:false,gluten:true,flour:true,starch:true,upf:false,sourdough:false,fish:false,alcohol_units:1.4,plants:['lechuga','tomate'],tags:['carne_roja'],items:[
  {name:'Bife de chorizo',whole:true,size:'M',n:N(450,{protein_g:55,fat_g:20})},
  {name:'Pan francés',whole:false,size:'M',n:N(200,{carbs_g:40,glycemic_load:20,protein_g:5})},
  {name:'Ensalada de lechuga y tomate',whole:true,size:'M',n:N(30,{fiber_g:3,carbs_g:5,glycemic_load:2})},
  {name:'Aceite de girasol',fatItem:true,whole:false,size:'M',n:N(90,{fat_g:10})},
  {name:'Copa de vino tinto',whole:false,size:'M',n:N(130,{})}]};
  if (withF){ const F=[[],['gluten','harina','feculento'],[],[],[]]; a.items.forEach((i,k)=>{ i.f=F[k]; i.alc=k===4?1.4:0; }); }
  return a; };
const run=(a,fn)=>{ const d={attrs:a}; st.sheet={draft:d}; fn(); return d.attrs; };
// legacy meal (no per-item flags)
let a0=mk(false), s0=scoreMeal(a0,C).score;
let a=run(mk(false),()=>removeItem(1));
ok(!a.gluten && !a.flour && !a.starch && a.kcal===700,'legacy: removing the bread clears gluten/flour/starch and kcal');
ok(scoreMeal(a,C).quality>scoreMeal(a0,C).quality,'legacy: quality goes up after removing bread');
a=run(mk(false),()=>{ removeItem(1); restoreItem(1); });
ok(a.gluten && a.flour && a.starch && a.kcal===900 && !a.items[1].removed,'restore brings bread and its flags back');
a=run(mk(false),()=>removeItem(4));
ok(a.alcohol_units===0,'legacy: removing the wine clears alcohol');
// per-item flags
a=run(mk(true),()=>removeItem(1));
ok(!a.gluten && !a.flour && !a.starch && a.alcohol_units===1.4,'flags: meal = what is left');
a=run(mk(true),()=>removeItem(2));
ok(!a.plants.includes('lechuga') && !a.plants.includes('tomate'),'removing the salad drops its plants');
// fat
a=run(mk(true),()=>swapFat(3,'animal'));
ok(a.fat_type==='animal' && a.items[3].ft==='animal' && a.items[3].was==='Aceite de girasol' && itemWeight(a.items[3],a,C.meal)===1,'fat swap to manteca/ghee: '+a.fat_type);
ok(scoreMeal(a,C).score>scoreMeal(mk(true),C).score,'fat swap improves score');
a=run(mk(true),()=>removeItem(3));
ok(a.fat_type==='ninguna' && a.kcal===810,'removing the only fat -> no added fat');
a=run(mk(true),()=>{ removeItem(3); restoreItem(3); });
ok(a.fat_type==='semillas' && a.kcal===900,'restoring the fat brings seed oil back');
// replace / add (as replaceItem does after the estimate)
a=run(mk(true),()=>{ const d=st.sheet.draft; const n=normItem({name:'Papa al horno',kcal:150,carbs_g:33,gl:12,f:['feculento','bogus'],alc:0,q:'ok'}); n.was='Pan francés';
  editItems(d,x=>{ const o=x.items[1]; x.items[1]=clone(n); return {removed:[o],added:[x.items[1]]}; }); });
ok(!a.gluten && a.starch && a.kcal===850 && a.items[1].f.join()==='feculento','replace bread with potato: no gluten, still starch, kcal '+a.kcal);
a=run(mk(false),()=>{ const d=st.sheet.draft; const n=normItem({name:'Salmón',kcal:200,protein_g:25,f:['pescado'],alc:0}); n.plants=[];
  editItems(d,x=>{ const c=clone(n); x.items.push(c); return {added:[c]}; }); });
ok(a.fish && a.kcal===1100,'add salmon (legacy meal): fish flag + kcal');
// with refining questions: removal survives re-applying answers
a=(()=>{ const d={attrs:mk(true)}; d.attrs.questions=[{q:'¿Cómo?',options:[{label:'Así',def:true,patch:{}},{label:'Sin aceite',patch:{fat_type:'ninguna'}}]}]; initRefine(d); st.sheet={draft:d}; removeItem(1); d.answers=[0]; recompute(d); return d.attrs; })();
ok(a.items[1].removed && !a.gluten && a.kcal===700,'removal survives answers recompute');
ok(mealTags({text:'bife con pan y queso',attrs:{title:'Bife',items:[{name:'Bife'},{name:'Queso',removed:true}]}}).has('lacteos')===false,'removed cheese no longer counts as dairy');
`);
console.log(pass+" passed, "+fail+" failed (item corrections)");
// saved foods ("Mis comidas")
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','const ERR') + cut('/* fat corrections','/* ---------- Component corrections') + cut('/* ---------- Component corrections','/* ---------- Refining') + cut('/* ---------- Refining questions','/* ---------- Portions') + cut('/* ---------- Portions','/* ---------- Insights') + cut('function blankAttrs','function openSheet') + cut('const KW = {','const EXPO') + cut('function mealTags','function mealExposures') + `
var meals=[]; var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var updateReviewScore=()=>{}; var foods=[];
const C=DEFAULT_CFG;
const N=(kcal,o)=>({kcal,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:0,glycemic_load:0,...(o||{})});
const recipe={title:'Snickers caseros',fat_type:'ninguna',plants:['dátil','almendra'],tags:[],alcohol_units:0,caffeine:0,items:[
  {name:'Dátiles',whole:true,q:'ok',size:'M',grams:200,f:['azucar'].slice(1),n:N(560,{carbs_g:150,fiber_g:16,sugar_g:126,glycemic_load:60,protein_g:4})},
  {name:'Pasta de almendras',whole:true,q:'ok',size:'M',grams:100,f:[],n:N(600,{protein_g:21,fat_g:50,fiber_g:12,carbs_g:20,glycemic_load:2})},
  {name:'Chocolate 80% cacao',whole:false,size:'M',grams:150,f:[],n:N(870,{fat_g:66,protein_g:12,fiber_g:15,carbs_g:45,sugar_g:25,glycemic_load:8})}]};
const food=foodFromDraft(recipe,{name:'Snickers caseros',unit:'barrita',yield:10,aliases:'snickers saludables, barritas'});
ok(Math.abs(food.n.kcal-203)<0.6 && food.parts.length===3 && food.aliases.length===2,'recipe -> per-unit food: '+food.n.kcal+' kcal');
foods=[food];
const one=attrsFromPicks([{food,units:1}]), two=attrsFromPicks([{food,units:2}]);
ok(Math.abs(two.kcal-2*one.kcal)<0.2 && two.items[0].qty==='2 barritas','units scale nutrients: '+one.kcal+' / '+two.kcal);
const w=itemWeight(one.items[0],one,C.meal), plain=itemWeight({name:'Snickers saludable casero'},{},C.meal);
ok(w>0.9 && plain===C.meal.limitW,'saved recipe judged by its ingredients ('+w.toFixed(2)+'), not by the word snickers ('+plain+')');
const e1=scoreMeal(one,C); ok(e1.status==='scored' && (e1.flagged||[]).some(x=>/chocolate/i.test(x.name)),'flag names the ingredient: '+JSON.stringify((e1.flagged||[]).map(x=>x.name)));
ok(one.whole_pct>=50 && one.whole_pct<=60,'whole % from ingredients: '+one.whole_pct);
const est={title:'Merienda',items:[{name:'Mate',kcal:0},{name:'Snickers caseros',lib:food.id,units:2}],kcal:0};
const a=normalize(est); resolveLib(a);
ok(a.items.length===2 && a.items[1].lib===food.id && a.items[1].units===2 && Math.abs(a.kcal-2*food.n.kcal)<0.2,'Claude lib reference swapped for stored recipe: kcal '+a.kcal);
const back=foodFromDraft(attrsFromFood(food),{name:food.name,unit:food.unit,yield:food.yield});
ok(Math.abs(back.n.kcal-food.n.kcal)<0.6 && back.parts.length===3,'edit round-trip keeps the recipe');
const d={attrs:clone(two)}; st.sheet={draft:d};
editItems(d,x=>{ x.items[0].units=3; return {}; });
ok(Math.abs(d.attrs.kcal-3*food.n.kcal)<0.3,'unit stepper rescales: '+d.attrs.kcal);
const mixed=attrsFromPicks([{food,units:1}]); const m2={...normalize({title:'x',items:[{name:'Pollo grillé',kcal:300,protein_g:50,f:[]}],kcal:300,protein_g:50,fiber_g:0,fat_g:6,glycemic_load:0})};
addFoodsToAttrs(m2,[{food,units:1}]); ok(Math.abs(m2.kcal-(300+food.n.kcal))<0.6 && m2.plants.includes('dátil'),'picks added on top of an estimated meal');
`);
console.log(pass+" passed, "+fail+" failed (saved foods)");
eval(cut('/* ---------- Config','/* ---------- State') + `
ok(itemWeight({name:'Chocolate 80% cacao',q:'limit'},{},DEFAULT_CFG.meal)===0.8,'cacao % beats the estimate label');
`);
console.log(pass+" passed, "+fail+" failed (cacao)");
// avoid cap: good food doesn't wash out something to avoid
eval(cut('/* ---------- Config','/* ---------- State') + `
const C=DEFAULT_CFG; const it=(name,kcal,x)=>({name,n:{kcal},...(x||{})});
const mc={kcal:869,protein_g:62,fiber_g:3,fat_g:47,glycemic_load:25,upf:true,items:[it('Bife de chorizo',500,{q:'ok'}),it('Papel de arroz',66,{q:'ok'}),it('Hamburguesa con queso McDonald\\'s',303,{q:'avoid'})]};
const e=scoreMeal(mc,C); ok(e.score<=45 && e.cappedBy==='evitar','burger + steak capped by avoid share: '+e.score);
const trucha={kcal:622,protein_g:46,fiber_g:6,fat_g:18,glycemic_load:40,items:[it('Trucha',214,{q:'ok'}),it('Arroz pilaf',195,{q:'ok'}),it('Tomate',27,{q:'ok'}),it('Dátiles y almendras',170,{q:'ok'})]};
ok(scoreMeal(trucha,C).score>e.score+10,'trout with rice ranks above steak + burger: '+scoreMeal(trucha,C).score);
ok(scoreMeal({...mc,items:[it('Bife',800,{q:'ok'}),it('Aderezo industrial',60,{q:'avoid'})]},C).cappedBy!=='evitar','a 7% trace of something to avoid does not trigger the cap');
`);
console.log(pass+" passed, "+fail+" failed (avoid cap)");
// portions in grams + discretionary serves
eval(cut('/* ---------- Config','/* ---------- State') + cut('/* ---------- Portions','/* ---------- Insights') + cut('function normItem','const ERR') + `
var meals=[]; var foods=[];
const C=DEFAULT_CFG;
const lays=n=>({kcal:160*n/30,protein_g:2*n/30,fiber_g:1*n/30,fat_g:10*n/30,glycemic_load:11*n/30,upf:true,items:[{name:"Papas fritas Lay's",q:'avoid',grams:30,pg:n,size:'M',n:{kcal:160,protein_g:2,carbs_g:15,fiber_g:1,sugar_g:0,fat_g:10,glycemic_load:11}}]});
ok(itemF({grams:30,pg:150})===5,'grams drive the factor');
ok(discServes(lays(30),C.meal)===1.1 && discServes(lays(150),C.meal)===5.6,'handful 1.1 serves vs bag 5.6: '+discServes(lays(30),C.meal)+' / '+discServes(lays(150),C.meal));
const D='2026-11-24'; const m=a=>({date:D,time:'17:00',type:'merienda',attrs:a});
const good={kcal:600,protein_g:60,fiber_g:12,fat_g:20,glycemic_load:8,whole_pct:100,fat_type:'animal'};
const d1=scoreDay([m(good),{...m(lays(30)),time:'13:00'}],C), d2=scoreDay([m(good),{...m(lays(150)),time:'13:00'}],C);
ok(!d1.mods.some(x=>/Fuera de tu guía/.test(x.label)) || d1.mods.find(x=>/Fuera/.test(x.label)).pts>-1,'handful within ~budget');
ok(d2.mods.some(x=>/Fuera de tu guía: 5.6/.test(x.label) && x.pts===-18),'bag: 4.6 serves over budget -> -18: '+JSON.stringify(d2.mods));
ok(d2.score < d1.score - 15,'the bag costs the day clearly more than the handful: '+d1.score+' vs '+d2.score);
const it=normItem({name:'Pan',grams:80,kcal:200,portions:[{label:'pancito',g:40},{label:'pan de sándwich',g:80},{label:'pan grande',g:150},{label:'',g:3}]});
ok(it.portions.length===3 && it.portions[2].g===150,'portion presets sanitized');
const sand={kcal:0,items:[{name:'Jamón crudo',q:'ok',grams:40,size:'M',n:{kcal:100,protein_g:12,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:6,glycemic_load:0}},{...it,q:'limit'}]};
const small=clone(sand); small.items[1].pg=40; applyPortions(small); const big=clone(sand); big.items[1].pg=150; applyPortions(big);
ok(big.kcal-small.kcal>250 && scoreMeal({...big,protein_g:big.protein_g||12,fiber_g:2,fat_g:8,glycemic_load:30},C).quality < scoreMeal({...small,protein_g:12,fiber_g:2,fat_g:8,glycemic_load:12},C).quality,'giant bread lowers quality vs pancito');
`);
console.log(pass+" passed, "+fail+" failed (portions + serves)");
// cocina: pantry matching, categories, recipe parsing, improvements
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','const ERR') + cut('/* fat corrections','/* ---------- Component corrections') + cut('/* ---------- Component corrections','/* ---------- Refining') + cut('/* ---------- Refining questions','/* ---------- Portions') + cut('/* ---------- Portions','/* ---------- Insights') + cut('function blankAttrs','function openSheet') + cut('const KW = {','const EXPO') + cut('function mealTags','function mealExposures') + `
var meals=[]; var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var updateReviewScore=()=>{}; var foods=[]; var dietAvoid=''; var storeOk=false;
` + cut('/* ---------- Cocina','/* ---------- Whoop') + `
const C=DEFAULT_CFG;
pantry={items:[{n:'Aceite de oliva',tier:'siempre'},{n:'Huevos',tier:'siempre'},{n:'Salmón',tier:'seguido'},{n:'Trucha',tier:'aveces'}],today:['Trucha']};
const usual=pantryList('usual'), today=pantryList('today');
ok(pantryHas('Aceite de oliva para cocinar',usual) && pantryHas('Huevos fritos',usual) && pantryHas('Sal',usual) && !pantryHas('Pan francés',usual),'pantry matching');
ok(today.includes('Trucha') && !today.includes('Salmón') && usual.includes('Salmón') && usual.includes('Trucha'),'today = marked + always; usual = always + often (+ marked)');
ok(catOf('Salmón rosado')==='Carnes y pescados' && catOf('Kale')==='Verduras' && catOf('Aceite de coco')==='Almacén' && catOf('Yogur natural')==='Huevos y lácteos' && catOf('Frambuesas')==='Frutas','categories');
const IT=(name,kcal,o)=>({name,grams:100,unit:'g',kcal,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:0,gl:0,f:[],alc:0,q:'ok',...(o||{})});
const a=attrsFromItems([IT('Pollo',300,{protein_g:50}),IT('Pan francés',250,{q:'limit',f:['gluten','harina','feculento'],carbs_g:50,gl:35}),IT('Aceite de girasol',90,{added_fat:true,fat_type:'semillas',q:'avoid'})],'Sándwich de pollo',['lechuga']);
ok(a.items.length===3 && a.gluten && a.starch && a.fat_type==='semillas' && a.kcal===640,'recipe items -> attrs with flags from items');
const before=scoreMeal(a,C).score;
const b=applyChanges(a,[{type:'replace',target:1,item:IT('Papa al horno',150,{f:['feculento'],carbs_g:33,gl:15})},{type:'replace',target:2,item:IT('Ghee',90,{added_fat:true,fat_type:'animal'})}]);
const after=scoreMeal(b,C).score;
ok(!b.gluten && b.fat_type==='animal' && after>before+10 && b.items[1].was==='Pan francés','improvement applied and scored by the app: '+before+' -> '+after);
const c=applyChanges(a,[{type:'portion',target:1,g:50},{type:'remove',target:2},{type:'bogus'},{type:'replace',target:9,item:IT('x',1)}]);
ok(c.items[2].removed && c.items[1].pg===50 && c.kcal===425,'portion/remove ops, invalid ops ignored: '+c.kcal);
const f=foodFromDraft(a,{name:'Sándwich',yield:2,instructions:'1. Tostar el pan\\n2) Armar',source:'Spillt'});
ok(f.kind==='recipe' && f.instructions.join('|')==='Tostar el pan|Armar' && f.source==='Spillt' && Math.abs(f.n.kcal-320)<0.6,'recipe metadata + per-serving');
ok(isRecipe(f) && !isRecipe({parts:[]}),'recipe detection');
shop={items:[]}; ok(addToShop([{name:'Kale'},{name:'kale'},{name:'Salmón',src:'Idea'}])===2 && shop.items[1].cat==='Carnes y pescados','shopping dedup + category');
`);
console.log(pass+" passed, "+fail+" failed (cocina)");
// selector: catalog from history, per-unit portions
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','const ERR') + cut('/* fat corrections','/* ---------- Component corrections') + cut('/* ---------- Component corrections','/* ---------- Refining') + cut('/* ---------- Refining questions','/* ---------- Portions') + cut('/* ---------- Portions','/* ---------- Insights') + cut('function blankAttrs','function openSheet') + cut('const KW = {','const EXPO') + cut('function mealTags','function mealExposures') + `
var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var updateReviewScore=()=>{}; var foods=[]; var dietAvoid=''; var storeOk=false;
function mealType(m){ return m.type; }
` + cut('/* ---------- Cocina','/* ---------- Whoop') + cut('/* ---------- Selector','/* ---------- Mis comidas: picker') + `
const C=DEFAULT_CFG;
ok(cleanName('2 copas de vino tinto')==='vino tinto' && cleanName('Pan para tostaditas (2 unidades)')==='Pan para tostaditas' && cleanName('3 huevos')==='huevos' && cleanName('Una copa de vino')==='vino','names without quantities');
const N=(kcal,o)=>({kcal,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:0,glycemic_load:0,...(o||{})});
var meals=[
 {type:'cena',updatedAt:1,attrs:{fat_type:'animal',plants:['lechuga'],items:[{name:'Bife de chorizo',grams:300,q:'ok',n:N(690,{protein_g:75})},{name:'2 copas de vino tinto',grams:300,q:'limit',n:N(250)},{name:'Ensalada de lechuga',grams:100,q:'ok',n:N(20)},{name:'Manteca',fatItem:true,grams:10,n:N(72)}]}},
 {type:'cena',updatedAt:2,attrs:{fat_type:'oliva',plants:[],items:[{name:'Bife de chorizo',grams:250,pg:250,q:'ok',n:N(575,{protein_g:62})},{name:'Pan francés',grams:40,q:'limit',n:N(110,{carbs_g:22,glycemic_load:15})}]}},
 {type:'almuerzo',updatedAt:3,attrs:{items:[{name:'Galletitas',grams:30,q:'avoid',n:N(140)}]}}];
const cat=buildCatalog('cena');
const bife=cat.find(e=>e.key===ckey('Bife de chorizo')), vino=cat.find(e=>e.key===ckey('Vino tinto'));
ok(bife && bife.n===2 && bife.tpl.grams===250 && vino && vino.tpl.alc>3,'catalog merges repeats, keeps the latest, strips quantities: '+cat.map(e=>e.key).join('|'));
ok(cat.find(e=>e.key===ckey('Pan francés')).tpl.f.includes('gluten') && cat.find(e=>e.key===ckey('Galletitas')).tpl.f.includes('upf') && cat.find(e=>e.key===ckey('Manteca')).tpl.ft==='animal','legacy items get flags inferred');
st.sheet={type:'cena',sel:[{src:'hist',key:ckey('Bife de chorizo'),name:'Bife de chorizo',sec:'principal'},{src:'hist',key:ckey('Pan francés'),name:'Pan francés',sec:'principal'},{src:'hist',key:ckey('Vino tinto'),name:'Vino tinto',sec:'bebida'}]};
let d=null; buildFromSelection(st.sheet).then(x=>{ d=x;
  ok(d.attrs.items.length===3 && d.attrs.gluten && d.attrs.alcohol_units>3 && Math.abs(d.attrs.kcal-(575+110+250))<1 && d.attrs.items[2].sec==='bebida','selection builds a draft locally (no Claude): kcal '+d.attrs.kcal+', alc '+d.attrs.alcohol_units);
  ok(scoreMeal(d.attrs,C).status==='scored','selection draft scores');
  console.log(pass+" passed, "+fail+" failed (selector)");
});
const it=normItem({name:'2 copas de vino',grams:300,unit:'ml',kcal:250,per:{label:'Copa',g:150},sec:'bebida'});
ok(it.name==='Copas de vino' || it.name.startsWith('Copas') || it.per.g===150,'per unit + section kept');
ok(it.per.label==='copa' && it.sec==='bebida','per normalized');
`);
// duplicates: canonical keys, similarity, merge map
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','const ERR') + cut('/* fat corrections','/* ---------- Component corrections') + cut('/* ---------- Component corrections','/* ---------- Refining') + cut('/* ---------- Refining questions','/* ---------- Portions') + cut('/* ---------- Portions','/* ---------- Insights') + cut('function blankAttrs','function openSheet') + cut('const KW = {','const EXPO') + cut('function mealTags','function mealExposures') + `
var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var updateReviewScore=()=>{}; var foods=[]; var dietAvoid=''; var storeOk=false;
function mealType(m){ return m.type; }
` + cut('/* ---------- Cocina','/* ---------- Whoop') + cut('/* ---------- Selector','/* ---------- Mis comidas: picker') + `
const N=(kcal)=>({kcal,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:0,glycemic_load:0});
const I=(name,g,k)=>({name,grams:g,q:'ok',n:N(k)});
var meals=[{type:'cena',updatedAt:1,attrs:{items:[I('Huevos',110,150),I('Vino',150,125),I('Morcila',100,300)]}},{type:'cena',updatedAt:2,attrs:{items:[I('Huevo',55,75),I('Vino tinto',150,125),I('Morcilla',100,300),I('Vinagre',10,2),I('Pollo',200,300),I('Pollo grillado',200,300)]}}];
let cat=buildCatalog('cena');
ok(cat.filter(e=>e.key===ckey('Huevo')).length===1 && cat.find(e=>e.key===ckey('Huevo')).n===2,'plural/singular merge automatically');
ok(similarity('Morcila','Morcilla')>=0.9 && similarity('Vino','Vino tinto')>=0.6 && similarity('Vino','Vinagre')===0 && similarity('Pollo','Bife')===0,'similarity: typo, subset, false friends');
const groups=dupClusters(cat).map(g=>g.map(e=>e.name).sort().join('+'));
ok(groups.includes('Morcila+Morcilla') && groups.includes('Vino+Vino tinto') && groups.includes('Pollo+Pollo grillado') && !groups.some(g=>/Vinagre/.test(g)),'duplicate groups: '+JSON.stringify(groups));
catMeta={alias:{[ckey('Morcila')]:ckey('Morcilla')},names:{[ckey('Morcilla')]:'Morcilla'},distinct:[pairKey(ckey('Pollo'),ckey('Pollo grillado'))]};
cat=buildCatalog('cena');
ok(cat.find(e=>e.key===ckey('Morcilla')).n===2 && !cat.some(e=>e.name==='Morcila'),'merge map folds aliases');
const g2=dupClusters(cat).map(g=>g.map(e=>e.name).sort().join('+'));
ok(!g2.some(g=>/Morcil/.test(g)) && !g2.some(g=>/Pollo/.test(g)) && g2.includes('Vino+Vino tinto'),'merged and "distinct" pairs stop showing: '+JSON.stringify(g2));
ok(similarTo('Vino tint',cat).some(e=>e.name==='Vino tinto') && similarTo('Morsilla',cat).some(e=>e.name==='Morcilla') && !similarTo('Kale',cat).length,'similar items offered before adding a new one (typos too)');
`);
console.log(pass+" passed, "+fail+" failed (duplicates)");

// guides per user
eval(cut('/* ---------- Config','/* ---------- State') + `
ok(guide.key==='ft' && qRule().includes('aderezos industriales'), 'harness runs on the strict test guide');
guide = clone(GUIDES.real);
ok(itemWeight({name:'Chocolate 74% cacao'},{},DEFAULT_CFG.meal)===1, 'real guide: 70% cacao threshold');
ok(itemWeight({name:'Aceite de girasol'},{},DEFAULT_CFG.meal)===DEFAULT_CFG.meal.limitW, 'real guide: seed oil item = limit');
ok(!qRule().includes('legumbres)') && qRule().includes('legumbres'), 'real guide keeps legumes ok');
ok(gtx('gl')==='Es lo que más pesa en la glucosa' && !/prediabetes/.test(gtx('gl')), 'generic texts without personal data');
let r = guideFromIntake({goal:'musculo', style:'veg', excl:['gluten','alcohol'], extra:'picante', weight:'80', meals:'4', fish:'0', bed:'23:00', ctx:''});
ok(r.c.targets.protein===160, 'protein 80 kg x 2.0 = 160 got '+r.c.targets.protein);
ok(r.c.targets.fishWeek===0 && r.c.day.maxMeals===4 && r.c.day.bedtime==='23:00', 'routine fields mapped');
ok(r.c.meal.gluten===0.15, 'gluten exclusion turns gluten penalty on');
ok(r.avoidList==='gluten, alcohol, picante' && /excluye: gluten/.test(r.g.text), 'exclusions reach avoid list and guide text');
ok(r.g.key==='veg' && !r.g.hidden && /carnes/.test(r.g.avoid), 'veg guide avoids meat');
r = guideFromIntake({goal:'glucosa', style:'lowcarb', excl:[], weight:'', meals:'3', fish:'2', bed:''});
ok(r.c.targets.protein===110 && r.c.weights.gl===35, 'no weight -> 110 g; lowcarb gl weight kept');
r = guideFromIntake({goal:'glucosa', style:'real', excl:['aceites de semillas'], weight:'70', meals:'3', fish:'3', bed:''});
ok(r.c.weights.gl===35 && r.c.meal.seedOil===0.25 && r.g.seedOilAvoid===true, 'glucose goal + seed oil exclusion');
ok(r.c.day.starchDinnerPenalty===0, 'real guide has no starch-dinner penalty');
guide = r.g; ok(defaultCfg().meal.gluten===0, 'defaultCfg follows guide preset');
var meals=[]; var whoop={nights:{}}; var dayMeta={};
const g2={kcal:600,protein_g:60,fiber_g:12,fat_g:20,glycemic_load:8,whole_pct:100,fat_type:'animal',starch:true};
const dd = scoreDay([{date:'2026-10-29',time:'20:30',type:'cena',attrs:g2}], r.c);
ok(!dd.mods.some(x=>x.label.startsWith('Feculentos')), 'no starch-dinner mod when penalty is 0');

// ---------- review fixes (0.33) ----------
{
const C=DEFAULT_CFG;
const good={kcal:600,protein_g:60,fiber_g:12,fat_g:20,glycemic_load:8,whole_pct:100,fat_type:'animal'};
// weights drive the score
const mid={...good,glycemic_load:30};
const sDef=scoreMeal(mid,C).score;
const glHeavy=mergeCfg({wv:2,weights:{natural:10,gl:80,protein:5,fiber:3,fat:2}});
ok(scoreMeal(mid,glHeavy).score < sDef - 10, 'configured weights change the score: '+scoreMeal(mid,glHeavy).score+' vs '+sDef);
ok(Math.abs(scoreMeal(mid,C).parts.reduce((t,p)=>t+p.w,0)-100)<1e-9, 'part weights are points out of 100');
ok(scoreMeal(good,C).score===100, 'default weights keep a perfect meal at 100');
// NOVA 4 without items is scored (low), not "sin evaluar"
const n4=scoreMeal({...good,whole_pct:null,nova:4},C);
ok(n4.status==='scored' && n4.score<=5, 'NOVA 4 scored, got '+n4.status+' '+n4.score);
// vegetarian: no fish target
let r=guideFromIntake({style:'veg',weight:'70',fish:'3'});
ok(r.c.targets.fishWeek===0, 'vegetarian fish target 0');
r=guideFromIntake({style:'real',weight:'70',fish:null});
ok(r.c.targets.fishWeek===3, 'unanswered fish keeps default');
ok(guideFromIntake({style:'nope'}).g.key==='real', 'unknown style falls back to real');
// seed oil follows the guide
const saved=guide;
guide=clone(GUIDES.real);
ok(itemWeight({name:'Aceite de girasol',fatItem:true,ft:'semillas'},{},C.meal)===C.meal.limitW, 'seed oil is "limitar" when the guide does not exclude it');
guide=clone(GUIDES.ft);
ok(itemWeight({name:'Aceite de girasol',fatItem:true,ft:'semillas'},{},C.meal)===C.meal.avoidW, 'seed oil is "evitar" in the guide that excludes it');
// flex guide (cacao 0): chocolate is not penalized by % rules
guide=clone(GUIDES.flex);
ok(itemWeight({name:'Chocolate 60%'},{},C.meal)===1, 'flex guide: no cacao rule');
// intake exclusions reach item meals
const gx=guideFromIntake({style:'real',weight:'70',excl:['gluten']});
guide=gx.g;
const pan={name:'Fideos de trigo',q:'ok',f:['gluten','harina'],n:{kcal:600}};
ok(itemWeight(pan,{},gx.c.meal)===gx.c.meal.avoidW, 'excluded gluten component is "evitar"');
const qm=scoreMeal({kcal:600,protein_g:20,fiber_g:4,fat_g:10,glycemic_load:20,items:[pan]},gx.c);
ok(qm.score<=55, 'gluten-excluded meal capped, got '+qm.score);
guide=clone(GUIDES.real);
ok(itemWeight(pan,{},C.meal)===1, 'without the exclusion the same component is fine');
guide=saved;
// portions: a missing nutrient leaves the meal unscored instead of zero
const pa={items:[{name:'Guiso',size:'M',n:{kcal:600,protein_g:null,carbs_g:null,fiber_g:null,sugar_g:null,fat_g:null,glycemic_load:null}}]};
applyPortions(pa);
ok(pa.kcal===600 && pa.protein_g===null && scoreMeal(pa,C).status==='incomplete', 'portions keep missing nutrients null');
const pb={items:[{name:'Bife',size:'M',n:{kcal:600,protein_g:60,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:40,glycemic_load:null}},{name:'Ensalada',size:'M',n:{kcal:60,protein_g:2,carbs_g:8,fiber_g:3,sugar_g:4,fat_g:0,glycemic_load:2}}]};
applyPortions(pb);
ok(pb.glycemic_load===2 && scoreMeal(pb,C).status==='scored', 'one component without GL does not unscore the meal');
// intakes within 60 min of the first one of a group
const D='2026-10-29', mm=t=>({date:D,time:t,type:'almuerzo',attrs:good});
ok(scoreDay([mm('12:00'),mm('12:50'),mm('13:40'),mm('14:30')],C).totals.intakes===2, 'grazing over 2.5 h is not a single intake');
ok(scoreDay([mm('12:00'),mm('12:40')],C).totals.intakes===1, 'dessert within 60 min is still one intake');
// reset uses the intake, not the owner defaults
intake={style:'veg',weight:'70',goal:'mejor'}; guide=guideFromIntake(intake).g;
const b=baseCfg();
ok(b.targets.protein===100 && b.targets.fishWeek===0, 'baseCfg follows the intake: '+b.targets.protein+'/'+b.targets.fishWeek);
ok(mergeCfg({wv:2,targets:{fiber:30}},b).targets.protein===100, 'missing stored keys come from the user base, not the owner');
intake=null; guide=saved;
}
`);
console.log(pass+" passed, "+fail+" failed (guides + review fixes)");

// ---------- app defaults are neutral (no personal plan in the code) ----------
{
let pass2=0, fail2=0; const ok2=(c,msg)=>{ if(c) pass2++; else { fail2++; console.log('FAIL', msg); } };
const code2 = SRC.slice(SRC.indexOf('/* ---------- Config'), SRC.indexOf('/* ---------- State'));
eval(code2 + `
var meals=[]; var whoop={nights:{}};
ok2(DEFAULT_CFG.day.windowPenalty===0 && DEFAULT_CFG.day.starchDinnerPenalty===0 && DEFAULT_CFG.targets.autoFast===0, 'no window, starch-dinner or auto-fast rules by default');
ok2(DEFAULT_CFG.meal.gluten===0 && DEFAULT_CFG.meal.oliveCooked===0, 'gluten and cooked olive oil neutral by default');
ok2(!GUIDES.ft && !Object.values(GUIDES).some(g=>g.hidden), 'no hidden personal guide');
const legacy = JSON.parse(JSON.stringify(DEFAULT_CFG)); delete legacy.cv; Object.entries(LEGACY_V2).forEach(([sec,o])=>Object.assign(legacy[sec],o));
legacy.day.bedtime = '22:45';
const mig = mergeCfg(legacy, DEFAULT_CFG, {fromSetup:true});
ok2(mig.day.windowPenalty===0 && mig.targets.protein===110 && mig.day.bedtime==='22:45', 'setup configs with old defaults migrate, user answers kept');
const kept = mergeCfg(legacy, DEFAULT_CFG, {});
ok2(kept.day.windowPenalty===5 && kept.cv===3, 'hand-tuned configs (no setup) are kept');
const d=scoreDay([{date:'2026-10-29',time:'08:00',type:'desayuno',attrs:{kcal:500,protein_g:30,fiber_g:8,fat_g:15,glycemic_load:10,whole_pct:100,starch:true}},{date:'2026-10-29',time:'21:30',type:'cena',attrs:{kcal:600,protein_g:40,fiber_g:8,fat_g:20,glycemic_load:10,whole_pct:100,starch:true}}],DEFAULT_CFG);
ok2(d.mods.length===0, 'a 13.5 h day with starch at dinner has no penalties by default: '+JSON.stringify(d.mods));
let r=guideFromIntake({style:'real',weight:'70',cond:['glucosa','grasas','reflujo','presion'],rules:{window:'12',starchNight:true,skipBreakfast:true}});
ok2(r.c.weights.gl===35 && r.c.meal.fatGood===35 && r.c.day.lateHours===3, 'conditions adjust the config');
ok2(/mucha sal/.test(r.g.limit) && /cuida: glucosa/.test(r.g.text), 'conditions reach the lists Claude uses');
ok2(r.c.day.windowHours===12 && r.c.day.windowPenalty===5 && r.c.day.starchDinnerPenalty===5 && r.c.targets.autoFast===1, 'chosen rules turn on');
r=guideFromIntake({style:'real',weight:'70'});
ok2(r.c.day.windowPenalty===0 && r.c.day.starchDinnerPenalty===0 && r.c.targets.autoFast===0, 'no rules unless chosen');
intake={mods:{habitos:true}}; ok2(modOn('habitos') && !modOn('sintomas'), 'modules follow the profile');
intake=null; profileLoaded=true; onboardNeeded=false; ok2(modOn('sintomas') && modOn('habitos'), 'profiles from before the setup keep every module');
ok2(WEARABLES===false, 'Whoop is off');
// several goals and options proposed by Claude
r=guideFromIntake({style:'real',weight:'70',goals:['mejor','musculo','glucosa']});
ok2(r.c.targets.protein===140 && r.c.weights.gl===35, 'several goals: highest protein factor and glucose weight');
ok2(guideFromIntake({style:'real',weight:'70',goal:'grasa'}).c.day.discPenalty===5, 'older single-goal profiles still work');
const pg=cleanProposal('goal',{feedback:'Ok.',option:{label:'Rendir en el gimnasio',desc:'Más proteína',protein:'alta',glucose:false,portions:true}});
r=guideFromIntake({style:'real',weight:'70',goals:['custom'],customGoal:pg.option});
ok2(r.c.targets.protein===125 && r.c.day.discPenalty===5 && /rendir en el gimnasio/.test(r.g.text), 'custom goal reaches the config and the guide text');
const ps=cleanProposal('style',{feedback:'Armé una guía vegana.',option:{name:'Dieta vegana',desc:'Sin productos animales',ok:'legumbres, tofu, verduras',limit:'harinas refinadas',avoid:'carnes, lácteos, huevo, miel',text:'vegana',excl:['lacteos','huevo','bogus'],no_meat:true,no_fish:true}});
ok2(ps.option.excl.join()==='lacteos,huevo' && ps.option.noMeat, 'proposal is sanitized');
r=guideFromIntake({style:'custom',customStyle:ps.option,weight:'70',fish:'3'});
ok2(r.g.key==='custom' && r.g.name==='Dieta vegana' && r.c.targets.fishWeek===0 && /lácteos/.test(r.avoidList), 'custom style: guide, no fish target, exclusions');
guide=r.g; ok2(!foodAllowed('Pollo grillado') && !foodAllowed('yogur natural') && foodAllowed('lentejas'), 'custom vegan style filters suggestions');
ok2(cleanProposal('style',{feedback:'Mejor hablarlo con un profesional.',option:null}).option===null, 'risky request gets no option');
ok2(guideFromIntake({style:'real',weight:'72,5',goals:['mejor']}).c.targets.protein===100 && guideFromIntake({style:'real',weight:'72.5',goals:['mejor']}).c.targets.protein===100, 'weight accepts decimals with comma or dot');
guide=guideFromIntake({style:'medit',excl:['lacteos','alcohol']}).g;
ok2(hintFor('Proteína + fruta: huevos, yogur natural, queso, frutos secos')==='Proteína + fruta: huevos, frutos secos', 'hints drop excluded foods');
ok2(!foodAllowed('vino tinto') && foodAllowed('agua'), 'alcohol exclusion filters drinks');
guide=guideFromIntake({style:'veg'}).g; ok2(!foodAllowed('Pollo') && foodAllowed('Lentejas'), 'vegetarian filters meat');
ok2(itemWeight({name:'Pan de masa madre'},{},DEFAULT_CFG.meal)!==1 || /masa madre/.test(guide.ok)===false, 'sourdough exception only when the guide lists it');
guide=clone(GUIDES.medit); ok2(itemWeight({name:'Pan de masa madre'},{},DEFAULT_CFG.meal)===DEFAULT_CFG.meal.limitW, 'mediterranean: sourdough bread is bread');
`);
ok2(!/con tu prediabetes|por la ves[ií]cula|nutricionista \(fernando|soja no orgánica/i.test(SRC), 'no personal health notes in the page');
console.log(pass2+" passed, "+fail2+" failed (neutral defaults)");
if (fail2) process.exitCode = 1;
}

// ---- 0.41: missing meals, quick repeats, usage counts
{
let pass3=0, fail3=0; const ok3=(c,m)=>{ if(c) pass3++; else { fail3++; console.log("FAIL:", m); } };
const ctx3 = {ok3};
eval(cut('/* ---------- Config','/* ---------- State') + `
let meals = [], IC = {bell:""}, st = {}; dayMeta = {}; intake = {meals:"4"};
` + cut('const normName =','const STOP = new Set') + cut('const clip =','function profileCard(){') + cut('let usageSent','let inbox') + `
const T = logicalToday(), Y = addDays(T,-1), Y2 = addDays(T,-2);
const mk = (date, type, title, extra={}) => ({id:date+type+title, date, type, time:SLOT[type].t, attrs:{title}, createdAt:1, ...extra});
meals = [mk(Y,'almuerzo','Pollo con ensalada'), mk(Y2,'almuerzo','Milanesa con puré'), mk(addDays(T,-3),'almuerzo','Milanesa con puré'), mk(addDays(T,-4),'almuerzo','Milanesa  con puré'), mk(Y,'cena','Sopa', {skipped:true})];
let r = quickRepeats(T,'almuerzo');
ok3(r.length===2 && r[0].ayer && r[0].m.attrs.title==='Pollo con ensalada' && r[1].m.attrs.title==='Milanesa con puré', 'yesterday first, then the frequent one');
ok3(quickRepeats(T,'cena').length===0, 'skipped meals are not offered');
ok3(quickRepeats(T,'desayuno').length===0, 'nothing to repeat in an empty slot');
// a past day: every open slot is missing; a closed day reports nothing
ok3(missingSlots(Y).map(x=>x.k).join()==='merienda', 'past day lists its empty meals (late first meal counts as fasting)');
cfg.targets.autoFast = 0; ok3(missingSlots(Y).map(x=>x.k).join()==='desayuno,merienda', 'without auto fasting breakfast is missing too');
dayMeta[Y] = {closed:true}; ok3(missingSlots(Y).length===0, 'closed day has nothing missing');
ok3(missingSlots(addDays(T,1)).length===0, 'future days have nothing missing');
ok3(andList(['a','b','c'])==='a, b y c' && andList(['a'])==='a', 'lists read naturally');
// usage counts: meals per day, never content
meals = [mk(T,'almuerzo','x'), mk(T,'cena','y'), mk(Y,'cena','z'), mk(addDays(T,-8),'cena','w'), mk(Y2,'cena','v',{skipped:true}), mk(addDays(T,-40),'cena','old')];
const u = usageSummary();
ok3(u.days[T]===2 && u.days[Y]===1 && !(Y2 in u.days) && !(addDays(T,-40) in u.days) && u.first===addDays(T,-40), 'summary counts real meals in the last 4 weeks');
ok3(!JSON.stringify(u).includes('almuerzo') && !JSON.stringify(u).includes('"x"'), 'summary has no food content');
const x = usageStats({...u, at:1}, T);
ok3(x.last7===2 && x.prev7===1 && x.perDay===1.5 && x.strip.length===14 && x.strip[13]===2, 'admin stats: this week, last week, meals per day');
// short first profile: the rest is asked after the 3rd meal, not before, not for older full profiles
intake = {meals:"4", full:false}; ok3(profileCardDue()===true, 'short profile with 3+ meals asks for the rest');
intake = {meals:"4", full:false, later:logicalToday()}; ok3(profileCardDue()===false, '"Ahora no" hides it for the day');
intake = {meals:"4"}; ok3(profileCardDue()===false, 'profiles made with the full form never see it');
meals = meals.slice(0,2); intake = {meals:"4", full:false}; ok3(profileCardDue()===false, 'not before the 3rd meal');
// 0.42: copy summary (neutral phrases, never the internal labels), fixed start and week 2
const dsA = {score:62, n:3, mods:[{key:"alcohol", label:"Alcohol 3 u", pts:-21},{key:"tarde", label:"Última ingesta 23:40", pts:-8},{key:"cafeina", label:"Cafeína 5", pts:0}], notes:{comida:70,calidad:60,glucosa:90,estructura:58}};
ok3(improveDay(dsA)==='tomar menos alcohol', 'day: the discount that took most points');
ok3(improveDay({mods:[], notes:{comida:85,calidad:72,glucosa:90,estructura:100}})==='más ingredientes dentro de tu guía', 'day without discounts: weakest component under 80');
ok3(improveDay({mods:[], notes:{comida:90,calidad:88,glucosa:90,estructura:100}})===NOTHING && improveDay({mods:[], notes:null})===NOTHING, 'nothing to improve');
const wk = [{mods:[{key:"alcohol",label:"Alcohol 1.5 u",pts:-10}]},{mods:[{key:"tarde",label:"x",pts:-8}]},{mods:[{key:"alcohol",label:"Alcohol 3 u",pts:-6}]},{mods:[{key:"tarde",label:"y",pts:-8}]}];
ok3(improveWeek(wk)==='cenar más temprano', 'week: summed by rule key (16 vs 16), tie goes to the most recent');
ok3(improveWeek([{mods:[{key:"alcohol",label:"Alcohol 1.5 u",pts:-10}]},{mods:[{key:"alcohol",label:"Alcohol 3 u",pts:-12}]},{mods:[{key:"tarde",label:"z",pts:-8}]}])==='tomar menos alcohol', 'labels with different amounts still add up as one rule');
const txt = summaryDay('2026-12-02', dsA, {done:2,total:4,skipped:0}) + summaryWeek('2026-11-30', 64.6, 3, [dsA]);
ok3(!['Alcohol 3 u','23:40','Cafeína 5','Última ingesta'].some(w=>txt.includes(w)) && txt.includes('Puntaje: 62/100 (parcial: 2 de 4 comidas)') && txt.includes('Puntaje promedio: 65/100') && txt.includes('Días con registro: 3 de 7'), 'summary text: score, counts and a neutral phrase, no foods or amounts');
const S = '2026-11-20', mk2 = (date, skipped) => ({date, skipped, attrs:{title:'t'}});
const ml = [mk2('2026-11-20'), mk2('2026-11-27'), mk2('2026-11-28'), mk2('2026-11-28'), mk2('2026-11-30', true), mk2('2026-12-03'), mk2('2026-11-10')];
let w = week2(S, ml, '2026-12-10');
ok3(w.from==='2026-11-27' && w.to==='2026-12-03' && w.n===3 && w.done===true, 'week 2: distinct days 8 to 14 from the start, skipped meals do not count');
ok3(week2(S, ml, '2026-12-01').done===false && week2(null, ml, '2026-12-10')===null, 'week 2 in progress, or no start');
meals = ml; usageStart = S; const u2 = usageSummary();
ok3(u2.start===S && u2.first===S && u2.w2.n===3, 'a meal logged for an older date does not move the fixed start');
usageStart = null; ok3(usageSummary().start==='2026-11-10', 'without a fixed start, the earliest meal is used');
ok3(agoTxt('abrió',0)==='abrió hoy' && agoTxt('cargó',1)==='cargó ayer' && agoTxt('abrió',4)==='abrió hace 4 días' && agoTxt('cargó',null)==='cargó: sin dato', 'panel wording for last open and last meal');
`);
console.log(pass3+" passed, "+fail3+" failed (missing meals, repeats, usage)");
if (fail3) process.exitCode = 1;
}

// ---- 0.43: refined-flour cap and fixed classification per food
{
let pass4=0, fail4=0; const ok4=(c,m)=>{ if(c) pass4++; else { fail4++; console.log("FAIL:", m); } };
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','const ERR') + cut('/* fat corrections','/* ---------- Component corrections') + cut('/* ---------- Component corrections','/* ---------- Refining') + cut('/* ---------- Refining questions','/* ---------- Portions') + cut('/* ---------- Portions','/* ---------- Insights') + cut('function blankAttrs','function openSheet') + cut('const KW = {','const EXPO') + cut('function mealTags','function mealExposures') + `
var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var updateReviewScore=()=>{}; var foods=[]; var dietAvoid=''; var storeOk=false;
function mealType(m){ return m.type; }
` + cut('/* ---------- Cocina','/* ---------- Whoop') + cut('/* ---------- Selector','/* ---------- Mis comidas: picker') + `
const c = clone(DEFAULT_CFG); c.meal.flourFrom = 0.4; c.meal.flourCap = 50;
const it = (name, kcal, q, f=[], extra={}) => ({name, q, f, grams:100, explicit:false, fatItem:false, size:"M", whole:false, n:{kcal, protein_g:0, carbs_g:0, fat_g:0, fiber_g:0, sugar_g:0, glycemic_load:0}, ...extra});
const pizza = {title:"Pizza", kcal:1000, protein_g:52, carbs_g:108, fiber_g:5, fat_g:40, sugar_g:8, glycemic_load:68, nova:3, whole_pct:0, fat_type:"desconocida", upf:false, items:[it("Masa de pizza de trigo",530,"limit",["gluten","harina","feculento"]), it("Muzzarella",440,"ok"), it("Salsa de tomate",30,"ok")]};
const e1 = scoreMeal(pizza, c), base = clone(c); delete base.meal.flourFrom;
const e0 = scoreMeal(pizza, base);
ok4(e1.cappedBy==="harina" && Math.abs(e1.flourShare-0.53)<0.01 && e1.score===Math.round(50-50*0.13) && e1.score < e0.score, 'a big pizza is capped by refined flour: '+e0.score+' -> '+e1.score);
const sourdough = {...clone(pizza), items:[it("Pan de masa madre",530,"ok",["gluten","harina"]), it("Muzzarella",440,"ok"), it("Salsa de tomate",30,"ok")]};
ok4(scoreMeal(sourdough, c).cappedBy!=="harina", 'flour inside the guide (sourdough ok) is not capped');
const small = {...clone(pizza), items:[it("Pan",200,"limit",["harina"]), it("Pollo",600,"ok"), it("Ensalada",200,"ok")]};
ok4(scoreMeal(small, c).cappedBy!=="harina", 'a little bread (20%) is not capped');
// fixed classification
catMeta = {alias:{}, names:{}, distinct:[]};
const m1 = {items:[it("Morcilla",340,"limit")]}, m2 = {items:[it("Morcilla",270,"avoid"), it("Aceite para freír",90,"avoid",[],{fatItem:true})]};
ok4(fixQ(m1)===true && catMeta.q[qKey({name:"Morcilla"})]==="limit", 'the first classification is learned');
fixQ(m2);
ok4(m2.items[0].q==="limit" && m2.items[1].q==="avoid", 'the same food keeps its classification; fats are left alone');
ok4(qKey({name:"1 morcilla (aprox.)"})===qKey({name:"Morcilla"}), 'quantities do not split a food');
const hist = [{attrs:{items:[it("Morcilla",1,"limit")]}},{attrs:{items:[it("Morcilla",1,"avoid")]}},{attrs:{items:[it("Morcilla",1,"avoid")]}},{attrs:{items:[it("Chorizo",1,"limit")]}},{attrs:{items:[it("Chorizo",1,"avoid")]}},{attrs:{items:[it("Lomo",1,"ok")]}}];
catMeta = {alias:{}, names:{}, distinct:[]};
const sd = seedFixedQ(hist);
ok4(sd.q[qKey({name:"Morcilla"})]==="avoid" && sd.q[qKey({name:"Chorizo"})]==="avoid" && sd.q[qKey({name:"Lomo"})]==="ok", 'history seed: most used wins, a tie goes to the stricter');
`);
console.log(pass4+" passed, "+fail4+" failed (flour cap, fixed classification)");
if (fail4) process.exitCode = 1;
}

// ---- 0.44: dishes to complete (pick the dish, then what it had)
{
let pass5=0, fail5=0; const ok5=(c,m)=>{ if(c) pass5++; else { fail5++; console.log("FAIL:", m); } };
eval(cut('/* ---------- Config','/* ---------- State') + cut('function normItem','const ERR') + cut('/* ---------- Selector','/* ---------- Mis comidas: picker') + cut('/* ---------- Cocina','/* ---------- Whoop') + `
var FIELDS=[]; var sample=null; var document={querySelector:()=>null}; var st={sheet:null}; var foods=[]; var meals=[]; var storeOk=false;
const andList = a => a.length<2 ? (a[0]||"") : a.slice(0,-1).join(", ")+" y "+a[a.length-1];
const cat = ["Lechuga","Tomate","Huevo duro","Milanesa de pollo al horno (rebozada)","Ensalada verde","Fettuccini de trigo"].map((n,i)=>({key:canon(ckey(n)), name:n, n:10-i}));
const pick = (x, gi, t) => { const d = dishDef(x), g = d.groups[gi], p = x.dish.pick = x.dish.pick||{}, cur = p[gi]||[]; p[gi] = cur.includes(t) ? cur.filter(v=>v!==t) : g.one ? [t] : [...cur, t]; x.name = dishParts(x, cat).name; };
ok5(dishOf("Ensalada verde")?.id==="ensalada" && dishOf("Milanesa de carne")?.id==="milanesa" && dishOf("Ñoquis de papa")?.id==="pasta" && !dishOf("Lomo"), 'dishes are recognized by name');
const sal = {src:"hist", key:canon(ckey("Ensalada verde")), name:"Ensalada verde", sec:"entrada", dish:{id:"ensalada", base:{src:"hist", key:canon(ckey("Ensalada verde")), name:"Ensalada verde"}, pick:{}}};
ok5(expandSel([sal], cat).length===1 && expandSel([sal], cat)[0].name==="Ensalada verde", 'with nothing chosen the dish stays as it was');
pick(sal,0,"Lechuga"); pick(sal,1,"Tomate"); pick(sal,1,"Huevo duro"); pick(sal,2,"Aceite de oliva");
const ex = expandSel([sal], cat);
ok5(sal.name==="Ensalada de lechuga, tomate, huevo duro y aceite de oliva", 'salad name lists what it had: '+sal.name);
ok5(ex.length===4 && ex.every(x=>x.sec==="entrada") && ex.filter(x=>x.src==="hist").length===3 && ex.find(x=>x.name==="Aceite de oliva").src==="new", 'salad becomes its ingredients; known ones come from the list');
const mil = {src:"new", key:"milanesa", name:"Milanesa", sec:"principal", dish:{id:"milanesa", base:{src:"new", key:"milanesa", name:"Milanesa"}, pick:{}}};
pick(mil,0,"pollo"); pick(mil,1,"frita"); pick(mil,1,"al horno"); pick(mil,3,"Ensalada verde");
const em = expandSel([mil], cat);
ok5(mil.name==="Milanesa de pollo al horno con ensalada verde", 'one-choice groups replace, name groups go into the name: '+mil.name);
ok5(em[0].src==="hist" && em[0].key===canon(ckey("Milanesa de pollo al horno")) && em[1].name==="Ensalada verde" && em[1].src==="hist", 'the named variant matches the list entry it already has');
pick(mil,2,"Napolitana");
ok5(expandSel([mil], cat).length===5, 'napolitana adds ham, cheese and sauce');
const plain = {src:"hist", key:"lomo", name:"Lomo", sec:"principal"};
ok5(expandSel([plain, sal], cat).length===5 && expandSel([plain], cat)[0]===plain, 'other foods pass through unchanged');
const sal2 = {src:"new", key:"ensalada", name:"Ensalada", sec:"principal", dish:{id:"ensalada", base:{src:"new", key:"ensalada", name:"Ensalada"}, pick:{}}};
sal2.dish.extra = [{src:"new", key:"remolacha", name:"Remolacha"}]; sal2.name = dishParts(sal2, cat).name;
ok5(sal2.name==="Ensalada de remolacha" && expandSel([sal2], cat).length===1 && expandSel([sal2], cat)[0].key==="remolacha", 'an ingredient typed in replaces the plain salad: '+sal2.name);
pick(sal2,0,"Rúcula"); const e2 = expandSel([sal2], cat);
ok5(sal2.name==="Ensalada de rúcula y remolacha" && e2.length===2 && e2.every(x=>x.sec==="principal"), 'options and typed ingredients go together: '+sal2.name);
const mil2 = {src:"new", key:"milanesa", name:"Milanesa", sec:"principal", dish:{id:"milanesa", base:{src:"new", key:"milanesa", name:"Milanesa"}, pick:{}, extra:[{src:"hist", key:canon(ckey("Tomate")), name:"Tomate"}]}};
mil2.name = dishParts(mil2, cat).name; const e3 = expandSel([mil2], cat);
ok5(mil2.name==="Milanesa con tomate" && e3.length===2 && e3[0].name==="Milanesa" && e3[1].src==="hist", 'a dish with a base keeps it and adds the extra: '+mil2.name);
`);
console.log(pass5+" passed, "+fail5+" failed (dishes to complete)");
if (fail5) process.exitCode = 1;
}
// ---- 0.46: dictation joins pieces into the field
{
let p6=0, f6=0; const ok6=(c,m)=>{ if(c) p6++; else { f6++; console.log("FAIL:", m); } };
eval(cut('const entryPhoto', 'function micLabel') + `
ok6(joinDictation("", " Comí pollo") === "Comí pollo", 'first piece loses its leading space');
ok6(joinDictation("Comí pollo", " y arroz") === "Comí pollo y arroz", 'pieces join as they come');
ok6(joinDictation("Comí pollo", "Y arroz") === "Comí pollo Y arroz", 'a space is added when missing');
ok6(joinDictation("Comí pollo\\n", "y arroz") === "Comí pollo\\ny arroz", 'no double space after a line break');
ok6(entryPhoto({entry:"photo", photo:1})===1 && entryPhoto({entry:"voice", photo:1})===null, 'the photo counts only in Foto');
`);
console.log(p6+" passed, "+f6+" failed (dictation)");
if (f6) process.exitCode = 1;
}
