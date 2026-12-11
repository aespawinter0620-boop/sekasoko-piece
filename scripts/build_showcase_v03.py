"""Derive lossless game atlases from the unchanged adopted Ver.03 implementation package."""
from pathlib import Path
from PIL import Image
import hashlib,json,sys
ROOT=Path(__file__).resolve().parents[1]
source=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/'artifacts/originals/ver057'
raw=source/'TASK-00117_placement_candidate_v01.json'
assert hashlib.sha256(raw.read_bytes()).hexdigest()=='a271f9b1ddeb3524dd55de90e5cb662fba4ae11447daba030aa62d19427135f6'
d=json.loads(raw.read_text());out=ROOT/'assets/showcase/awakening/v03';out.mkdir(parents=True,exist_ok=True)
assert d['canvas']==[480,260] and d['anchor']==[240,74] and d['visible_bbox']==[32,33,448,227]
config={k:d[k]for k in ['canvas','anchor','visible_bbox','layer_order']};config.update(version=3,status='adopted',fFinalVariant='all_gold',ranks={})
config['favorite']=json.loads((ROOT/'assets/showcase/awakening/placement-v01.json').read_text())['favorite']
manifest={'version':'VER.057','designVersion':'Ver.03','implementationVersion':'v01','sourcePlacementSHA256':hashlib.sha256(raw.read_bytes()).hexdigest(),'fFinalVariant':'all_gold','assets':[]}
for rank in 'SABCDEF':
 entry=d['ranks'][rank];p=source/entry['file'];b=p.read_bytes();meta=d['files'][p.name]
 assert len(b)==meta['bytes'] and hashlib.sha256(b).hexdigest()==meta['sha256']==entry['sha256']
 im=Image.open(p);assert im.mode=='RGBA' and list(im.size)==entry['size']
 assert entry['bases']=={'silver':[0,0,480,260],'gold':[480,0,480,260]}
 for rect in entry['bases'].values():
  x,y,w,h=rect;assert list(im.crop((x,y,x+w,y+h)).getbbox())==d['visible_bbox']
 for star in range(1,11):
  stage=entry['variant_f_all_gold'][str(star)]if rank=='F'and star in (5,10)else entry['stages'][str(star)]
  assert len(stage)==(star-1)%5+1
  for gem in stage:
   x,y,w,h=entry['sprites'][gem['sprite']];assert 0<=x<x+w<=im.width and 0<=y<y+h<=im.height
 if rank=='F':
  for star,tier in [(5,'silver'),(10,'gold')]:
   central=entry['variant_f_all_gold'][str(star)][-1];assert central=={'sprite':tier+'_center_gold_44','xy':[218,154]};assert entry['sprites'][central['sprite']][2:]==[44,44]
 target=out/f'scb-{rank.lower()}-atlas-v01.webp';im.save(target,'WEBP',lossless=True,quality=100,method=6,exact=True)
 with Image.open(target)as converted:assert converted.convert('RGBA').tobytes()==im.tobytes()
 config['ranks'][rank]={k:entry[k]for k in ['bases','sprites','stages','size']}
 config['ranks'][rank]['sprites']={name:{'rect':rect}for name,rect in entry['sprites'].items()}
 if rank=='F':config['ranks'][rank]['variant_f_all_gold']=entry['variant_f_all_gold']
 config['ranks'][rank]['file']=str(target.relative_to(ROOT))
 manifest['assets'].append({'key':rank,'path':str(target.relative_to(ROOT)),'width':im.width,'height':im.height,'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'sourceFile':p.name,'sourceSHA256':meta['sha256'],'sourceBytes':len(b)})
(out/'placement-v03.json').write_text(json.dumps(config,ensure_ascii=False,separators=(',',':'))+'\n')
(ROOT/'assets/showcase/ver057-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Verified 7 adopted PNG hashes, dimensions, lossless pixels and 70 stage references; F5/10=B:',sum(a['bytes']for a in manifest['assets']),'bytes')
