import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
await page.goto('https://www.aahil-khan.xyz/canvas',{waitUntil:'networkidle'});
const findings=[];
const skip=page.getByRole('button',{name:'Skip',exact:true});if(await skip.isVisible())await skip.click();
for(const label of ['Work','Experience','Stack','Contact']){
 await page.getByRole('button',{name:label,exact:true}).last().click();
 findings.push({action:`Open ${label}`,verified:await page.getByRole('button',{name:`Close ${label}`,exact:true}).isVisible()});
}
await page.getByRole('button',{name:'Fit all',exact:true}).click();await page.waitForTimeout(1200);
await page.screenshot({path:'reference-analysis/canvas-open-windows-1440.png'});
await page.getByRole('button',{name:'Work',exact:true}).last().hover();await page.screenshot({path:'reference-analysis/dock-hover-1440.png'});
await page.keyboard.press('Control+k');await page.waitForTimeout(400);await page.screenshot({path:'reference-analysis/command-1440.png'});
findings.push({action:'Ctrl+K',dialogs:await page.locator('[role="dialog"],dialog').allTextContents()});
await fs.writeFile('reference-analysis/interaction-results.json',JSON.stringify(findings,null,2));console.log(findings);await browser.close();
