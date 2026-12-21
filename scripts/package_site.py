"""Stage the normal web build and published production paths, excluding originals/PC."""
from pathlib import Path
import json,shutil
ROOT=Path(__file__).resolve().parents[1]
def stage():
 out=ROOT/'_site'
 if out.exists():shutil.rmtree(out)
 out.mkdir();m=json.loads((ROOT/'manifest.json').read_text())
 def copy(path,source=None):
  target=out/path;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source or ROOT/path,target)
 for path in ['index.html','manifest.json','sw.js']:copy(path)
 for f in m['files']:copy(f['url'])
 # Existing archive-facing WebP paths remain usable; only manifest files are cached.
 for path in (ROOT/'assets').rglob('*.webp'):
  if 'originals' not in path.parts:copy(path.relative_to(ROOT).as_posix())
 for path in (ROOT/'assets/icons').glob('*'):
  if path.name in ['apple-touch-icon.png','favicon-16x16.png','favicon-32x32.png','favicon.ico']:copy(path.relative_to(ROOT).as_posix())
 # Optional diagnostics are separate entry points, never part of the game cache.
 for path in (ROOT/'diagnostics/hud').glob('*'):
  if path.is_file() and path.suffix in ['.html','.js','.css']:copy(path.relative_to(ROOT).as_posix())
 # Small saved web boot/game documents keep previous clients repairable.
 for record in sorted((ROOT/'web-history').glob('*/manifest.json')):
  old=json.loads(record.read_text())
  for f in old['files']:
   target=out/f['url']
   if target.exists():continue
   stored=record.parent/Path(f['url']).name
   if stored.is_file():copy(f['url'],stored)
 (out/'.nojekyll').write_text('')
 print('Staged normal site:',sum(p.stat().st_size for p in out.rglob('*')if p.is_file()),'bytes')
if __name__=='__main__':stage()
