const {chromium}=require('/Users/sanitareinsone/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const page=await browser.newPage({viewport:{width:1500,height:1100}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.CHECKER_URL||'http://127.0.0.1:8797/lithuanian-legend-checker/');
 await page.fill('#accessPassword','laumes2027');await page.locator('#accessForm button').click();
 const records=await page.evaluate(()=>[...window.LT_DATASET.records,...window.LT_SLSP1985.records]);
 assert.equal(records.length,506);
 for(const a of records){
  const prefix=(a.edition_id==='SLSP1985'?a.sequence+'. ':'')+a.metadata.source_note_title_lt;
  assert.ok(a.metadata.metadata_note.startsWith(prefix),a.id);
  assert.equal(a.metadata.source_note_title_lt,a.title_lt,a.id);
 }
 assert.equal(records.filter(a=>a.metadata.metadata_note_ocr_original).length,358);
 const cases=[['LD1979_0001','Deivės verpėjos'],['LD1979_0003','Ausk, ausk, Krauzele'],['LD1979_0135','Berniokėlis ant arklio'],['LD1979_0142','Ūkininko bernas'],['LD1979_0162','Surdotas be siūlių'],['LD1979_0193','Teliukas iš po krosnies'],['LD1979_0243','Giltinė krikštynose'],['LD1979_0275','Šunelis iš žvyrduobių'],['LD1979_0377','Vestuvininkai-vilkotakiai'],['LD1979_0431','Vėjo ryšys'],['SLSP1985_0079','79. [Kareivio Brijaus štuka]']];
 for(const [id,title] of cases){
  await page.fill('#searchInput',id);
  const note=await page.locator('.metadata-note>p').first().innerText();assert.ok(note.startsWith(title),id);
 }
 await page.fill('#searchInput','LD1979_0193');
 await page.screenshot({path:'/tmp/lt-source-title-audit-desktop.png'});
 await page.setViewportSize({width:390,height:844});
 await page.locator('.metadata-note').scrollIntoViewIfNeeded();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.screenshot({path:'/tmp/lt-source-title-audit-mobile.png'});
 assert.deepEqual(errors,[]);await browser.close();
 console.log('PASS: all 506 published note headings; 358 retained original OCR notes; corrected card/source-note words; original numbering and archive note; desktop/mobile render.');
})().catch(e=>{console.error(e);process.exit(1)});
