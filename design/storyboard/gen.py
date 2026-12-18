import json, os, datetime
C = json.load(open('capy.json'))
ROOT = 'canvas/project'
os.makedirs(ROOT, exist_ok=True)

# ---- tokens (direction « Onsen ») ----
BG = '#0c2826'      # eau profonde
PANEL = '#123634'   # bassin
PANEL2 = '#18433f'
LINE = '#24524d'
INK = '#eef4ef'     # vapeur
MUTED = '#9ebdb5'
YUZU = '#ffab2e'
YUZU_INK = '#2a1600'
MINT = '#86e0b4'
CORAL = '#ff8f73'
DISP = "'Dela Gothic One', 'Arial Black', sans-serif"
BODY = "'Atkinson Hyperlegible', 'Segoe UI', sans-serif"
MATH = "'STIX Two Text', 'Times New Roman', serif"
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&amp;family=Dela+Gothic+One&amp;family=STIX+Two+Text:ital,wght@1,500&amp;display=swap">'

def ic(path, size=24, color='currentColor', sw=2, label=None):
    a = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg {a} width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" style="flex: none">{path}</svg>'
I = dict(
  close='<path d="M6 6l12 12M18 6L6 18"/>',
  flame='<path d="M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-3 2-4.2 2-6.5 2 1 3 2.5 3 4.5 1-2 1-5.5 0-8.5z"/>',
  gem='<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M12 20 9 9l3-5 3 5-3 11"/>',
  heart='<path d="M12 20s-7.5-4.6-9-9.2C1.9 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.4 2.9 4.3 6.3-1.5 4.6-9 9.2-9 9.2z"/>',
  map='<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
  timer='<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.5h5M18.5 6.5l1.5-1.5"/>',
  trophy='<path d="M8 4h8v5.5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3.5 3.5 0 0 0 4 4.2M16 6h3.5a3.5 3.5 0 0 1-4 4.2M12 13.5V17M8 21h8M9.5 17h5"/>',
  user='<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6.5 8-6.5s7 2.5 8 6.5"/>',
  bath='<path d="M3 12h18v2.5a5.5 5.5 0 0 1-5.5 5.5h-7A5.5 5.5 0 0 1 3 14.5z"/><path d="M6 12V6.5a2.5 2.5 0 0 1 5 0M14.5 3.5c-1 1.2 1 2.3 0 3.5M18 3.5c-1 1.2 1 2.3 0 3.5"/>',
  book='<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M8 7.5h8"/>',
  check='<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  cross='<path d="M7 7l10 10M17 7 7 17"/>',
  lock='<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  back='<path d="M15 5l-7 7 7 7"/>',
  next='<path d="M9 5l7 7-7 7"/>',
  crown='<path d="M4 18h16l-1.5-10-4.5 4-2-6-2 6-4.5-4z"/>',
  bolt='<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  swords='<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3"/>',
  star='<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  bulb='<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  warn='<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.5"/>',
  copy='<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  backspace='<path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/>',
)
def x(v='x'): return f'<i style="font-family: {MATH}; font-style: italic; font-weight: 500">{v}</i>'
X = x(); X2 = x() + '<sup style="font-size: 0.62em">2</sup>'
M = '−'
def frac(n, d): return f'<span style="display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.9em; line-height: 1.2"><span>{n}</span><span style="border-top: 2px solid currentColor">{d}</span></span>'

