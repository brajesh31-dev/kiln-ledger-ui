import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import binary from '@sparticuz/chromium';
const browser=await chromium.launch({args:binary.args,executablePath:await binary.executablePath(),headless:true});
try {
 const page=await browser.newPage({viewport:{width:1170,height:900},reducedMotion:'reduce'});
 page.setDefaultTimeout(8000);let errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8743');
 let host=page.locator('kiln-relief-press');let slider=host.getByRole('slider',{name:'Pressure'});
 await slider.focus(); await slider.press('End');
 assert.equal(await slider.inputValue(),'100');
 assert.equal(await host.locator('output').textContent(),'100%');
 assert.equal(await host.locator('.imprint').evaluate(e=>getComputedStyle(e).opacity),'0.83');
 assert.match(await host.locator('.head').evaluate(e=>getComputedStyle(e).transform), /27\)$/);
 await slider.press('Home');
 assert.equal(await host.locator('.imprint').evaluate(e=>getComputedStyle(e).opacity),'0');

 const blend=page.locator('kiln-glaze-blend');
 const color=blend.getByRole('slider');
 await color.focus();await color.press('End');
 assert.equal(await blend.evaluate(e=>e.style.getPropertyValue('--sample')),'rgb(82,125,133)');
 await color.press('Home');
 assert.equal(await blend.evaluate(e=>e.style.getPropertyValue('--sample')),'rgb(196,147,90)');
 const light=page.locator('kiln-raking-stand');
 const angle=light.getByRole('slider');
 await angle.focus();await angle.press('End');
 assert.equal(await light.locator('output').textContent(),'60°');
 assert.equal(await light.evaluate(e=>parseFloat(e.style.getPropertyValue('--sx'))),-7.8);
 const drawer=page.locator('kiln-sample-drawer');
 let summaries=drawer.locator('summary');
 await summaries.nth(0).focus();await summaries.nth(0).press('Enter');
 assert.equal(await drawer.locator('details[open] summary').textContent(),'01Chalk');
 await summaries.nth(2).click();
 assert.equal(await drawer.locator('details[open] summary').textContent(),'03Sea ash');
 await summaries.nth(2).click();
 assert.equal(await drawer.locator('details[open]').count(),0);
 const trace=page.locator('kiln-contour-register');
 await trace.getByRole('slider').focus();await trace.getByRole('slider').press('End');
 assert.equal(await trace.locator('clipPath rect').getAttribute('width'),'533');

 const caliper=page.locator('kiln-thickness-caliper');
 assert.deepEqual(await caliper.evaluate(el=>el.measurement),{left:20,right:72,gap:52});
 const left=caliper.getByRole('slider',{name:'Left jaw'});
 await left.focus();await left.press('End');
 assert.deepEqual(await caliper.evaluate(el=>el.measurement),{left:72,right:72,gap:0});
 await caliper.evaluate(el=>el.setJaws(14,85));
 assert.equal(await caliper.locator('.gap-output').textContent(),'71');
 const tileGrid=page.locator('kiln-tile-grid');
 await tileGrid.getByRole('button',{name:'Clear tiles'}).click();
 assert.deepEqual(await tileGrid.evaluate(el=>el.occupied),[]);
 await tileGrid.getByRole('button',{name:'04',exact:true}).click();
 assert.equal(await tileGrid.locator('output').textContent(),'1 / 12 · 25 cm²');
 const stamp=page.locator('kiln-stamp-face');
 await stamp.getByRole('combobox',{name:'Die'}).selectOption('2');
 await stamp.getByRole('button',{name:'Imprint',exact:true}).click();
 assert.deepEqual(await stamp.evaluate(el=>el.stamps),['Star']);
 await stamp.getByRole('button',{name:'Undo last'}).click();
 assert.deepEqual(await stamp.evaluate(el=>el.stamps),[]);
 const comb=page.locator('kiln-texture-comb');
 const cell=comb.getByRole('button',{name:'Row 1, column 1',exact:true});
 await cell.focus();await cell.press('Space');await cell.press('ArrowRight');await comb.getByRole('button',{name:'Row 1, column 2',exact:true}).press('Space');
 assert.deepEqual(await comb.evaluate(e=>e.marks),[0,1]);
 await comb.getByRole('button',{name:'Smooth clay'}).click();
 assert.deepEqual(await comb.evaluate(e=>e.marks),[]);
 const specimen=page.locator('kiln-specimen-labels');
 await specimen.getByRole('textbox',{name:'Title'}).fill('<paper>');
 assert.equal(await specimen.locator('strong').textContent(),'<paper>');
 await specimen.getByRole('button',{name:'Reset label'}).click();
 assert.equal(await specimen.locator('strong').textContent(),'Warm porcelain');
 const board=page.locator('kiln-pinboard-order');
 await board.getByRole('button',{name:'Move Blue-grey up'}).press('Enter');
 assert.deepEqual(await board.evaluate(e=>e.order),['Biscuit','River ash','Blue-grey','Red slip']);
 assert.match(await board.locator('output').textContent(),/position 3/);
 if(process.env.KILN_SCREENSHOT)await page.screenshot({path:process.env.KILN_SCREENSHOT,fullPage:false,timeout:20000});
 
 assert.deepEqual(errors,[]);
 const phone=await browser.newPage({viewport:{width:320,height:750},isMobile:true,hasTouch:true});
 await phone.goto('http://127.0.0.1:8743'); 
 let mobile=phone.getByRole('slider',{name:'Pressure'});
 const rect=await mobile.boundingBox();await mobile.tap({position:{x:rect.width*.7,y:rect.height/2}});
 assert.ok(Number(await mobile.inputValue())>50);
 assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),320);

 const links=await page.getByRole('link',{name:/Full preview:/}).evaluateAll(a=>a.map(link=>link.href));
 assert.equal(links.length,11);
 for(const url of links){
  const res=await fetch(url);assert.equal(res.status,200,url);
  const slug=new URL(url).pathname.split('/').filter(Boolean).at(-1);
  assert.ok((await res.text()).includes('<kiln-'+slug+'></kiln-'+slug+'>'),url);
 }
 const stand=await browser.newPage({viewport:{width:480,height:760}});
 await stand.goto(links[0],{waitUntil:'load'});
 await stand.getByRole('slider',{name:'Pressure'}).press('End');
 assert.equal(await stand.locator('kiln-relief-press output').textContent(),'100%');
 console.log('11 component interactions and standalone previews, real mobile touch, and 320px no-overflow verified.');

} finally {await browser.close();}
