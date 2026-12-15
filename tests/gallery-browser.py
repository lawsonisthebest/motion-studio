from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
 page=b.new_page(viewport={'width':1440,'height':1000},reduced_motion='reduce'); errors=[];page.on('pageerror',lambda err: errors.append(str(err)))
 page.set_content(Path('skills/motion-studio/kit/gallery.html').read_text(),timeout=10000);page.wait_for_selector('#grid .card',timeout=5000);assert page.locator('#grid .card').count()==30;page.locator('#search').fill('cosmic');assert page.locator('#grid .card').count()==1;page.locator('#grid .card').click();assert 'Cosmic' in page.locator('#name').inner_text();page.locator('#reset').click();assert page.locator('#grid .card').count()==30;page.screenshot(path='docs/previews/gallery-screenshot.png',timeout=5000);assert not errors,errors;b.close();print('Browser gallery: PASS (30 cards, search, selection, reset, screenshot; no page errors)')
