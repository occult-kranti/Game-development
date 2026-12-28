"""Copy a public base into a separate local work folder without overwriting anything."""
from pathlib import Path
import argparse,csv,shutil,re
root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('name',help='new lowercase slug')
parser.add_argument('--base',default='dusk-ferry')
parser.add_argument('--parent',type=Path,default=root.parent/'Studio-work')
a=parser.parse_args()
if not re.fullmatch('[a-z][a-z0-9-]{1,54}',a.name):parser.error('Use a short lower-case name, digits or -')
catalog={r['id']:r for r in csv.DictReader((root/'projects/catalog.csv').open(encoding='utf-8'))}
if a.base=='dusk-ferry':src=root/'starters/dusk-ferry'
elif a.base in catalog:src=root/'projects'/a.base
else:parser.error('Base must be dusk-ferry or an ID in projects/catalog.csv')
dest=(a.parent/a.name).resolve()
if root==dest or root in dest.parents:parser.error('Choose a work folder outside this public checkout.')
if dest.exists():parser.error('Destination already exists.')
dest.mkdir(parents=True)
shutil.copy2(src/'index.html',dest/'index.html')
for n in ['brief','playtest','asset','release']:
    text=(root/'reporting/templates'/(n+'.md')).read_text(encoding='utf-8')
    (dest/(n+'.md')).write_text(text.replace('{project}',a.name).replace('{base}',a.base),encoding='utf-8')
print('Ready:',dest,'— the starting game is unchanged. Edit the copy and complete brief.md.')
