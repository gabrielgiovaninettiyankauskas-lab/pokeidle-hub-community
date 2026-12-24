const {chromium}=require('playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const pages=['index.html','en/index.html',...['guias','en/guides'].flatMap(dir=>fs.readdirSync(dir).map(sub=>dir+'/'+sub+'/index.html'))];
 assert.equal(pages.length,8);
 const browser=await chromium.launch({channel:'chrome'});
 fs.mkdirSync('test-pages',{recursive:true});
 const errors=[];
 try{
  const tab=await browser.newPage();
  for(const file of pages){
   await tab.goto(pathToFileURL(file).href);
   await tab.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})));
   const meta=await tab.evaluate(()=>{
     const schema=JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
     const href=document.querySelector('.button.primary').href;
     return {href,ok:schema['@type']==='TechArticle'||(schema.downloadUrl===href && schema.softwareVersion==='1.3.0'), links:[...document.links].map(l=>l.getAttribute('href'))};
   });
   assert.match(meta.href,/\/v1\.3\.0-preview\/PokeIdle_Hub_Community_1\.3\.0_Previa\.zip$/);
   assert.ok(meta.ok && meta.links.some(l=>l.endsWith('PokeIdle_Hub_Community_1.2.40.zip')) && meta.links.some(l=>l.endsWith('/v1.3.0-preview/SHA256.txt')));
   for(const width of [360,390,768,1024,1366,1920]){
    await tab.setViewportSize({width,height:width===390?844:900});
    const error=await tab.evaluate(()=>{
     const btn=document.querySelector('.button.primary'),box=btn.getBoundingClientRect();
     return document.documentElement.scrollWidth>innerWidth||box.width<125||box.left<0||box.right>innerWidth;
    });
    if(error) errors.push([file,width]);
    if((file==='index.html' && [390,1366].includes(width))||(file==='en/index.html'&&width===1024)||(file==='guias/farm-hunts/index.html'&&width===390)){
     await tab.screenshot({path:'test-pages/'+file.replaceAll('/','_')+'-'+width+'.png'});
    }
   }
   console.log(file,'OK');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
