"""Build the Lithuanian checker assets from the locally audited dataset and scans."""
import json,shutil,runpy
from pathlib import Path
from PIL import Image
R=Path(__file__).resolve().parents[1];S=R.parent/'research/data-access/laumiu-dovanos-dataset-2026-12-01'
runpy.run_path(str(R/'scripts/normalize_source_note_titles.py'),run_name='__main__')
d=json.loads((S/'data/dataset-initial.json').read_text().replace(chr(8212),chr(8211)));anchors=json.loads((S/'evidence/heading-alignment.json').read_text())['anchors'];out=[]
for a in d['records']:
 n=a['sequence'];start=anchors[str(n)];end=anchors.get(str(n+1));scans=[]
 for p in a['pdf_pages']:
  im=Image.open(S/'evidence/page-images'/f'pdf-{p:03}.png').convert('L');scale=300/72
  top=max(0,int((start['y']-8)*scale)) if p==start['page'] else 0
  bottom=int((end['y']-7)*scale) if end and p==end['page'] else min(im.height,int(490*scale))
  if bottom<=top:raise ValueError((n,p,top,bottom))
  im=im.crop((0,top,im.width,bottom));im.thumbnail((1100,2400));name=f'{a["id"]}-p{p}.jpg';im.save(R/'images'/name,quality=80,optimize=True);scans.append({'src':'images/'+name,'pdf_page':p,'printed_page':p+2})
 out.append({k:v for k,v in a.items() if k not in ['source_spans','processing_notes','heading_ocr']}|{'scans':scans})
notes=sorted(set(p for a in out for p in a['metadata']['metadata_pdf_pages']))
for p in notes:
 im=Image.open(S/'evidence/page-images'/f'pdf-{p:03}.png').convert('L');im.thumbnail((1400,2600));im.save(R/'images'/f'metadata-p{p}.jpg',quality=84,optimize=True)
(R/'data/records.js').write_text('/* Generated from the VERSE initial dataset. Do not edit by hand. */\nwindow.LT_DATASET = '+json.dumps({'edition':d['edition'],'records':out},ensure_ascii=False)+';\n')
shutil.copy2(S/'data/dataset-initial.json',R/'data/dataset-initial.json')
shutil.copy2(S/'data/dataset-initial.csv',R/'data/dataset-initial.csv')
shutil.copy2(S.parent/'lithuanian-audit-2026-12-01/sources/Vel_LD.pdf',R/'data/source.pdf')
print('Prepared',len(out),'records,',sum(len(a['scans']) for a in out),'narrative crops,',len(notes),'metadata pages')
