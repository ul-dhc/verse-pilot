const {chromium}=require('/Users/sanitareinsone/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const page=await browser.newPage({viewport:{width:1500,height:1100}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const url=process.env.CHECKER_URL||'http://127.0.0.1:8799/lithuanian-legend-checker/';
 await page.goto(url);await page.fill('#accessPassword','laumes2027');await page.locator('#accessForm button').click();
 async function check(id,mobile){
  await page.fill('#searchInput',id);
  const order=await page.locator('.card').evaluate(card=>{
   const title=card.querySelector('.record-title'),text=card.querySelector('.text-panel'),metadata=card.querySelector('.record-metadata'),scans=card.querySelector('.scans');
   const before=(a,b)=>Boolean(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);
   const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,bottom:r.bottom}};
   return {titleBeforeText:before(title,text),textBeforeMetadata:before(text,metadata),scansBeforeMetadata:before(scans,metadata),title:rect(title),text:rect(text),metadata:rect(metadata),scans:rect(scans)};
  });
  assert.ok(order.titleBeforeText&&order.textBeforeMetadata&&order.scansBeforeMetadata,id);
  assert.ok(order.metadata.y>=order.text.bottom-1,id+' metadata below text');
  if(mobile)assert.ok(order.scans.y>=order.text.bottom-1,id+' text before scans on mobile');
  else assert.ok(order.text.x<order.scans.x,id+' text in leading desktop column');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 await page.locator('#nextPage').click();
 const titleBox=await page.locator('.record-title').first().boundingBox(),toolbarBox=await page.locator('.toolbar').boundingBox();assert.ok(titleBox.y>=toolbarBox.y+toolbarBox.height,'Pagination keeps the title below the toolbar');
 await check('LD1979_0008',false);
 await page.locator('.card').evaluate(e=>e.scrollIntoView({block:'start'}));await page.screenshot({path:'/tmp/lt-reading-first-desktop.png'});
 await check('SLSP1985_0003',false);await check('LMDI978_0003',false);
 assert.equal(await page.locator('.reading-confidence').count(),1);
 assert.equal(await page.locator('.boundary-note').count(),0);
 await page.locator('#btnGrid').click();
 const grid=await page.locator('.card').evaluate(e=>({text:e.querySelector('.text-panel').getBoundingClientRect().y,meta:e.querySelector('.record-metadata').getBoundingClientRect().y}));assert.ok(grid.text<grid.meta);
 await page.locator('#btnList').click();await page.setViewportSize({width:390,height:844});
 await check('LD1979_0008',true);await page.locator('.card').evaluate(e=>e.scrollIntoView({block:'start'}));await page.screenshot({path:'/tmp/lt-reading-first-mobile.png'});
 await check('LMDI978_0003',true);
 await page.fill('#reviewerName','Reading order test');await page.locator('[data-field="metadata"][data-mark="checked"]').click();
 await page.reload();await page.fill('#searchInput','LMDI978_0003');assert.equal(await page.locator('[data-field="metadata"][data-mark="checked"]').getAttribute('aria-pressed'),'true');
 assert.deepEqual(errors,[]);await browser.close();console.log('PASS: title/number/text before metadata for both books and manuscripts; desktop leading text column; mobile text before scans; grid order; confidence dot; review persistence; no overflow.');
})().catch(e=>{console.error(e);process.exit(1)});
