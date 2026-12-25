const {chromium,_electron:electron}=require('playwright-core');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.resolve('trial','PokeIdle Hub Community'),screens=path.resolve('test-screens');
const ui=pathToFileURL(path.join(root,'resources','hub-updates','1.3.2','app','index.html')).href;
fs.mkdirSync(screens,{recursive:true});
async function renderer(){
 const browser=await chromium.launch({channel:'msedge'});
 try{
  const context=await browser.newContext({locale:'pt-BR',timezoneId:'America/Sao_Paulo',viewport:{width:1450,height:920}});
  await context.addInitScript({path:path.join(__dirname,'mock.js')});
  await context.route('https://**/*',r=>r.abort());
  const p=await context.newPage(),errors=[];
  p.setDefaultTimeout(5000);
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack)});
  await p.goto(ui);
  await p.evaluate(()=>{qa.view('game');qa.seed()});
  await p.click('#compareSlots');
  await p.waitForFunction(()=>!document.querySelector('#decisionPanel').hidden&&document.querySelector('#ovEmpty').hidden);
  const snap=name=>p.screenshot({path:path.join(screens,name+'.png')});
  const check=async (left,id='decisionPanel')=>{
   await p.waitForTimeout(180);
   const a=await p.evaluate(id=>{
    const box=e=>document.getElementById(e).getBoundingClientRect();
    const panel=document.getElementById(id);
    const h=document.querySelector('header').getBoundingClientRect();
    return {sidebar:box('sidebar').width,top:box(id).top,x:box(id).x,header:h.height,overflow:panel.scrollWidth-panel.clientWidth,sideScroll:document.getElementById('sidebar').scrollWidth-document.getElementById('sidebar').clientWidth};
   },id);
   console.log(id,a);assert.equal(a.sidebar,left);assert.equal(a.x,left);assert.equal(a.top,78);assert.equal(a.header,78);
   assert.ok(a.overflow<=1&&a.sideScroll<=1);
  };
  await p.evaluate(()=>document.getElementById('farmRange').dispatchEvent(new Event('change')));await snap('principal');await check(260);
  for(const [width,height] of [[900,650],[1366,768],[1920,1080],[2560,1440]]){
   await p.setViewportSize({width,height});await check(260);
   if(width===900)await snap('menor');
   await p.click('#sidebarToggle');await check(64);
   if(width===1366)await snap('recolhida');
   await p.click('#sidebarToggle');
  }
  await p.setViewportSize({width:1450,height:920});
  for(const metric of ['net','xp','gross','kills','pokemonXp']){
   await p.selectOption('#ovMetric',metric);
   await p.waitForFunction(()=>document.querySelector('#ovTitle').textContent===document.querySelector('#ovMetric').selectedOptions[0].textContent);
  }
  await p.selectOption('#ovRange','5');
  await p.click('#navSettings');await p.waitForTimeout(180);
  assert.ok(await p.isChecked('#onlineToggle'));assert.ok(!await p.isChecked('#onlineHistory'));
  await p.click('#onlineToggle');await p.waitForSelector('#onlineHistoryRow',{state:'hidden'});
  await p.click('#onlineToggle');await p.waitForSelector('#onlineHistoryRow');await check(260);
  await p.click('#classicTheme');
  assert.equal(await p.isVisible('#overview'),false);await check(260);
  await p.click('#classicTheme');await p.click('#compactToggle');
  assert.ok(await p.evaluate(()=>document.body.classList.contains('compact')));
  await p.click('#compactToggle');
  await p.evaluate(()=>{qa.view('finance');document.querySelector('#sidebar').scrollTop=0;});
  await check(260,'financePanel');await snap('financeiro');
  await p.evaluate(()=>qa.view('extensions'));await check(260,'extensionsPanel');await snap('extensoes');
  await p.evaluate(()=>qa.view('pricer'));await check(260,'pricerPanel');
  await p.evaluate(()=>qa.view('stream'));await check(260,'streamPanel');
  await p.evaluate(()=>qa.view('game'));await p.click('#communityUpdate');
  assert.equal(await p.isVisible('#updatePanel'),true);await p.click('#updateClose');
  await p.evaluate(()=>{qa.view('advisor');qa.emit('onFarm',{current:[],history:[]});document.getElementById('decisionPanel').scrollTop=0});
  await p.waitForSelector('#ovEmpty');assert.deepEqual(errors,[]);
  await p.selectOption('#ovMetric','gross');
  await p.evaluate(()=>qa.emit('onFarm',{current:[{t:Date.now()-19000,status:'Farm detectado',observed:{gross:500}}],history:[]}));
  await p.waitForFunction(()=>document.getElementById('ovTime').textContent.includes('1 de 4'));
  await p.waitForFunction(()=>document.getElementById('ovTime').textContent.includes('0 de 4'));
  await p.evaluate(()=>{qa.view('game');qa.emit('onUpdateProgress',{step:4,channelVersion:'1.4.0',done:true,status:'update-available'});qa.emit('onUpdateProgress',{step:1,error:true});});
  assert.equal(await p.locator('#updateChannel').textContent(),'—');
  assert.deepEqual(errors,[]);
  console.log('UI tests passed');
 }finally{await browser.close()}
}
renderer().catch(e=>{console.error(e);process.exitCode=1});
