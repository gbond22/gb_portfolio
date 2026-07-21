import puppeteer from "puppeteer-core";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const results=[]; const ok=(n,c,e="")=>results.push(`${c?"PASS":"FAIL"}  ${n}${e?"  — "+e:""}`);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errs=[]; page.on("pageerror",e=>errs.push(String(e))); page.on("response",r=>{if(r.status()===404)errs.push("404 "+r.url())});
await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
await page.click('[aria-label="View details for Wealth Distribution Visualization"]');
await page.waitForFunction(()=>document.querySelectorAll('[role="dialog"] svg.marks').length>=1,{timeout:30000});
await new Promise(r=>setTimeout(r,1200));

const svgCount = await page.$$eval('[role="dialog"] svg.marks',e=>e.length);
ok("Exactly 2 charts (side-by-side removed)", svgCount===2, `${svgCount} charts`);
ok("Side-by-side heading gone", await page.evaluate(()=>!/Same Data, Opposite Stories/.test(document.querySelector('[role="dialog"]').textContent)));

const font = await page.$eval('[role="dialog"] svg.marks text', el=>getComputedStyle(el).fontFamily);
ok("Chart text uses site sans (Inter)", /Inter/.test(font), font);

// dropdown
const opts = await page.evaluate(()=>{const s=document.querySelector('[role="dialog"] select');return s?[...s.options].map(o=>o.value):null});
ok("White-hat dropdown present", !!opts, JSON.stringify(opts));

// tooltip via real mouse scan
const coords = await page.evaluate(()=>{const out=[];for(const p of document.querySelectorAll('[role="dialog"] svg.marks path')){const r=p.getBoundingClientRect();if(r.width>2&&r.width<40&&r.height>2&&r.height<40)out.push({x:r.x+r.width/2,y:r.y+r.height/2})}return out.slice(0,40)});
let tip=null; for(const c of coords){await page.mouse.move(c.x-3,c.y-3);await page.mouse.move(c.x,c.y,{steps:3});await new Promise(r=>setTimeout(r,100));tip=await page.evaluate(()=>{const t=document.querySelector('#vg-tooltip-element');return(t&&getComputedStyle(t).visibility!=='hidden'&&t.textContent.trim())?t.textContent.trim():null});if(tip)break}
ok("Tooltip works on hover", !!tip, tip?tip.slice(0,60):"none");

// banner
ok("Warning banner present", await page.evaluate(()=>/intentionally misleading/i.test(document.querySelector('[role="dialog"]').textContent)));

// pdf
const pdf = await page.evaluate(()=>{const f=document.querySelector('[role="dialog"] iframe');const dl=document.querySelector('[role="dialog"] a[download]');return{src:f?.getAttribute('src'),dl:!!dl}});
ok("PDF iframe + download", /report\.pdf/.test(pdf.src||"")&&pdf.dl, pdf.src);

// fit measurement
const fit = await page.evaluate(()=>{const sc=[...document.querySelectorAll('[role="dialog"] *')].find(e=>e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY))||document.querySelector('[role="dialog"]');const svg=document.querySelector('[role="dialog"] svg.marks');const r=svg.getBoundingClientRect(),s=sc.getBoundingClientRect();return{svgH:Math.round(r.height),aboveChart:Math.round(r.top-s.top),overflowPx:Math.round(r.bottom-s.bottom)}});
console.log("white-hat fit @900:", JSON.stringify(fit));

ok("No uncaught errors / 404s", errs.length===0, errs.slice(0,3).join(" | "));
console.log("\n"+results.join("\n"));
console.log(results.some(r=>r.startsWith("FAIL"))?"\nSOME FAILED":"\nALL PASSED ✅");
await browser.close();
