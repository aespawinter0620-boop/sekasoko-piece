"""Derive lossless atlases and a public placement map from the adopted v01 package."""
from pathlib import Path
from PIL import Image
import hashlib,json,sys
ROOT=Path(__file__).resolve().parents[1]
source=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/'artifacts/originals/ver047'
out=ROOT/'assets/showcase/awakening';out.mkdir(parents=True,exist_ok=True)
raw=source/'TASK-00061_layer_placement_candidate_v01.json'
assert hashlib.sha256(raw.read_bytes()).hexdigest()=='eb3826e720bb695d7aa7a4d23cf2f9e329aa15acbf69f6784643e08e9095eb67'
d=json.loads(raw.read_text());manifest={'version':'VER.047','sourcePlacementSHA256':hashlib.sha256(raw.read_bytes()).hexdigest(),'assets':[]}
for name,meta in d['files'].items():
 p=source/name;b=p.read_bytes();assert len(b)==meta['bytes'] and hashlib.sha256(b).hexdigest()==meta['sha256']
 with Image.open(p)as im:assert list(im.size)==meta['size']
config={k:d[k]for k in ['canvas','anchor','visible_bbox','layer_order','scale','ranks','favorite']};config['version']=1;config['status']='adopted'
for key,entry in [*config['ranks'].items(),('favorite',config['favorite'])]:
 p=source/entry['file'];im=Image.open(p);assert im.mode=='RGBA'
 target=out/('favorite-v01.webp'if key=='favorite'else 'scb-'+key.lower()+'-atlas-v01.webp')
 im.save(target,'WEBP',lossless=True,quality=100,method=6,exact=True)
 with Image.open(target)as converted:assert converted.convert('RGBA').tobytes()==im.tobytes()
 manifest['assets'].append({'key':key,'path':str(target.relative_to(ROOT)),'width':im.width,'height':im.height,'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'sourceFile':p.name,'sourceSHA256':d['files'][p.name]['sha256'],'sourceBytes':p.stat().st_size})
 entry['file']=str(target.relative_to(ROOT))
 if key!='favorite':entry.pop('source_base_sha256',None)
(out/'placement-v01.json').write_text(json.dumps(config,ensure_ascii=False,separators=(',',':'))+'\n')
(ROOT/'assets/showcase/ver047-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Verified adopted ZIP entries; 8 lossless RGBA WebP atlases:',sum(a['bytes']for a in manifest['assets']),'bytes')
# Read-only visual reference from the adopted recomposition, never shipped as game art.
ref=Image.open(source/'TASK-00061_split_recomposition_portrait_candidate_v01.png');ref.thumbnail((440,956));ref.convert('RGB').save(ROOT/'artifacts/ver047-adopted-reference.jpg')
