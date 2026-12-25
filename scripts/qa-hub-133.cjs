'use strict';
const { _electron: electron } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const dist = path.resolve('trial','PokeIdle Hub Community');
const resources = path.join(dist,'resources');
const core = require(path.join(resources,'app','update-core.js'));
const repo = 'gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community';
const assets = path.resolve('releases','1.3.3');
const manifest = fs.readFileSync(path.join(assets,'manifest-1.3.3.json'));
const bundle = fs.readFileSync(path.join(assets,'hub-update-1.3.3.json'));
const baseline = fs.readFileSync(path.join(assets,'baseline-1.3.2.json'));
const before = fs.readFileSync('old.json');
const live = process.env.QA_LIVE === 'yes';
assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
assert.equal(core.envelope(baseline).version,'1.3.2');
assert.equal(core.envelope(manifest).version,'1.3.3');
assert.equal(core.decode(bundle,core.envelope(manifest)).size,100);
assert.equal(core.sha(bundle),'a573fae39eb16aa3026a0b5d4029a19e2db27f5c1078896080db94af74166b62');
const updates=path.join(resources,'hub-updates');
const s=core.store(updates);
const profile=path.join(process.env.APPDATA,'PokeIdleHubCommunity');
fs.mkdirSync(profile,{recursive:true});
const privacy=path.join(profile,'estatisticas-opcionais-v1.json');
fs.writeFileSync(privacy,JSON.stringify({schema:1,chosen:true,enabled:false}),{flag:'wx'});
const sentinel=path.join(profile,'qa-sentinel');
const nonce=crypto.randomUUID();
fs.writeFileSync(sentinel,nonce,{flag:'wx'});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function waitFor(fn,label,timeout=32000){
 const end=Date.now()+timeout;
 do{if(await fn())return; await sleep(350)}while(Date.now()<end);
 throw Error('Timeout '+label+': '+JSON.stringify(s.read()));
}
async function open(v,fn){
 const app=await electron.launch({executablePath:path.join(dist,'PokeIdle Hub Community.exe'),args:[],timeout:35000});
 try{
  const w=await app.firstWindow({timeout:20000});w.setDefaultTimeout(12500);
  await w.waitForSelector('#accounts .account');
  assert.equal(await w.locator('#accounts .account').count(),4);
  assert.equal(await w.locator('#updateCurrent').textContent(),v);
  assert.equal(s.read().active,v);
  console.log('Iniciou',v);
  await fn(w,app);
  assert.equal(fs.readFileSync(sentinel,'utf8'),nonce);
 } finally {await app.close()}
}
async function main(){
 const bad=Buffer.from(bundle);bad[91]^=1;
 assert.throws(()=>s.stage(manifest,bad,'1.3.2'),/Integridade/);
 const altered=JSON.parse(manifest);altered.payload=Buffer.from(Buffer.from(altered.payload,'base64').toString('utf8')+' ').toString('base64');
 assert.throws(()=>s.stage(JSON.stringify(altered),bundle,'1.3.2'),/Assinatura/);
 s.stage(baseline,before,'1.1.3');
 await open('1.3.2',async(w,app)=>{
  await waitFor(()=>!s.read().trial,'confirm stable');
  // Before publication, serve only the two signed files from disk. Leave
  // comparison, signature verification, installer and backend logic intact.
  await app.evaluate(({dialog},cfg)=>{
   const req=process.getBuiltinModule ? process.getBuiltinModule('module').createRequire(process.resourcesPath+'\\app\\main.js') : process.mainModule.require.bind(process.mainModule);
   const fs=req('node:fs'),path=req('node:path');
   globalThis.qaDialogs=[];
   if(!cfg.live){
    const core=req(path.join(process.resourcesPath,'app','update-core.js'));
    const read=name=>fs.readFileSync(path.join(cfg.assets,name));
    const manifest=()=>read('manifest-1.3.3.json');
    const oldFetch=globalThis.fetch;
    globalThis.fetch=(url,...args)=>String(url).startsWith(cfg.channel+'?t=') ? Promise.resolve(new Response(manifest(),{status:200,headers:{'Content-Type':'application/json'}})) : oldFetch(url,...args);
    const get=core.get;
    core.get=async(url,limit)=>{
     if(url===core.CHANNEL)return manifest();
     if(url===cfg.url)return read('hub-update-1.3.3.json');
     return get(url,limit);
    };
   }
   const show=dialog.showMessageBox.bind(dialog);
   dialog.showMessageBox=async(...args)=>{
    const opt=args[args.length-1];
    if(opt.buttons?.[1]==='Baixar atualização'&&opt.message.includes('1.3.3')){
     globalThis.qaDialogs.push('download');return {response:1}
    }
    if(opt.message==='Atualização verificada e pronta.'){
     globalThis.qaDialogs.push('ready');return {response:0}
    }
    if(opt.type==='warning'){globalThis.qaDialogs.push(opt.message);return {response:0}}
    return show(...args);
   };
  },{assets,live,url:core.envelope(manifest).bundle.url,channel:'https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/updates/channel.json'});
  await w.click('#communityUpdate');
  await w.waitForSelector('#updatePanel');
  try{await w.waitForSelector('#updateDownload',{timeout:15000})}
  catch(e){console.log(await w.locator('#updatePanel').innerText());throw e}
  assert.equal(await w.locator('#updateCurrent').textContent(),'1.3.2');
  assert.equal(await w.locator('#updateChannel').textContent(),'1.3.3');
  console.log('Painel 1.3.2 -> 1.3.3',live?'canal público':'candidato assinado');
  await w.click('#updateDownload');
  try{await w.waitForSelector('#updateRestart',{timeout:60000})}
  finally{console.log('Installer dialogs',await app.evaluate(()=>globalThis.qaDialogs))}
  assert.equal(s.read().pending,'1.3.3');
  assert.equal(s.read().active,'1.3.2');
  console.log('Atualização pendente confirmada. Sessão mantida.');
 });
 await open('1.3.3',async(w,app)=>{
  await w.waitForSelector('#accounts .dot.open');
  await w.click('#compareSlots');await w.waitForSelector('#overview');
  await w.click('#navSettings');await w.click('#classicTheme');await w.waitForSelector('body:not(.visual130)');
  await w.click('#classicTheme');await w.waitForSelector('body.visual130');
  await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows().find(w=>w.webContents.getURL().startsWith('file:')).minimize());
  await sleep(600);
  await app.evaluate(({BrowserWindow})=>{const w=BrowserWindow.getAllWindows().find(w=>w.webContents.getURL().startsWith('file:'));w.restore();w.show();w.focus()});
  await w.click('#navAccounts');await w.click('#gridToggle');await w.waitForSelector('body.grid-on');
  await w.click('#compareSlots');await w.waitForSelector('#overview');
  assert.equal(await w.locator('#updateChannel').locator('..').locator('small').textContent(),'Canal estável');
  await waitFor(()=>!s.read().trial,'confirm updated');
  const privacyChoice=JSON.parse(fs.readFileSync(privacy));
  assert.equal(privacyChoice.enabled,false);
  assert.equal(privacyChoice.id,undefined);
  await w.evaluate(()=>document.getElementById('hubStatsOptions').click());
  await w.waitForSelector('#onlineToggle');
  assert.equal(await w.locator('#onlineToggle').isChecked(),false);
  assert.equal(await w.locator('#onlineToggle').isEnabled(),true);
  assert.equal(await w.locator('#onlineHistory').isVisible(),false);
  assert.match(await w.locator('#onlineDescription').innerText(),/Desativada/);
  assert.equal(JSON.parse(fs.readFileSync(privacy)).enabled,false);
  assert.ok(!JSON.parse(fs.readFileSync(privacy)).aggregate);
  const controls=await w.evaluate(async()=>{
   const list=await window.hub.extensionsList();
   const playback=await window.hub.streamPlaybackGet();
   return {extensions:Array.isArray(list.extensions),playback:!!playback,stable:typeof window.hub.communityUpdatePanel==='function'};
  });
  assert.deepEqual(controls,{extensions:true,playback:true,stable:true});
  const strip=await app.evaluate(async ({WebContentsView},base)=>{
   const req=process.getBuiltinModule ? process.getBuiltinModule('module').createRequire(process.resourcesPath+'\\app\\main.js') : process.mainModule.require.bind(process.mainModule);
   const path=req('node:path'),policy=req(path.join(base,'hub-window-policy.js'));
   const view=new WebContentsView({webPreferences:{preload:path.join(base,'peek-strip-preload.js'),sandbox:true,contextIsolation:true,nodeIntegration:false}});
   const wc=view.webContents;
   policy.lockLocalUI(wc);
   const permissions=policy.localUI(base,()=>({isDestroyed:()=>false}),()=>view);
   try {
    await wc.loadFile(path.join(base,'peek-strip.html'));
    const closed=new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>reject(Error('Barra sem resposta')),6000);
     wc.ipc.once('stream-peek-close',e=>{clearTimeout(timer);resolve(permissions.closePeek(e)&&!permissions.main(e))});
    });
    wc.send('peek-countdown',{platform:'Twitch',seconds:4});
    const ui=await wc.executeJavaScript(`(async()=>{
     const btn=document.getElementById('close');
     for(let i=0;i<15&&!document.getElementById('count').textContent.includes('4s');i++)await new Promise(r=>setTimeout(r,50));
     const ret=[getComputedStyle(btn).width,document.getElementById('count').textContent,typeof window.hub];
     btn.click();return ret;
    })()`);
    return {ui,ok:await closed};
   }finally{if(!wc.isDestroyed())wc.close()}
  },path.join(updates,'1.3.3','app'));
  assert.deepEqual(strip,{ui:['28px','volta em 4s','undefined'],ok:true});
  console.log('PASS controles locais, barra de live, contagem e fechamento');
  console.log('Recusa preservada sem novo identificador');
 });
 assert.equal(s.read().active,'1.3.3');
 assert.equal(s.read().previous,'1.3.2');
 s.rollback();
 await open('1.3.2',async w=>{assert.equal(await w.locator('#accounts .account').count(),4)});
 assert.equal(s.read().blocked,'1.3.3');
 console.log('PASS 1.3.2 -> 1.3.3 -> 1.3.2, sessões de teste, integridade, preferências e recuperação');
}
main().catch(e=>{console.error(e);process.exitCode=1});
