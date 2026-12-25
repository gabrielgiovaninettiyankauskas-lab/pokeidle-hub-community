(()=>{
 const handlers={},calls=[];
 const emit=(name,data)=>{for(const f of handlers[name]||[])f(data)};
 const state={active:0,slots:['Atlas','Nina','Orion','Luna'].map((name,i)=>({open:true,name,loading:false,status:'Em jogo'})),pricerOpen:false,url:'https://pokeidle.io/app',streamOpen:false,grid:false};
 const advisor={events:[],config:{awake:false,monitor:true},decisions:'',health:[],decisionOpen:false,financeOpen:false,extensionsOpen:false};
 function view(action){
  state.grid=action==='grid';state.pricerOpen=action==='pricer';state.streamOpen=action==='stream';
  advisor.decisionOpen=action==='advisor';advisor.extensionsOpen=action==='extensions';advisor.financeOpen=action==='finance';
  emit('onState',state);emit('onAdvisor',advisor);
 }
 function sample(i,m,t){
  const y=(1+i*.2)*m/5;
  const v=([3.8,2.5,1.65,2.9][i]+.44*Math.sin(y+i*3)+.20*Math.sin(m*.7+i+1)+.10*Math.cos(m*.9+i*2)+.04*Math.sin(m*9+i)+.008*m);
  return {t,recent:{net:v*46050,gross:v*66000,xp:v*220000,kills:v*320,pokemonXp:v*1e6},status:'Farm detectado'};
 }
 function seed(){
  const now=Date.now();
  const history=Array.from({length:181},(_,j)=>({t:now-20000*(180-j),slots:Array.from({length:4},(_,i)=>sample(i,j/3,now-(180-j)*20000))}));
  emit('onFarm',{current:history.at(-1).slots,history});
 }
 const hub=new Proxy({},{get(target,method){
  if(method.startsWith('on'))return cb=>{(handlers[method]||=[]).push(cb)};
  return (...args)=>{
   calls.push([method,...args]);
   if(method==='statsSettings')return Promise.resolve({enabled:args[0]!=='off',history:args[0]==='history',hasId:args[0]==='history'});
   if(method==='windowStateGet')return Promise.resolve({customTitlebar:true});
   if(method==='powerSaverGet')return Promise.resolve({enabled:false});
   if(method==='slot'){state.active=args[0];view('game');}
   if(method==='advisorOpen')view('advisor');
   if(method==='financeOpen')view('finance');
   if(method==='extensionsOpen')view('extensions');
   if(method==='pricerOpen')view('pricer');
   return Promise.resolve(null);
  };
 }});
 Object.assign(window,{hub,qa:{emit,calls,view,seed,state,advisor}});
})();
