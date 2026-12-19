const {chromium}=require('playwright-core');
(async()=>{const browser=await chromium.launch({channel:'msedge'});try{
const p=await browser.newPage();

for(const lang of ['','id/']){
await p.goto('http://127.0.0.1:3000/'+lang);
for(const [width,height] of [[1280,585],[1024,568],[1366,650],[1440,720],[1536,850],[375,812]]){
await p.setViewportSize({width,height});
const b=p.locator('button[aria-label*="Andri"]');await b.waitFor({timeout:6000});await p.waitForTimeout(120);
const card=await b.boundingBox(),email=await p.locator('section').first().locator('a[href^="mailto"]').boundingBox();
console.log(lang,width,height,Math.round(height-card.y-card.height),Math.round(height-email.y-email.height),card.width);
if(width===1280){
await p.evaluate(()=>document.fonts.ready);
await b.press('Enter');await p.waitForTimeout(650);
const bottom=await p.getByRole('button',{name:'Portfolio',exact:true}).boundingBox();console.log('back',bottom);
await b.press('Enter');await p.waitForTimeout(650);
}
if(width===1280)await p.screenshot({path:'.fit-check/'+(lang?'id':'en')+'.png'});
}
}
}finally{await browser.close()}})()
