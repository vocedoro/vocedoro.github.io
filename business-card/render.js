const {chromium}=require('playwright');const [,,html,out]=process.argv;(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:2,viewport:{width:640,height:800}});
await p.goto('file://'+require('path').resolve(html),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:out+'-preview.png',fullPage:true});const cs=await p.$$('.card');for(let i=0;i<cs.length;i++)await cs[i].screenshot({path:out+'-'+(i+1)+'.png'});await b.close()})()