def page(title, body, w=390, h=844, props='{}'):
    pv = json.dumps({"$preview": {"width": w, "height": h}, **json.loads(props)}, ensure_ascii=False).replace("'", "&#39;")
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
body{{margin:0}}
a{{color:{YUZU}}}a:hover{{color:#ffc76b}}
</style>
</helmet>
<div style="width: {w}px; height: {h}px; box-sizing: border-box; overflow: hidden; position: relative; display: flex; flex-direction: column; background: {BG}; color: {INK}; font-family: {BODY}; font-size: 16px">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{pv}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''

def topbar():
    return f'''<header style="display: flex; align-items: center; gap: 12px; padding: 14px 18px 12px">
  <a href="Capy.dc.html" aria-label="Mon capybara" style="width: 46px; height: 46px; border-radius: 50%; background: {PANEL2}; overflow: hidden; display: block; flex: none">{C['avatar']}</a>
  <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px">
    <div style="display: flex; align-items: baseline; gap: 8px"><span style="font-family: {DISP}; font-size: 17px; color: {YUZU}">Niv. 3</span><span style="font-size: 14px; color: {MUTED}">Capybara · Bâtisseur</span></div>
    <div style="height: 6px; border-radius: 3px; background: {PANEL2}"><div style="width: 62%; height: 6px; border-radius: 3px; background: {YUZU}"></div></div>
  </div>
  <div style="display: flex; align-items: center; gap: 4px; font-weight: 700; color: {CORAL}">{ic(I['flame'],20,CORAL)}<span>4</span></div>
  <div style="display: flex; align-items: center; gap: 4px; font-weight: 700; color: {MINT}">{ic(I['gem'],20,MINT)}<span>85</span></div>
</header>'''

def nav(active):
    items = [('map','Carte','Main-Carte'),('timer','Chrono','Chrono'),('bath','Capy','Capy'),('user','Profil','Profil')]
    out = ''
    for icn, lab, target in items:
        on = lab == active
        col = YUZU if on else MUTED
        out += f'<a href="{target}.dc.html" style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 0 14px; color: {col}; text-decoration: none; font-size: 12px; font-weight: 700">{ic(I[icn],24,col)}<span>{lab}</span></a>'
    return f'<nav aria-label="Navigation" style="display: flex; border-top: 1px solid {LINE}; background: {BG}; margin-top: auto">{out}</nav>'

def btn(label, href='#', kind='primary', extra=''):
    if kind == 'primary':
        st = f'background: {YUZU}; color: {YUZU_INK}'
    elif kind == 'ghost':
        st = f'background: transparent; color: {INK}; box-shadow: inset 0 0 0 2px {LINE}'
    elif kind == 'mint':
        st = f'background: {MINT}; color: #0b2a1c'
    elif kind == 'coral':
        st = f'background: {CORAL}; color: #2e0c04'
    return f'<a href="{href}" style="display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 54px; border-radius: 27px; font-family: {DISP}; font-size: 16px; letter-spacing: 0.02em; text-decoration: none; {st}; {extra}">{label}</a>'

def lessonTop(pct, right=''):
    return f'''<div style="display: flex; align-items: center; gap: 14px; padding: 16px 18px 10px">
  <a href="Main-Carte.dc.html" aria-label="Quitter la leçon" style="width: 44px; height: 44px; display: grid; place-items: center; color: {MUTED}">{ic(I['close'],24,MUTED)}</a>
  <div style="flex: 1; height: 10px; border-radius: 5px; background: {PANEL2}"><div style="width: {pct}%; height: 10px; border-radius: 5px; background: {MINT}"></div></div>
  {right}
</div>'''

def tag(text, color=MUTED):
    return f'<div style="font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: {color}">{text}</div>'

def water(width, level_pct, label_big, label_small):
    # bain circulaire : niveau d'eau
    return f'''<div style="position: relative; width: {width}px; height: {width}px; border-radius: 50%; background: {PANEL2}; overflow: hidden; flex: none; box-shadow: inset 0 0 0 3px {LINE}">
  <div style="position: absolute; left: 0; right: 0; bottom: 0; height: {level_pct}%; background: #2f8f86"></div>
  <div style="position: absolute; left: 0; right: 0; bottom: calc({level_pct}% - 6px); height: 12px; border-radius: 50%; background: #3fa79c"></div>
  <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center"><span style="font-family: {DISP}; font-size: {int(width*0.22)}px; line-height: 1">{label_big}</span><span style="font-size: 12px; font-weight: 700; color: {INK}">{label_small}</span></div>
</div>'''

def capyBath(svg, w=240, water_h=46):
    return f'''<div style="position: relative; width: {w}px; margin: 0 auto">
  <div style="position: absolute; left: 50%; bottom: -4px; width: {int(w*1.15)}px; height: {int(w*0.5)}px; transform: translateX(-50%); border-radius: 50%; background: {PANEL2}"></div>
  <div style="position: relative">{svg}</div>
  <div style="position: absolute; left: 50%; bottom: -4px; width: {int(w*1.1)}px; height: {water_h}px; transform: translateX(-50%); border-radius: 0 0 {w}px {w}px / 0 0 {water_h}px {water_h}px; background: rgba(47,143,134,0.88)"></div>
  <div style="position: absolute; left: 50%; bottom: {water_h-12}px; width: {int(w*1.1)}px; height: 16px; transform: translateX(-50%); border-radius: 50%; background: rgba(63,167,156,0.92)"></div>
</div>'''

files = {}

# 1. Accueil
files['Main.dc.html'] = page('Accueil', f'''
<div style="flex: 1; display: flex; flex-direction: column; padding: 34px 26px 28px; gap: 22px">
  <div style="display: flex; flex-direction: column; gap: 2px">
    <div style="font-family: {DISP}; font-size: 54px; line-height: 0.95; letter-spacing: -0.01em">QUADRA</div>
    <div style="font-family: {DISP}; font-size: 54px; line-height: 0.95; color: {YUZU}">QUEST</div>
  </div>
  <p style="margin: 0; font-size: 19px; line-height: 1.45; max-width: 30ch">Huit bassins à traverser. Un capybara qui grandit avec toi. Et les équations du second degré, enfin claires.</p>
  <div style="margin: 6px 0 10px">{capyBath(C['baby'], 230, 40)}</div>
  <div style="display: flex; flex-direction: column; gap: 8px; margin-top: auto">
    <label for="pseudo" style="font-weight: 700; font-size: 15px">Ton pseudo</label>
    <input id="pseudo" value="Capybara" style="height: 54px; border-radius: 14px; border: 2px solid {LINE}; background: {PANEL}; color: {INK}; font: 700 18px {BODY}; padding: 0 16px; box-sizing: border-box">
  </div>
  {btn('Entrer dans le bain', 'Main-Carte.dc.html')}
</div>''')

# 2. Carte
def world_row(n, name, sub, state, steps=None):
    num_col = {'done': MINT, 'current': YUZU, 'locked': '#4d6f6a'}[state]
    op = '0.5' if state == 'locked' else '1'
    status = ''
    if state == 'done':
        status = f'<span style="display: flex; align-items: center; gap: 4px; color: {MINT}; font-size: 13px; font-weight: 700">{ic(I["crown"],16,MINT)}Boss vaincu</span>'
    elif state == 'locked':
        status = f'<span style="display: flex; align-items: center; gap: 4px; color: {MUTED}; font-size: 13px; font-weight: 700">{ic(I["lock"],16,MUTED)}Verrouillé</span>'
    inner = f'''<div style="display: flex; gap: 14px; align-items: flex-start">
      <div style="font-family: {DISP}; font-size: 34px; line-height: 1; color: {num_col}; width: 52px; flex: none">{n:02d}</div>
      <div style="flex: 1; display: flex; flex-direction: column; gap: 3px"><div style="font-family: {DISP}; font-size: 17px; line-height: 1.15">{name}</div><div style="font-size: 14px; color: {MUTED}">{sub}</div>{status}</div>
    </div>'''
    if state == 'current':
        inner += f'''<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 14px">
      <a href="Theorie.dc.html" style="min-height: 64px; border-radius: 14px; background: {PANEL2}; color: {INK}; text-decoration: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 700">{ic(I['book'],22,MINT)}Théorie<span style="color: {MINT}; font-size: 12px">lue</span></a>
      <a href="QCM.dc.html" style="min-height: 64px; border-radius: 14px; background: {YUZU}; color: {YUZU_INK}; text-decoration: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 700">{ic(I['swords'],22,YUZU_INK)}S'entraîner<span style="font-size: 12px">2 étoiles sur 3</span></a>
      <a href="Boss.dc.html" style="min-height: 64px; border-radius: 14px; background: {PANEL2}; color: {INK}; text-decoration: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 700">{ic(I['crown'],22,CORAL)}Boss<span style="color: {MUTED}; font-size: 12px">10 questions</span></a>
    </div>'''
    bg = PANEL if state == 'current' else 'transparent'
    border = f'box-shadow: inset 0 0 0 2px {YUZU}' if state == 'current' else ''
    return f'<section style="padding: 16px; border-radius: 18px; background: {bg}; opacity: {op}; {border}">{inner}</section>'

files['Main-Carte.dc.html'] = page('Carte des mondes', f'''
{topbar()}
<div style="flex: 1; overflow: hidden; display: flex; flex-direction: column; gap: 6px; padding: 4px 16px 0">
  <section style="display: flex; gap: 16px; align-items: center; padding: 14px 16px; border-radius: 18px; background: {PANEL}">
    {water(78, 60, '18', 'sur 30 XP')}
    <div style="display: flex; flex-direction: column; gap: 6px"><div style="font-family: {DISP}; font-size: 18px">Bain du jour</div><div style="font-size: 15px; color: {MUTED}; line-height: 1.4">Encore 12 XP pour remplir ton bain et garder ta série de 4 jours.</div></div>
  </section>
  <a href="QCM.dc.html" style="display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 14px; color: {INK}; text-decoration: none; box-shadow: inset 0 0 0 2px {LINE}; font-weight: 700; font-size: 15px">{ic(I['bulb'],20,YUZU)}<span style="flex: 1">Réviser mes 3 erreurs</span>{ic(I['next'],18,MUTED)}</a>
  {world_row(1,'Camp de base','Les rappels indispensables','done')}
  {world_row(2,'Forêt des coefficients','Reconnaître a, b et c','done')}
  {world_row(3,'Grottes incomplètes','Quand il manque un terme','current')}
  {world_row(4,'Pont du produit nul','La règle A · B = 0','locked')}
  {world_row(5,'Mine du Δ','Le détecteur de solutions','locked')}
</div>
{nav('Carte')}''')

# 3. Théorie
def step(n, html):
    return f'<div style="display: flex; gap: 14px; align-items: baseline"><span style="font-family: {DISP}; font-size: 20px; color: {YUZU}; width: 22px; flex: none">{n}</span><span style="font-size: 21px; line-height: 1.5">{html}</span></div>'
files['Theorie.dc.html'] = page('Théorie', f'''
<div style="display: flex; align-items: center; gap: 14px; padding: 16px 18px 10px">
  <a href="Main-Carte.dc.html" aria-label="Fermer la théorie" style="width: 44px; height: 44px; display: grid; place-items: center">{ic(I['close'],24,MUTED)}</a>
  <div style="flex: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"><div style="height: 6px; border-radius: 3px; background: {YUZU}"></div><div style="height: 6px; border-radius: 3px; background: {YUZU}"></div><div style="height: 6px; border-radius: 3px; background: {PANEL2}"></div></div>
</div>
<div style="flex: 1; display: flex; flex-direction: column; gap: 18px; padding: 10px 24px 0">
  {tag('03 · Grottes incomplètes · Théorie 2/3')}
  <h1 style="margin: 0; font-family: {DISP}; font-weight: 400; font-size: 30px; line-height: 1.1">Il manque b ?<br>Isole {X2}.</h1>
  <p style="margin: 0; font-size: 17px; line-height: 1.55; color: {MUTED}">Quand il n'y a pas de terme en {X}, pas besoin de formule. Quatre coups suffisent.</p>
  <div style="display: flex; flex-direction: column; gap: 14px; padding: 18px; border-radius: 18px; background: {PANEL}">
    {step(1, f'2{X2} {M} 18 = 0')}
    {step(2, f'2{X2} = 18')}
    {step(3, f'{X2} = 9')}
    {step(4, f'{X} = 3 ou {X} = {M}3')}
  </div>
  <div style="display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border-radius: 18px; background: #3a1f17">
    <div style="display: flex; align-items: center; gap: 8px; font-family: {DISP}; font-size: 15px; color: {CORAL}">{ic(I['warn'],20,CORAL)}Piège</div>
    <div style="font-size: 16px; line-height: 1.5">N'oublie pas la solution négative : ({M}3)<sup style="font-size: 0.62em">2</sup> = 9 aussi.</div>
  </div>
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding: 18px 20px 26px">
  {btn('Retour', 'Main-Carte.dc.html', 'ghost')}
  {btn('Suivant', 'QCM.dc.html')}
</div>''')

# 4. QCM
def choice(letter, text, state=''):
    if state == 'sel':
        st = f'box-shadow: inset 0 0 0 3px {YUZU}; background: #2b3a22'
        kc = f'background: {YUZU}; color: {YUZU_INK}'
    else:
        st = f'box-shadow: inset 0 0 0 2px {LINE}; background: {PANEL}'
        kc = f'background: {PANEL2}; color: {MUTED}'
    return f'<button type="button" style="display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 0 18px; border: 0; border-radius: 16px; color: {INK}; font: 700 18px {BODY}; text-align: left; {st}"><span style="width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-size: 15px; {kc}">{letter}</span>{text}</button>'
files['QCM.dc.html'] = page('Question à choix', f'''
{lessonTop(45, f'<span style="font-family: {DISP}; font-size: 17px; color: {YUZU}">x4</span>')}
<div style="flex: 1; display: flex; flex-direction: column; gap: 20px; padding: 14px 22px 0">
  {tag('05 · Mine du Δ')}
  <div style="font-size: 21px; line-height: 1.45; font-weight: 700">Combien de solutions a cette équation ?</div>
  <div style="padding: 28px 10px; border-radius: 18px; background: {PANEL}; text-align: center; font-size: 34px; letter-spacing: 0.01em">2{X2} {M} 3{X} {M} 5 = 0</div>
  <div style="display: flex; flex-direction: column; gap: 10px">
    {choice('A','Deux solutions','sel')}
    {choice('B','Une seule solution')}
    {choice('C','Aucune solution')}
  </div>
</div>
<div style="padding: 18px 20px 26px">{btn('Vérifier', 'Correction.dc.html')}</div>''')

# 5. Saisie
keys = ['7','8','9','⌫','4','5','6',M,'1','2','3','/','0',',',';','∅']
kp = ''
for k in keys:
    lab = ic(I['backspace'],24,INK,2,'Effacer') if k == '⌫' else k
    col = YUZU if k in [M,'/',',',';','∅'] else INK
    kp += f'<button type="button" style="height: 56px; border: 0; border-radius: 14px; background: {PANEL}; color: {col}; font: 700 22px {BODY}; display: grid; place-items: center">{lab}</button>'
files['Saisie.dc.html'] = page('Question à saisir', f'''
{lessonTop(60)}
<div style="flex: 1; display: flex; flex-direction: column; gap: 16px; padding: 14px 22px 0">
  {tag('06 · Circuit de la formule')}
  <div style="font-size: 21px; line-height: 1.45; font-weight: 700">Résous :</div>
  <div style="text-align: center; font-size: 34px">{X2} {M} {X} {M} 6 = 0</div>
  <div style="min-height: 72px; border-radius: 18px; box-shadow: inset 0 0 0 2px {YUZU}; display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 700">S = {{ 3 ; {M}2<span style="width: 3px; height: 32px; background: {YUZU}; margin-left: 3px"></span> }}</div>
  <div style="font-size: 14px; color: {MUTED}; text-align: center">« ; » sépare les solutions · ∅ si aucune</div>
  <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: auto">{kp}</div>
</div>
<div style="padding: 16px 20px 26px">{btn('Vérifier', 'Correction.dc.html')}</div>''')

# 6. Correction
chip = lambda t, c: f'<span style="padding: 3px 10px; border-radius: 999px; background: {c}; color: #10201d; font-weight: 700; font-size: 15px">{t}</span>'
files['Correction.dc.html'] = page('Correction', f'''
{lessonTop(60)}
<div style="display: flex; flex-direction: column; gap: 12px; padding: 14px 22px 0; opacity: 0.55">
  {tag('06 · Circuit de la formule')}
  <div style="text-align: center; font-size: 30px">{X2} {M} {X} {M} 6 = 0</div>
  <div style="min-height: 60px; border-radius: 18px; box-shadow: inset 0 0 0 2px {CORAL}; display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 26px; font-weight: 700">{ic(I['cross'],22,CORAL)}S = {{ 3 ; 2 }}</div>
</div>
<section aria-label="Correction" style="margin-top: auto; display: flex; flex-direction: column; gap: 14px; padding: 22px 22px 26px; border-radius: 28px 28px 0 0; background: #3a1f17">
  <div style="font-family: {DISP}; font-size: 24px; color: {CORAL}">Presque !</div>
  <div style="font-size: 17px">Bonne réponse : <b>S = {{ {M}2 ; 3 }}</b></div>
  <div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 16px; background: rgba(0,0,0,0.25); font-size: 17px; line-height: 1.55">
    <div style="display: flex; gap: 6px; flex-wrap: wrap">{chip('a = 1','#ffb86b')}{chip(f'b = {M}1','#7fd0ff')}{chip(f'c = {M}6','#c9a8ff')}</div>
    <div>Δ = ({M}1)<sup style="font-size: 0.62em">2</sup> {M} 4 · 1 · ({M}6) = 1 + 24 = <b>25</b></div>
    <div>{X}<sub>1</sub> = {frac('1 + 5','2')} = <b>3</b> &nbsp; {X}<sub>2</sub> = {frac(f'1 {M} 5','2')} = <b>{M}2</b></div>
    <div style="color: #ffd2c4">Ton erreur : le signe de {X}<sub>2</sub>. 1 {M} 5 donne {M}4, pas 4.</div>
  </div>
  <div style="display: flex; align-items: center; gap: 8px; font-size: 14px; color: #ffd2c4">{ic(I['bulb'],18,'#ffd2c4')}Ce type de question reviendra à la fin, avec d'autres nombres.</div>
  {btn("J'ai compris", 'Resultat.dc.html', 'coral')}
</section>''')

# 7. Résultat
def star(on):
    c = YUZU if on else PANEL2
    return f'<svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="{c}" stroke="{c}" stroke-width="1.5" stroke-linejoin="round">{I["star"]}</svg>'
files['Resultat.dc.html'] = page('Fin de leçon', f'''
<div style="flex: 1; display: flex; flex-direction: column; gap: 18px; padding: 30px 24px 26px">
  <div style="display: flex; justify-content: center; gap: 6px">{star(1)}{star(1)}{star(0)}</div>
  <h1 style="margin: 0; text-align: center; font-family: {DISP}; font-weight: 400; font-size: 32px; line-height: 1.05">Leçon<br>terminée</h1>
  <div style="margin: 0 0 6px">{capyBath(C['young'], 190, 34)}</div>
  <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); text-align: center">
    <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: {DISP}; font-size: 28px; color: {YUZU}">+40</span><span style="font-size: 13px; color: {MUTED}; font-weight: 700">XP</span></div>
    <div style="display: flex; flex-direction: column; gap: 2px; border-left: 1px solid {LINE}; border-right: 1px solid {LINE}"><span style="font-family: {DISP}; font-size: 28px">88 %</span><span style="font-size: 13px; color: {MUTED}; font-weight: 700">du premier coup</span></div>
    <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: {DISP}; font-size: 28px; color: {MINT}">+5</span><span style="font-size: 13px; color: {MUTED}; font-weight: 700">diamants</span></div>
  </div>
  <section style="display: flex; flex-direction: column; gap: 8px; padding: 18px; border-radius: 18px; background: {PANEL}">
    <div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-family: {DISP}; font-size: 15px; color: {YUZU}">Le savais-tu ?</span><span style="font-size: 12px; font-weight: 700; color: {MUTED}">Capydex 4/22</span></div>
    <div style="font-weight: 700; font-size: 17px">Périscope intégré</div>
    <p style="margin: 0; font-size: 15px; line-height: 1.55; color: #d6e6e0">Ses yeux, ses oreilles et ses narines sont tout en haut de la tête : il voit et respire en restant presque entièrement sous l'eau.</p>
  </section>
  <div style="margin-top: auto">{btn('Continuer', 'Main-Carte.dc.html')}</div>
</div>''')

# 8. Boss
hearts = ''.join(f'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="{CORAL if i<2 else "none"}" stroke="{CORAL}" stroke-width="2">{I["heart"]}</svg>' for i in range(3))
files['Boss.dc.html'] = page('Boss', f'''
<div style="background: #2a1512; display: flex; flex-direction: column">
  <div style="display: flex; align-items: center; gap: 14px; padding: 16px 18px 6px">
    <a href="Main-Carte.dc.html" aria-label="Abandonner le boss" style="width: 44px; height: 44px; display: grid; place-items: center">{ic(I['close'],24,'#d9a99c')}</a>
    <div style="flex: 1; height: 10px; border-radius: 5px; background: #4a2620"><div style="width: 50%; height: 10px; border-radius: 5px; background: {CORAL}"></div></div>
    <div style="display: flex; gap: 2px" role="img" aria-label="2 vies sur 3">{hearts}</div>
  </div>
  <div style="padding: 6px 22px 18px; display: flex; flex-direction: column; gap: 2px">
    <div style="font-family: {DISP}; font-size: 44px; line-height: 1; color: {CORAL}">BOSS</div>
    <div style="font-size: 14px; font-weight: 700; color: #d9a99c">Pont du produit nul · question 6 sur 10</div>
  </div>
</div>
<div style="flex: 1; display: flex; flex-direction: column; gap: 18px; padding: 22px 22px 0">
  <div style="font-size: 21px; line-height: 1.45; font-weight: 700">Résous :</div>
  <div style="padding: 26px 10px; border-radius: 18px; background: {PANEL}; text-align: center; font-size: 32px">(2{X} {M} 6)({X} + 1) = 0</div>
  <div style="display: flex; flex-direction: column; gap: 10px">
    {choice('A', f'S = {{ 6 ; {M}1 }}')}
    {choice('B', f'S = {{ 3 ; {M}1 }}','sel')}
    {choice('C', f'S = {{ {M}3 ; 1 }}')}
  </div>
  <p style="margin: 0; font-size: 14px; color: {MUTED}; line-height: 1.5">Pas de seconde chance sur une question ratée. Bats le boss pour débloquer le monde 5 et rapprocher ton capybara de sa prochaine évolution.</p>
</div>
<div style="padding: 18px 20px 26px">{btn('Vérifier', 'Resultat.dc.html', 'coral')}</div>''')

# 9. Chrono
ring_r = 70; circ = 2*3.14159*ring_r
files['Chrono.dc.html'] = page('Défi chrono', f'''
{lessonTop(0, '')}
<div style="flex: 1; display: flex; flex-direction: column; gap: 18px; padding: 0 22px">
  <div style="display: flex; align-items: center; justify-content: space-between">
    <div style="position: relative; width: 168px; height: 168px">
      <svg aria-hidden="true" width="168" height="168" viewBox="0 0 168 168"><circle cx="84" cy="84" r="{ring_r}" fill="none" stroke="{PANEL2}" stroke-width="12"/><circle cx="84" cy="84" r="{ring_r}" fill="none" stroke="{YUZU}" stroke-width="12" stroke-linecap="round" stroke-dasharray="{circ*0.52:.1f} {circ:.1f}" transform="rotate(-90 84 84)"/></svg>
      <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center"><span style="font-family: {DISP}; font-size: 46px; line-height: 1">47</span><span style="font-size: 13px; font-weight: 700; color: {MUTED}">secondes</span></div>
    </div>
    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px">
      <div style="display: flex; flex-direction: column; align-items: flex-end"><span style="font-family: {DISP}; font-size: 40px; line-height: 1; color: {MINT}">12</span><span style="font-size: 13px; font-weight: 700; color: {MUTED}">bonnes réponses</span></div>
      <div style="display: flex; gap: 2px" role="img" aria-label="2 vies sur 3">{hearts}</div>
      <span style="font-size: 13px; font-weight: 700; color: {MUTED}">Record : 15</span>
    </div>
  </div>
  <div style="font-size: 19px; font-weight: 700; line-height: 1.45">Calcule Δ pour <span style="white-space: nowrap">{X2} + 4{X} + 4 = 0</span></div>
  <div style="min-height: 64px; border-radius: 18px; box-shadow: inset 0 0 0 2px {MINT}; background: #163f33; display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 28px; font-weight: 700">{ic(I['check'],24,MINT)}0<span style="font-size: 15px; color: {MINT}">+2 s</span></div>
  <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: auto; opacity: 0.6">{kp}</div>
</div>
<div style="height: 26px"></div>''')

# 10. Capy
def acc_item(key, name, price, state):
    if state == 'eq':
        st = f'box-shadow: inset 0 0 0 3px {YUZU}; background: {PANEL}'; lab = f'<span style="color: {YUZU}">Équipé</span>'
    elif state == 'own':
        st = f'box-shadow: inset 0 0 0 2px {LINE}; background: {PANEL}'; lab = 'Équiper'
    elif state == 'lock':
        st = f'box-shadow: inset 0 0 0 2px {LINE}; background: transparent; opacity: 0.6'; lab = f'<span style="display: flex; align-items: center; gap: 4px">{ic(I["lock"],14,MUTED)}8 boss</span>'
    else:
        st = f'box-shadow: inset 0 0 0 2px {LINE}; background: {PANEL}'; lab = f'<span style="display: flex; align-items: center; gap: 4px; color: {MINT}">{ic(I["gem"],14,MINT)}{price}</span>'
    return f'<button type="button" style="border: 0; border-radius: 16px; padding: 10px 6px 12px; display: flex; flex-direction: column; align-items: center; gap: 6px; color: {INK}; font: 700 13px {BODY}; {st}"><span style="width: 70px; height: 70px; border-radius: 50%; overflow: hidden; background: {PANEL2}; display: block">{C["h_"+key]}</span><span>{name}</span><span style="font-size: 12px; color: {MUTED}">{lab}</span></button>'
evo = ''
labels = ['Bébé','Jeune','Adulte','Légende']
for i in range(4):
    on = i <= 1
    evo += f'<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; width: 70px"><span style="width: 60px; display: block; {"" if on else "filter: brightness(0); opacity: 0.35"}">{C["st"+str(i)]}</span><span style="font-size: 12px; font-weight: 700; color: {INK if on else MUTED}">{labels[i]}</span></div>'
files['Capy.dc.html'] = page('Mon capybara', f'''
{topbar()}
<div style="flex: 1; overflow: hidden; display: flex; flex-direction: column; gap: 16px; padding: 6px 18px 0">
  <section style="display: flex; flex-direction: column; gap: 10px; padding: 18px 16px 16px; border-radius: 22px; background: {PANEL}">
    {capyBath(C['adult'], 200, 38)}
    <div style="text-align: center; display: flex; flex-direction: column; gap: 2px; margin-top: 4px"><span style="font-family: {DISP}; font-size: 22px">Capybara</span><span style="font-size: 14px; color: {MUTED}">Jeune capybara · prochaine évolution à 5 boss</span></div>
    <div style="display: flex; justify-content: space-between; align-items: flex-end; padding: 4px 4px 0">{evo}</div>
    <div style="height: 6px; border-radius: 3px; background: {PANEL2}"><div style="width: 38%; height: 6px; border-radius: 3px; background: {YUZU}"></div></div>
  </section>
  <div style="display: flex; align-items: center; justify-content: space-between"><h2 style="margin: 0; font-family: {DISP}; font-weight: 400; font-size: 20px">Garde-robe</h2><a href="Capydex.dc.html" style="font-weight: 700; font-size: 15px">Capydex 7/22</a></div>
  <div role="tablist" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; padding: 4px; border-radius: 999px; background: {PANEL}">
    <button type="button" role="tab" aria-selected="true" style="min-height: 44px; border: 0; border-radius: 999px; background: {YUZU}; color: {YUZU_INK}; font: 700 14px {BODY}">Tête</button>
    <button type="button" role="tab" style="min-height: 44px; border: 0; border-radius: 999px; background: transparent; color: {MUTED}; font: 700 14px {BODY}">Yeux</button>
    <button type="button" role="tab" style="min-height: 44px; border: 0; border-radius: 999px; background: transparent; color: {MUTED}; font: 700 14px {BODY}">Cou</button>
    <button type="button" role="tab" style="min-height: 44px; border: 0; border-radius: 999px; background: transparent; color: {MUTED}; font: 700 14px {BODY}">Dos</button>
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
    {acc_item('yuzu','Yuzu',0,'own')}{acc_item('gamer','Casque gamer',30,'eq')}{acc_item('pilote','Pilote',40,'buy')}
    {acc_item('mineur','Mineur',30,'buy')}{acc_item('explo','Explorateur',30,'buy')}{acc_item('couronne','Couronne',0,'lock')}
  </div>
</div>
{nav('Capy')}''')

# 11. Capydex
facts = ['Le bain au yuzu','Le plus grand rongeur du monde','Champion d’apnée','Périscope intégré','Pieds de nageur','Des dents qui ne s’arrêtent jamais','Le petit-déjeuner… spécial']
rows = ''
for i, f in enumerate(facts):
    if i == 2:
        rows += f'''<div style="display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: 16px; background: {PANEL}; box-shadow: inset 0 0 0 2px {YUZU}">
      <div style="display: flex; gap: 14px; align-items: baseline"><span style="font-family: {DISP}; font-size: 18px; color: {YUZU}; width: 28px">{i+1:02d}</span><span style="font-weight: 700; font-size: 17px">{f}</span></div>
      <p style="margin: 0 0 0 42px; font-size: 15px; line-height: 1.55; color: #d6e6e0">Un capybara peut rester jusqu'à 5 minutes sous l'eau. Quand un danger approche, il plonge et attend que ça passe.</p></div>'''
    else:
        rows += f'<button type="button" style="display: flex; gap: 14px; align-items: center; min-height: 52px; padding: 0 16px; border: 0; border-radius: 14px; background: transparent; color: {INK}; font: 700 16px {BODY}; text-align: left; box-shadow: inset 0 -1px 0 {LINE}"><span style="font-family: {DISP}; font-size: 18px; color: {YUZU}; width: 28px">{i+1:02d}</span><span style="flex: 1">{f}</span>{ic(I["next"],18,MUTED)}</button>'
for i in range(7, 11):
    rows += f'<div style="display: flex; gap: 14px; align-items: center; min-height: 52px; padding: 0 16px; color: {MUTED}; font-weight: 700; box-shadow: inset 0 -1px 0 {LINE}"><span style="font-family: {DISP}; font-size: 18px; width: 28px; color: #4d6f6a">{i+1:02d}</span><span style="flex: 1">À découvrir</span>{ic(I["lock"],18,"#4d6f6a")}</div>'
files['Capydex.dc.html'] = page('Capydex', f'''
<div style="display: flex; align-items: center; gap: 10px; padding: 16px 14px 6px">
  <a href="Capy.dc.html" aria-label="Retour" style="width: 44px; height: 44px; display: grid; place-items: center">{ic(I['back'],24,INK)}</a>
  <h1 style="margin: 0; font-family: {DISP}; font-weight: 400; font-size: 24px; flex: 1">Capydex</h1>
  <span style="font-family: {DISP}; font-size: 18px; color: {YUZU}; padding-right: 8px">7 / 22</span>
</div>
<p style="margin: 0; padding: 0 22px 14px; font-size: 15px; line-height: 1.5; color: {MUTED}">Une anecdote se débloque quand tu montes de niveau, remplis ton bain du jour ou bats un boss.</p>
<div style="flex: 1; overflow: hidden; display: flex; flex-direction: column; gap: 4px; padding: 0 14px">{rows}</div>
{nav('Capy')}''')

# 12. Profil & succès
def stat(v, l, c=INK):
    return f'<div style="display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 14px; background: {PANEL}"><span style="font-family: {DISP}; font-size: 24px; color: {c}">{v}</span><span style="font-size: 13px; color: {MUTED}; font-weight: 700">{l}</span></div>'
def seg(opts, on):
    b = ''.join(f'<button type="button" style="min-width: 48px; min-height: 44px; border: 0; border-radius: 999px; padding: 0 12px; font: 700 15px {BODY}; {"background: "+YUZU+"; color: "+YUZU_INK if o==on else "background: transparent; color: "+MUTED}">{o}</button>' for o in opts)
    return f'<div style="display: flex; gap: 4px; padding: 3px; border-radius: 999px; background: {PANEL2}">{b}</div>'
def setting(t, s, ctrl):
    return f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 0; box-shadow: inset 0 -1px 0 {LINE}"><div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 700">{t}</span><span style="font-size: 13px; color: {MUTED}">{s}</span></div>{ctrl}</div>'
ach = ''
for icn, name, on in [('bolt','Combo x5',1),('flame','En feu · 3 jours',1),('crown','Explorateur · 3 boss',0),('timer','Pilote · 10 au chrono',0)]:
    c = YUZU if on else '#4d6f6a'
    ach += f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; font-size: 12px; font-weight: 700; color: {INK if on else MUTED}"><span style="width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; background: {PANEL2 if on else "transparent"}; box-shadow: inset 0 0 0 2px {c}">{ic(I[icn],24,c)}</span>{name}</div>'
files['Profil.dc.html'] = page('Profil et succès', f'''
{topbar()}
<div style="flex: 1; overflow: hidden; display: flex; flex-direction: column; gap: 16px; padding: 6px 18px 0">
  <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">{stat('640','XP au total',YUZU)}{stat('82 %','réussite')}{stat('2/8','boss vaincus',CORAL)}</div>
  <section style="display: flex; flex-direction: column; gap: 12px">
    <div style="display: flex; justify-content: space-between; align-items: baseline"><h2 style="margin: 0; font-family: {DISP}; font-weight: 400; font-size: 20px">Succès</h2><span style="font-weight: 700; color: {MUTED}">6 / 14</span></div>
    <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{ach}</div>
  </section>
  <section style="display: flex; flex-direction: column">
    <h2 style="margin: 0 0 4px; font-family: {DISP}; font-weight: 400; font-size: 20px">Réglages</h2>
    {setting('Notation', 'Le symbole de ton prof', seg(['Δ','ρ'],'Δ'))}
    {setting('Sons', 'Bruitages courts', seg(['Oui','Non'],'Oui'))}
    {setting('Mode libre', 'Tous les mondes ouverts', seg(['Oui','Non'],'Non'))}
    {setting('Sauvegarde', 'Copie ton code dans une note', f'<button type="button" aria-label="Copier le code de sauvegarde" style="width: 44px; height: 44px; border: 0; border-radius: 50%; background: {PANEL2}; display: grid; place-items: center">{ic(I["copy"],20,INK)}</button>')}
  </section>
</div>
{nav('Profil')}''')

for name, html in files.items():
    open(os.path.join(ROOT, name), 'w', encoding='utf8').write(html)

# ---- index ----
W, H, GX = 390, 844, 80
rows = [
  ('r1', 'Entrer et choisir', ['Main.dc.html','Main-Carte.dc.html','Theorie.dc.html']),
  ('r2', 'Jouer une leçon', ['QCM.dc.html','Saisie.dc.html','Correction.dc.html','Resultat.dc.html']),
  ('r3', 'Les défis', ['Boss.dc.html','Chrono.dc.html']),
  ('r4', 'Le compagnon et le profil', ['Capy.dc.html','Capydex.dc.html','Profil.dc.html']),
]
titles = {'Main.dc.html':'1 · Accueil','Main-Carte.dc.html':'2 · Carte des bassins','Theorie.dc.html':'3 · Théorie',
 'QCM.dc.html':'4 · Question à choix','Saisie.dc.html':'5 · Question à saisir','Correction.dc.html':'6 · Correction','Resultat.dc.html':'7 · Fin de leçon',
 'Boss.dc.html':'8 · Boss','Chrono.dc.html':'9 · Défi chrono','Capy.dc.html':'10 · Mon capybara','Capydex.dc.html':'11 · Capydex','Profil.dc.html':'12 · Profil et succès'}
notes_txt = {
 'Main.dc.html':"Premier lancement uniquement. Le bébé capybara au yuzu est dans son bain : le thème « onsen » est posé dès la première seconde. Valider ouvre l’anecdote du yuzu (fenêtre), puis la carte.",
 'Main-Carte.dc.html':"Écran d’accueil quotidien. L’objectif du jour devient un bain qui se remplit (XP). Les mondes sont une liste numérotée lisible, pas un chemin de nœuds : seul le monde en cours est déplié avec ses 3 actions. Le bouton Révision apparaît s’il y a des erreurs.",
 'Theorie.dc.html':"2 à 4 pages par monde. Un titre court, un exemple résolu étape par étape, un seul « Piège » par page. Les maths sont en grand, en police mathématique. Le labo à curseurs (paraboles) garde ce même cadre.",
 'QCM.dc.html':"L’équation est isolée en grand au centre : c’est elle le sujet. Combo affiché à droite de la barre (dès 3 bonnes réponses). Clavier physique : touches 1-3 + Entrée sur PC.",
 'Saisie.dc.html':"Pavé numérique intégré (plus de clavier du téléphone). La réponse se construit dans un cadre unique, au format du cours : S = { … }.",
 'Correction.dc.html':"En cas d’erreur, un panneau monte du bas : bonne réponse, correction pas à pas avec a, b, c en couleur, puis une ligne qui nomme l’erreur probable. En cas de bonne réponse : même panneau en vert menthe, correction repliée.",
 'Resultat.dc.html':"Étoiles, capybara au bain, trois chiffres sur une ligne, puis l’anecdote débloquée (si niveau, bain du jour ou boss). Confettis réservés aux vraies victoires.",
 'Boss.dc.html':"Même gabarit qu’une leçon, mais bandeau corail « BOSS », 3 vies, pas de seconde chance. Victoire : fenêtre d’évolution du capybara si un palier est atteint.",
 'Chrono.dc.html':"90 secondes, +2 s par bonne réponse, 3 vies. Le temps est un anneau qui se vide. Retour immédiat dans le cadre de réponse, sans panneau ; les corrections sont listées à la fin.",
 'Capy.dc.html':"Remplace la boutique. Le capybara en grand, sa frise d’évolution (Bébé → Légende, liée aux boss), puis la garde-robe par emplacement en onglets. Chaque accessoire est montré porté.",
 'Capydex.dc.html':"Les 22 anecdotes numérotées. Une seule ouverte à la fois. Les verrouillées restent visibles pour donner envie de collectionner.",
 'Profil.dc.html':"Fusion de Succès et Profil : la barre du bas passe de 5 à 4 onglets. Chiffres clés, succès en médaillons, réglages en lignes simples, sauvegarde en un geste.",
}
boards, order, notes = {}, [], {}
y = 0
for rid, rtitle, items in rows:
    notes[rid] = {"x": 0, "y": y - 260, "text": rtitle, "kind": "title1", "maxW": len(items)*W + (len(items)-1)*GX}
    for i, f in enumerate(items):
        bx = i*(W+GX)
        boards[f] = {"x": bx, "y": y, "w": W, "h": H, "title": titles[f], "radius": 36}
        order.append(f)
        notes['n_'+f.replace('.dc.html','').replace('-','_')] = {"x": bx, "y": y + H + 40, "text": notes_txt[f], "w": W, "fill": "teal"}
    y += H + 40 + 300 + 120 + 260
idx = {"v":3,"createdOnFiles":{"v":1,"at":datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')},"title":"Quadra Quest — Storyboard",
 "launch":{"view":"canvas"},"pages":[],"boards":boards,"order":order,"notes":notes,"designSystems":[]}
json.dump(idx, open(os.path.join(ROOT,'canvas.json'),'w',encoding='utf8'), ensure_ascii=False, indent=1)
print(len(files), 'artboards')
