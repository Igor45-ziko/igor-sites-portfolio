import { test, expect } from '@playwright/test';
import config from '../site.config.json' with { type: 'json' };
import works from '../works-manifest.json' with { type: 'json' };
const paths = ['', ...['cards','sites','presentations','ads'].map(s=>'services/'+s+'/')];
test('Five canonical URLs, PDF and six noindex demos', async ({request})=>{
  const xml=await (await request.get('./sitemap.xml')).text();
  expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])).toEqual(paths.map(p=>config.siteUrl+p));
  for (const w of works) {
    const html=await (await request.get('./works/'+w.slug+'/')).text();
    expect(html).toContain('name="robots" content="noindex, follow"');
  }
  expect((await (await request.get('./portfolio-igor.pdf')).body()).toString('ascii',0,5)).toBe('%PDF-');
});
test.describe('HTML without JavaScript', ()=>{
  test.use({javaScriptEnabled:false, viewport:{width:375,height:812}});
  for(const path of paths) test('mobile '+(path||'home'), async ({page})=>{
    const response=await page.goto('./'+path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',config.siteUrl+path);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content',/.{40,}/);
    await expect(page.locator('meta[name=robots][content*=noindex]')).toHaveCount(0);
    expect(await page.locator('a[href^="mailto:"]').count()).toBeGreaterThan(0);
    expect(await page.locator('a[href$=".pdf"]').count()).toBeGreaterThan(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    if(path) expect(await page.locator('figure img').evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0);
  });
});
test('Two addresses, actual PDF downloads and contact controls', async ({page,context})=>{
  await context.grantPermissions(['clipboard-write','clipboard-read']);
  const emails=['bugor781@gmail.com','i.bugaeff2015@yandex.ru'];
  for(const path of paths){
    await page.goto('./'+path);
    for(const email of emails) expect(await page.locator('a[href^="mailto:'+email+'"]').count()).toBeGreaterThan(0);
    const [download]=await Promise.all([page.waitForEvent('download'),page.locator('a[download]').click()]);
    expect(download.suggestedFilename()).toBe('portfolio-igor.pdf');
    expect(await download.failure()).toBeNull();
    if(!path){
      for(const [i,label] of ['Скопировать почту','Скопировать Яндекс Почту'].entries()){
        await page.getByRole('button',{name:label,exact:true}).click();
        await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toBe(emails[i]);
      }
      await page.locator('#contacts .contact-top button').click();
      for(const email of emails) await expect(page.locator('dialog[open] a[href^="mailto:'+email+'?"]')).toHaveCount(1);
    }
  }
});
test('Every service demo link opens its own page on mobile',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  for(const w of works){
    await page.goto('./services/sites/');
    await page.locator('a[href="../../works/'+w.slug+'/"]').click();
    await expect(page).toHaveTitle(new RegExp(w.title,'i'));
    expect(new URL(page.url()).pathname).toBe(config.base+'works/'+w.slug+'/');
  }
});
