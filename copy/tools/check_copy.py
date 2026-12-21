# Self-check for copy/pages: title/meta lengths, unique primary terms, banned words, primary term placement.
import re,sys,pathlib
d=pathlib.Path(sys.argv[1]); prim={}; bad=0
# verify-register.md (client 2026-12-01): every inline register ID in a page must have a row there
REG=set(re.findall(r'^\| ([A-Z]{1,2}-\d{2,3}) \|',(pathlib.Path(__file__).parent.parent/'verify-register.md').read_text(encoding='utf-8'),re.M))
# brand scope (docs/site-rules.md): counts come from data; brand-level pages name no state in their SEO fields
BRAND={'home.md','stays.md','our-story.md','our-team.md','contact.md','travel-trade.md','hotel-management.md'}
STATES=r'\b(kerala|india|tamil nadu|karnataka|goa|malaysia|johor|desaru|spain)\b'
BANNED=[r'\b(seven|nine)\b',r'\bluxur',r'world-class',r'responsible hospitality',r'book now',r'check availability',r'25\+',r'10k\+',r'4\.8/5']
for f in sorted(d.glob('*.md')):
    s=f.read_text(encoding='utf-8')
    def field(n):
        m=re.search(r'^\| '+n+r'[^|]*\| (.+?) \|$',s,re.M); return m.group(1).strip() if m else None
    t,m,p,h=field('Title tag'),field('Meta description'),field('Primary term'),field('H1')
    issues=[]
    if not(t and 30<=len(t)<=60): issues.append(f'title {len(t) if t else None}')
    if not(m and 140<=len(m)<=160): issues.append(f'meta {len(m) if m else None}')
    pl=p.lower().replace('nelliyampathy','nelliampathi')
    body=s.split('**BODY**',1)[1].split('**CALLS TO ACTION**')[0] if '**BODY**' in s else ''
    paras=[x for x in body.split('\n\n') if x.strip() and not x.lstrip().startswith(('#','Eyebrow','(','Note','`','|','Filters','-'))]
    first=paras[0].lower() if paras else ''
    heads=[l.lower() for l in body.splitlines() if l.startswith(('## ','### '))]
    def has(x): return pl in x.lower().replace(',', '').replace('nelliyampathy','nelliampathi')  # naming.md: title may use the search spelling
    if not has(t): issues.append('primary not in title')
    if not has(h): issues.append('primary not in H1')
    if not has(first.replace(',', '')) and 'home.md'!=f.name: issues.append('primary not in first para')
    if not any(pl in x.replace(',', '').replace('nelliyampathy','nelliampathi') for x in heads): issues.append('primary not in subheading')
    for b in BANNED:
        for mm in re.finditer(b,body,re.I):
            ctx=body[max(0,mm.start()-60):mm.end()+40].replace('\n',' ')
            issues.append(f'banned "{mm.group()}": …{ctx}…')
    if f.name in BRAND:
        for n,v in (('primary',p),('title',t),('meta',m),('H1',h)):
            if v and re.search(STATES,v,re.I): issues.append(f'brand page names a state in {n}')
    # docs/site-rules.md "Citrine's role" (2026-12-01): associated properties may say only "An associated property of Citrine Hotels
    # and Resorts"; no management claim on their page or beside their name elsewhere
    ROLE=r'managed by|\bmanages\b|\bmanaging\b|operated by|\boperates\b|run by|a citrine (hotel|resort|property)|"parentOrganization"'
    for slug,name in (('torres-de-selma','torres de selma'),('lotus-desaru','lotus desaru'),('amritha-heritage','amritha heritage')):
        if slug in f.name:
            page=s.split('**How this page differs')[0]; page=page[page.index('| Field |'):] if '| Field |' in page else page
            scope=page.splitlines()
        else:
            scope=[l for l in s.splitlines() if re.search(name,l,re.I)]
        for l in scope:
            if re.search(ROLE,l,re.I): issues.append(f'role claim near {name}: {l.strip()[:90]}')
    # client decision 2026-11-30: no rupee prices on property or region pages (rates live in content/ only)
    if f.name.startswith(('stays-','region-')):
        for mm in re.finditer(r'₹\s?\d|\bRs\.?\s?\d|\bINR\s?\d',s): issues.append(f'rupee amount on property page: …{s[max(0,mm.start()-40):mm.end()+20]}…'.replace('\n',' '))
    # docs/site-rules.md "Weddings, Events and MICE": never imply a venue is outsourced or not Citrine's
    if f.name in ('weddings-and-events.md','weddings.md','meetings-and-events.md'):
        for mm in re.finditer(r"partner|third[- ]part|outsourc|vendor|don.t own|not (our|Citrine.s) own|external venue",body,re.I): issues.append(f'venue-sourcing word "{mm.group()}"')
    # client 2026-12-01: Vanya has no spa and no conference hall; page copy (after **BODY**) may not pair them
    after=s.split('**BODY**',1)[-1]
    for sent in re.split(r'(?<=[.!?])\s+|\n',after):
        if re.search(r'\b(spa|spas|conference)\b',sent.replace('Resort & Spa',''),re.I) and (re.search('vanya',sent,re.I) or 'vanya' in f.name):
            issues.append(f'spa/conference with Vanya: {sent.strip()[:90]}')
    for rid in set(re.findall(r'\[([A-Z]{1,2}-\d{2,3})\]',s)) - REG: issues.append(f'register ID {rid} not in verify-register.md')
    if pl in prim: issues.append(f'primary duplicates {prim[pl]}')
    prim[pl]=f.name
    print(f.name, f'title={len(t)} meta={len(m)}', 'OK' if not issues else issues); bad+=bool(issues)
print('pages with issues:',bad)
