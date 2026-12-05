# Lithuanian legend checker

A local adaptation of [ul-dhc/finnish-legend-card-checker](https://github.com/ul-dhc/finnish-legend-card-checker) for *Laumių dovanos* (Norbertas Vėlius, 1979) and a ten-item manuscript selection, prepared for VERSE. It retains the Finnish tool's review layout, list/grid views, search, scan enlargement, progress, text-size controls and colour themes. Metadata is expanded into a prominent labelled grid above every text.

Live location: https://dhc.lu.lv/verse-pilot/lithuanian-legend-checker/

## Access screen

The site opens behind a translucent password screen with a blurred preview of the workspace. The shared password is `laumes2027`. Access is remembered for the current browser-tab session. This is a client-side courtesy barrier, not server authentication; code, data files and scans remain publicly accessible.

## Open and review

Open `index.html` directly in a desktop browser. No installation, build, account or Google Sheet is required. Manuscript images are embedded from the original archive and require an internet connection; the shared access password is required when opening a fresh tab. Alternatively, run `python3 -m http.server 8791 --bind 127.0.0.1` in this folder and open `http://127.0.0.1:8791/`. Use the same browser and address when returning to saved reviews: browser storage belongs to that address. The `file:` and `http:` versions do not share storage.

1. Enter a reviewer name.
2. Compare the Lithuanian transcription with the adjacent scan crops. Click a scan to enlarge it, then use Zoom. Multi-page texts have one crop per page; full PDF links preserve context.
3. Read the metadata grid and full source note. Open the metadata scan to verify place forms, names, dates and archive references.
4. Check **Text review** and **Metadata review** separately. “Both checked” requires both to be checked. Either flag makes the record “Flagged”. A second click on an active check or flag resets that aspect to unreviewed.
5. Put proposed corrections and unresolved questions in the notes. Source texts and metadata remain unchanged by review marks. Notes save while typing after a reviewer name is entered.
6. Export reviews regularly. JSON can be imported on another browser/computer; CSV is for reading in a spreadsheet. Import previews the file and only merges newer fields/notes. Unrelated existing entries are retained.

Reviews are stored only in this browser under a Lithuanian-library key, separate from the Finnish checker. They are not synchronised or sent to a server. Clearing browser data also clears local reviews. The export contains record IDs, reviewer names, statuses, notes and timestamps. Import requires collection ID `LT_LEGENDS` (or a legacy export for an available edition), schema version 1 and known record IDs. Browser-storage errors are shown explicitly; an export can preserve changes held in the open tab. If stored data is corrupt, it is retained rather than silently overwritten.

A reviewer name is attribution within this local workflow, not authentication. With several tabs open, reload after another tab changes review data; a notice warns about such changes. For exchanging independent reviews, use JSON import/export. Conflicting fields use the newer timestamp, so keep computer clocks accurate.

## Record numbering

Published records use **BOOKYEAR-NNN**, for example **LD1979-001** for *Laumių dovanos* (1979), unit 1. Each published book starts at 001; numbering continues across its thematic sections. Manuscripts use their archival collection code and original archive item number, e.g. LMDI978-016; gaps reflect selection, not missing transcription segments. A different edition receives a different code. The number never changes when filtering, sorting or switching views. A book filter separates collections when more are added. The number is not printed in the book and is not an archival reference.

Stable internal IDs such as `LD1979_0001` remain unchanged; archive references remain separate metadata. Search `LD1979-001` for a specific book/unit, or `001`, `1` or `#001` for that number across books. JSON and CSV include `record_number`; `sequence` retains the numeric order within the book. Review imports match stable internal IDs. New book records must supply a unique `edition_id`, unique stable IDs, sequence numbers and scan assets. The frontend derives book-filter options and displayed numbers from those records. The current preparation script imports the LD1979 source; it must be extended to ingest another book.

Local review storage uses a library key. Older LD1979-only storage is read automatically as a fallback; subsequent saves use the new key. Legacy LD1979 review exports remain importable.

All displayed and exported text uses en dashes (U+2013) in place of em dashes (U+2014). The source scans retain their original punctuation.

## Sources guide and manuscripts

The **Sources** button opens a guide with full citations, the meanings of LLTI, LMD and LTR, reference examples, and the difference between archive items, digital image numbers and printed/PDF pages. Each record also has **About this source**. Archive abbreviations follow the [LLTI fonds guide](https://archyvas.llti.lt/lt/straipsniai/fondai).

The manuscript selection is LMD I 6(13), LTR 77(2), and LMD I 978(2, 3, 4, 6, 7, 11, 16, 17). Original archive item numbers are retained in the display codes, e.g. LMDI978-016; these need not equal the section-internal handwritten numbering. Each record documents story boundaries, source images, a catalogue link, collection/date scope, reading policy and words to check.

These are **provisional reading transcriptions**, not diplomatic transcriptions or Lithuanian-specialist-approved text. Historical graphemes and stress notation have been simplified; dialect forms and some difficult readings require correction. Brackets and individual reading notes make uncertainty visible. Editorial titles are identified explicitly. Existing review marks remain independent and begin unreviewed for new records.

The collection locality/date is not silently assigned as an exact item/event locality/date. LTR 77’s 1930 inventory date is not a recording year. Kazys Triukas is the catalogue’s source person and signs as a school pupil; an unverified oral narrator/recorder role has not been invented. Stasė Arštikytė’s attribution to other units is not transferred to item 2.

`data/manuscripts.json` and `data/manuscripts.js` contain the ten new records. `data/dataset-combined.json` and `.csv` combine all 516 source records; the original `dataset-initial` files and all 456 IDs/texts/metadata are preserved. Manuscript images are embedded directly from the original archive server; image copies are not served from this site. Source URLs and SHA-256 values link the readings to the inspected scans. The archive must be available to load the images. Local research evidence is retained outside the website checkout. `scripts/add_manuscripts.py` rebuilds the derivative from the retained research selection folder. It does not claim that all 516 units are distinct narratives; overlaps have not been comprehensively screened.

## Dataset and limits

- 516 source records: 456 LD1979 units, 50 SLSP1985 units and 10 manuscript witnesses from three archival collections. The 17-example published demonstration remains selectable. Source types and collections have separate filters.
- The LD1979 PDF has 333 pages, including apparatus. Its 656 narrative crops and 24 metadata pages are retained. The SLSP1985 source PDF is linked at its original host; selected body crops and metadata scans are included here.
- Three narrative bodies were source-checked during preparation; this is shown separately from subsequent reviewer approvals. All reviewer marks begin unreviewed. Other bodies remain OCR drafts.
- Printed line breaks are removed. Prose paragraph recovery and dehyphenation remain subject to review.
- Historical place forms and inflected personal names are preserved. “Recording place” is distinct from narrative event location. “Not extracted / not stated” is not a claim that the information is absent from every part of the source.
- Dates are candidates extracted from source notes. Narrator age and birth-year candidates are shown separately. Always consult the complete note, especially notes with more than one historical date.
- Some units are general belief statements or mixed accounts. Unit IDs are dataset identifiers, not printed archival identifiers or confirmed legend types.
- No English translation has been invented. The review interface is English; narrative and source-note text remain Lithuanian.

The canonical JSON and CSV in `data/` preserve the initial dataset. `data/records.js` is the browser-ready derivative, including image links. `scripts/prepare_data.py` rebuilds assets from the adjacent VERSE dataset directory and its retained page images. It requires Python and Pillow. It is not needed to use the checker. Source preparation and review do not modify the Finnish repository or its Google Sheet.

## Validation

`tests/browser.cjs` uses Playwright and Chrome; set `PLAYWRIGHT_MODULE`, `CHROME_BIN` and optionally `CHECKER_URL` for another environment. It checks metadata, filters, separate text/metadata states, persistence across reloads, notes, JSON export/import, rejection of wrong-edition files, older/equal import handling, pagination, scans, colour themes, text enlargement, mobile layout and record deep links. Test reviews are kept in isolated temporary browser contexts.

## Code and source rights

Frontend adapted from the Finnish Legend Card Checker, MIT; see `LICENSE`. That code licence does **not** license the book scans or transcribed folklore texts. The source scan is publicly downloadable at https://tautosmenta.lt/wp-content/uploads/tautosaka/Vel_LD.pdf, but an open reuse licence has not been established. Published under the VERSE pilot as a research review tool; source rights remain separate from the MIT frontend licence. Review exports do not include full narrative texts.

## Šiaurės Lietuvos sakmės ir pasakos (1985)

`data/slsp1985.json`, `.js` and `.csv` contain the 50 units indexed as mythological legends on printed pp. 355–356. Etiological legends are excluded. `SLSP1985-003` is original book item 3; numbering gaps are intentional. Open `?source=SLSP1985` to show the selection directly.

Texts are OCR drafts, with physical line wraps removed. Existing source text was compared with independent Lithuanian tessdata_best OCR at 300 dpi on 71 body/apparatus pages. OCR agreement is not a human-verified accuracy score. Full source notes, collection context, archival and catalogue references, and original PDF page links are included. Collection compilation years are displayed separately from item recording years; narrator residence is not assumed to be the recording place or event location.

Eight records link reciprocally to the LMD I 978 manuscript selection. Both witnesses remain available for comparison. The printed F 2 – 400 / F 2 – 440 discrepancy in notes 99–100 is retained and flagged. Some selected units are belief accounts or narrative fragments; selection from the genre index does not establish that all 50 are complete encounter narratives.

The canonical preparation folder is `research/data-access/slsp1985-dataset-2026-12-02` in the parent VERSE workspace; its README documents selection, source hash, OCR and reading limits. `scripts/combine_datasets.py` rebuilds all-source exports from the three canonical datasets without changing their IDs or text; `scripts/add_manuscripts.py` invokes it after rebuilding manuscript derivatives. `tests/slsp1985.cjs` checks the selection, excluded genre units, source images, source-page links, manuscript counterparts, metadata date scope, reviews and responsive layout.

## Reading confidence and card notes (2026-12-03)

Manuscript cards show a coloured, approximate reading-confidence percentage instead of the long transcription-policy block. These are subjective editorial assessments after renewed visual comparison with all 17 selected source images, rounded to five percentage points. They are not calibrated probabilities or measured word accuracy. The bands are higher (85% or more), moderate (75–84%) and lower (below 75%); text labels accompany the colours. Method, date and individual basis remain in JSON/CSV exports and are explained in Sources. Existing transcription-policy and uncertain-reading data are retained in the dataset. Preparation and provisional-form paragraphs are no longer rendered on cards. The user-identified OCR defects in Bulvių kapliuotoja and Laumės ir kūdikis source-note headings were corrected in the canonical data and derivatives.

## Source-note heading audit (2026-12-03)

All 506 published source-note headings were compared with the card titles. Letter spacing in the printed LD1979 apparatus caused widespread OCR word fragmentation. 358 note headings were normalized; non-spacing differences were visually checked against the source-note scans. Nine LD1979 card-title OCR errors were also checked in the narrative-heading scans and corrected. Narrative bodies, references, names, places and dates were preserved. `metadata_note_ocr_original` and `title_lt_note_ocr_original` retain preceding OCR readings where changed.

`scripts/normalize_source_note_titles.py` applies the heading normalization, updates browser derivatives, preserves the rest of each source note and rebuilds combined exports. The asset preparer invokes it before rebuilding; the SLSP1985 builder invokes it after exporting. The retained workspace audit is `research/data-access/source-note-title-audit-2026-12-03.json`. This heading audit does not mean that all other source-note wording has been proofread.

Reading confidence is displayed as a small coloured dot beside the transcription label. Hover or keyboard focus exposes its accessible label; clicking opens the percentage and basis. Boundary comments above manuscript images are no longer rendered; provenance remains in the dataset.

## Reading-first cards (2026-12-05)

Cards start with the title and compact source numbering, followed by the narrative text. Source scans sit beside the text on desktop and below it on mobile or in grid view. The complete metadata section and metadata review controls follow the narrative/scans; review notes remain at the bottom. The DOM follows this reading order.

## Balys selection, BDZ2003

Added 50 selected narratives from Jonas Balys, *Dvasios ir žmonės* (1951), using the 2003 *Raštai*, IV reprint. The library now has 566 source witnesses: 556 published units from three books and 10 manuscripts. BDZ2003 suffixes preserve original item numbers, with gaps. The selection spans all 26 chapters; general belief-only entries and etiological legends are excluded. Fifty records are not a claim of fifty independent traditions.

`data/bdz2003.json/.js/.csv` contains reflowed OCR drafts, structured source-attribution metadata, original full notes, archive references and PDF page links. The 58 source crops live in `images/bdz2003/`. All source notes and selected OCR disagreements were checked against scans; full Lithuanian specialist proofreading remains pending. Source-locality labels avoid claiming an independently verified recording site. Missing metadata stays missing. The 2003 edition year, original 1951 publication and recording dates are distinct. LTA and LŽV are explained in Sources without automatic conversion to LTR.

Preparation evidence and the builder are in `../../research/data-access/balys-dvasios-dataset-2026-12-05/` in the parent VERSE workspace (outside this web checkout). Rebuild all exports with `python3 scripts/combine_datasets.py`; both additional book CSVs are generated automatically. Existing record contents, IDs and local review-storage keys are preserved.
