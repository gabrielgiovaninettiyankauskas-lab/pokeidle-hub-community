const {test}=require('node:test'),assert=require('node:assert/strict');
const {EventEmitter}=require('node:events'), {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {tracker,attach}=require('./app/hub-stats');
const next=()=>new Promise(resolve=>setImmediate(resolve));
const temp=t=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'hub-presence-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir};
function fixture(t){
 const jobs=new Set(),out=[];
 const opt={dir:temp(t),version:'1.3.3',transport:async(...params)=>out.push(params),schedule:(fn,ms)=>{assert.equal(ms,120000);jobs.add(fn);return fn;},cancel:fn=>jobs.delete(fn)};
 return {opt,jobs,out};
}
const file=o=>path.join(o.dir,'estatisticas-opcionais-v1.json');
const legacy=(o,enabled=true)=>fs.writeFileSync(file(o),JSON.stringify({schema:1,chosen:true,enabled,...enabled?{id:'b'.repeat(64)}:{}}));
test('new profile, one clock, no identifier or version, no double count on restart',async t=>{
 const {opt,out,jobs}=fixture(t);let time=100000000;opt.now=()=>time;
 const a=tracker(opt);a.start();a.start();await next();
 assert.deepEqual(out,[['POST',null]]);assert.equal(jobs.size,1);
 const saved=JSON.parse(fs.readFileSync(file(opt)));assert.equal(saved.enabled,false);assert.equal(saved.id,undefined);
 a.stop();const b=tracker(opt);b.start();await next();assert.equal(out.length,1);
 time+=120000;for(const fn of jobs)fn();await next();assert.deepEqual(out[1],['POST',null]);
 b.disable();tracker(opt).start();await next();assert.equal(jobs.size,0);assert.equal(out.length,2);
});
test('previous refusal preserved with or without prior ID, even after rollback',async t=>{
 for(const id of [undefined,'e'.repeat(64)]){
  const {opt,out,jobs}=fixture(t);
  fs.writeFileSync(file(opt),JSON.stringify({schema:1,chosen:true,enabled:false,id}));
  const a=tracker(opt);a.start();await next();assert.equal(jobs.size,0);assert.deepEqual(out,[]);
  a.enable();await next();assert.deepEqual(out,[['POST',null]]);a.disable();a.start();assert.equal(jobs.size,0);
 }
});
test('corrupt preference is never treated as first run',async t=>{
 for(const s of ['{','{}','{"schema":1,"enabled":true}','{"schema":1,"enabled":false,"aggregate":1}']){
  const {opt,jobs}=fixture(t);fs.writeFileSync(file(opt),s);
  const a=tracker(opt);a.start();assert.equal(a.state().enabled,false);assert.equal(jobs.size,0);
  assert.equal(fs.readFileSync(file(opt),'utf8'),s);
 }
});
test('authorized history uses one channel, can switch to count and erase',async t=>{
 const {opt,out,jobs}=fixture(t);legacy(opt);
 const a=tracker(opt);a.start();await next();assert.deepEqual(out,[['POST',{id:'b'.repeat(64),version:'1.3.3'}]]);
 a.enable();await next();assert.equal(jobs.size,1);assert.deepEqual(out.at(-1),['POST',null]);
 await a.remove();assert.deepEqual(out.at(-1),['DELETE',{id:'b'.repeat(64)}]);assert.equal(jobs.size,0);
 assert.equal(tracker(opt).state().hasId,false);
});
test('offline retries, erase pending, exit before queued request',async t=>{
 const {opt,jobs}=fixture(t);legacy(opt);let n=0;opt.transport=async()=>{n++;throw Error('offline')};
 const a=tracker(opt);a.start();await next();for(const f of jobs)f();await next();assert.equal(n,2);
 await assert.rejects(a.remove());assert.equal(jobs.size,0);
 const b=tracker(opt);assert.equal(b.state().enabled,false);assert.ok(b.state().hasId);b.enable();b.stop();await next();assert.equal(n,3);
});
test('no dialog, shortcut opens inline preferences, IPC only main frame',async t=>{
 const app=new EventEmitter(),ipcMain=new EventEmitter(),wc=new EventEmitter(),dir=temp(t),sent=[];
 let handle;ipcMain.handle=(event,f)=>handle=f;
 const w={webContents:wc,isDestroyed:()=>false,isFocused:()=>true};
 wc.getURL=()=>pathToFileURL(path.join(dir,'index.html')).href;wc.mainFrame={};wc.send=c=>sent.push(c);
 const opt={app,ipcMain,mainWindow:()=>w,dir,base:dir,transport:async(...args)=>sent.push(args)};
 attach(opt);app.emit('browser-window-created',{},w);app.emit('web-contents-created',{},wc);
 wc.emit('did-finish-load');wc.emit('did-finish-load');await next();assert.deepEqual(sent,[['POST',null]]);
 const ev={sender:wc,senderFrame:wc.mainFrame};
 assert.equal(await handle({...ev,senderFrame:{}},'off'),null);assert.ok((await handle(ev,'read')).enabled);
 wc.emit('before-input-event',{preventDefault(){}},{type:'keyDown',key:'F9',control:true,shift:true});
 assert.equal(sent[1],'hub-stats-focus');assert.equal((await handle(ev,'off')).enabled,false);
 wc.getURL=()=> 'https://other.invalid/';assert.equal(await handle(ev,'count'),null);app.emit('before-quit');
});
test('empty HTTP body has no account, profile, cookie, version or URL parameters',async t=>{
 let n=0;t.mock.method(require('node:https'),'request',(url,o,cb)=>{
  assert.equal(new URL(url).pathname,'/v2/online');assert.equal(new URL(url).search,'');
  assert.deepEqual(Object.keys(o.headers),['User-Agent','Content-Type','Content-Length']);
  const req=new EventEmitter();req.end=b=>{assert.equal(b.toString(),'{}');n++;const r=new EventEmitter();r.statusCode=204;r.destroy=()=>req.emit('close');cb(r)};return req;
 });await require('./app/hub-stats').send('POST',null);assert.equal(n,1);
});
test('Rotom off survives reopening, invalid preferences and failed saves cannot enable it',async t=>{
 const M=require('node:module'),load=M._load,dir=temp(t),sessions=new Map();let loads=0;
 t.mock.method(M,'_load',function(id,...args){if(id!=='electron')return load.call(this,id,...args);
 return {session:{fromPartition(id){if(!sessions.has(id)){let items=[];sessions.set(id,{extensions:{getAllExtensions:()=>items,async loadExtension(dir){loads++;let item={id:'stub',path:dir};items.push(item);return item},removeExtension(){items=[]}}})}return sessions.get(id)}}}});
 const factory=()=>require('./app/plugins').createPluginManager(dir,()=>null,path.resolve(__dirname,'app'));
 const config=path.join(dir,'plugins.json');
 let p=factory();assert.deepEqual(await p.restoreRotom(),[]);assert.equal(loads,4);
 assert.equal((await p.toggleRotom(false)).ok,true);
 let valid=fs.readFileSync(config,'utf8');p=factory();await p.restoreRotom();assert.equal(p.rotomStatus().enabled,false);
 fs.mkdirSync(config+'.tmp');assert.equal((await p.toggleRotom(true)).ok,false);
 assert.ok(p.rotomStatus().loaded.every(v=>!v));assert.equal(loads,4);assert.equal(p.rotomStatus().enabled,false);
 fs.rmdirSync(config+'.tmp');
 for(const bad of [valid.slice(0,-2),'{}','[]',valid.replace('false','"false"')]){
  fs.writeFileSync(config,bad);p=factory();await p.restore();assert.ok((await p.restoreRotom()).length);
  assert.equal(loads,4);assert.equal(fs.readFileSync(config,'utf8'),bad);
 }
 fs.unlinkSync(config);p=factory();assert.ok((await p.restoreRotom()).length);assert.equal(loads,4)
});
const finance=require('./app/finance');
test('invalid finance data survives a wallet reading, manual edits, flush and exit',t=>{
 for(const raw of ['{','null','{"assets":[null]}','{"cash":true}']){
  const dir=temp(t),f=path.join(dir,'finance-v20.json');fs.writeFileSync(f,raw);
  const a=finance.createFinance(dir);assert.ok(a.readError);assert.equal(a.wallet(0,{coins:120,gems:1}),false);
  assert.throws(()=>a.change('goal',{coins:100,gems:1}),/preservou/);a.flush();a.close();assert.equal(fs.readFileSync(f,'utf8'),raw);
 }
});
test('fresh finances, wallets, movements and goals persist after reopening',t=>{
 const dir=temp(t),a=finance.createFinance(dir);assert.equal(a.readError,'');a.wallet(0,{coins:350,gems:22});
 a.change('goal',{coins:19000,gems:33});a.change('ledger',{account:'C1',type:'Receita',name:'Teste',currency:'Coins',amount:500});a.close();
 const b=finance.createFinance(dir).get();assert.equal(b.wallets[0].coins,350);assert.equal(b.goals.gems,33);assert.equal(b.ledger[0].amount,500);
 assert.deepEqual(finance.report([null,{t:10,slots:[]}],8,20,[null]),finance.report([],8,20,[]));
});
test('farm ignores expired, paused, offline and future values; accepts zero',()=>{
 const f=require('./app/farm-coverage'),t=30000;const a={t,recent:{net:0,pokemonXp:12000}};
 assert.equal(f.coverage([a,{...a,t:9999},{...a,status:'Offline'},{...a,t:t+100}],t).count,1);
 assert.equal(f.coverage([a],t).total,0); assert.equal(f.freshSample(a,t+20001),false);
 assert.equal(f.freshSample({...a,status:'Monitor pausado'},t),false);
});
test('chart neither bridges disconnected intervals nor draws isolated samples',()=>{
 const c=require('./app/farm-chart'),p=c.planSeries([{t:1,value:1},{t:45001,value:2},{t:500000,value:3}]);assert.equal(p.lines.length,1);assert.equal(p.dots.length,2);
});
test('grid fits four accounts on both sidebar widths; minimized windows cannot create invalid bounds',()=>{
 const g=require('./app/grid');for(const [width,height] of [[900,650],[1366,768],[1920,1080],[2560,1440]])for(const left of [64,260]){
  const rows=g.computeGridBounds({width,height,left,top:78});assert.equal(rows.length,4);
  for(const r of rows)assert.ok(r.width>0&&r.height>0&&r.x>=left&&r.x+r.width<=width&&r.y+r.height<=height)
 }
 assert.equal(g.computeGridBounds({width:0,height:0,left:64,top:78}).length,0);
 assert.equal(require('./app/window-bounds').sanitizeWindowBounds({x:0,y:0,width:0,height:0},null),null)
});
test('reward parsing, market fees, invalid inputs and updater versions',()=>{
 const p=require('./app/stream-amount').parseRewardAmount;assert.equal(p('1.234 pontos'),1234);assert.equal(p(''),null);
 const f=require('./app/rmt-fees');assert.equal(f.sale(100,'Gemas').net,87);assert.throws(()=>f.listing(-1));
 const u=require('./app/update-check');assert.equal(u.compareVersions('1.3.1','1.3.0'),1);assert.equal(u.safePercent(100,false),50);
});
test('all JS compiles, JSON parses, all UI ids unique and local scripts exist',()=>{
 const root=path.join(__dirname,'app'),vm=require('node:vm');
 for(const n of fs.readdirSync(root)){
  if(n.endsWith('.js'))new vm.Script(fs.readFileSync(path.join(root,n),'utf8'),{filename:n});
  if(n.endsWith('.json'))JSON.parse(fs.readFileSync(path.join(root,n),'utf8'));
  if(!n.endsWith('.html'))continue;
  const html=fs.readFileSync(path.join(root,n),'utf8'),ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size);for(const [,p] of html.matchAll(/<script.*?src="([^"]+)"/g))assert.ok(fs.existsSync(path.join(root,p)));
 }
});

