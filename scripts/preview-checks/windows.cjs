const {chromium,_electron:electron}=require('playwright-core');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.resolve('testhub','PokeIdle Hub Community'),screens=path.resolve('test-screens');
const ui=pathToFileURL(path.join(root,'resources','app','index.html')).href;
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
  await p.click('#navSettings');await p.waitForTimeout(120);await p.click('#classicTheme');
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
  console.log('UI tests passed');
 }finally{await browser.close()}
}
async function startup(){
 const d=path.join(process.env.APPDATA,'PokeIdleHubCommunity');
 fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'estatisticas-opcionais-v1.json'),JSON.stringify({schema:1,chosen:true,enabled:false}),{flag:'wx'});
 const app=await electron.launch({executablePath:path.join(root,'PokeIdle Hub Community.exe'),args:[],timeout:35000});
 try{
  const win=await app.firstWindow({timeout:20000});win.setDefaultTimeout(8000);
  await win.waitForSelector('#accounts .account');
  assert.equal(await win.locator('#accounts .account').count(),4);
  win.on('pageerror',e=>console.log('renderer error',e.message));
  const report=async name=>console.log(name,await win.evaluate(()=>({size:[innerWidth,innerHeight],visibility:document.visibilityState,panel:!document.querySelector('#decisionPanel').hidden,classes:document.body.className,chartWidth:document.querySelector('#overview').clientWidth})));
  await win.waitForSelector('#accounts .dot.open');
  await win.click('#compareSlots');await win.waitForSelector('#overview');
  await report('comparison opened');
  await win.waitForTimeout(900);await report('before minimizing');
  await app.evaluate(({BrowserWindow})=>{const w=BrowserWindow.getAllWindows().find(w=>w.webContents.getURL().startsWith('file:'));w.minimize()});
  await win.waitForTimeout(650);
  console.log('minimized',await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows().map(w=>w.isMinimized())));
  await app.evaluate(({BrowserWindow})=>{const w=BrowserWindow.getAllWindows().find(w=>w.webContents.getURL().startsWith('file:'));w.restore();w.show();w.focus()});
  await win.waitForTimeout(700);await report('after restore');
  await win.waitForSelector('#overview');await win.click('#sidebarToggle');await win.waitForSelector('body.sidebar-rail');
  await win.click('#sidebarToggle');await win.click('#navAccounts');await win.click('#gridToggle');await win.waitForSelector('body.grid-on');
  await win.click('#compareSlots');await win.waitForSelector('#overview');
  console.log('Windows startup, four slots, compare, minimize and restore OK');
 }finally{await app.close()}
}
(async()=>{let failures=0;for(const fn of [renderer,startup])try{await fn()}catch(e){console.error(e);failures++}process.exitCode=failures?1:0})();
