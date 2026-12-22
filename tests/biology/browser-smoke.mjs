import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn,execFileSync} from 'node:child_process';

const dir=fileURLToPath(new URL('../../',import.meta.url));
let server,browser;
try{
 execFileSync(process.execPath,['build.mjs'],{cwd:dir});
 server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{cwd:join(dir,'dist'),stdio:'ignore'});
 const origin='http://127.0.0.1:8765';
 for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)break}catch{}await new Promise(r=>setTimeout(r,150))}
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin);
 await page.getByRole('link').filter({has:page.getByRole('heading',{name:'Biology',exact:true})}).click();
 await page.waitForURL(url=>url.pathname==='/subjects/biology/index.html');
 await page.getByRole('navigation',{name:'Choose your route'}).getByRole('link',{name:/^Core/}).waitFor();

 await page.goto(origin+'/subjects/biology.html#/learn/lesson-t05-basics');
 await page.waitForURL('**/subjects/biology/index.html#lesson-s5-1'); // the old lesson is now part of 5.1
 await page.getByRole('heading',{level:1,name:'Enzymes',exact:true}).waitFor();
 assert.equal(await page.locator('[data-gisp-count]').count(),1);
 const markDone=page.getByRole('button',{name:'Mark as done',exact:true});
 const undo=page.getByRole('button',{name:'Done ✓ (undo)',exact:true});
 // A lesson opens one part at a time; Mark as done is at the end of the last part.
 await page.locator('[data-part]').last().evaluate(a=>{location.hash=a.hash});
 await markDone.click();
 await page.waitForFunction(()=>window.FreshPoints.balance()===10);
 await undo.click();
 await markDone.click();
 await undo.waitFor();
 // Read the balance in a transaction queued after the second award attempt.
 assert.equal(await page.evaluate(()=>window.FreshPoints.transaction('Biology',wallet=>wallet.balance())),10);

 await page.goto(origin+'/subjects/english-language.html');
 await page.locator('[data-gisp-count]').waitFor({state:'attached'});
 assert.equal(await page.locator('[data-gisp-count]').textContent(),'10');

 await page.goto(origin+'/subjects/biology.html#/topics/t03');
 await page.waitForURL('**/subjects/biology/index.html#t03');
 await page.getByRole('heading',{level:1,name:'Movement into and out of cells',exact:true}).waitFor();

 const biology=origin+'/subjects/biology/index.html';
 await page.goto(biology+'#practicals/osmosis');
 await page.getByRole('button',{name:'Take a reading',exact:true}).click();
 const reading=await page.locator('#labRead b').textContent();
 assert.match(reading,/^-?\d+(?:\.\d+)?$/);
 await page.getByLabel(/^Record it/).fill(reading);
 await page.getByRole('button',{name:'Record',exact:true}).click();
 await page.getByText('Your means',{exact:true}).waitFor();

 await page.goto(biology+'#exams/6');
 await page.getByRole('button',{name:'Start paper 1',exact:true}).click();
 const timer=page.getByRole('timer',{name:'Time left'});
 await timer.waitFor();
 assert.match(await timer.textContent(),/^(60:00|59:[0-5]\d) left$/);

 await page.setViewportSize({width:390,height:844});
 await page.goto(biology+'#biology');
 await page.getByRole('heading',{level:1,name:'One syllabus, one straight path.'}).waitFor();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),true);
 assert.deepEqual(errors,[]);
 console.log('Browser smoke passed: real Fresh homepage, Biology route, same wallet across subjects, duplicate claim, legacy deep link, lab data, timed mock and mobile overflow.');
}finally{await browser?.close();server?.kill();}
