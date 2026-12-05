const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/Users/sanitareinsone/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const context=await browser.newContext({viewport:{width:1500,height:1100},acceptDownloads:true});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base=process.env.CHECKER_URL||'http://127.0.0.1:8795/lithuanian-legend-checker/';
 await page.goto(base+'?source=SLSP1985');
 await page.fill('#accessPassword','laumes2027');await page.locator('#accessForm button').click();
 assert.equal(await page.locator('#stat-total').innerText(),'566');
 assert.equal(await page.locator('#bookFilter').inputValue(),'SLSP1985');
 assert.match(await page.locator('#resultCount').innerText(),/50 matching records/);
 const data=await page.evaluate(()=>window.LT_SLSP1985.records);
 assert.equal(data.length,50);assert.equal(new Set(data.map(a=>a.id)).size,50);
 assert.equal(data.filter(a=>a.related_record_ids.some(id=>id.startsWith('LMDI978'))).length,8);
 assert.ok(data.every(a=>a.quality.status==='ocr_draft'&&a.metadata.archive_reference_as_printed_ocr));
 assert.ok(data.every(a=>a.pdf_pages.length===a.scans.length&&a.text_lt===a.paragraphs_lt.join('\n\n')));
 assert.ok(data.every(a=>!JSON.stringify(a).includes('\u2014')));
 const excluded=[52,26,102,127,58,62,113,146,36,73,31,147,106,40,103,41,54,56,71,104,105,35,55,57,33];
 assert.ok(data.every(a=>!excluded.includes(a.sequence)));
 const seen=[];
 for(let n=1;n<=5;n++){
  seen.push(...await page.locator('.card-num').allTextContents());
  if(n<5)await page.locator('#nextPage').click();
 }
 assert.deepEqual(seen,data.map(a=>a.record_number));assert.equal(seen.at(-1),'SLSP1985-169');
 // Every cropped source and metadata image must exist and decode.
 const images=[...new Set(data.flatMap(a=>[...a.scans,...a.metadata.scans].map(im=>im.src)))];
 const failed=await page.evaluate(async urls=>{
  const results=await Promise.all(urls.map(src=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(im.naturalWidth>0?null:src);im.onerror=()=>resolve(src);im.src=src;})));
  return results.filter(Boolean);
 },images);assert.deepEqual(failed,[]);
 await page.fill('#searchInput','SLSP1985-003');
 assert.match(await page.locator('.metadata-grid').innerText(),/Collection compilation year/);
 assert.match(await page.locator('.metadata-note').innerText(),/narrators are not identified/);
 assert.ok((await page.locator('a.pdf-link').getAttribute('href')).endsWith('.pdf#page=34'));
 const noteLink=page.locator('.metadata-source-actions a').filter({hasText:'Source note in original PDF'});
 assert.ok((await noteLink.getAttribute('href')).endsWith('#page=339'));
 await page.locator('.prep-status a[href="#LMDI978_0003"]').click();
 await page.waitForFunction(()=>document.querySelector('.card-num')?.textContent==='LMDI978-003');
 assert.equal(await page.locator('.card-num').innerText(),'LMDI978-003');
 await page.locator('.prep-status a[href="#SLSP1985_0003"]').click();
 await page.waitForFunction(()=>document.querySelector('.card-num')?.textContent==='SLSP1985-003');
 assert.equal(await page.locator('.card-num').innerText(),'SLSP1985-003');
 await page.locator('[data-source-info]').click();assert.equal(await page.locator('.source-entry').count(),6);
 assert.match(await page.locator('#source-SLSP1985').innerText(),/50 records/);
 assert.match(await page.locator('#sourcesContent').innerText(),/LKLIR/);await page.locator('#closeSources').click();
 await page.fill('#reviewerName','SLSP test');await page.locator('[data-field="metadata"][data-mark="checked"]').click();
 await page.locator('.note-box').fill('Compare published text with manuscript.');await page.reload();
 assert.equal(await page.locator('.note-box').inputValue(),'Compare published text with manuscript.');
 assert.equal(await page.locator('[data-field="metadata"][data-mark="checked"]').getAttribute('aria-pressed'),'true');
 await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'/tmp/lt-slsp1985-desktop.png'});
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.locator('.card').evaluate(e=>{e.scrollIntoView({block:'start'});window.scrollBy(0,-80);});await page.screenshot({path:'/tmp/lt-slsp1985-mobile.png'});
 await page.locator('#themeToggle').click();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);await browser.close();
 console.log('PASS: 50 selected original numbers; excluded etiological units; 8 reciprocal manuscript links; all source images decode; correct original PDF/metadata pages; collection-date scope; Sources; persisted review; mobile and dark mode.');
})().catch(e=>{console.error(e);process.exit(1)});