test('optional history only by explicit action, revoked history stays off after re-enabling',async t=>{
 const {opt,out}=fixture(t);const a=tracker(opt);a.start();await next();assert.equal(a.state().hasId,false);
 a.allowHistory();await next();assert.ok(out[1][1].id);assert.equal(out[1][1].version,'1.3.3');
 a.disable();assert.throws(()=>a.allowHistory());
 const b=tracker(opt);b.start();await next();assert.equal(out.length,2);
 b.enable();assert.equal(b.state().history,false);await b.remove();
 assert.equal(tracker(opt).state().hasId,false);
});
const {localUI,lockLocalUI}=require('./app/hub-window-policy');
function uiFixture(t){
 const base=path.join(temp(t),'Hub 中文 #1');
 const view=name=>{
  const wc=new EventEmitter(),url=pathToFileURL(path.join(base,name)).href;
  let closed=false;
  wc.isDestroyed=()=>closed;wc.mainFrame={url};wc.getURL=()=>url;
  return {isDestroyed:wc.isDestroyed,webContents:wc,close(){closed=true},
    event:()=>({sender:wc,senderFrame:wc.mainFrame})};
 };
 const win=view('index.html'),strip=view('peek-strip.html');
 return {win,strip,view,policy:localUI(base,()=>win,()=>strip)};
}
test('local main frame and live strip keep distinct responsibilities',t=>{
 const {win,strip,view,policy:p}=uiFixture(t);
 assert.ok(p.main(win.event()));assert.ok(p.closePeek(win.event()));
 assert.ok(p.closePeek(strip.event()));assert.equal(p.main(strip.event()),false);
 assert.equal(p.main(view('index.html').event()),false);
 assert.equal(p.closePeek(view('peek-strip.html').event()),false);
 const main=fs.readFileSync(path.join(__dirname,'app','main.js'),'utf8');
 assert.equal((main.match(/canClosePeek\(e\)/g)||[]).length,1);
 assert.ok(main.includes("ipcMain.on('stream-peek-close',(e)=>{if(canClosePeek(e))"));
});
test('outdated frame, missing sender, lost document and closed UI ignored',t=>{
 const {win,strip,policy:p}=uiFixture(t);
 const stale=win.event();win.webContents.mainFrame={url:win.webContents.getURL()};
 assert.equal(p.main(stale),false);assert.ok(p.main(win.event()));
 assert.equal(p.main({sender:win.webContents,senderFrame:null}),false);
 assert.equal(p.main({sender:win.webContents,get senderFrame(){throw Error('closed')}}),false);
 win.webContents.mainFrame.url='about:blank';assert.equal(p.main(win.event()),false);
 win.webContents.mainFrame.url=win.webContents.getURL();
 win.webContents.getURL=()=>'';assert.equal(p.main(win.event()),false);
 assert.equal(p.main(null),false);
 strip.close();assert.equal(p.closePeek(strip.event()),false);
 win.close();assert.equal(p.main(win.event()),false);
});
test('local document windows retain fixed navigation and popup rules',()=>{
 const wc=new EventEmitter();wc.setWindowOpenHandler=fn=>wc.popup=fn;
 lockLocalUI(wc);assert.deepEqual(wc.popup(),{action:'deny'});
 for(const name of ['will-attach-webview','will-navigate','will-redirect']){
  let prevented=0;wc.emit(name,{preventDefault:()=>prevented++});assert.equal(prevented,1);
 }
});
test('only the local main document exposes its own preload API',()=>{
 const vm=require('node:vm');
 for(const [file,key] of [['preload.js','hub'],['peek-strip-preload.js','peekStrip']]){
  const js=fs.readFileSync(path.join(__dirname,'app',file),'utf8');
  for(const [isMainFrame,protocol,allow] of [[true,'file:',true],[false,'file:',false],[true,'https:',false]]){
   const keys=[];
   vm.runInNewContext(js,{require:()=>({contextBridge:{exposeInMainWorld:(name,api)=>{
    keys.push(name);
    if(key==='peekStrip')assert.deepEqual(Object.keys(api).sort(),['close','onCountdown']);
   }}}),process:{isMainFrame},location:{protocol}});
   assert.deepEqual(keys,allow?[key]:[]);
  }
 }
});
test('local pages use packaged scripts, styles and explicit document directives',()=>{
 const dir=path.join(__dirname,'app');
 for(const f of ['index.html','peek-strip.html']){
  const html=fs.readFileSync(path.join(dir,f),'utf8');
  const policy=html.match(/Content-Security-Policy" content="([^"]+)"/)[1].split('; ');
  for(const directive of ["default-src 'self'","script-src 'self'","base-uri 'none'","object-src 'none'","frame-src 'none'","form-action 'self'"])assert.ok(policy.includes(directive));
  assert.doesNotMatch(html,/<style[ >]/i);
  for (const [,file] of html.matchAll(/rel="stylesheet" href="([^"]+)"/g))assert.ok(fs.statSync(path.join(dir,file)).isFile());
 }
});
