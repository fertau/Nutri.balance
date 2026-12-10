// Local stand-in for the claude.ai artifact platform (db, sample, user). Dev only.
// Exposes window.NB_PLATFORM (the adapter the page looks for). Data lives in this browser's localStorage.
// URL params: ?user=<id> to switch users, ?owner=1 to see the feedback inbox. window.__nbReset() clears everything.
(function(){
  const store = new Map();            // path -> data
  const subs = new Set();             // {kind:'doc'|'col', path, cb}
  const now = () => Date.now();
  let seq = 0;
  const persist = () => { try{ localStorage.setItem('nb_stub', JSON.stringify([...store])); }catch{} };
  try{ const s = JSON.parse(localStorage.getItem('nb_stub')||'[]'); s.forEach(([k,v])=>store.set(k,v)); }catch{}
  const docSnap = p => ({id:p.split('/').pop(), exists:store.has(p), data:()=>store.has(p)?JSON.parse(JSON.stringify(store.get(p))):undefined});
  const colSnap = p => { const pre = p+'/'; const docs=[...store.keys()].filter(k=>k.startsWith(pre) && !k.slice(pre.length).includes('/')).map(docSnap); return {docs, size:docs.length, empty:!docs.length}; };
  const notify = () => { persist(); for (const s of subs) setTimeout(()=>s.cb(s.kind==='doc'?docSnap(s.path):colSnap(s.path)),0); };
  const doc = p => ({ id:p.split('/').pop(), path:p,
    set: async (d, o) => { store.set(p, o&&o.merge ? {...(store.get(p)||{}), ...d} : JSON.parse(JSON.stringify(d))); notify(); },
    update: async d => { store.set(p, {...(store.get(p)||{}), ...d}); notify(); },
    delete: async () => { store.delete(p); notify(); },
    get: async () => docSnap(p),
    collection: n => col(p+'/'+n),
    onSnapshot: (cb, err) => { const s={kind:'doc',path:p,cb}; subs.add(s); setTimeout(()=>cb(docSnap(p)),0); return ()=>subs.delete(s); } });
  const col = p => ({ path:p,
    doc: id => doc(p+'/'+(id || ('auto'+now()+'_'+(seq++)))),
    add: async d => { const id='auto'+now()+'_'+(seq++); store.set(p+'/'+id, JSON.parse(JSON.stringify(d))); notify(); return doc(p+'/'+id); },
    get: async () => colSnap(p),
    onSnapshot: (cb, err) => { const s={kind:'col',path:p,cb}; subs.add(s); setTimeout(()=>cb(colSnap(p)),0); return ()=>subs.delete(s); } });
  const db = { doc, collection: col };
  const params = new URLSearchParams(location.search);
  const USER = params.get('user') || 'tester1', OWNER = params.get('owner')==='1';
  const est = { title:"Milanesa con puré", items:[
    {name:"Milanesa de carne",qty:"1 grande",grams:180,explicit:false,whole:false,added_fat:false,q:"limit",kcal:430,protein_g:38,carbs_g:22,fiber_g:1,sugar_g:1,fat_g:20,gl:14,f:["gluten","harina","feculento","frito"],alc:0,unit:"g",per:{label:"unidad",g:180},sec:"principal",portions:[{label:"Chica",g:120},{label:"Normal",g:180},{label:"Grande",g:250}]},
    {name:"Puré de papa",qty:"1 porción",grams:200,explicit:false,whole:true,added_fat:false,q:"ok",kcal:220,protein_g:4,carbs_g:34,fiber_g:3,sugar_g:2,fat_g:8,gl:18,f:["feculento"],alc:0,unit:"g",per:null,sec:"principal",portions:[{label:"Poca",g:120},{label:"Normal",g:200},{label:"Mucha",g:300}]},
    {name:"Aceite de girasol",qty:"para freír",grams:15,explicit:false,whole:false,added_fat:true,fat_type:"semillas",q:"limit",kcal:130,protein_g:0,carbs_g:0,fiber_g:0,sugar_g:0,fat_g:15,gl:0,f:[],alc:0,unit:"g",per:null,sec:"principal",portions:[{label:"Poco",g:5},{label:"Normal",g:15},{label:"Mucho",g:30}]}],
    kcal:780, protein_g:42, carbs_g:56, fiber_g:4, sugar_g:3, fat_g:43, glycemic_load:32, whole_kcal_pct:40, fat_type:"semillas", fried:true, upf:false, plants:["papa"], tags:[], avoid_other:[], questions:[], coach:{swap:"Probá la milanesa al horno.", fact:"La papa enfriada forma almidón resistente."}, extras:{} };
  const sample = Object.assign(async (prompt, opts) => { await new Promise(r=>setTimeout(r,600)); const text="Lectura semanal de prueba: buena semana en general."; opts?.onText?.({text}); return {text}; }, {
    limits: async () => ({images:{maxCount:3}}),
    json: async (prompt, opts) => { await new Promise(r=>setTimeout(r,600)); console.log('[stub sample.json]', prompt.slice(0,120));
      if (/"option"/.test(prompt) && /cómo quiere comer/.test(prompt)) return {feedback:"Entendí que no comés productos animales. Armé una guía vegana: legumbres, tofu y frutos secos como proteína; carnes, lácteos y huevo quedan a evitar.", option:{name:"Dieta vegana", desc:"Sin carnes, pescados, lácteos ni huevo. Proteína de legumbres y soja.", ok:"legumbres, tofu, tempeh, verduras, frutas, cereales integrales, frutos secos, semillas, aceite de oliva", limit:"harinas refinadas, sustitutos procesados, frituras", avoid:"carnes, pescados, lácteos, huevo, miel, ultraprocesados", text:"vegana: sin productos animales", pautas:"proteína en cada comida combinando legumbres y cereales; cuidar B12", excl:["lacteos","huevo","mariscos"], no_meat:true, no_fish:true}};
      if (/"option"/.test(prompt)) return {feedback:"Entendí que querés rendir más en el gimnasio: subo el objetivo de proteína y controlo las porciones.", option:{label:"Rendir en el gimnasio", desc:"Más proteína y porciones controladas.", protein:"alta", glucose:false, portions:true}};
      return JSON.parse(JSON.stringify(est)); },
  });
  const user = { id: async () => USER, isOwner: async () => OWNER, name: async () => USER };
  // fake dictation: two phrases, then it waits for stop(); ?nodict leaves it out
  const dl = {p:[], f:[], s:[]}; let dstate = "idle", dtimers = [];
  const dset = (state, reason) => { dstate = state; dl.s.forEach(h=>h(reason ? {state, reason} : {state})); };
  const dictation = /nodict/.test(location.search) ? null : {
    start(){ if (dstate!=="idle") return Promise.resolve(); dset("starting"); return new Promise(res=>setTimeout(()=>{ dset("listening"); res();
      dtimers = [setTimeout(()=>dl.p.forEach(h=>h({text:"al mediodía comí una milanesa"})), 300),
        setTimeout(()=>{ dl.p.forEach(h=>h({text:""})); dl.f.forEach(h=>h({text:"Al mediodía comí una milanesa al horno con puré"})); }, 700),
        setTimeout(()=>dl.f.forEach(h=>h({text:" y de postre una manzana."})), 1100)]; }, 200)); },
    stop(){ dtimers.forEach(clearTimeout); if (dstate==="idle") return Promise.resolve(); dset("finishing"); return new Promise(res=>setTimeout(()=>{ dset("idle","stopped"); res(); }, 150)); },
    active(){ return dstate!=="idle"; },
    onPartial(h){ dl.p.push(h); return ()=>{}; }, onFinal(h){ dl.f.push(h); return ()=>{}; }, onState(h){ dl.s.push(h); return ()=>{}; }
  };
  window.NB_PLATFORM = { use: async k => ({db, sample, user, dictation})[k] || null };
  window.__nbReset = () => { localStorage.removeItem('nb_stub'); location.reload(); };
})();
