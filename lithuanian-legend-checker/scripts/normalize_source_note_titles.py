"""Normalize source-note headings only, retaining the original OCR and all note bodies."""
import csv, io, json, re, runpy
from pathlib import Path
R=Path(__file__).resolve().parents[1]
workspace=next((p for p in [R.parent,R.parent.parent] if (p/'research/data-access').exists()),None)
fixes={135:'Berniokėlis ant arklio',142:'Ūkininko bernas',193:'Teliukas iš po krosnies',243:'Giltinė krikštynose',275:'Šunelis iš žvyrduobių',308:'Pasirodęs žiburinis',357:'Balti suolai',377:'Vestuvininkai-vilkotakiai',431:'Vėjo ryšys'}
audit=[];patches={}

def normalize(a):
 m=a['metadata'];note=m['metadata_note'];original=note
 if a['edition_id']=='LD1979':
  title=fixes.get(a['sequence'],a['title_lt']);old=m['title_lt_note_ocr']
  # Item 162's OCR title field accidentally includes the archive reference.
  prefix=note[:re.search(r'\.\s*[–-]',note).start()] if a['sequence']==162 else old
  assert note.startswith(prefix),a['id']
  note=title+note[len(prefix):]
  if old!=title:m.setdefault('title_lt_note_ocr_original',old)
  m['title_lt_note_ocr']=title
 else:
  title=a['title_lt'];cut=re.search(r'\.\s*(?=(?:[f(]?LPK|IPK|AT|[–-]))',note)
  assert cut,a['id']
  prefix=note[:cut.start()]
  note=f"{a['sequence']}. {title}"+note[cut.start():]
 if a['title_lt']!=title:
  a.setdefault('title_lt_ocr_original',a['title_lt']);a['title_lt']=title
 if note!=original:
  m.setdefault('metadata_note_ocr_original',original)
  audit.append({'id':a['id'],'old_prefix':prefix,'normalized_title':title,'source_pdf_pages':m['metadata_pdf_pages'],'scope':'Heading only; remaining note text unchanged.'})
  # Archive references, names, dates, places and the rest of the note are byte-identical.
  assert note.endswith(original[len(prefix):]),a['id']
 m['metadata_note']=note;m['source_note_title_lt']=title
 patches[a['id']]=a
 return a

for name in ['dataset-initial.json','slsp1985.json']:
 p=R/'data'/name;payload=json.loads(p.read_text())
 payload['records']=[normalize(a) for a in payload['records']]
 payload.setdefault('processing',{})['source_note_titles']='Source-note letter spacing normalized; OCR title differences visually checked against printed notes on 2026-12-03. Nine LD1979 card-heading OCR errors were also verified in the narrative scans. Remaining note wording is not fully proofread. Original OCR is retained in metadata_note_ocr_original where changed.'
 p.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n')
 if name=='slsp1985.json':(R/'data/slsp1985.js').write_text('window.LT_SLSP1985 = '+json.dumps(payload,ensure_ascii=False)+';\n')

p=R/'data/records.js';s=p.read_text();start=s.index('window.LT_DATASET = ')+len('window.LT_DATASET = ');browser=json.loads(s[start:].strip().rstrip(';'))
for a in browser['records']:
 fixed=patches[a['id']]
 for key in ['title_lt','metadata','title_lt_ocr_original']:
  if key in fixed:a[key]=fixed[key]
p.write_text(s[:start]+json.dumps(browser,ensure_ascii=False)+';\n')

def update_csv(p):
 if not p.exists():return
 raw=p.read_bytes();term='\r\n' if b'\r\n' in raw else '\n';rows=list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))));cols=list(rows[0]);out=io.StringIO(newline='');w=csv.DictWriter(out,fieldnames=cols,lineterminator=term);w.writeheader()
 for row in rows:
  a=patches.get(row.get('id'))
  if a:
   for key,value in [('title_lt',a['title_lt']),('metadata_note',a['metadata']['metadata_note'])]:
    if key in row:row[key]=value
  w.writerow(row)
 p.write_bytes(('\ufeff'+out.getvalue()).encode())
update_csv(R/'data/dataset-initial.csv')
if workspace:
 root=workspace/'research/data-access'
 for rel,source in [('laumiu-dovanos-dataset-2026-12-01/data/dataset-initial.json','dataset-initial.json'),('slsp1985-dataset-2026-12-02/data/dataset.json','slsp1985.json')]:
  p=root/rel
  if p.exists():p.write_text((R/'data'/source).read_text())
 update_csv(root/'laumiu-dovanos-dataset-2026-12-01/data/dataset-initial.csv')
 # Keep the canonical metadata inventory used by the LD1979 exporter in sync.
 p=root/'laumiu-dovanos-dataset-2026-12-01/data/metadata-inventory.json'
 if p.exists():
  items=json.loads(p.read_text())
  for i,m in enumerate(items):
   a=patches.get(m.get('id') or f"LD1979_{i+1:04}")
   if a:
    for key in ['metadata_note','title_lt_note_ocr','metadata_note_ocr_original','title_lt_note_ocr_original','source_note_title_lt']:
     if key in a['metadata']:m[key]=a['metadata'][key]
  p.write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n')
 p=root/'source-note-title-audit-2026-12-03.json'
 if audit:
  previous=json.loads(p.read_text()).get('changes',[]) if p.exists() else []
  retained={a['id']:a for a in previous}
  for a in audit:retained.setdefault(a['id'],a)
  p.write_text(json.dumps({'checked_published_records':len(patches),'changed_note_headings':len(retained),'body_heading_corrections':fixes,'changes':list(retained.values())},ensure_ascii=False,indent=2)+'\n')
runpy.run_path(str(R/'scripts/combine_datasets.py'),run_name='__main__')
print('Checked',len(patches),'published source-note titles; normalized',len(audit),'note headings.')
