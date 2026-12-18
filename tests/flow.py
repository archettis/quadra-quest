"""Parcours rapide dans Chrome headless : accueil, carte, théorie. Échoue si une erreur JavaScript apparaît.
Usage : python3 tests/flow.py   (nécessite playwright et Chrome)"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright
URL = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').as_uri()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await (await b.new_context(viewport={'width': 390, 'height': 844})).new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
        await pg.goto(URL)
        await pg.click('button[type=submit]')
        await pg.click('[data-a=welcomeGo]')
        await pg.evaluate("U.tw=0;U.ti=1;U.screen='theory';render()")
        await pg.evaluate("U.screen='map';render()")
        await b.close()
    print('erreurs JS :', errs or 'aucune')
    sys.exit(1 if errs else 0)
asyncio.run(main())
