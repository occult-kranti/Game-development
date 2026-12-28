"""Index the public art and level exports. Read-only with --check."""
from pathlib import Path
from hashlib import sha256
from io import StringIO
import csv,sys
root=Path(__file__).resolve().parents[1]
dest=root/'assets/registry.csv'
rules=[
 ('assets/tiles','*.webp','Prelit tile','Canvas repeat or unlit background','Check seams and text contrast.'),
 ('assets/scenes','*.svg','Scene','Editable wide background','Keep its viewBox. Prefix IDs before inlining.'),
 ('renders/covers','*.webp','Cover','Catalog and project brief','Use the matching game ID.'),
 ('renders','*.png','Review image','Material or scene comparison','Match exposure and camera before judging changes.'),
 ('renders','*.webp','Canvas study','Review gameplay silhouettes','Compare to runtime with DOM controls and real phone scaling.'),
 ('figma','*.svg','Design board','Import to Figma for layout studies','Inspect layer names and typography after import.'),
 ('maps','*.svg','Map diagram','Court route or pool path study','Rebuild with the original coordinate system.'),
 ('maps','*.json','Map data','Layout geometry and anchors','Run the solver when changing coordinates.'),
 ('structures','*.svg','Structure','Modular architecture and obstacles','Check anchors, collision and silhouette.'),
 ('elements','*.svg','UI element','Controls and state indicators','Keep labels readable through state changes.'),
 ('elements','*.json','Token set','Colour tokens by game ID','Check contrast and disabled states.'),
 ('elements','*.css','Theme','Browser theme variables','Match semantic names before overriding.'),
 ('elements','*.html','Control demo','Test component states locally','Check keyboard and touch input.')]
output=StringIO()
w=csv.writer(output,lineterminator='\n')
w.writerow(['asset','type','path','guide','bytes','sha256','reuse','check'])
n=0
for d,pattern,kind,use,check in rules:
    for f in sorted((root/d).glob(pattern)):
        w.writerow([f.name,kind,f.relative_to(root).as_posix(),d+'/README.md',f.stat().st_size,sha256(f.read_bytes()).hexdigest(),use,check]);n+=1
if '--check' in sys.argv:
    if not dest.exists() or dest.read_text(encoding='utf-8')!=output.getvalue():raise SystemExit('Regenerate the asset registry with python3 tools/register.py')
else:dest.write_text(output.getvalue(),encoding='utf-8')
print(n,'public art, design and map records')
