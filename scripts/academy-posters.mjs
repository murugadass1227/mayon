import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const browser = await chromium.launch({executablePath:process.env.ACADEMY_CHROME,args:["--enable-unsafe-swiftshader"]});
try {
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];
  page.on("pageerror",err=>errors.push(err));
  page.on("console",msg=>{if(msg.type()==="error"&&!msg.text().includes("resource")) console.log(msg.text().slice(0,400))});
  await page.goto((process.env.PLAYWRIGHT_BASE_URL||"http://localhost:3187")+"/map-academy",{waitUntil:"domcontentloaded",timeout:120000});
  const story=page.locator("[data-chapter]");
  await story.waitFor({timeout:30000});
  await page.addStyleTag({content:`
    [data-chapter] [aria-hidden]:has(canvas)::after,[data-chapter] [aria-hidden]:has(canvas)::before,
    [data-chapter] > div > :not([aria-hidden]), header, body button[class*="fixed"], nextjs-portal {visibility:hidden!important}
    [data-chapter] {--cinema:1!important}\n    [data-chapter] canvas {visibility:visible!important}
  `});
  mkdirSync("test-results/academy-renders",{recursive:true});
  for(const [slug,p] of Object.entries({home:.046,chennai:.29,reception:.494,classroom:.671,graduation:.932})){
    await story.evaluate((el,p)=>window.scrollTo({top:(el.offsetHeight-el.firstElementChild.offsetHeight)*p,behavior:"instant"}),p);
    try{
      await page.waitForSelector('[data-chapter="'+slug+'"][data-rendered=true]',{timeout:20000});
    }catch(e){
      console.log(await story.evaluate(el=>({...el.dataset})));
      await page.screenshot({path:"test-results/poster-error.png"});
      throw e;
    }
    await page.waitForTimeout(520);
    const shot=await page.locator("[data-chapter] canvas").screenshot({animations:"disabled"});
    await sharp(shot).webp({quality:90}).toFile("test-results/academy-renders/"+slug+".webp");
    if(errors.length)throw errors[0];
    console.log(slug);
  }
}finally{await browser.close()}
