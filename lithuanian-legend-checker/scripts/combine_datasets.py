"""Rebuild all collection exports without renumbering or rewriting existing witnesses."""
import csv, json
from pathlib import Path
R=Path(__file__).resolve().parents[1]
book=json.loads((R/'data/dataset-initial.json').read_text())
manuscripts=json.loads((R/'data/manuscripts.json').read_text())
books=[book]
extras=[R/'data/slsp1985.json',R/'data/bdz2003.json']
for extra in extras:
 if extra.exists():books.append(json.loads(extra.read_text()))
records=[dict(a,source_type='published') for a in book['records']]+manuscripts['records']
for b in books[1:]:records.extend(b['records'])
assert len({a['id'] for a in records})==len(records)
combined={'schema_version':'0.4','collection_id':'LT_LEGENDS','dataset_status':'initial_research_dataset_with_multiple_source_witnesses','editions':[b['edition'] for b in books],'manuscript_sources':manuscripts['sources'],'counting_policy':'Source witnesses, not a deduplicated count of distinct narratives. Shared archival references are linked where identified.','records':records}
(R/'data/dataset-combined.json').write_text(json.dumps(combined,ensure_ascii=False,indent=2)+'\n')
cols=['record_number','id','source_type','edition_id','sequence','title_lt','section_lt','text_lt','recording_place','narrator','collector','recording_year_candidates','collection_year','collection_locality','date_scope','place_scope','archive_reference','additional_archive_references','source_url','pdf_pages','printed_pages','manuscript_images','transcription_status','related_record_ids','metadata_note','collection_context','reading_confidence_percent','reading_confidence_band','reading_confidence_method','reading_confidence_basis']
def export(path,items):
 with path.open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=cols,lineterminator="\n");w.writeheader()
  for a in items:
   m=a['metadata'];row={k:a.get(k) for k in cols}
   row.update(record_number=a.get('record_number') or f"{a['edition_id']}-{a['sequence']:03}",recording_place=m.get('recording_place_as_printed_ocr'),narrator=m.get('narrator_clause_as_printed_ocr'),collector=m.get('collector_clause_as_printed_ocr'),recording_year_candidates=m.get('recording_year_candidates'),collection_year=m.get('collection_year'),collection_locality=m.get('collection_locality'),date_scope=m.get('date_scope'),place_scope=m.get('place_scope'),archive_reference=m.get('archive_reference_as_printed_ocr'),additional_archive_references=m.get('archive_references_as_printed_ocr'),transcription_status=a['quality']['status'],metadata_note=m['metadata_note'],collection_context=m.get('context_note'))
   row.update(reading_confidence_percent=a.get('reading_confidence',{}).get('estimated_percent'),reading_confidence_band=a.get('reading_confidence',{}).get('band'),reading_confidence_method=a.get('reading_confidence',{}).get('method'),reading_confidence_basis=a.get('reading_confidence',{}).get('basis'))
   w.writerow({k:json.dumps(v,ensure_ascii=False) if isinstance(v,(list,dict)) else v for k,v in row.items()})
export(R/'data/dataset-combined.csv',records)
for extra in extras:
 if extra.exists():export(extra.with_suffix('.csv'),json.loads(extra.read_text())['records'])
print('Combined export:',len(records),'source records.')
