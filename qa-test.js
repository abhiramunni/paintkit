const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/paintkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
const set=(s,v)=>{$(s).value=v;$(s).dispatchEvent(new w.Event('input',{bubbles:true}))};
setTimeout(()=>{click($('#intro'));},100);
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='PaintKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='paintkit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='paintkit-flatlay.webp','flatlay image');
  ok($('#coach').classList.contains('show'),'coach shows first visit');
  ok(txt('#coachTitle').indexOf('Measure')>0,'coach step 1');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('colour')>0,'coach step 2');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('tin label')>0,'coach step 3');
  click($('#coachNext'));ok(!$('#coach').classList.contains('show'),'coach ends');
  // defaults hand-checked: 509 sqft, 8.5L exact, buy 9 (4+4+1), primer 6, total 14892
  ok(txt('#statArea')==='509','stat area 509: '+txt('#statArea'));
  ok(txt('#statLitres')==='9 L','stat litres');
  ok(txt('#statCost')==='₹14,892','stat cost: '+txt('#statCost'));
  ok(txt('#tinBig')==='Buy 9 litres','tin big');
  ok(txt('#tinSub').indexOf('2 × 4 L + 1 L')>0,'tin mix: '+txt('#tinSub'));
  ok(txt('#rowExact')==='8.5 L','exact litres');
  ok(txt('#rowPrimer').indexOf('6 L')===0,'primer 6L: '+txt('#rowPrimer'));
  ok(txt('#rowPaintCost')==='₹5,730','paint cost');
  ok(txt('#rowLabour')==='₹9,162','labour');
  ok(txt('#rowTotal')==='₹14,892','total');
  ok(txt('#colourName')==='Terracotta Kiln','default colour');
  ok($('#wallBack').getAttribute('fill')==='#c0532f','back wall terracotta');
  ok($$('#swatchWall .swatch').length===12,'12 swatches');
  ok($$('#finishRow .finishCard').length===3,'3 finishes');
  ok($$('#shopList li').length===9,'9 shopping rows');
  ok(txt('#shopList').indexOf('Terracotta Kiln')>=0,'shop list colour');
  // colour switch: Olive Grove index 5
  click($$('#swatchWall .swatch')[5]);
  ok(txt('#colourName')==='Olive Grove','colour switch');
  ok($('#wallBack').getAttribute('fill')==='#7a7d4a','back wall olive');
  // accent wall: sides go ivory
  click($('#accentToggle'));
  ok($('#wallLeft').getAttribute('fill')==='#f1e5cf','accent left ivory');
  ok(txt('#meaning').indexOf('accent wall')>0,'meaning accent note');
  click($('#accentToggle'));
  // ceiling off: area 389, exact 389*2/120=6.48->6.5, buy 7 (4+1+1+1 -> ones>=3 so 4+4=8?) check tinMix: ceil 6.48=7 greedy 4+1+1+1 ones=3 -> 4+4=8
  click($('#ceilToggle'));
  ok(txt('#statArea')==='389','no ceiling area 389: '+txt('#statArea'));
  ok(txt('#tinBig')==='Buy 8 litres','tin rounding avoids 3x1L: '+txt('#tinBig'));
  click($('#ceilToggle'));
  ok(txt('#statArea')==='509','ceiling back on');
  // doors/windows steppers
  click($('#doorPlus'));ok(txt('#doorOut')==='2','door plus');
  ok(txt('#statArea')==='488','area minus door: '+txt('#statArea'));
  click($('#doorMinus'));click($('#winMinus'));
  ok(txt('#statArea')==='524','area plus window back: '+txt('#statArea'));
  click($('#winPlus'));ok(txt('#statArea')==='509','area restored');
  // paint type: standard 100 cov, price auto 280; exact 509*2/100=10.18 buy 11 (10+1); primer 6; paint cost 11*280+6*280=4760; total 4760+9162=13922
  click($$('#paintChips .chip')[1]);
  ok($('#priceIn').value==='280','standard price auto');
  ok(txt('#rowExact')==='10.2 L','standard exact: '+txt('#rowExact'));
  ok(txt('#tinBig')==='Buy 11 litres','standard buy 11');
  ok(txt('#rowTotal')==='₹13,922','standard total: '+txt('#rowTotal'));
  // coats 1: exact 5.09 buy 6 (4+1+1)
  click($$('#coatChips .chip')[0]);
  ok(txt('#rowExact')==='5.1 L','one coat exact');
  ok(txt('#tinBig')==='Buy 6 litres','one coat buy 6');
  click($$('#coatChips .chip')[1]);click($$('#paintChips .chip')[2]);
  ok(txt('#rowTotal')==='₹14,892','back to defaults total');
  // primer off: paint cost 4050, total 13212
  click($('#primerToggle'));
  ok(txt('#rowPrimer')==='skipped','primer skipped');
  ok(txt('#rowTotal')==='₹13,212','no primer total: '+txt('#rowTotal'));
  click($('#primerToggle'));
  // room size change: 10x10x10, walls 400-51+100=449
  set('#lenIn','10');ok(txt('#statArea')==='449','smaller room area: '+txt('#statArea'));
  set('#lenIn','12');ok(txt('#statArea')==='509','room restored');
  // finish switch
  click($$('#finishRow .finishCard')[2]);
  ok(txt('#shopList').indexOf('Semi-gloss')>0,'finish in shopping list');
  click($$('#finishRow .finishCard')[1]);
  // weekend plan
  ok(txt('#planPct')==='0%','plan starts 0');
  click($$('#planList [data-tick]')[0]);click($$('#planList [data-tick]')[1]);
  ok(txt('#planPct')==='25%','plan 2/8 = 25%: '+txt('#planPct'));
  ok(txt('#planNote').indexOf('2 of 8')===0,'plan note');
  const savedPlan=JSON.parse(w.localStorage.getItem('paintkit-v1'));
  ok(savedPlan.plan[0]===true&&savedPlan.plan[1]===true,'plan persisted');
  click($$('#planList [data-tick]')[0]);
  ok(txt('#planPct')==='13%','plan untick 1/8=13%: '+txt('#planPct'));
  // save room (colour currently Olive Grove, total 14892)
  set('#roomNameIn','Bedroom');
  click($('#saveRoomBtn'));
  ok($$('#roomCards .roomCard').length===1,'one saved room');
  ok(txt('#roomsTotal')==='₹14,892','rooms total');
  ok(txt('#roomCards').indexOf('Bedroom')>=0,'room card name');
  ok(txt('#roomCards').indexOf('Olive Grove')>=0,'room card colour');
  // change then load back
  set('#lenIn','20');ok(txt('#statArea')!=='509','area changed before load');
  click($('#roomCards [data-load]'));
  ok($('#lenIn').value==='12','load restores length');
  ok(txt('#statArea')==='509','load restores area');
  // second room + total, then delete
  set('#roomNameIn','Kitchen');click($('#saveRoomBtn'));
  ok($$('#roomCards .roomCard').length===2,'two saved rooms');
  ok(txt('#roomsTotal')==='₹29,784','two rooms total: '+txt('#roomsTotal'));
  click($$('#roomCards [data-del]')[0]);
  ok($$('#roomCards .roomCard').length===1,'delete room');
  ok(txt('#roomsTotal')==='₹14,892','total after delete');
  // copy buttons do not throw
  click($('#copyBtn'));click($('#copyShopBtn'));
  ok(true,'copy buttons clicked');
  // erase two-tap
  click($('#eraseBtn'));ok(txt('#eraseBtn').indexOf('Tap again')===0,'erase armed');
  click($('#eraseBtn'));
  ok($$('#roomCards .roomCard').length===0,'erase clears rooms');
  ok(txt('#planPct')==='0%','erase clears plan');
  // no emoji / no lorem
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/₹/g,'')),'no pictographic emoji');
  ok(html.toLowerCase().indexOf('lorem')<0,'no lorem ipsum');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION: '+e.message+' '+(e.stack||'').split('\n')[1]);}
 console.log('PASS '+pass+' FAIL '+fail);
 fails.forEach(f=>console.log('FAIL: '+f));
 process.exit(fail?1:0);
},700);
